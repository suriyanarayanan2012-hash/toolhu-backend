import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, default: 'DailyTools guide' },
    featuredImage: { type: String, default: '' },
    relatedTools: { type: [String], default: [] },
    excerpt: { type: String, required: true, maxlength: 400 },
    body: { type: String, required: true },
    status: { type: String, enum: ['draft', 'published'], default: 'draft', index: true },
    seo: { title: String, description: String, canonical: String },
    publishedAt: Date,
  },
  { timestamps: true },
);

schema.index({ status: 1, publishedAt: -1 });
export default mongoose.models.Article || mongoose.model('Article', schema);
