import mongoose from 'mongoose';

export function requireDatabase(_req, res, next) {
  if (mongoose.connection.readyState === 1) return next();
  return res.status(503).json({
    success: false,
    error: {
      message: 'MongoDB is unavailable. Set MONGODB_URI and make sure the database is running.',
    },
  });
}
