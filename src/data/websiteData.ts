import { IMAGES } from './portfolioData';

export interface ServiceItem {
  id: string;
  category: 'analytics' | 'design';
  title: string;
  shortDesc: string;
  detailIntro: string;
  deliverables: string[];
  idealFor: string;
  iconName: string;
}

export const ANALYTICS_SERVICES: ServiceItem[] = [
  {
    id: 'excel-analysis',
    category: 'analytics',
    title: 'Excel Data Analysis',
    shortDesc: 'Formulas, pivot tables, lookups, and clean summary sheets for daily business decisions.',
    detailIntro:
      'Turn cluttered spreadsheets into organized workbooks with reliable calculations, automated summaries, and printable overview tabs.',
    deliverables: ['Cleaned Excel workbook', 'Dynamic Pivot Table summary', 'Key KPI snapshot sheet'],
    idealFor: 'Retail shops, wholesalers, coaching institutes & SMEs',
    iconName: 'FileSpreadsheet',
  },
  {
    id: 'google-sheets',
    category: 'analytics',
    title: 'Google Sheets',
    shortDesc: 'Collaborative cloud trackers and live automated reporting templates shareable across teams.',
    detailIntro:
      'Build shared online tracking sheets with dropdown validation, clean conditional highlights, and real-time summary charts.',
    deliverables: ['Shareable Google Sheet', 'Data entry validation rules', 'Automated monthly roll-up'],
    idealFor: 'Small teams managing leads, orders, or attendance remotely',
    iconName: 'Table2',
  },
  {
    id: 'data-cleaning',
    category: 'analytics',
    title: 'Data Cleaning',
    shortDesc: 'Remove duplicate rows, standardize date/text formats, and reconcile missing entries.',
    detailIntro:
      'Accurate analysis starts with dependable data. Every messy sheet is audited, standardized, and structured before building charts.',
    deliverables: ['Deduplicated master dataset', 'Standardized columns & formats', 'Data audit notes'],
    idealFor: 'Businesses merging billing logs, customer lists, or stock files',
    iconName: 'Filter',
  },
  {
    id: 'sales-analysis',
    category: 'analytics',
    title: 'Sales Analysis',
    shortDesc: 'Product-wise revenue tracking, seasonal trends, and top/slow-moving item comparisons.',
    detailIntro:
      'Understand which products bring revenue versus unit volume, spot peak months early, and focus inventory budgets accurately.',
    deliverables: ['SKU performance table', 'Quarterly & monthly sales charts', 'Actionable sales summary'],
    idealFor: 'Electronics stores, clothing shops, distributors & online sellers',
    iconName: 'TrendingUp',
  },
  {
    id: 'customer-analysis',
    category: 'analytics',
    title: 'Customer Analysis',
    shortDesc: 'Segment buyers, measure repeat vs new rates, and uncover purchase frequency patterns.',
    detailIntro:
      'Group customers into loyal regulars, growing buyers, and idle accounts so promotions reach the right audience at the right time.',
    deliverables: ['New vs returning breakdown', 'Customer segment summary', 'Retention & offer insights'],
    idealFor: 'Subscription gyms, restaurants, salons & repeat retail brands',
    iconName: 'Users',
  },
  {
    id: 'data-visualization',
    category: 'analytics',
    title: 'Data Visualization',
    shortDesc: 'Readable bar, column, pie, and trend charts built with clear units and accurate scales.',
    detailIntro:
      'Replace walls of raw spreadsheet numbers with clean charts that owners, managers, and clients can read in seconds.',
    deliverables: ['Custom styled chart pack', 'High-res PNG & PDF exports', 'Annotation highlights'],
    idealFor: 'Presentations, investor decks, reports & social media posts',
    iconName: 'PieChart',
  },
  {
    id: 'business-reports',
    category: 'analytics',
    title: 'Business Reports',
    shortDesc: 'Monthly revenue, expense, and estimated profit summaries formatted as polished PDFs.',
    detailIntro:
      'Combine reconciled P&L numbers with concise visual tables and practical recommendations formatted for executive review.',
    deliverables: ['Branded PDF report', 'Revenue & expense tables', 'Written insights & next steps'],
    idealFor: 'Founders & local business owners reviewing monthly health',
    iconName: 'FileBarChart2',
  },
  {
    id: 'dashboard-dev',
    category: 'analytics',
    title: 'Dashboard Development',
    shortDesc: 'Single-screen executive KPI views designed to track core metrics at a glance.',
    detailIntro:
      'Consolidate sales, expenses, product share, and customer trends into one clean, structured dashboard view.',
    deliverables: ['Interactive KPI dashboard layout', 'Excel / Sheets linked visuals', 'Usage guide for updates'],
    idealFor: 'Growing businesses wanting fast weekly performance check-ins',
    iconName: 'LayoutDashboard',
  },
];

export const DESIGN_SERVICES: ServiceItem[] = [
  {
    id: 'instagram-post',
    category: 'design',
    title: 'Instagram Post Design',
    shortDesc: 'Clean square and portrait feed posts structured for strong mobile readability.',
    detailIntro:
      'Consistent typography, balanced imagery, and brand-matched color systems that make your business feed look organized and trustworthy.',
    deliverables: ['1080×1080 or 1080×1350 PNGs', 'Brand-aligned layout grid', 'Caption-ready visual hierarchy'],
    idealFor: 'Cafés, boutiques, gyms, coaches & local service brands',
    iconName: 'Instagram',
  },
  {
    id: 'social-graphics',
    category: 'design',
    title: 'Social Media Graphics',
    shortDesc: 'Cohesive post packs, carousels, and story templates across digital platforms.',
    detailIntro:
      'Coordinated visual assets tailored for Instagram, Facebook, LinkedIn, and WhatsApp Business broadcasts.',
    deliverables: ['Multi-platform sized exports', 'Carousel slide decks', 'Reusable story frame layouts'],
    idealFor: 'Businesses building consistent weekly digital presence',
    iconName: 'Share2',
  },
  {
    id: 'ad-posters',
    category: 'design',
    title: 'Business Advertisement Posters',
    shortDesc: 'High-impact discount, launch, and festival offer posters for print and online ads.',
    detailIntro:
      'Clear offer hierarchy engineered so viewers instantly grasp the deal, price, timing, and call to action.',
    deliverables: ['Digital ad PNG / JPG', 'Print-ready PDF layout', 'Variant sizing if needed'],
    idealFor: 'Seasonal sales, store openings & community workshops',
    iconName: 'Megaphone',
  },
  {
    id: 'youtube-thumbnails',
    category: 'design',
    title: 'YouTube Thumbnails',
    shortDesc: 'High-contrast 16:9 thumbnails crafted to stay legible even on small mobile screens.',
    detailIntro:
      'Focused focal subjects paired with crisp bold typography designed to communicate the video topic at a glance.',
    deliverables: ['1280×720 high-contrast PNG', 'Clean subject-background separation', 'Consistent series styling'],
    idealFor: 'Educators, coaching channels, reviewers & creators',
    iconName: 'Youtube',
  },
  {
    id: 'product-catalogue',
    category: 'design',
    title: 'Product Catalogue',
    shortDesc: 'Multi-page digital lookbooks and structured product price lists for easy sharing.',
    detailIntro:
      'Showcase collections with clean spacing, consistent product framing, codes, sizes, and transparent pricing.',
    deliverables: ['PDF digital catalogue', 'WhatsApp-friendly compressed copy', 'Structured cover & index'],
    idealFor: 'Clothing stores, wholesalers, furniture & gift shops',
    iconName: 'BookOpen',
  },
  {
    id: 'restaurant-menu',
    category: 'design',
    title: 'Restaurant Menu',
    shortDesc: 'Appetizing print dining menus and QR-ready digital menus with clear sectioning.',
    detailIntro:
      'Organize starters, mains, combos, and beverages with inviting photography and readable price alignment.',
    deliverables: ['Print-ready menu PDF', 'Phone-friendly QR menu copy', 'Combo offer insert card'],
    idealFor: 'Restaurants, cafés, cloud kitchens & bakeries',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'promo-banners',
    category: 'design',
    title: 'Promotional Banners',
    shortDesc: 'Wide-format banners for storefronts, websites, event backdrops, and headers.',
    detailIntro:
      'Clean horizontal layouts balanced for viewing distance with sharp logos, bold headlines, and zero visual noise.',
    deliverables: ['Print / web resolution banner', 'Color-matched to brand identity', 'Clear safe margins'],
    idealFor: 'Events, coaching enrollments, gym campaigns & retail fronts',
    iconName: 'Flag',
  },
  {
    id: 'creative-branding',
    category: 'design',
    title: 'Creative Branding',
    shortDesc: 'Primary logos, color palettes, typography pairings, and clean brand guidelines.',
    detailIntro:
      'Build a trustworthy corporate identity from day one with a simple, repeatable visual system across all materials.',
    deliverables: ['Logo mark + horizontal lockup', 'Color palette (HEX/RGB)', 'Typography & usage guide'],
    idealFor: 'New ventures, startups & local businesses rebranding',
    iconName: 'Layers',
  },
];

export interface SkillItem {
  name: string;
  stage: 'Working Tool' | 'Currently Learning';
  note: string;
}

export const ANALYTICS_SKILLS: SkillItem[] = [
  { name: 'Microsoft Excel', stage: 'Working Tool', note: 'Formulas, pivot tables, lookups & structured reports' },
  { name: 'Google Sheets', stage: 'Working Tool', note: 'Cloud trackers, validation & live summary sheets' },
  { name: 'Data Visualization', stage: 'Working Tool', note: 'Bar, column, line, pie & KPI dashboard design' },
  { name: 'Python', stage: 'Currently Learning', note: 'Foundational scripting & automation practice' },
  { name: 'Pandas', stage: 'Currently Learning', note: 'DataFrame filtering, grouping & summary stats' },
  { name: 'SQL', stage: 'Currently Learning', note: 'SELECT, WHERE, GROUP BY & JOIN fundamentals' },
];

export const DESIGN_SKILLS: SkillItem[] = [
  { name: 'Canva', stage: 'Working Tool', note: 'Brand kits, templates, carousels & print layouts' },
  { name: 'Social Media Design', stage: 'Working Tool', note: 'Instagram posts, stories & promo packs' },
  { name: 'Typography', stage: 'Working Tool', note: 'Clean font pairing & readable headline hierarchy' },
  { name: 'Colour Composition', stage: 'Working Tool', note: 'Contrast balance & cohesive corporate palettes' },
  { name: 'Poster Design', stage: 'Working Tool', note: 'Event, sale, gym & restaurant promotional posters' },
  { name: 'Branding', stage: 'Working Tool', note: 'Simple logos, visual guidelines & identity decks' },
];

export interface AnalyticsProjectCard {
  id: 'retail' | 'customer' | 'performance';
  number: string;
  title: string;
  shortDesc: string;
  highlights: string[];
  tools: string[];
  image: string;
  metricLabel: string;
  metricValue: string;
}

export const ANALYTICS_PROJECTS: AnalyticsProjectCard[] = [
  {
    id: 'retail',
    number: 'Project 01',
    title: 'Retail Sales Analysis',
    shortDesc:
      'Analyze sample sales across 6 retail SKUs to separate high-revenue items from high-volume products and track quarterly growth.',
    highlights: ['Sales Dashboard', 'Revenue Analysis', 'Product Performance', 'Monthly & Quarterly Trends', 'Business Insights'],
    tools: ['Excel', 'Pivot Tables', 'Data Visualization'],
    image: IMAGES.aboutStudio,
    metricLabel: 'Sample Revenue',
    metricValue: '₹59.62 L',
  },
  {
    id: 'customer',
    number: 'Project 02',
    title: 'Customer Analytics',
    shortDesc:
      'Examine a fictional 1,200-customer sample cohort to understand repeat buying, segmentation, order frequency, and category demand.',
    highlights: ['Customer Segmentation', 'Purchase Behaviour', 'Customer Trends', 'Customer Insights'],
    tools: ['Google Sheets', 'Data Cleaning', 'Charts'],
    image: IMAGES.coverAbstract,
    metricLabel: 'Returning Buyers',
    metricValue: '62.0%',
  },
  {
    id: 'performance',
    number: 'Project 03',
    title: 'Business Performance Report',
    shortDesc:
      'Annual illustrative P&L connecting monthly revenue, operating expenses, estimated profit, margin progression, and action steps.',
    highlights: ['Revenue & Expenses', 'Estimated Profit', 'Monthly Comparison', 'Business Recommendations'],
    tools: ['Excel', 'Google Sheets', 'PDF Reporting'],
    image: IMAGES.aboutStudio,
    metricLabel: 'Sample Margin',
    metricValue: '34.5%',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Restaurant Designs'
  | 'Clothing & Retail Designs'
  | 'Gym & Fitness Designs'
  | 'Social Media Posts'
  | 'Promotional Posters'
  | 'Business Advertisements';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Restaurant Designs',
  'Clothing & Retail Designs',
  'Gym & Fitness Designs',
  'Social Media Posts',
  'Promotional Posters',
  'Business Advertisements',
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  format: string;
  summary: string;
  image?: string;
  variant:
    | 'restaurant-platter'
    | 'restaurant-burger'
    | 'restaurant-menu'
    | 'fashion-lookbook'
    | 'fashion-sale'
    | 'gym-membership'
    | 'gym-pricing'
    | 'social-analytics'
    | 'social-festival';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'res-1',
    title: "Chef's Saffron Platter",
    category: 'Restaurant Designs',
    format: 'Promotional Poster · 4:5',
    summary: 'Warm gourmet photography paired with bold price hierarchy for weekend dine-in and delivery promotions.',
    image: IMAGES.restaurantHero,
    variant: 'restaurant-platter',
  },
  {
    id: 'res-2',
    title: 'Smash & Sip Combo Deal',
    category: 'Promotional Posters',
    format: 'Offer Creative · 3:4',
    summary: 'High-contrast lunch combo poster highlighting a 20% discount and clear bundle pricing.',
    image: IMAGES.restaurantBurger,
    variant: 'restaurant-burger',
  },
  {
    id: 'fash-1',
    title: 'Navy Linen Collection',
    category: 'Clothing & Retail Designs',
    format: 'Lookbook Cover · 3:4',
    summary: 'Minimalist editorial retail campaign layout designed for seasonal clothing launches and digital catalogues.',
    image: IMAGES.fashionLookbook,
    variant: 'fashion-lookbook',
  },
  {
    id: 'gym-1',
    title: 'Train Consistent Campaign',
    category: 'Gym & Fitness Designs',
    format: 'Membership Poster · 3:4',
    summary: 'Bold dark athletic poster with cool blue rim lighting driving quarterly gym memberships and trial passes.',
    image: IMAGES.gymHero,
    variant: 'gym-membership',
  },
  {
    id: 'fash-2',
    title: 'End-of-Season 40% Off',
    category: 'Business Advertisements',
    format: 'Sale Ad Graphic · 1:1',
    summary: 'High-impact typographic sale announcement designed for Instagram feeds, store fronts, and WhatsApp.',
    variant: 'fashion-sale',
  },
  {
    id: 'soc-1',
    title: '3 Weekly Retail Numbers',
    category: 'Social Media Posts',
    format: 'Instagram Educational · 1:1',
    summary: 'Clean educational carousel cover turning practical analytics advice into shareable brand content.',
    variant: 'social-analytics',
  },
  {
    id: 'res-3',
    title: 'Evening Bistro Menu Card',
    category: 'Restaurant Designs',
    format: 'Digital & Print Menu · A4',
    summary: 'Structured dark-navy dining menu card with crisp item spacing and aligned tabular pricing.',
    variant: 'restaurant-menu',
  },
  {
    id: 'gym-2',
    title: 'Studio Membership Tiers',
    category: 'Gym & Fitness Designs',
    format: 'Pricing Standee · 4:3',
    summary: 'Clear side-by-side comparison graphic for monthly, quarterly, and annual fitness memberships.',
    variant: 'gym-pricing',
  },
  {
    id: 'soc-2',
    title: 'Festive Growth Greeting',
    category: 'Social Media Posts',
    format: 'Festival Post · 1:1',
    summary: 'Clean corporate greeting template adaptable to any local business logo and seasonal message.',
    variant: 'social-festival',
  },
];

export interface CaseStudyItem {
  num: string;
  title: string;
  discipline: string;
  objective: string;
  challenge: string;
  approach: string;
  tools: string;
  deliverables: string;
  value: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    num: '01',
    title: 'Retail Sales Analysis',
    discipline: 'Data Analytics · Sample Scenario',
    objective: 'Identify which product categories drive total revenue versus high unit volume across a full sample year.',
    challenge: 'Daily billing logs were scattered across separate sheets with no monthly summary or product comparison.',
    approach: 'Remove duplicate records, standardize SKU labels, aggregate quarterly totals, and plot revenue share charts.',
    tools: 'Microsoft Excel, Pivot Tables, Bar & Pie Charts',
    deliverables: '1-page Sales Dashboard PDF + Cleaned Summary Workbook',
    value: 'Clearer inventory restocking decisions and early visibility into Q4 demand spikes.',
  },
  {
    num: '02',
    title: 'Restaurant Promotional Design',
    discipline: 'Graphic Design · Sample Scenario',
    objective: 'Create cohesive weekend combo posters and a readable menu layout to elevate digital presentation.',
    challenge: 'Quickly edited phone flyers lacked visual hierarchy, consistent pricing placement, and appetizing framing.',
    approach: 'Select strong food photography, apply disciplined typography, structure pricing cleanly, and adapt for IG & print.',
    tools: 'Canva, Layout Systems, Typography & Color Balance',
    deliverables: 'Menu Card Layout, 2 Promo Posters & IG Story Creative',
    value: 'Stronger first impression across Instagram and WhatsApp with faster offer comprehension.',
  },
  {
    num: '03',
    title: 'Business Performance Reporting',
    discipline: 'Analytics + Design · Sample Scenario',
    objective: 'Translate monthly income and expense entries into an owner-friendly annual financial summary.',
    challenge: 'Revenue inflow was tracked loosely without separating operating expenses or estimating net profit margin.',
    approach: 'Organize 12-month P&L data, verify channel and expense totals, calculate net margin, and design a crisp report.',
    tools: 'Google Sheets, Excel, PDF Report Design',
    deliverables: 'Annual Performance PDF with KPI Summary & Action Points',
    value: 'Immediate visibility into COGS weight (58%) and month-by-month profit growth.',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Understand Requirements',
    desc: 'Discuss your business goal, target audience, preferred format, and delivery timeline.',
  },
  {
    step: '02',
    title: 'Project Planning',
    desc: 'Outline the KPI structure or design concept, scope, milestones, and final deliverables.',
  },
  {
    step: '03',
    title: 'Data Collection or Design Research',
    desc: 'Gather raw spreadsheets, product details, brand logos, copy, and visual references.',
  },
  {
    step: '04',
    title: 'Analysis or Creative Development',
    desc: 'Clean and analyze datasets or craft modern layouts with consistent typography and color.',
  },
  {
    step: '05',
    title: 'Review and Improvements',
    desc: 'Cross-check calculations, polish visual alignment, and refine based on your feedback.',
  },
  {
    step: '06',
    title: 'Final Delivery',
    desc: 'Deliver clean PDF, PNG, Excel, or shareable digital files ready for immediate business use.',
  },
];
