import app from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './database/connect.js';
try {
  await connectDatabase();
  app.listen(env.port, () => console.log(`DailyTools API listening on port ${env.port}`));
} catch (error) {
  if (env.nodeEnv === 'production') {
    console.error(`Backend startup failed: ${error.message}`);
    process.exitCode = 1;
  } else {
    console.warn(`Starting without MongoDB: ${error.message}`);
    app.listen(env.port, () => {
      console.log(`DailyTools API listening on port ${env.port} (database unavailable)`);
    });
  }
}
