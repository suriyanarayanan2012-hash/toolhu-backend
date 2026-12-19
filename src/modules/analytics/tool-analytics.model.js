import mongoose from 'mongoose';
const schema = new mongoose.Schema(
  {
    toolSlug: { type: String, required: true },
    event: { type: String, enum: ['view', 'use'], required: true },
    day: { type: Date, required: true },
    count: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);
schema.index({ toolSlug: 1, event: 1, day: 1 }, { unique: true });
schema.index({ day: -1 });
export default mongoose.models.ToolAnalytics || mongoose.model('ToolAnalytics', schema);
