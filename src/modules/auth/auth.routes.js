import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import rateLimit from 'express-rate-limit';
import { env } from '../../config/env.js';
import { requireAuth } from '../../middleware/auth.js';
const router = Router();
const loginSchema = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(200),
});
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: { message: 'Too many sign-in attempts. Try again later.' } },
});
router.post('/login', loginLimiter, async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success)
      return res
        .status(400)
        .json({ success: false, error: { message: 'Enter a valid email and password.' } });
    if (!env.adminEmail || !env.adminPasswordHash || !env.jwtSecret || env.jwtSecret.length < 32)
      return res
        .status(503)
        .json({ success: false, error: { message: 'Admin authentication is not configured.' } });
    const emailOk = parsed.data.email.toLowerCase() === env.adminEmail.toLowerCase();
    const passwordOk = await bcrypt
      .compare(parsed.data.password, env.adminPasswordHash)
      .catch(() => false);
    if (!emailOk || !passwordOk)
      return res
        .status(401)
        .json({ success: false, error: { message: 'Email or password is incorrect.' } });
    const user = { sub: env.adminEmail.toLowerCase(), role: 'admin' };
    const token = jwt.sign(user, env.jwtSecret, {
      algorithm: 'HS256',
      expiresIn: '1h',
      issuer: 'dailytools-hub',
    });
    res.cookie('dailytools_session', token, {
      httpOnly: true,
      secure: env.nodeEnv === 'production',
      sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
      maxAge: 60 * 60 * 1000,
      path: '/',
    });
    res.json({ success: true, data: { email: user.sub, role: user.role, token } });
  } catch (error) {
    next(error);
  }
});
router.post('/logout', (_req, res) =>
  res
    .clearCookie('dailytools_session', {
      httpOnly: true,
      secure: env.nodeEnv === 'production',
      sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
      path: '/',
    })
    .json({ success: true, data: { loggedOut: true } }),
);
router.get('/me', requireAuth, (req, res) =>
  res.json({ success: true, data: { email: req.user.sub, role: req.user.role } }),
);
export default router;
