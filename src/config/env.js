import 'dotenv/config';
export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  mongoUri: process.env.MONGODB_URI,
  frontendOrigin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173',
  adminOrigin: process.env.ADMIN_ORIGIN ?? 'http://localhost:5174',
  jwtSecret: process.env.JWT_SECRET,
  adminEmail: process.env.ADMIN_EMAIL,
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH,
};
