import mongoose from 'mongoose';
import Setting from '../admin/setting.model.js';

export const DEFAULT_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 84.5,
  AED: 3.6725,
  SAR: 3.75,
  JPY: 154.0,
  CAD: 1.4,
  AUD: 1.54,
  CHF: 0.88,
  CNY: 7.24,
  SGD: 1.34,
};

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const SUPPORTED = Object.keys(DEFAULT_RATES);
let memoryCache = null;
const historicalCache = new Map();

function sanitizeRatesMap(raw = {}) {
  const out = {};
  for (const code of SUPPORTED) {
    if (code === 'USD') continue;
    const val = Number(raw[code]);
    if (Number.isFinite(val) && val > 0) {
      out[code] = Number(val.toFixed(6));
    }
  }
  return out;
}

function buildEffectiveRates(marketRates = {}, overrides = {}) {
  return {
    ...DEFAULT_RATES,
    ...sanitizeRatesMap(marketRates),
    ...sanitizeRatesMap(overrides),
    USD: 1,
  };
}

async function fetchLiveMarketRates() {
  const symbols = SUPPORTED.filter((c) => c !== 'USD').join(',');
  const url = `https://api.frankfurter.app/latest?from=USD&to=${encodeURIComponent(symbols)}`;
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`Rate feed returned HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (!payload?.rates || typeof payload.rates !== 'object') {
    throw new Error('Invalid rate feed payload');
  }
  return {
    marketRates: { USD: 1, ...sanitizeRatesMap(payload.rates) },
    date: payload.date || new Date().toISOString().slice(0, 10),
  };
}

async function readStoredState() {
  if (mongoose.connection.readyState !== 1) return memoryCache;
  try {
    const doc = await Setting.findOne({ key: 'currency_rates' }).lean();
    return doc?.value || memoryCache;
  } catch {
    return memoryCache;
  }
}

async function writeStoredState(value) {
  memoryCache = value;
  if (mongoose.connection.readyState !== 1) return value;
  try {
    await Setting.findOneAndUpdate(
      { key: 'currency_rates' },
      { $set: { value } },
      { returnDocument: 'after', upsert: true, runValidators: true },
    );
  } catch {
    // Keep memory cache if DB write fails transiently
  }
  return value;
}

export async function getRatesState({ forceRefresh = false } = {}) {
  const existing = (await readStoredState()) || {
    base: 'USD',
    marketRates: { ...DEFAULT_RATES },
    overrides: {},
    autoSync: true,
    fetchedAt: null,
    updatedAt: null,
  };

  const fetchedAtMs = existing.fetchedAt ? new Date(existing.fetchedAt).getTime() : 0;
  const expired = !fetchedAtMs || Date.now() - fetchedAtMs > SIX_HOURS_MS;
  const shouldFetch = forceRefresh || (existing.autoSync !== false && expired);

  if (!shouldFetch) {
    return {
      ...existing,
      rates: buildEffectiveRates(existing.marketRates, existing.overrides),
      isLive: existing.source !== 'Built-in reference rates',
    };
  }

  try {
    const live = await fetchLiveMarketRates();
    const now = new Date().toISOString();
    const next = {
      base: 'USD',
      marketRates: live.marketRates,
      overrides: sanitizeRatesMap(existing.overrides),
      autoSync: existing.autoSync !== false,
      source: `ECB / Frankfurter (${live.date})`,
      fetchedAt: now,
      updatedAt: now,
    };
    await writeStoredState(next);
    return {
      ...next,
      rates: buildEffectiveRates(next.marketRates, next.overrides),
      isLive: true,
    };
  } catch {
    return {
      ...existing,
      rates: buildEffectiveRates(existing.marketRates, existing.overrides),
      isLive: existing.source !== 'Built-in reference rates',
    };
  }
}

export async function getHistoricalRates(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr || '')) {
    throw new Error('Use YYYY-MM-DD date format.');
  }
  const today = new Date().toISOString().slice(0, 10);
  if (dateStr > today) {
    throw new Error('Historical date cannot be in the future.');
  }
  if (historicalCache.has(dateStr)) {
    return historicalCache.get(dateStr);
  }
  const symbols = SUPPORTED.filter((c) => c !== 'USD' && c !== 'AED' && c !== 'SAR').join(',');
  try {
    const url = `https://api.frankfurter.app/${dateStr}?from=USD&to=${encodeURIComponent(symbols)}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) {
      throw new Error(`Historical feed returned HTTP ${response.status}`);
    }
    const payload = await response.json();
    const result = {
      base: 'USD',
      date: payload.date || dateStr,
      rates: {
        ...DEFAULT_RATES,
        ...sanitizeRatesMap(payload.rates || {}),
        USD: 1,
      },
      source: `ECB / Frankfurter (${payload.date || dateStr})`,
      isLive: true,
    };
    historicalCache.set(dateStr, result);
    return result;
  } catch {
    return {
      base: 'USD',
      date: dateStr,
      rates: { ...DEFAULT_RATES },
      source: 'Built-in reference rates (historical feed unavailable)',
      isLive: false,
    };
  }
}

export async function updateRatesConfig({ autoSync, overrides }) {
  const current = await getRatesState({ forceRefresh: false });
  const next = {
    base: 'USD',
    marketRates: current.marketRates || { ...DEFAULT_RATES },
    overrides: overrides !== undefined ? sanitizeRatesMap(overrides) : current.overrides || {},
    autoSync: typeof autoSync === 'boolean' ? autoSync : current.autoSync !== false,
    source: current.source || 'Built-in reference rates',
    fetchedAt: current.fetchedAt || null,
    updatedAt: new Date().toISOString(),
  };
  await writeStoredState(next);
  return {
    ...next,
    rates: buildEffectiveRates(next.marketRates, next.overrides),
    isLive: next.source !== 'Built-in reference rates',
  };
}
