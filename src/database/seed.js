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
    relatedTools: [
      'tnpsc-photo-signature-resizer',
      'ssc-photo-resizer',
      'passport-photo-resizer',
      '20kb-signature-resizer',
      'pan-card-photo-resizer',
    ],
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
  {
    title: 'How to Resize & Compress Photos to 20KB, 50KB, or 100KB for Govt Exams & Passports',
    slug: 'govt-exam-passport-photo-resize-kb-guide',
    category: 'Image optimization',
    excerpt:
      'Step-by-step dimensions, DPI, and KB size checklist for TNPSC, UPSC, SSC, Passport, PAN card, and visa portal uploads without blurry rejection.',
    body: [
      '## Why Online Exam and Passport Portals Reject Valid Photos',
      'Applying for government exams such as TNPSC, UPSC, SSC, IBPS, or submitting passport, visa, PAN card, and driving license forms often stalls at one frustrating step: the photo or signature upload rejects your smartphone file. Phone cameras capture 3 MB to 8 MB images at 4000 × 3000 pixels, whereas application portals enforce strict limits—frequently 20 KB to 50 KB for passport photos and 10 KB to 20 KB for scanned signatures.',
      '## Common Photo & Signature Size Standards in India & Abroad',
      'Before resizing, always read the exact pixel and KB notification on your application PDF. Most Indian competitive exam portals specify JPG/JPEG format only, roughly 3.5 cm × 4.5 cm (about 200 × 230 px or 275 × 355 px at 200 DPI) for headshots, and 140 × 60 px or 3.5 cm × 1.5 cm for handwritten signatures on clean white paper. Passport Seva and international visa forms (such as US DS-160 600 × 600 px square photos) prioritize square or vertical aspect ratios with plain white or light backgrounds and zero shadows behind the ears.',
      '## Why Shrinking Pixel Dimensions First Beats Heavy Compression',
      'If you leave an image at 4000 pixels wide and force a compressor down to 40 KB, severe JPG blocking artifacts turn facial features and inked signatures muddy. Instead, resize dimensions first (for example, 400 × 500 px or the exact portal width and height) while keeping the aspect ratio locked, and then run Target File Size compression set to 45 KB (just below a 50 KB limit) or 90 KB (just below 100 KB). Smaller pixel grids require dramatically fewer bits per pixel, keeping eyes, glasses, and pen strokes crisp even under 30 KB.',
      '## Fixing Signature Contrast and Scanning Lighting Mistakes',
      'Signatures photographed on warm indoor lighting often come out gray or slightly skewed. Always write on bright unruled white paper using black or dark blue ballpoint ink, crop tightly around the signature leaving minimal empty border, and convert PNG screenshots to JPG before compressing. PNG retains lossless pixel data and rarely fits inside 15 KB–20 KB limits, whereas JPG drops excess background data smoothly while keeping ink legible.',
      '## Step-by-Step Verification Checklist Before Final Upload',
      'First verify the file extension (`.jpg` vs `.jpeg`—never rename a `.png` extension manually without re-encoding). Second confirm pixel width/height in our Image Resizer (`Resize by Dimensions`), leaving an extra 5% buffer under the maximum allowed KB (for instance, target 47 KB for a 50 KB cap or 190 KB for a 200 KB cap). Third zoom in at 100% preview to confirm clear focus, neutral expression, and zero blurry pixelation before clicking Submit.',
      'Finally, if you are uploading a batch of documents—such as Aadhaar, marksheets, caste certificate, and passport photo together—process them all in one session using Bulk Image Compressor and download a single organized ZIP archive. Keeping both a crisp 50 KB photo and a 15 KB signature ready in JPG saves last-minute server timeout frustration on exam deadline days when government portals slow down under heavy traffic.',
    ].join('\n\n'),
    relatedTools: [
      'tnpsc-photo-signature-resizer',
      'ssc-photo-resizer',
      'passport-photo-resizer',
      '20kb-signature-resizer',
      'pan-card-photo-resizer',
    ],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Resize & Compress Photo to 20KB, 50KB, 100KB Guide | DailyTools Hub',
      description:
        'Hit exact TNPSC, UPSC, SSC, Passport, and PAN upload limits in KB and pixels cleanly without blurry distortion.',
    },
  },
  {
    title: 'Home Loan Balance Transfer & Prepayment Guide: Save Lakhs in Interest',
    slug: 'home-loan-balance-transfer-and-prepayment-savings',
    category: 'Personal finance',
    excerpt:
      'Compare switching from 11% to 9% interest vs making extra annual prepayments, factor in processing fees, and slash years off your home or personal loan.',
    body: [
      '## Why Small Interest Rate Differences Compound Into Huge Amounts',
      'Most borrowers compare EMIs monthly and overlook how small rate gaps multiply over 10 to 20 years. On a ₹40,00,000 home loan for 20 years, paying 10.5% instead of 8.8% adds nearly ₹4,400 every month—which totals more than ₹10,50,000 in extra interest over the full loan lifecycle. Understanding when to refinance through a Balance Transfer and when to shrink principal via Prepayment puts lakhs of rupees back in your pocket.',
      '## How a Loan Balance Transfer Works (And When It Pays Off)',
      'A balance transfer moves your remaining principal from an existing lender charging a higher rate (for example, 11%) to a new bank offering a lower rate (say 8.75% or 9%). However, lenders charge processing fees (typically 0.5% to 1% plus GST), legal valuation fees, and stamp duty in some states. As a rule of thumb, balance transfers deliver maximum savings during the first half of your tenure when remaining principal is high and the interest spread is at least 0.75% to 1% after subtracting switching costs.',
      '## Power of Annual Lump-Sum Prepayments vs Extra Monthly EMI',
      'Unlike regular EMIs—where early payments go mostly toward interest—every rupee paid as a direct prepayment goes 100% toward reducing principal. On a ₹25,00,000 loan at 9% for 15 years, making a single ₹1,00,000 prepayment in year two saves multiple times that amount in compounded future interest and cuts well over a full year of EMIs. Even if you cannot spare large lump sums, paying ₹2,000 to ₹5,000 extra each month or adding one extra EMI per year using annual bonuses produces dramatic tenure compression.',
      '## Reduce Tenure vs Reduce EMI After Prepayment: Which Is Smarter?',
      'Banks usually ask whether you want your prepayment to lower future monthly EMIs or keep your monthly EMI unchanged and shorten remaining tenure. Keeping the same EMI and reducing tenure always saves far more total interest because your principal clears months or years earlier. Only choose EMI reduction if tight monthly cash flow forces immediate relief.',
      '## How to Run Your Exact Numbers Before Negotiating With Banks',
      'Always gather three numbers from your current loan statement: exact outstanding principal, remaining months left, and existing interest rate. Open the DailyTools Hub Balance Transfer Calculator to compare existing vs new rate savings net of fees, then test the Prepayment Calculator and EMI with Extra Payment modes to see how combining a lower rate with modest extra payments can turn a 20-year debt into an 11-year payoff.',
      'Consider a real worked example: suppose you still owe ₹20,00,000 for 12 years at 11.2% interest, paying ₹26,800 per month. Switching via balance transfer to a 9.0% lender (even after ₹15,000 processing fee) drops the monthly EMI by over ₹2,400—saving roughly ₹3,30,000 net interest across remaining years. Even better, keeping your old ₹26,800 EMI at the new 9.0% rate clears the entire ₹20,00,000 principal nearly two full years ahead of schedule without straining your monthly budget.',
    ].join('\n\n'),
    relatedTools: ['emi-calculator', 'percentage-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Home Loan Balance Transfer & Prepayment Savings Guide | DailyTools Hub',
      description:
        'Calculate exact interest saved from loan balance transfers, processing fees, lump-sum prepayments, and extra monthly EMIs.',
    },
  },
  {
    title: 'Live Currency Exchange Rates vs Bank Markup: How to Avoid Hidden Fees',
    slug: 'usd-to-inr-exchange-rate-bank-markup-guide',
    category: 'Conversions & travel',
    excerpt:
      'Learn why your bank gives less than the Google rate on USD, EUR, GBP, and AED transfers, how forex markups work, and how freelancers save 3–5% per payout.',
    body: [
      '## Why You Never Receive the Exact Google Exchange Rate at Banks',
      'If you search USD to INR online and see 84.50, then open your bank app to convert a freelance invoice or international wire and receive only 81.80, the missing ₹2.70 per dollar is not a glitch—it is the bank’s foreign exchange spread (markup). Search engines and financial data APIs display the interbank mid-market rate, which sits halfway between global institutional buy and sell prices.',
      '## Breaking Down Hidden Markups on Wires, Cards, and Freelance Payouts',
      'Traditional banks, credit cards, and airport currency booths make profit in two places: a visible fixed transfer fee (often \$10 to \$35 or ₹500 to ₹1,500) plus GST on currency conversion, AND an invisible 2.5% to 5% rate markup baked quietly into the exchange rate itself. On a \$5,000 freelance project or international tuition transfer, a 3.5% hidden spread costs roughly ₹14,500+ on a single transaction—far more than any advertised transfer fee.',
      '## Avoiding Dynamic Currency Conversion (DCC) While Traveling',
      'When swiping an Indian credit card abroad or paying at an overseas online checkout, payment terminals frequently ask: "Pay in USD/EUR or Pay in INR?" Always choose the local foreign currency (USD, EUR, GBP, AED), never INR. Selecting INR triggers Dynamic Currency Conversion, letting the merchant’s processor invent an unfavorable exchange rate carrying 4% to 8% extra markup on top of card charges.',
      '## Tracking Multi-Currency Quotes and Historical Invoice Dates',
      'Remote workers, importers, and travelers managing multiple currencies should compare live cross-rates regularly and keep custom rate spreadsheets honest. For tax filings and client bookkeeping, invoices must often be recorded using the exchange rate on the settlement or invoice date rather than today’s rate. Checking historical date rates and testing your bank’s quoted rate side by side in a Rate Calculator immediately exposes the real markup percentage.',
      '## Practical Checklist to Keep More of Every International Payment',
      'First check today’s baseline mid-market benchmark using our Currency Converter before initiating a wire or card purchase. Second plug your bank or platform’s offered quote into Custom Rate mode alongside mid-market value to calculate exact spread cost in rupees or dollars. Third compare dedicated multi-currency fintech accounts, zero-forex travel cards, or low-spread wire providers that charge transparent percentage fees close to true interbank rates.',
      'Here is a concrete comparison for a \$2,000 SaaS payout or family remittance to India when mid-market USD/INR is ₹84.50. At mid-market value, \$2,000 equals ₹1,69,000. A traditional bank quoting ₹81.70 plus a ₹1,000 wire fee leaves only ₹1,62,400—meaning you quietly lose ₹6,600 (nearly 3.9%). Checking your transfer quote in Multi-Currency mode and switching to a transparent low-spread transfer service recovering even ₹4,500 per invoice saves more than ₹54,000 over twelve monthly payouts.',
    ].join('\n\n'),
    relatedTools: ['currency-converter', 'percentage-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Live Exchange Rates vs Bank Markup Guide | DailyTools Hub',
      description:
        'Spot hidden 3–5% forex markups on USD, EUR, GBP, and AED transfers, avoid Dynamic Currency Conversion, and compare bank rates.',
    },
  },
  {
    title: 'CGST, SGST, IGST & Reverse GST Guide for Freelancers and Small Businesses',
    slug: 'cgst-sgst-igst-reverse-gst-invoice-guide',
    category: 'Business & tax',
    excerpt:
      'Learn when to charge CGST+SGST vs IGST, how to reverse-extract GST from all-inclusive pricing, apply discounts properly, and verify monthly return totals.',
    body: [
      '## Understanding Intra-State (CGST + SGST) vs Inter-State (IGST) Billing',
      'Every GST-registered freelancer, agency, shopkeeper, and SaaS consultant must show the right tax split on customer invoices so buyers can claim Input Tax Credit (ITC) without return mismatches. When both your registered business address and your customer’s Place of Supply sit inside the same state, divide the total GST rate equally into Central GST (CGST) and State GST (SGST)—for example, an 18% service splits into 9% CGST + 9% SGST. When your client is located in another state or Union Territory, charge the full 18% on a single line as Integrated GST (IGST).',
      '## Export of Services and Zero-Rated Invoices',
      'Freelancers billing foreign clients outside India under a Letter of Undertaking (LUT) generally qualify as zero-rated export of services, allowing 0% GST billing provided foreign inward remittance arrives cleanly and proper LUT references appear on the invoice. Always confirm HSN/SAC classification codes and GST thresholds with a qualified chartered accountant before issuing tax invoices.',
      '## Extracting Taxable Base Value From All-Inclusive Quotes (Reverse GST)',
      'Retailers, coaches, and D2C sellers often quote round all-inclusive MRP prices such as ₹999, ₹1,499, or ₹5,900. Never multiply an inclusive price by 18% directly when filing accounting entries; that calculates tax on top of tax. Instead, divide the gross total by (1 + rate/100): at 18% GST, ₹5,900 / 1.18 = ₹5,000 taxable base value, leaving ₹900 total GST (₹450 CGST + ₹450 SGST, or ₹900 IGST). At 5% GST, divide by 1.05; at 12%, divide by 1.12.',
      '## Should Trade Discounts Come Before or After Adding GST?',
      'Always apply agreed invoice discounts directly on the base taxable price BEFORE calculating GST. Suppose a ₹10,000 web package receives a 10% client discount: the discounted taxable value becomes ₹9,000, and 18% GST applies to ₹9,000 (₹1,620 tax), giving a ₹10,620 final invoice. Applying discounts after tax creates messy reconciliation entries in GSTR-1.',
      '## Monthly Bookkeeping Checklist Using DailyTools Hub',
      'Keep invoice preparation quick and error-free by running our GST Inclusive, GST Exclusive, and Reverse GST modes whenever creating estimates or checking vendor bills. Pair them with the Discount Calculator for pre-tax promotional quotes so taxable amounts, CGST/SGST splits, and rounded totals stay accurate down to the last rupee.',
      'Another practical habit for small businesses and agencies is keeping a clear summary line at the bottom of every invoice showing Total Taxable Value, CGST/SGST or IGST breakdown separately, and Grand Total Rounded in rupees. Suppose an interior consultant inside Karnataka bills a Bengaluru client ₹45,000 exclusive of 18% GST: the invoice lists ₹45,000 taxable service value, ₹4,050 CGST (9%), ₹4,050 SGST (9%), and ₹53,100 grand total. Separating these clearly accelerates client accounting approvals, speeds up B2B payments, and simplifies quarterly GSTR-3B reconciliation with zero formula disputes.',
    ].join('\n\n'),
    relatedTools: ['gst-calculator', 'discount-calculator'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'CGST, SGST, IGST & Reverse GST Invoice Guide | DailyTools Hub',
      description:
        'Complete GST billing guide for freelancers and SMBs covering CGST/SGST vs IGST splits, reverse GST extraction, and pre-tax discounts.',
    },
  },
  {
    title: '2FA, Passkeys, and Strong Passphrases: Complete Account Security Checklist',
    slug: 'two-factor-auth-and-passphrase-security-guide',
    category: 'Security & privacy',
    excerpt:
      'Protect your email, banking, domain registrar, and social accounts using unique high-entropy passwords, Diceware passphrases, authenticator 2FA, and passkeys.',
    body: [
      '## Why Most Account Takeovers Happen Without Hacking Malware',
      'Almost every account compromise starts with credential stuffing—attackers buying leaked email-and-password lists from minor breached websites and testing those exact credentials automatically against high-value targets like Gmail, banking portals, domain registrars, and UPI/payment apps. Even if your password contains symbols and numbers, reusing it across two websites leaves every account vulnerable the moment one smaller site suffers a leak.',
      '## When to Use 16-Character Random Passwords vs Word Passphrases',
      'Use two distinct password strategies so security stays effortless. First, for accounts saved inside a password manager, generate 16-to-20-character random strings mixing uppercase letters, lowercase letters, numbers, and symbols using Strong Password mode. Second, for credentials you must actually type by hand—your laptop login, phone recovery key, Wi-Fi router, or password-manager master key—pick a 4-to-5-word random passphrase like "Cedar-Marble-Rocket-48-Mint". Length beats tricky symbol substitutions every time.',
      '## Upgrading From SMS OTP to Authenticator Apps & Passkeys',
      'SMS one-time codes are much better than nothing, yet remain vulnerable to SIM-swap fraud and roaming delays abroad. Wherever supported, enable time-based One-Time Passwords (TOTP) using an authenticator app (like Google Authenticator, Authy, or Ente Auth) or FIDO2 Passkeys backed by device biometrics (Face ID, fingerprint, or Windows Hello). Store printed or encrypted backup recovery codes safely offline in case your phone is lost.',
      '## Securing Your Primary Email and Phone Number First',
      'Your primary email inbox and mobile SIM act as the master keys to almost every online financial account through "Forgot Password" links. Protect your main email with a dedicated unique password never typed anywhere else, turn on hardware or app-based 2FA, add a SIM PIN / carrier port-out lock if available, and review active logged-in devices quarterly.',
      '## Quick 10-Minute Security Audit Checklist',
      'Open the DailyTools Hub Password Generator in your browser (all passwords generate locally via cryptographic randomness and never touch any server). Generate fresh unique credentials for your top five accounts—email, banking, cloud console, domain registrar, and primary social login—enable authenticator 2FA on each, and export bulk temporary credentials cleanly whenever onboarding teammates or test environments.',
      'Wait before skipping low-priority accounts: hackers frequently break into forgotten forums, shopping stores, or old newsletter accounts first, harvest security questions and phone numbers, and pivot toward banking or email recovery flows. Even if a site offers no 2FA option at all, giving it a unique 16-character random password ensures a breach on that site remains completely isolated. Pair strong unique passwords, app-based 2FA or hardware passkeys, and cautious recovery settings so your digital identity and financial portals stay resilient against automated attacks year-round.',
    ].join('\n\n'),
    relatedTools: ['password-generator', 'word-counter'],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: '2FA, Passkeys & Strong Passphrase Security Guide | DailyTools Hub',
      description:
        'Practical account security checklist covering unique random passwords, memorable passphrases, authenticator 2FA, passkeys, and email defense.',
    },
  },
  {
    title: 'TNPSC, SSC & UPSC Photo and Signature Exact Pixel, DPI and KB Rules',
    slug: 'tnpsc-ssc-upsc-photo-signature-exact-pixel-kb-guide',
    category: 'Image optimization',
    excerpt:
      'Complete reference for TNPSC OTR/Group 1-4, SSC CGL/CHSL/MTS, and UPSC IAS/NDA exact pixel sizes, 10–50 KB limits, white-paper ink signatures, and rejection fixes.',
    body: [
      '## Why Govt Exam Portals Strictly Enforce Both Minimum and Maximum KB Limits',
      'Competitive exam portals such as TNPSC OTR, SSC CGL/CHSL/MTS, UPSC Civil Services, IBPS, and RRB do far more than reject oversized camera pictures. Almost every government application validates three separate checks at once: exact JPG file format, pixel or aspect-ratio bounds (such as 3.5 cm × 4.5 cm or square 400 × 400 px), AND a strict file-size band—rejecting files if they exceed 50 KB OR fall below 20 KB (or below 10 KB for signatures). Understanding how to satisfy both bounds at the same time keeps you from getting stuck hours before a deadline.',
      '## TNPSC Group 1, 2, 4 and One-Time Registration (OTR) Specs',
      'For TNPSC applications, candidate photographs typically follow a portrait 3.5 cm × 4.5 cm ratio—around 275 × 355 pixels at 200 DPI—strictly saved in JPG/JPEG format between 20 KB and 50 KB. The candidate face should occupy roughly 70% to 80% of the frame against a plain white or light background with zero caps, tinted sunglasses, or heavy side shadows. Handwritten signatures must use black or dark blue ballpoint ink on crisp white unruled paper, cropped cleanly horizontally around 280 × 120 px and saved in JPG format between 10 KB and 20 KB. Never photograph a signature under yellow tube lighting without boosting paper whiteness, because grey backgrounds lower contrast and risk blurry downscaling.',
      '## SSC CGL, CHSL, MTS and Constable Photo & Signature Guidelines',
      'Staff Selection Commission (SSC) portals inspect live or uploaded portrait JPGs closely for clarity, straight eyes, and unobstructed ears. Uploaded portraits use the standard 3.5 cm width by 4.5 cm height format (275 × 355 px preset) with 20 KB minimum and 50 KB maximum file weight, while candidate signatures span roughly 4.0 cm width by 2.0 cm height inside 10 KB to 20 KB JPG. Check your exact latest SSC notification if dates or live webcam capture apply for a particular recruitment cycle, and keep both photo and signature crisp without skewed borders.',
      '## UPSC Civil Services (IAS), NDA, and CDS Pixel & Aspect Rules',
      'Unlike TNPSC or SSC, UPSC portals generally insist on square aspect ratios—minimum 350 × 350 px up to 1000 × 1000 px—saved as JPG between 20 KB and 300 KB (using our 400 × 400 px, 20–100 KB UPSC preset puts your photo right inside the cleanest safe zone). Make sure both ears are clearly visible and the filename avoids special characters or spaces if the form validates simple ASCII names like `photo.jpg` and `sign.jpg`.',
      '## Fixing Common Signature Blur and Minimum-KB Rejections',
      'A common hidden trap occurs when scanning a thin signature onto bright white paper: standard compressors produce an ultra-small 5 KB or 7 KB JPG file, causing the portal to throw "File must be at least 10 KB". Manually renaming a `.png` file to `.jpg` is equally risky because server-side validators inspect internal JPEG binary headers. Instead, use our dedicated Exam & Passport 1-Click Presets: they first resize cleanly to exact pixel grids, apply bright white-paper ink contrast for signatures, and lock the final genuine JPG strictly inside the required minimum-to-maximum KB range locally inside your browser.',
    ].join('\n\n'),
    relatedTools: [
      'tnpsc-photo-signature-resizer',
      'ssc-photo-resizer',
      'upsc-photo-resizer',
      '20kb-signature-resizer',
    ],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'TNPSC, SSC & UPSC Photo Signature Size Rules (Pixels & KB) | DailyTools Hub',
      description:
        'Exact pixel dimensions, cm/mm ratios, DPI, and 10–50 KB JPG limits for TNPSC, SSC CGL/CHSL, and UPSC exams with 1-click resizing.',
    },
  },
  {
    title: 'Passport, PAN Card & Visa Photo Exact Pixels, mm Dimensions and KB Limits',
    slug: 'passport-pan-card-visa-photo-pixel-requirements-guide',
    category: 'Image optimization',
    excerpt:
      'Exact 35×45 mm Passport Seva, 213×213 px NSDL/UTIITSL PAN Card, and 600×600 px US Visa DS-160 dimensions, DPI math, background checks, and KB formatting.',
    body: [
      '## Understanding Millimeters, Centimeters, DPI and Pixel Math',
      'Government ID portals frequently publish physical studio sizes—such as `35 mm × 45 mm` for an Indian Passport or `3.5 cm × 2.5 cm` for an NSDL PAN Card—rather than pixels. Converting millimeters cleanly into pixels depends on DPI (Dots Per Inch, where 1 inch = 25.4 mm). At print-grade 300 DPI, 35 mm × 45 mm translates directly into `(35 / 25.4) × 300 = 413 px` wide by `(45 / 25.4) × 300 = 531 px` tall. Knowing this conversion guarantees your uploaded file never gets stretched, squashed, or cropped awkwardly around your forehead and shoulders.',
      '## India Passport Seva Photo Rules (35 × 45 mm / 413 × 531 px)',
      'Indian passport and PCC applications follow the standard 35 mm × 45 mm vertical rectangle (`413 × 531 px` @ 300 DPI, or minimum `630 × 810 px` when higher resolution is requested) against a pure plain white background. Your face must face straight toward the camera with a neutral expression, closed mouth, both eyes wide open, and zero eyeglasses glare or studio shadows behind the head. Keeping the final JPG comfortably between 20 KB and 50 KB ensures smooth upload on Passport Seva portals as well as state police and scholarship forms.',
      '## NSDL & UTIITSL PAN Card Photo & Signature Specifications',
      'Online PAN Card forms (new applications or corrections via Protean NSDL and UTIITSL) follow distinct rules: NSDL traditionally uses `3.5 cm × 2.5 cm` (`213 × 213 px` square at 300 DPI on UTIITSL / matching studio crops) in 24-bit color JPG under 50 KB (our 15–30 KB preset guarantees easy acceptance), plus a `2 cm × 4.5 cm` signature in black ink on white paper kept under 50 KB–60 KB in JPG format. Scanned supporting documents such as Aadhaar or birth certificates are typically submitted separately in PDF.',
      '## US Visa DS-160 & International Travel Photo Guidelines',
      'For United States tourist, student (F1), or work (H1B) visa DS-160 forms, the US Department of State requires a **1:1 exact square portrait** ranging from minimum `600 × 600 px` up to `1200 × 1200 px` in sRGB JPEG format, strictly **240 KB or smaller**, and minimum 20 KB for clear facial detail. Glasses have been prohibited since late 2016 even for medical reasons, and head height from chin bottom to hair crown must span roughly 50% to 69% of total vertical height—meaning you should leave clear white margin above the head when framing your shot.',
      '## Fast Browser Workflow Without Sharing Private ID Photos Online',
      'ID photos and signature scans contain sensitive biometric and personal identity data that should not sit on unknown third-party compression servers. Before visiting a studio or rushing through an application portal, crop your smartphone selfie evenly against a well-lit white wall during daylight, select the exact preset in our **Passport Photo Resizer**, **PAN Card Photo Resizer**, or **US Visa DS-160 Resizer**, and verify the 100% zoomed preview locally in your browser before downloading your ready-to-upload JPG. Keeping a clean copy saved alongside your scanned Aadhaar PDF avoids last-minute application timeouts and studio retakes.',
    ].join('\n\n'),
    relatedTools: [
      'passport-photo-resizer',
      'pan-card-photo-resizer',
      'us-visa-photo-resizer',
      'exam-and-passport-photo-resizer',
    ],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Passport, PAN Card & US Visa Photo Size Guide (Pixels, mm, KB) | DailyTools Hub',
      description:
        'Exact 35×45 mm Passport, 213×213 px PAN Card, and 600×600 px US DS-160 Visa pixel, DPI, and KB specs with private local resizing.',
    },
  },
  {
    title: 'Square Feet, Cent, Ground & Acre Land Conversion Guide (India Real Estate Math)',
    slug: 'sqft-to-cent-ground-acre-conversion-guide',
    category: 'Conversions & travel',
    excerpt:
      'Learn exact Indian plot conversions: 1 Cent = 435.6 sq ft, 1 Ground = 2,400 sq ft, 1 Acre = 100 Cents, and worked examples for Tamil Nadu & South India property deals.',
    body: [
      '## Why Indian Real Estate Uses Both Imperial and Regional Land Units',
      'Property listings across India switch constantly between square feet (sq ft), cents, grounds, acres, square yards (gaj), and square meters (patta / chitta records). While apartment builders quote carpet and super built-up areas in square feet, residential plots across Tamil Nadu, Kerala, Andhra Pradesh, and parts of Karnataka are traditionally bought and sold in cents, grounds, and acres. Checking exact conversion factors prevents costly misunderstandings when verifying patta schedules, EC documents, or price-per-sq-ft quotes.',
      '## Converting Square Feet to Cent (1 Cent = 435.6 Sq Ft)',
      'A single cent equals exactly one-hundredth of an acre (`1 acre = 100 cents = 43,560 square feet`), making **1 Cent = 435.6 square feet** (approximately 40.47 square meters). To convert any plot area from square feet into cents, divide by 435.6. For example, a standard 30 × 40 ft urban house plot covers 1,200 sq ft: dividing 1,200 by 435.6 equals 2.755 Cents. Conversely, a 5-cent suburban plot multiplies directly as `5 × 435.6 = 2,178 square feet`. Notice how rounding 435.6 lazily to "435" creates a drift across large layouts—always keep exact decimals until the final agreement summary.',
      '## Chennai & Tamil Nadu Ground Measurement (1 Ground = 2,400 Sq Ft)',
      'In Chennai and older Tamil Nadu municipal records, plots are frequently expressed in Grounds. One standard **Ground measures 2,400 square feet** (for instance, a 40 × 60 ft or 60 × 40 ft plot, equal to roughly 222.97 square meters). Dividing 2,400 by 435.6 tells us **1 Ground = 5.5096 Cents** (about 5.51 Cents). Half a ground equals 1,200 sq ft (2.755 Cents), and 1.5 Grounds equals 3,600 sq ft. Having Sq.Ft ↔ Ground and Acre ↔ Cent conversions handy makes comparing older patta deeds against modern developer brochures instant.',
      '## Comparing Price Per Cent vs Price Per Square Foot Before Signing',
      'Sellers sometimes quote ₹4,50,000 per cent on one street while a neighboring layout quotes ₹1,100 per square foot. Which plot costs less? Convert the per-cent price into per-square-foot by dividing ₹4,50,000 by 435.6, which equals ₹1,033 per sq ft—saving ₹67 per sq ft (over ₹1,45,000 on a 5-cent plot). Converting every quote into a single uniform unit—sq ft or cents—keeps multi-layout comparisons completely transparent.',
      '## Instant Verification Workflow Using DailyTools Hub',
      'Before paying token advance or drafting a sale agreement, cross-check survey numbers across all units—square feet, cents, grounds, acres, square yards, and square meters—using our dedicated **Square Feet to Cent Converter**, **Cent to Square Feet Converter**, **Acre to Cent Converter**, and **Square Feet to Ground Converter**. Bookmarking these converters gives brokers, buyers, and civil engineers fast exact measurements on site visits.',
    ].join('\n\n'),
    relatedTools: [
      'sqft-to-cent-converter',
      'cent-to-sqft-converter',
      'acre-to-cent-converter',
      'sqft-to-ground-converter',
    ],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Square Feet, Cent, Ground & Acre Land Conversion Guide | DailyTools Hub',
      description:
        'Exact Indian property conversion guide: 1 Cent = 435.6 sq ft, 1 Ground = 2,400 sq ft, 1 Acre = 100 Cents with price-per-sqft checks.',
    },
  },
  {
    title: 'How to Create Free UPI Payment QR (GPay, PhonePe, Paytm) & WhatsApp Store QR',
    slug: 'upi-payment-whatsapp-qr-code-business-guide',
    category: 'Design & sharing',
    excerpt:
      'Generate custom GPay, PhonePe & Paytm UPI payment QR codes with optional fixed rupee amounts and logos, plus click-to-chat WhatsApp business QRs for shops.',
    body: [
      '## Why Shops, Freelancers, and Clinics Need Custom UPI & WhatsApp QRs',
      'Printed counter QR standees and digital invoice QRs let customers pay or message you in under five seconds without typing long phone numbers or bank details. Creating your own high-resolution **UPI Payment QR** or **WhatsApp Chat QR** directly gives you complete control over fixed vs flexible payment amounts, crisp vector SVG printing for large banners, and optional center logo branding—with zero monthly subscription fees.',
      '## How Standard India UPI QR Codes (`upi://pay`) Work Across Apps',
      'Every major Indian payment app—Google Pay, PhonePe, Paytm, BHIM, Amazon Pay, and bank apps—recognizes NPCI’s unified `upi://pay` URI format. Simply entering your UPI ID (`pa`), payee/shop name (`pn`), and optional amount (`am`) builds a universal scannable QR code. Leave the **Amount** field blank for open counter standees where shoppers enter any bill total themselves; fill in an exact amount (such as ₹499 consultation fee or ₹250 booking advance) when embedding QRs inside PDF invoices, event posters, or coaching fee receipts so customers cannot mistype the figure.',
      '## Boosting Inquiries With Click-to-Chat WhatsApp QR Codes (`wa.me`)',
      'Instead of forcing potential buyers to save your mobile number into their phonebook just to ask a price on WhatsApp, a **WhatsApp QR code** opens the chat screen immediately upon scanning. Adding a clean pre-filled greeting—like *"Hi, I scanned your catalog QR and want details"*—makes it effortless for customers on flyers, product packaging boxes, hotel room menus, and YouTube videos to message your sales desk right away.',
      '## Adding Your Store Logo and Avoiding Scan Failures on Counter Standees',
      'When branding a payment or WhatsApp QR with your shop logo, always select **High (H — 30%)** error correction (our generator upgrades to H automatically when a logo is uploaded), keep dark foreground modules against a pure bright white background, and preserve a margin quiet zone of at least 2 to 4 modules around the edges. Export SVG or 1024 px PNG before printing acrylic table tents, visiting cards, or laminated shop stickers.',
      '## Security Tips Before Printing Any Payment QR',
      'Before printing 50 copies for shop counters or receipts, test-scan your generated QR with at least two separate apps (such as Google Pay and PhonePe) to confirm the exact verified payee name matches your account on the confirmation screen. Because our **UPI QR Code Generator** and **WhatsApp QR Code Generator** run 100% locally in your browser, your UPI ID, customer numbers, and logos never travel across external third-party servers.',
    ].join('\n\n'),
    relatedTools: [
      'upi-qr-code-generator',
      'whatsapp-qr-code-generator',
      'qr-code-generator',
      'contact-qr-code-generator',
    ],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Free UPI Payment QR (GPay/PhonePe) & WhatsApp QR Guide | DailyTools Hub',
      description:
        'Create custom GPay, PhonePe, Paytm UPI payment QRs with fixed amounts and center logos plus WhatsApp click-to-chat store QR codes.',
    },
  },
  {
    title: 'Gold & Jewellery 3% GST Explained: Making Charges, Wastage & Hallmarking Bill Check',
    slug: 'gold-jewellery-gst-making-charges-guide',
    category: 'Business & tax',
    excerpt:
      'Learn how jewellery stores calculate 3% GST (1.5% CGST + 1.5% SGST) on 22K gold value plus making/wastage charges, old gold exchange rules, and bill verification.',
    body: [
      '## How Gold & Jewellery 3% GST Is Structured in India',
      'Unlike everyday services billed at 18% GST, gold bullion, coins, bars, and gold or silver jewellery in India fall under a special **3% GST slab**. On intra-state retail purchases inside your own state, the 3% tax splits evenly into **1.5% CGST + 1.5% SGST** on your invoice; on interstate shipping across state borders, it appears as **3% IGST**. Knowing exact 3% GST math lets you double-check wedding and festival jewellery bills in seconds.',
      '## Does 3% GST Apply on Making Charges and Wastage (VA)?',
      'A common buyer question is whether making charges attract 5% GST or 3% GST. When buying finished jewellery from a showroom (where gold plus crafting craftsmanship are sold together as a composite supply), the entire bill—**Gold Weight × Today Rate + Making Charges / Value Addition (Wastage)**—is taxed uniformly at **3% GST**. Only standalone job-work services (if you hand over your own old gold bar exclusively for crafting without buying new metal) carry a separate job-work GST rate.',
      '## Worked Jewellery Invoice Example (10 Grams 22K Gold)',
      'Suppose 10 grams of 22K hallmarked gold is quoted at ₹7,200 per gram (`₹72,000` gold value), plus 12% making charges (`₹8,640`). First add metal value plus making charges (`₹72,000 + ₹8,640 = ₹80,640` total taxable value). Next apply 3% GST (`₹80,640 × 0.03 = ₹2,419.20`), split equally as ₹1,209.60 CGST (1.5%) and ₹1,209.60 SGST (1.5%). Your verified final payable bill equals **₹83,059.20**. Notice that 3% applies AFTER adding making charges, not before.',
      '## Reverse-Checking All-Inclusive Coin & Bar Quotes',
      'Online bullion sellers or festive offers often display round all-inclusive prices such as `₹15,450` or `₹25,750`. To find the true pre-tax metal value inside a 3%-inclusive price, apply reverse GST division: divide by `1.03`. For ₹15,450 including 3% GST, `₹15,450 / 1.03 = ₹15,000` taxable value plus ₹450 total GST (`₹225 CGST + ₹225 SGST`). Never subtract 3% directly from the gross total.',
      '## Quick Showroom Verification Checklist Using DailyTools Hub',
      'Before clearing payment at any jewellery counter, check four lines on the estimate slip: exact HUID hallmarking and net gold weight (subtracting stone weight where applicable), making/wastage percentage, pre-tax subtotal, and **3% GST (`1.5% CGST + 1.5% SGST`)**. Open our **Gold 3% GST Calculator** or **Reverse GST** mode right on your phone at the billing counter to verify every rupee transparently.',
    ].join('\n\n'),
    relatedTools: [
      'gold-gst-calculator',
      'gst-calculator',
      'reverse-gst-calculator',
      'discount-calculator',
    ],
    status: 'published',
    publishedAt: new Date(),
    seo: {
      title: 'Gold & Jewellery 3% GST Bill & Making Charges Guide | DailyTools Hub',
      description:
        'Verify gold showroom bills easily: understand 3% GST (1.5% CGST + 1.5% SGST) on 22K gold value, making charges, wastage, and reverse GST.',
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
  console.log('Seeded 6 categories, 15 tools, and 18 starter articles.');
} finally {
  await mongoose.disconnect();
}
