import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
export function requireAuth(req, res, next) {
  const token =
    req.cookies?.dailytools_session || req.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!token)
    return res.status(401).json({ success: false, error: { message: 'Sign in to continue.' } });
  try {
    if (!env.jwtSecret) throw new Error('JWT_SECRET is not configured.');
    req.user = jwt.verify(token, env.jwtSecret, {
      issuer: 'dailytools-hub',
      algorithms: ['HS256'],
    });
    next();
  } catch {
    return res
      .status(401)
      .json({ success: false, error: { message: 'Your session is invalid or expired.' } });
  }
}
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role))
      return res.status(403).json({
        success: false,
        error: { message: 'You do not have permission to perform this action.' },
      });
    next();
  };
}
