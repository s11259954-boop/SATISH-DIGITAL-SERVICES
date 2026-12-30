export const BRAND = {
  name: 'SATISH DIGITAL SERVICES',
  shortName: 'Satish Digital',
  owner: 'Satish Kumar Yadav',
  category: 'Data Analytics & Creative Graphic Design',
  tagline: 'Turning Data Into Insights. Turning Ideas Into Designs.',
  mission:
    'To help businesses understand their data, improve their digital presence and communicate their ideas through professional design and meaningful analytics.',
  colors: {
    navy: '#101D38',
    royal: '#2563EB',
    sky: '#60A5FA',
    white: '#FFFFFF',
    light: '#F3F6FA',
    charcoal: '#202938',
    muted: '#556275',
    border: '#DDE4EE',
  },
};

export const IMAGES = {
  coverAbstract: '/src/assets/images/cover_data_abstract_1798613672894.jpg',
  aboutStudio: '/src/assets/images/about_analytics_studio_1798613672792.jpg',
  restaurantHero: '/src/assets/images/restaurant_food_hero_1798613674980.jpg',
  restaurantBurger: '/src/assets/images/restaurant_burger_drink_1798613674286.jpg',
  fashionLookbook: '/src/assets/images/fashion_retail_lookbook_1798613674605.jpg',
  gymHero: '/src/assets/images/gym_fitness_hero_1798613676728.jpg',
};

export interface ContactInfo {
  email: string;
  instagram: string;
  whatsapp: string;
  portfolio: string;
  location: string;
}

export const DEFAULT_CONTACT: ContactInfo = {
  email: '[YOUR EMAIL]',
  instagram: '[YOUR INSTAGRAM]',
  whatsapp: '[YOUR BUSINESS CONTACT]',
  portfolio: '[YOUR PORTFOLIO LINK]',
  location: '[YOUR CITY, INDIA]',
};

export interface SlideMeta {
  number: number;
  title: string;
  section: string;
  subtitle: string;
}

export const SLIDE_META: SlideMeta[] = [
  { number: 1, title: 'Cover', section: 'Introduction', subtitle: 'Brand Title & Positioning' },
  { number: 2, title: 'About Us', section: 'Introduction', subtitle: 'Brand Vision & Focus Areas' },
  { number: 3, title: 'Our Services', section: 'Capabilities', subtitle: 'Data Analytics & Graphic Design' },
  { number: 4, title: 'Brand Identity', section: 'Capabilities', subtitle: 'Logo, Palette & Typography' },
  { number: 5, title: 'Analytics Capabilities', section: 'Capabilities', subtitle: 'Tools & Skill Transparency' },
  { number: 6, title: 'Design Capabilities', section: 'Capabilities', subtitle: 'Creative Format Portfolio' },
  { number: 7, title: 'Retail Sales Dashboard', section: 'Analytics Projects', subtitle: 'Project 01 · Sample Data' },
  { number: 8, title: 'Customer Behaviour', section: 'Analytics Projects', subtitle: 'Project 02 · Sample Data' },
  { number: 9, title: 'Business Performance', section: 'Analytics Projects', subtitle: 'Project 03 · Sample Report' },
  { number: 10, title: 'Restaurant & Food', section: 'Design Showcase', subtitle: 'Menus & Promotional Posters' },
  { number: 11, title: 'Fashion & Retail', section: 'Design Showcase', subtitle: 'Lookbooks & Sale Campaigns' },
  { number: 12, title: 'Gym & Fitness', section: 'Design Showcase', subtitle: 'Membership & Event Creatives' },
  { number: 13, title: 'Social Media Collection', section: 'Design Showcase', subtitle: 'Posts, Stories & Promos' },
  { number: 14, title: 'Data Infographics', section: 'Analytics + Design', subtitle: 'Visual Business Storytelling' },
  { number: 15, title: 'Case Studies', section: 'Methodology', subtitle: '3 Sample Project Blueprints' },
  { number: 16, title: 'Work Process', section: 'Methodology', subtitle: '6-Step Delivery Workflow' },
  { number: 17, title: 'Contact Us', section: 'Closing', subtitle: 'Editable Inquiry Details' },
  { number: 18, title: 'Thank You', section: 'Closing', subtitle: 'Closing Brand Impression' },
];

// =========================================================================
// PROJECT 01: RETAIL SALES ANALYTICS (ILLUSTRATIVE SAMPLE DATA)
// Total Units = 3,800 | Total Revenue = ₹59,62,000
// Quarterly sum = 12,40,000 + 13,80,000 + 15,12,000 + 18,30,000 = 59,62,000
// =========================================================================
export const RETAIL_PRODUCTS = [
  { name: 'Smart Watches', short: 'Watches', units: 480, price: 3500, revenue: 1680000, share: 28.2 },
  { name: 'Wireless Earbuds', short: 'Earbuds', units: 920, price: 1500, revenue: 1380000, share: 23.1 },
  { name: 'Bluetooth Speakers', short: 'Speakers', units: 540, price: 2000, revenue: 1080000, share: 18.1 },
  { name: 'Laptop Backpacks', short: 'Backpacks', units: 640, price: 1200, revenue: 768000, share: 12.9 },
  { name: 'Power Banks', short: 'Power Banks', units: 780, price: 900, revenue: 702000, share: 11.8 },
  { name: 'USB-C Hubs', short: 'USB-C Hubs', units: 440, price: 800, revenue: 352000, share: 5.9 },
];

export const RETAIL_QUARTERLY = [
  { quarter: 'Q1', revenueL: 12.40, units: 810 },
  { quarter: 'Q2', revenueL: 13.80, units: 890 },
  { quarter: 'Q3', revenueL: 15.12, units: 965 },
  { quarter: 'Q4', revenueL: 18.30, units: 1135 },
];

export const RETAIL_SUMMARY = {
  totalRevenue: '₹59.62 L',
  totalRevenueExact: '₹59,62,000',
  totalUnits: '3,800',
  topRevenueProduct: 'Smart Watches',
  topVolumeProduct: 'Wireless Earbuds',
  avgOrderValue: '₹1,569',
};

// =========================================================================
// PROJECT 02: CUSTOMER BEHAVIOUR ANALYSIS (SAMPLE COHORT: 1,200 CUSTOMERS)
// =========================================================================
export const CUSTOMER_NEW_VS_RETURNING = [
  { name: 'Returning Customers', value: 744, pct: 62.0, color: '#101D38' },
  { name: 'New Customers', value: 456, pct: 38.0, color: '#60A5FA' },
];

export const CUSTOMER_SEGMENTS = [
  { segment: 'Loyal Regulars', count: 312, pct: 26, avgOrders: 5.2, color: '#101D38' },
  { segment: 'Growing Buyers', count: 432, pct: 36, avgOrders: 2.8, color: '#2563EB' },
  { segment: 'First-Time', count: 288, pct: 24, avgOrders: 1.0, color: '#60A5FA' },
  { segment: 'At-Risk / Idle', count: 168, pct: 14, avgOrders: 0.6, color: '#94A3B8' },
];

export const PURCHASE_FREQUENCY = [
  { bucket: '1 order', customers: 336, pct: 28 },
  { bucket: '2–3 orders', customers: 420, pct: 35 },
  { bucket: '4–5 orders', customers: 276, pct: 23 },
  { bucket: '6+ orders', customers: 168, pct: 14 },
];

export const CATEGORY_PREFERENCE = [
  { category: 'Electronics', pct: 44 },
  { category: 'Apparel', pct: 28 },
  { category: 'Accessories', pct: 18 },
  { category: 'Home & Utility', pct: 10 },
];

export const COHORT_TREND = [
  { month: 'Jan', newCust: 68, returning: 84 },
  { month: 'Mar', newCust: 74, returning: 108 },
  { month: 'May', newCust: 71, returning: 122 },
  { month: 'Jul', newCust: 79, returning: 131 },
  { month: 'Sep', newCust: 82, returning: 144 },
  { month: 'Nov', newCust: 82, returning: 155 },
];

// =========================================================================
// PROJECT 03: BUSINESS PERFORMANCE REPORT (SAMPLE P&L IN ₹ THOUSANDS)
// Revenue = 5,600 (₹56.00 L) | Expenses = 3,670 (₹36.70 L) | Profit = 1,930 (₹19.30 L)
// Margin = 34.5%
// =========================================================================
export const MONTHLY_PNL = [
  { month: 'Jan', revenue: 340, expenses: 245, profit: 95 },
  { month: 'Feb', revenue: 365, expenses: 255, profit: 110 },
  { month: 'Mar', revenue: 410, expenses: 275, profit: 135 },
  { month: 'Apr', revenue: 390, expenses: 270, profit: 120 },
  { month: 'May', revenue: 430, expenses: 285, profit: 145 },
  { month: 'Jun', revenue: 460, expenses: 305, profit: 155 },
  { month: 'Jul', revenue: 445, expenses: 295, profit: 150 },
  { month: 'Aug', revenue: 480, expenses: 315, profit: 165 },
  { month: 'Sep', revenue: 510, expenses: 330, profit: 180 },
  { month: 'Oct', revenue: 565, expenses: 355, profit: 210 },
  { month: 'Nov', revenue: 610, expenses: 375, profit: 235 },
  { month: 'Dec', revenue: 595, expenses: 365, profit: 230 },
];

export const REVENUE_CHANNELS = [
  { channel: 'Core Retail Store', amountL: 24.08, share: 43 },
  { channel: 'Online Orders', amountL: 17.92, share: 32 },
  { channel: 'Corporate Bulk', amountL: 8.96, share: 16 },
  { channel: 'Seasonal Combos', amountL: 5.04, share: 9 },
];

export const EXPENSE_BREAKDOWN = [
  { category: 'Inventory & COGS', amountL: 21.28, share: 58 },
  { category: 'Operations & Rent', amountL: 7.34, share: 20 },
  { category: 'Marketing & Ads', amountL: 4.77, share: 13 },
  { category: 'Logistics & Pack', amountL: 3.31, share: 9 },
];
