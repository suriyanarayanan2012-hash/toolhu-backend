import { Router } from 'express';
import { getHistoricalRates, getRatesState } from './rates.service.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const state = await getRatesState();
    res.json({
      success: true,
      data: {
        base: state.base,
        rates: state.rates,
        updatedAt: state.updatedAt,
        source: state.source,
        isLive: state.isLive,
      },
    });
  } catch (e) {
    next(e);
  }
});

router.get('/historical', async (req, res) => {
  try {
    const date = String(req.query.date || '').trim();
    const data = await getHistoricalRates(date);
    res.json({ success: true, data });
  } catch (e) {
    res.status(400).json({ success: false, error: { message: e.message } });
  }
});

export default router;
