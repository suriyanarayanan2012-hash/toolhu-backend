import mongoose from 'mongoose';
import { connectDatabase } from './connect.js';
import Category from '../modules/categories/category.model.js';
import Tool from '../modules/tools/tool.model.js';
import Article from '../modules/articles/article.model.js';
const catalog = [
  [
    'Calculators',
    'calculators',
    [
      [
        'Percentage calculator',
        'percentage-calculator',
        'Work out percentages and percentage changes in seconds.',
      ],
      ['Age calculator', 'age-calculator', 'Find an exact age in years, months and days.'],
      [
        'EMI calculator',
        'emi-calculator',
        'Estimate monthly loan payments, total interest and total repayment.',
      ],
      [
        'GST calculator',
        'gst-calculator',
        'Add GST to a price or remove GST to find the base amount.',
      ],
      [
        'Discount calculator',
        'discount-calculator',
        'See the savings and final price after a discount.',
      ],
    ],
  ],
  [
    'Converters',
    'converters',
    [
      [
        'Unit converter',
        'unit-converter',
        'Convert common length, weight and volume measurements.',
      ],
      [
        'Temperature converter',
        'temperature-converter',
        'Convert between Celsius, Fahrenheit and Kelvin.',
      ],
      [
        'Currency converter',
        'currency-converter',
        'Convert currencies using current reference exchange rates.',
      ],
    ],
  ],
  [
    'Image tools',
    'image-tools',
    [
      ['Image resizer', 'image-resizer', 'Resize an image to the exact dimensions you need.'],
      ['Image compressor', 'image-compressor', 'Reduce image file size with adjustable quality.'],
    ],
  ],
  [
    'Text tools',
    'text-tools',
    [
      ['Word counter', 'word-counter', 'Count words, characters, sentences and reading time.'],
      [
        'Case converter',
        'case-converter',
        'Switch text between upper, lower, title and sentence case.',
      ],
    ],
  ],
  [
    'Generators',
    'generators',
    [
      [
        'QR code generator',
        'qr-code-generator',
        'Create a downloadable QR code from text or a link.',
      ],
      [
        'Password generator',
        'password-generator',
        'Generate a strong random password on your device.',
      ],
    ],
  ],
  [
    'Date tools',
    'date-tools',
    [
      [
        'Date difference calculator',
        'date-difference',
        'Find the time between two dates in days, weeks and months.',
      ],
    ],
  ],
];
const starterArticles = [
  {
    title: 'How to Calculate Percentages Quickly in Everyday Life',
    slug: 'how-to-calculate-percentages-quickly',
    category: 'Everyday math',
    excerpt:
      'Learn simple formulas for percentage increase, decrease, discounts, and reverse percentages.',
    body: 'Percentages show up in shopping discounts, tax rates, salary hikes, and exam scores. Use our Percentage Calculator to compute any of the 8 common percentage modes instantly.',
    relatedTools: ['percentage-calculator', 'discount-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'How to Calculate Percentages Quickly | DailyTools Hub',
      description:
        'Step-by-step guide to percentage increase, decrease, and reverse percentage formulas.',
    },
  },
  {
    title: 'Understanding Loan EMI: Principal, Interest, and Prepayments',
    slug: 'understanding-loan-emi-and-prepayments',
    category: 'Personal finance',
    excerpt:
      'See how interest rates, loan tenure, and extra prepayments affect your monthly EMI.',
    body: 'An Equated Monthly Installment (EMI) combines principal repayment and interest. Making occasional prepayments or increasing your monthly payment can shave years off your loan.',
    relatedTools: ['emi-calculator', 'gst-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Understanding Loan EMI & Prepayments | DailyTools Hub',
      description:
        'Learn how loan EMI is calculated and how prepayments reduce total interest.',
    },
  },
  {
    title: 'How to Compress Images for Web Without Losing Quality',
    slug: 'how-to-compress-images-for-web',
    category: 'Image optimization',
    excerpt:
      'Best practices for choosing JPG, PNG, or WebP and targeting optimal file sizes.',
    body: 'Large images slow down websites and fail upload limits. Converting photos to WebP or compressing them to 70-85% quality dramatically cuts file size while keeping visuals sharp.',
    relatedTools: ['image-compressor', 'image-resizer'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'How to Compress Images Without Losing Quality | DailyTools Hub',
      description:
        'Practical guide to compressing and converting JPG, PNG, and WebP images for faster pages.',
    },
  },
];

try {
  await connectDatabase();
  for (const [name, slug, tools] of catalog) {
    const category = await Category.findOneAndUpdate(
      { slug },
      { name, slug, description: `${name} for everyday tasks.`, isActive: true },
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true },
    );
    for (const [toolName, toolSlug, toolDescription] of tools) {
      await Tool.findOneAndUpdate(
        { slug: toolSlug },
        {
          name: toolName,
          slug: toolSlug,
          description: toolDescription,
          category: category._id,
          isActive: true,
          seo: { title: `${toolName} | DailyTools Hub`, description: toolDescription },
          sortOrder: catalog.flatMap((x) => x[2]).findIndex((t) => t[1] === toolSlug),
        },
        { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true },
      );
    }
  }
  for (const article of starterArticles) {
    await Article.findOneAndUpdate(
      { slug: article.slug },
      article,
      { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true },
    );
  }
  console.log('Seeded 6 categories, 15 tools, and 3 starter articles.');
} finally {
  await mongoose.disconnect();
}
