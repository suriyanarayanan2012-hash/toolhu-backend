import mongoose from 'mongoose';

const toolSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true, maxlength: 300 },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', index: true },
    icon: String,
    featured: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
    seo: {
      title: String,
      description: String,
      canonical: String,
      ogImage: String,
      noIndex: { type: Boolean, default: false },
    },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

toolSchema.index({ isActive: 1, sortOrder: 1 });
export default mongoose.models.Tool || mongoose.model('Tool', toolSchema);
