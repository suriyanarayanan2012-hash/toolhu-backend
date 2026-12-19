import mongoose from 'mongoose';
const schema = new mongoose.Schema(
  {
    actorEmail: { type: String, lowercase: true, index: true },
    action: { type: String, required: true },
    targetType: { type: String, required: true },
    targetId: String,
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);
schema.index({ createdAt: -1 });
schema.index({ actorEmail: 1, createdAt: -1 });
export default mongoose.models.AuditLog || mongoose.model('AuditLog', schema);
