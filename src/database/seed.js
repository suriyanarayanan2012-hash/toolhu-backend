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
const legacyArticleSlugs = [
  'how-to-calculate-percentages-quickly',
  'understanding-loan-emi-and-prepayments',
  'how-to-compress-images-for-web',
];

const starterArticles = [
  {
    title: 'How to Calculate Percentages Quickly in Everyday Life',
    slug: 'how-to-calculate-percentages',
    category: 'Everyday math',
    excerpt:
      'Master practical formulas for percentage of a number, percentage increase or decrease, reverse percentages, and shopping discounts.',
    body: [
      '## Why Percentage Math Matters Every Day',
      'Percentages appear in almost every financial and workplace decision you make. Whether you are checking a 20% seasonal discount while shopping online, reviewing a 12% salary appraisal, verifying exam marks, or reading tax breakdowns on an invoice, understanding how percentages work prevents costly mistakes. A percentage simply expresses a proportion out of 100, turning messy fractions into a consistent scale that is easy to compare.',
      '## Finding a Percentage of Any Number',
      'The foundational formula is straightforward: divide the percentage by 100 and multiply by the total value. For example, to find 18% of ₹2,500, calculate (18 / 100) × 2,500 = 0.18 × 2,500 = ₹450. A helpful mental shortcut is finding 10% and 1% first. Ten percent of 2,500 is 250, 5% is 125, and 3% is 75; adding them together gives 450 in seconds without touching a spreadsheet.',
      '## Percentage Increase and Percentage Decrease',
      'To measure growth or reduction between an old value and a new value, subtract the original value from the new value, divide by the original value, and multiply by 100. Suppose monthly store traffic grew from 4,000 visits to 5,200 visits. The difference is 1,200. Dividing 1,200 by 4,000 gives 0.30, which equals a 30% increase. For decreases—such as a phone price dropping from ₹25,000 to ₹21,250—divide the ₹3,750 drop by ₹25,000 to get a 15% discount.',
      '## Avoiding the Reverse Percentage Trap',
      'One of the most common mistakes in everyday math happens when reversing a percentage change. If a product costs ₹1,180 after adding 18% tax, subtracting 18% from ₹1,180 gives ₹967.60—which is wrong because 18% was added to the smaller original price. To recover the original pre-tax amount, divide by (1 + rate): ₹1,180 / 1.18 = ₹1,000. The same rule applies when a ₹1,000 item increases by 20% to ₹1,200 and then drops by 20%: it ends at ₹960, not ₹1,000.',
      '## Quick Tips for Faster Verification',
      'Whenever multiple steps are involved—such as stacked coupons followed by sales tax—apply each change sequentially rather than adding rates together. A 20% store discount plus an extra 10% card offer equals a 28% total reduction, not 30%, because the second 10% applies to the already-reduced 80%. You can verify all eight common percentage scenarios—including ratio to percent, original value recovery, and multi-step discounts—using the DailyTools Hub Percentage Calculator and Discount Calculator.',
      'For everyday budgeting, business reporting, and exam preparation, keeping a quick sanity-check habit prevents sign and base errors. Always ask two questions before trusting a percentage figure: "Percent of what base number?" and "Are these percentages applying sequentially or cumulatively?" For example, recovering from a 50% portfolio loss requires a 100% gain, not 50%, because the recovery grows from half the original value. Bookmarking an instant calculator ensures both rapid mental estimates and exact two-decimal figures stay consistent across invoices, spreadsheets, and shopping receipts.',
    ].join('\n\n'),
    relatedTools: ['percentage-calculator', 'discount-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'How to Calculate Percentages Quickly | DailyTools Hub',
      description:
        'Step-by-step guide to percentage increase, decrease, discounts, and reverse percentage formulas.',
    },
  },
  {
    title: 'Understanding Loan EMI: Principal, Interest, and Prepayments',
    slug: 'understanding-loan-emi',
    category: 'Personal finance',
    excerpt:
      'Learn how monthly EMIs are calculated, why early interest is higher, and how prepayments or balance transfers save money.',
    body: [
      '## What an Equated Monthly Installment Really Means',
      'When you take out a home, car, or personal loan, you repay it through fixed monthly payments called Equated Monthly Installments (EMIs). Every EMI contains two parts: a portion that pays interest on the remaining loan balance and a portion that reduces your original borrowed amount, known as the principal. Even though the total monthly EMI stays constant for fixed-rate loans, the split between interest and principal shifts dramatically over the loan tenure.',
      '## How Interest Front-Loading Works',
      'In the early years of a long-tenure loan, your outstanding principal is at its highest, so monthly interest consumes most of each payment. Consider a ₹10,00,000 loan at 9% annual interest for 5 years (60 months). Your monthly EMI comes to ₹20,758. In month one, interest alone is ₹7,500 (₹10,00,000 × 0.75%), leaving ₹13,258 to reduce principal. By month 48, interest drops below ₹2,000 and nearly your entire EMI pays off principal.',
      '## The Standard EMI Formula Explained',
      'Lenders compute EMI using the formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is the loan principal, r is the monthly interest rate (annual rate divided by 12 and 100), and n is the total number of monthly installments. Extending the tenure lowers your monthly EMI burden, which helps monthly cash flow, but increases total interest paid over time because interest accrues for more months.',
      '## How Prepayments and Extra Monthly Payments Help',
      'Because any extra prepayment goes 100% toward reducing your outstanding principal, even modest lump-sum payments made early in the loan generate outsized savings. Paying an extra ₹50,000 toward principal in year one eliminates interest that would otherwise compound on that ₹50,000 for all remaining years. Similarly, adding ₹2,000 extra every month above your regular EMI can shorten a multi-year loan by several months and cut total interest substantially.',
      '## Comparing Balance Transfers and Affordability',
      'Before signing a new loan or refinancing an existing one, compare both the EMI and remaining interest cost rather than focusing solely on the headline interest rate. A balance transfer from 11% to 9% only makes sense if interest savings exceed processing fees and legal charges. Most financial planners also recommend keeping total monthly EMIs under 35% to 40% of net monthly income so emergencies do not derail your budget.',
      'You should also run reverse affordability checks before visiting a dealership or property broker. Start with your comfortable monthly EMI limit, subtract recurring fixed obligations, and calculate the maximum eligible principal at realistic interest rates plus a 1% buffer for floating-rate increases. Testing a 5-year versus 7-year tenure side by side makes the real lifetime interest cost unmistakable and helps you pick a repayment schedule that balances monthly flexibility with long-term debt freedom.',
    ].join('\n\n'),
    relatedTools: ['emi-calculator', 'gst-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Understanding Loan EMI & Prepayments | DailyTools Hub',
      description:
        'Learn how loan EMI is calculated and how prepayments, extra monthly payments, and balance transfers reduce total interest.',
    },
  },
  {
    title: 'Image Size, Resolution, and Compression Basics for Web & Forms',
    slug: 'image-size-and-compression-basics',
    category: 'Image optimization',
    excerpt:
      'Choose the right format between JPG, PNG, and WebP, resize dimensions properly, and hit strict upload limits without blurry results.',
    body: [
      '## File Size vs. Pixel Dimensions: Why Both Matter',
      'Many online forms, job portals, and websites reject photo uploads because the file size exceeds 100 KB, 200 KB, or 500 KB, or because pixel dimensions are too large. It helps to understand the difference: pixel dimensions (such as 1920 × 1080 px) describe the width and height of the image grid, while file size (KB or MB) measures how much storage space the compressed data occupies on disk. Shrinking overly huge camera dimensions before compressing is often the cleanest way to cut file weight.',
      '## Choosing Between JPG, PNG, and WebP',
      'Selecting the right image format has as much impact as the compression slider. JPG uses lossy compression tuned for photographs, portraits, and gradients, achieving small sizes at 75% to 85% quality. PNG uses lossless compression and supports transparent backgrounds, making it ideal for logos, UI icons, and crisp screenshots with sharp text—though photos saved as PNG become unnecessarily huge. WebP is a modern web format that supports both transparency and superior compression, often producing files 25% to 35% smaller than JPG or PNG at comparable visual sharpness.',
      '## Hitting Strict Target Sizes Like 100 KB or 200 KB',
      'Government applications, passport portals, and university forms frequently require files under exact thresholds such as 50 KB, 100 KB, or 200 KB. Guessing quality percentages manually takes trial and error. Target-size compression automates binary search across quality settings—and if necessary, modest dimension scaling—to land right below your KB limit while preserving maximum detail for signatures, ID cards, or headshots.',
      '## Resizing Dimensions Without Distortion',
      'Stretching width without scaling height proportionally makes faces and logos look squashed. Always lock the aspect ratio when resizing unless a portal demands exact fixed pixel crops. For blog banners and product photos on mobile-friendly websites, keeping widths between 800 px and 1600 px delivers crisp Retina viewing without forcing visitors to download 12 MB camera originals.',
      '## Privacy and Browser-First Processing',
      'Documents such as ID photos, certificates, and internal screenshots should ideally be compressed locally or cleaned up promptly. Browser-based Canvas processing handles quick resizing, format conversion, and target-KB tuning directly on your device, while batch ZIP downloads let you optimize dozens of assets together before publishing.',
      'As a quick workflow checklist before publishing images online or uploading applications: first verify required pixel dimensions (such as passport photo width and height), second pick JPG or WebP for photographs and PNG only for crisp graphics or transparency, and third compress down to 75–82% quality or your portal’s target KB threshold. Always inspect the zoomed-in preview to ensure facial details, stamped signatures, and text labels stay sharp and readable at final file size.',
    ].join('\n\n'),
    relatedTools: ['image-compressor', 'image-resizer'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Image Size & Compression Basics | DailyTools Hub',
      description:
        'Practical guide to JPG, PNG, and WebP compression, aspect-ratio resizing, and hitting 100 KB or 200 KB upload limits.',
    },
  },
  {
    title: 'GST Calculation Guide: Inclusive vs. Exclusive Pricing Explained',
    slug: 'gst-calculation-inclusive-vs-exclusive',
    category: 'Business & tax',
    excerpt:
      'Understand GST-exclusive vs. GST-inclusive pricing, reverse GST formulas, and how CGST and SGST split across invoices.',
    body: [
      '## What GST Inclusive and Exclusive Prices Mean',
      'Goods and Services Tax (GST) appears on nearly every retail receipt and business invoice, yet confusion between GST-exclusive and GST-inclusive prices remains one of the top billing headaches for freelancers and small businesses. An exclusive price shows the base taxable value before tax is added, whereas an inclusive price already contains GST inside the final MRP or quoted total.',
      '## How to Add GST (Exclusive to Inclusive)',
      'When you quote a service fee or wholesale item as exclusive of GST, multiply the base amount by the tax percentage to find the GST component, then add it to the base price. For instance, on a ₹1,000 service at an 18% GST slab, the tax is ₹1,000 × 0.18 = ₹180, making the final invoice total ₹1,180. In business-to-business billing, separating base taxable value and GST helps clients claim input tax credit accurately.',
      '## How to Remove GST (Reverse GST Formula)',
      'Retail receipts and all-inclusive quotes require working backward from the final amount. Never subtract 18% directly from ₹1,180, because 18% of ₹1,180 is ₹212.40, which understates the real taxable value. Instead, apply the reverse GST formula: Base Price = Final Amount / (1 + GST Rate / 100). Using ₹5,900 at 18% GST as an example, ₹5,900 / 1.18 = ₹5,000 base price, leaving ₹900 as the GST component.',
      '## Understanding CGST, SGST, and IGST Breakdown',
      'For domestic transactions inside the same state (intra-state supply), the total GST rate splits evenly into Central GST (CGST) and State GST (SGST). An 18% invoice therefore shows 9% CGST and 9% SGST—₹90 each on a ₹1,000 base bill. For interstate sales across state borders, the entire 18% is charged under a single line as Integrated GST (IGST), keeping the final total identical while routing tax revenue appropriately.',
      '## Common GST Slabs and Bookkeeping Tips',
      'Different goods and services fall under different GST tiers such as 5%, 12%, 18%, and 28%, while essential items may be 0% exempt. Always verify whether customer quotes, marketplace commissions, and discount offers are calculated before or after tax. Applying discounts to the pre-tax price before computing GST ensures cleaner accounting and fewer credit-note revisions later.',
      'Keep a clear audit checklist when issuing or checking invoices: confirm the supplier’s GST slab rate, verify whether the quoted catalog price is inclusive or exclusive of GST, inspect the 50/50 CGST and SGST split on local bills, and cross-check the taxable base using the reverse GST formula before filing monthly returns. Using dedicated GST Inclusive, Exclusive, and Reverse modes eliminates manual rounding discrepancies across recurring client invoices and expense sheets.',
    ].join('\n\n'),
    relatedTools: ['gst-calculator', 'discount-calculator', 'percentage-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'GST Inclusive vs. Exclusive Pricing Guide | DailyTools Hub',
      description:
        'Learn how to add GST, calculate reverse GST from MRP, and break down CGST, SGST, and IGST accurately.',
    },
  },
  {
    title: 'QR Code Best Practices: Size, Colors, Margin, and Error Correction',
    slug: 'qr-code-best-practices-size-error-correction',
    category: 'Design & sharing',
    excerpt:
      'Design reliable QR codes for print and screens by choosing high-contrast colors, proper quiet zones, right sizing, and error correction levels.',
    body: [
      '## Why Some QR Codes Fail to Scan',
      'QR codes look effortless when they work, yet poorly styled QR codes frequently frustrate customers on menus, event posters, and product packaging. Almost every scanning failure comes down to one of four issues: weak contrast between foreground and background, missing whitespace around the border, printing too small for the scanning distance, or adding a large center logo without boosting error correction.',
      '## Contrast and Color Rules',
      'Barcode scanners and phone cameras rely on sharp luminance contrast to distinguish dark modules from light spaces. Classic black modules on a crisp white background always remain the fastest to recognize in dim lighting. If you customize brand colors, keep the foreground dark (such as deep navy, forest green, or charcoal) and the background bright. Avoid inverted light-on-dark palettes or neon yellow modules on white unless you test them across multiple Android and iOS cameras.',
      '## Choosing the Right Error Correction Level (L, M, Q, H)',
      'QR codes include built-in Reed-Solomon redundancy so cameras can still decode data even when part of the code is scratched, curved, or covered by a logo. Level L recovers roughly 7% damage and keeps codes simple when space is tight. Level M (15%) suits clean digital links. Level Q (25%) works well on packaging, while Level H (30%) is essential whenever you place a center logo over the middle of the QR code.',
      '## Quiet Zone Margin and Minimum Print Size',
      'Never crop tightly to the outer corner squares. Scanners need an empty border called the quiet zone—typically at least 2 to 4 modules wide—around all four sides so surrounding text or borders do not confuse edge detection. For print size, a reliable rule of thumb is a 10:1 distance-to-width ratio: a flyer scanned from 30 cm away needs at least a 3 cm wide QR code (256 px to 512 px crisp export, or SVG vector for large posters).',
      '## Picking the Right QR Mode and Testing Before Printing',
      'Beyond plain website URLs, structured QR types like Wi-Fi credentials, vCard contacts, pre-filled SMS, email, and geographic coordinates trigger native phone actions automatically. Shorten overly long tracking URLs so module squares stay larger and easier to focus on. Before sending hundreds of flyers to a printer, always test a sample print under real indoor lighting from your intended scanning distance.',
      'For high-resolution print design, export SVG whenever working with signage, packaging dielines, or large banners because vector squares scale infinitely without anti-aliased blur. When exporting PNG or JPG for social posts, PDFs, or digital screens, select 512 px or 1024 px resolution and keep the logo icon under 20% of total area. Combining strong foreground contrast, at least a 4-module quiet zone, and Level Q or H error correction guarantees reliable scanning on older and newer smartphones alike.',
    ].join('\n\n'),
    relatedTools: ['qr-generator', 'image-compressor'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'QR Code Best Practices: Size & Error Correction | DailyTools Hub',
      description:
        'Learn how to choose QR code dimensions, quiet-zone margins, color contrast, and L/M/Q/H error correction for reliable scanning.',
    },
  },
  {
    title: 'How to Create Strong Passwords and Memorable Passphrases',
    slug: 'how-to-create-strong-passwords-and-passphrases',
    category: 'Security & privacy',
    excerpt:
      'Compare random passwords, passphrases, and numeric PINs—and learn why length and uniqueness protect every online account.',
    body: [
      '## Why Length Beats Predictable Complexity',
      'For years, websites trained people to take an ordinary word like "Summer" and swap a few letters for numbers or symbols, creating "Summ3r!2024". Modern password-cracking hardware tests billions of dictionary mutations like that every second. What actually defeats brute-force attacks is entropy—unpredictability multiplied by length. Moving from 8 characters to 14 or 16 truly random characters increases cracking difficulty by many orders of magnitude.',
      '## Random Passwords vs. Diceware-Style Passphrases',
      'For banking, email, cloud storage, and admin accounts stored in a password manager, a 14-to-20-character mix of uppercase letters, lowercase letters, numbers, and symbols provides maximum protection per character. However, when you must type a password manually—such as your laptop login, Wi-Fi password, or primary password vault master key—a four-to-five-word passphrase separated by hyphens and a number (like "River-Coffee-Planet-72") gives massive entropy while remaining easy for humans to remember.',
      '## Choosing Safe PINs and Bulk Team Credentials',
      'Four-digit PINs (10,000 combinations) are fine only when protected by hardware lockout limits, such as bank cards or phones that lock after three to five wrong tries. When configuring device passcodes without strict lockouts, step up to 6 or 8 random digits and avoid obvious patterns like birth years or "123456". For onboarding temporary team accounts or test environments, bulk password generation lets you assign unique credentials to every user instead of sharing one default password.',
      '## Never Reuse Passwords Across Sites',
      'Even the strongest 20-character password fails if you reuse it across multiple services. When a minor shopping site or forum suffers a data breach, automated credential-stuffing bots immediately test those leaked email-and-password pairs against Gmail, banks, and social media accounts. Generating a distinct random password for every website isolates any breach to a single unimportant account.',
      '## Adding Two-Factor Authentication and Client-Side Generation',
      'Treat strong passwords as the foundation and pair critical accounts with authenticator-app two-factor authentication (2FA) or hardware passkeys. Always generate passwords locally inside your browser using cryptographically secure randomness (`crypto.getRandomValues`) so freshly generated credentials never travel across a network.',
      'To build a sustainable security routine without memorizing dozens of strings, follow three simple habits: keep high-risk accounts (email, banking, domain registrars, and cloud consoles) on unique 16+ character random passwords, store them in a reputable cross-device password manager protected by one strong passphrase, and rotate shared Wi-Fi or staging passwords periodically using bulk generator exports. Even ten minutes spent replacing reused passwords closes one of the easiest entry points attackers exploit.',
    ].join('\n\n'),
    relatedTools: ['password-generator', 'word-counter'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'How to Create Strong Passwords & Passphrases | DailyTools Hub',
      description:
        'Practical password security guide covering length, entropy, random passphrases, PINs, and avoiding credential stuffing.',
    },
  },
  {
    title: 'Business Days, Working Days, and Date Difference Calculations',
    slug: 'business-days-and-date-difference-guide',
    category: 'Planning & productivity',
    excerpt:
      'Learn the difference between calendar days and business days, inclusive vs. exclusive date counting, and project timeline estimation.',
    body: [
      '## Calendar Days vs. Business Days',
      'Missed project deadlines and billing disputes often trace back to one simple ambiguity: did "10 days" mean 10 calendar days or 10 working business days? Calendar days count every Monday through Sunday continuously, which is standard for hotel bookings, notice periods, and subscription cycles. Business days exclude Saturdays and Sundays (and often public holidays), making 10 business days equal at least 14 calendar days across two full weeks.',
      '## Inclusive vs. Exclusive End-Date Counting',
      'Another classic source of off-by-one errors is whether the final date counts toward the duration. If an event starts on May 1 and finishes on May 5, simple subtraction gives 5 - 1 = 4 nights or 4 elapsed days. Yet a conference running from Monday morning through Friday evening covers 5 inclusive working days. Checking an "include end date" toggle clears up leave balances, rental contracts, and sprint capacities immediately.',
      '## Why Months and Years Vary in Length',
      'Converting 90 days into months requires care because calendar months alternate between 28, 29, 30, and 31 days. A gap from February 1 to March 1 in a non-leap year is 28 days, whereas July 1 to August 1 is 31 days—yet both equal one calendar month. Exact date calculators break differences down both in human-friendly years-months-days and in exact total days and weeks so legal or financial timelines stay unambiguous.',
      '## Adding and Subtracting Days for Deadlines',
      'When planning contract milestones, warranty expirations, visa windows, or return policies ("eligible within 30 days of purchase"), counting manually across month boundaries on a wall calendar is error-prone. Adding or subtracting an exact day count automatically handles 30-day vs. 31-day months and February 29 leap years.',
      '## Calculating Age and Milestone Durations',
      'Beyond project schedules, exact date math powers age verification for school admissions, insurance policies, and retirement eligibility, showing exact completed years, months, days, and upcoming birthday countdowns. Whether you are scheduling deliverables excluding weekends or verifying an exact age cutoff date, structured date tools save time and prevent calendar miscounts.',
      'When sharing timelines across teams or clients, always state dates in an unambiguous format (such as 15 Mar 2026 instead of 03/15/2026 vs. 15/03/2026) and explicitly mention whether weekends, public holidays, and the final cutoff day are included. Reviewing both business-day counts and calendar-day totals up front avoids last-minute shipping delays, SLA penalties, and payroll miscalculations when month lengths or leap-year February dates cross a project window.',
    ].join('\n\n'),
    relatedTools: ['date-difference', 'age-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Business Days & Date Difference Guide | DailyTools Hub',
      description:
        'Understand calendar vs. business days, inclusive end-date rules, leap years, and accurate project timeline calculation.',
    },
  },
  {
    title: 'Unit, Temperature, and Currency Conversion Tips for Accuracy',
    slug: 'unit-and-currency-conversion-tips',
    category: 'Conversions & travel',
    excerpt:
      'Avoid rounding drift, mid-market vs. bank exchange spread confusion, and metric-to-imperial mistakes in engineering, cooking, and travel.',
    body: [
      '## Mid-Market Rates vs. Bank & Card Spreads',
      'When converting currencies before an international trip or freelance invoice, the live exchange rate you see online is the interbank mid-market rate—the midpoint between global buy and sell prices. Retail banks, airport kiosks, and payment apps typically add a 1% to 5% markup (spread) plus fixed transfer fees. Checking both live multi-currency rates and a manual custom-rate calculator lets you compare what your bank actually offers against the true mid-market value.',
      '## Historical Rates for Expense Reports and Invoices',
      'Travel reimbursements, international accounting, and tax filings often require the exchange rate from the specific date a transaction settled rather than today’s spot rate. Historical currency lookups help finance teams and remote workers reconcile older receipts accurately without guessing past fluctuations.',
      '## Temperature Scales vs. Temperature Differences',
      'Most people know water freezes at 0°C (32°F / 273.15 K) and boils at 100°C (212°F / 373.15 K). However, scientific and HVAC engineering work frequently distinguishes between an absolute temperature reading and a temperature difference (delta). An absolute reading of 10°C equals 50°F, whereas a temperature increase of 10°C equals a jump of 18°F (not 50°F) because the 32-degree offset cancels out when measuring change. Knowing when to convert an absolute point versus a delta avoids serious lab and cooking mistakes.',
      '## Metric vs. Imperial Units and Significant Digits',
      'Everyday projects switch constantly between millimeters, centimeters, inches, and feet, or between grams, kilograms, ounces, and pounds. Keep unrounded intermediate numbers until the final step—rounding too early (for example, calling 1 inch "2.5 cm" instead of 2.54 cm) creates noticeable drift across large blueprints or 100-unit recipes. Pay special attention to US vs. UK imperial measures too: a US liquid gallon (3.785 L) is notably smaller than a UK imperial gallon (4.546 L).',
      '## Double-Checking High-Impact Conversions',
      'In data storage (bits vs. bytes, KB vs. MB), pressure (PSI vs. bar), and fuel economy (km/L vs. L/100 km), units may even move in inverse directions—higher km/L is better fuel efficiency, whereas lower L/100 km is better. Multi-unit converters display side-by-side equivalents instantly so you can sanity-check measurements before ordering materials, baking, or wiring money.',
      'Similarly, networking speeds are advertised in megabits per second (Mbps), while file download sizes appear in megabytes (MB)—dividing Mbps by 8 quickly estimates actual megabytes per second. In international kitchens, checking oven temperature charts alongside gram-versus-ounce weight conversions prevents dry bakes when switching between Celsius and Fahrenheit recipes. Keeping reliable multi-unit, temperature, and live currency converters on hand makes technical specs, travel budgets, and everyday recipes effortless to compare.',
    ].join('\n\n'),
    relatedTools: ['unit-converter', 'currency-converter', 'temperature-converter'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Unit, Temperature & Currency Conversion Tips | DailyTools Hub',
      description:
        'Prevent rounding errors, bank spread surprises, and metric-imperial mixups with practical conversion rules.',
    },
  },
];

try {
  await connectDatabase();
  await Article.deleteMany({ slug: { $in: legacyArticleSlugs } });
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
  console.log('Seeded 6 categories, 15 tools, and 8 starter articles.');
} finally {
  await mongoose.disconnect();
}
