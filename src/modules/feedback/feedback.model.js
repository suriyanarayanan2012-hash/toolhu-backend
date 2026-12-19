import mongoose from 'mongoose';
const schema = new mongoose.Schema(
  {
    toolSlug: { type: String, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true, maxlength: 254 },
    message: { type: String, required: true, maxlength: 2000 },
    rating: { type: Number, min: 1, max: 5 },
    status: { type: String, enum: ['new', 'reviewed', 'resolved'], default: 'new', index: true },
  },
  { timestamps: true },
);
schema.index({ createdAt: -1 });
export default mongoose.models.Feedback || mongoose.model('Feedback', schema);
