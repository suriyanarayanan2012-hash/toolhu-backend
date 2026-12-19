import mongoose from 'mongoose';
import app from '../src/app.js';
import { connectDatabase } from '../src/database/connect.js';

let connectPromise = null;

export default async function handler(req, res) {
  if (mongoose.connection.readyState !== 1) {
    try {
      connectPromise = connectPromise || connectDatabase();
      await connectPromise;
    } catch {
      connectPromise = null;
    }
  }
  return app(req, res);
}
