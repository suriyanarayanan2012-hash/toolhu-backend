import mongoose from 'mongoose';
const schema = new mongoose.Schema(
  {
    email: { type: String, trim: true, lowercase: true },
    role: { type: String, enum: ['admin', 'editor'], default: 'editor' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);
schema.index({ email: 1 }, { unique: true, sparse: true });
export default mongoose.models.User || mongoose.model('User', schema);
