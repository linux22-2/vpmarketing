export interface PainPointItem {
  id: string;
  title: string;
  description: string;
  icon: "calculator" | "boxes" | "clock" | "percent" | "megaphone" | "trending";
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface ModuleItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  icon: "search" | "calculator" | "package" | "megaphone" | "barChart" | "receipt" | "headphones" | "compass";
}

export type GalleryCategory =
  | "All"
  | "Profit Calculators"
  | "Business Dashboards"
  | "Inventory Templates"
  | "Order Trackers"
  | "Marketing Planners"
  | "Finance Tools"
  | "Business Checklists";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  description: string;
  image: string;
  alt: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

export interface AudienceItem {
  title: string;
  description: string;
  tag: string;
}

export interface ComparisonRow {
  without: string;
  with: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_HIGHLIGHTS = [
  "350+ Templates & Checklists",
  "100+ Calculators & Tools",
  "Lifetime Access",
] as const;

export const PAIN_POINTS: PainPointItem[] = [
  {
    id: "profit-confusion",
    title: "Profit Confusion",
    description:
      "Not sure how much profit remains after product cost, shipping, marketplace fees, and returns?",
    icon: "calculator",
  },
  {
    id: "inventory-problems",
    title: "Inventory Problems",
    description:
      "Struggling to track stock levels, orders, and product availability?",
    icon: "boxes",
  },
  {
    id: "time-consuming-work",
    title: "Time-Consuming Work",
    description:
      "Spending hours creating spreadsheets, invoices, and business reports?",
    icon: "clock",
  },
  {
    id: "marketplace-fees",
    title: "Marketplace Fees",
    description:
      "Finding it difficult to calculate selling prices and marketplace charges?",
    icon: "percent",
  },
  {
    id: "marketing-challenges",
    title: "Marketing Challenges",
    description:
      "Unsure how to plan promotions, advertising budgets, and customer campaigns?",
    icon: "megaphone",
  },
  {
    id: "business-growth",
    title: "Business Growth",
    description:
      "Lacking organized dashboards and resources to understand performance?",
    icon: "trending",
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    number: "01",
    title: "Calculate Profits Faster",
    description:
      "Use ready-to-use calculators to estimate margins, fees, and selling prices.",
  },
  {
    number: "02",
    title: "Stay Organized",
    description:
      "Manage inventory, orders, and business information with structured templates.",
  },
  {
    number: "03",
    title: "Make Better Decisions",
    description:
      "Use dashboards and reports to understand your business performance.",
  },
  {
    number: "04",
    title: "Save Valuable Time",
    description:
      "Reduce repetitive manual work with prepared spreadsheets and checklists.",
  },
  {
    number: "05",
    title: "Plan Smarter Marketing",
    description:
      "Organize campaigns, promotions, and advertising activities.",
  },
  {
    number: "06",
    title: "Build Stronger Business Processes",
    description:
      "Access practical resources for running a more organized online business.",
  },
];

export const TOOLKIT_MODULES: ModuleItem[] = [
  {
    id: "product-research",
    number: "Module 01",
    category: "Sourcing & Selection",
    title: "Product Research Tools",
    description: "Find and evaluate potential product opportunities.",
    icon: "search",
  },
  {
    id: "sales-profit",
    number: "Module 02",
    category: "Pricing & Margins",
    title: "Sales & Profit Calculators",
    description: "Calculate costs, margins, fees, and estimated profits.",
    icon: "calculator",
  },
  {
    id: "inventory-order",
    number: "Module 03",
    category: "Stock & Fulfillment",
    title: "Inventory & Order Management",
    description: "Organize product stock and order information.",
    icon: "package",
  },
  {
    id: "marketing-ads",
    number: "Module 04",
    category: "Campaign Planning",
    title: "Marketing & Ad Templates",
    description: "Plan campaigns and organize marketing activities.",
    icon: "megaphone",
  },
  {
    id: "analytics-dashboards",
    number: "Module 05",
    category: "Performance Tracking",
    title: "Analytics & Dashboards",
    description: "Track important business performance metrics.",
    icon: "barChart",
  },
  {
    id: "gst-invoice-finance",
    number: "Module 06",
    category: "Accounts & Tax Prep",
    title: "GST, Invoice & Finance Tools",
    description:
      "Use templates to organize financial information and business documents.",
    icon: "receipt",
  },
  {
    id: "customer-support",
    number: "Module 07",
    category: "Buyer Communication",
    title: "Customer Support Templates",
    description: "Access reusable templates for common customer interactions.",
    icon: "headphones",
  },
  {
    id: "business-growth",
    number: "Module 08",
    category: "SOPs & Checklists",
    title: "Business Growth Resources",
    description:
      "Use guides, planning tools, and checklists to support business operations.",
    icon: "compass",
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Profit Calculators",
  "Business Dashboards",
  "Inventory Templates",
  "Order Trackers",
  "Marketing Planners",
  "Finance Tools",
  "Business Checklists",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "profit-calculator",
    title: "Marketplace Profit & Fee Calculator",
    category: "Profit Calculators",
    description:
      "Compare Meesho, Amazon, Flipkart, and Shopify selling prices, fees, GST, shipping, and net margin per unit.",
    image: "/images/previews/profit-calculator.png",
    alt: "Spreadsheet preview of the Marketplace Profit and Fee Calculator showing selling price, platform fees, GST, and net profit margin in rupees",
  },
  {
    id: "business-dashboard",
    title: "Executive Seller KPI Dashboard",
    category: "Business Dashboards",
    description:
      "Monitor monthly gross sales, net estimated profit, return rate, and channel revenue split in one view.",
    image: "/images/previews/business-dashboard.png",
    alt: "Executive Seller KPI Dashboard showing weekly revenue vs net profit bar chart and marketplace channel breakdown",
  },
  {
    id: "inventory-template",
    title: "SKU Inventory & Reorder Tracker",
    category: "Inventory Templates",
    description:
      "Track opening stock, 30-day sales velocity, closing stock value, and automated low-stock reorder alerts.",
    image: "/images/previews/inventory-template.png",
    alt: "SKU Inventory and Reorder Tracker spreadsheet showing stock quantities, reorder thresholds, and status indicators",
  },
  {
    id: "order-tracker",
    title: "Daily Order & COD Settlement Log",
    category: "Order Trackers",
    description:
      "Log prepaid vs COD orders, delivery statuses, RTO deductions, and pending marketplace bank settlements.",
    image: "/images/previews/order-tracker.png",
    alt: "Daily Order and COD Settlement Log showing order IDs, marketplace channels, delivery statuses, and payout reconciliation",
  },
  {
    id: "marketing-planner",
    title: "Ad Budget & ROAS Campaign Planner",
    category: "Marketing Planners",
    description:
      "Plan monthly ad budgets across Meta, Amazon, Flipkart, and Meesho while monitoring CPA and ROAS.",
    image: "/images/previews/marketing-planner.png",
    alt: "Ad Budget and ROAS Campaign Planner spreadsheet displaying campaign spend, order count, cost per order, and ROAS",
  },
  {
    id: "finance-tools",
    title: "GST Invoice & Expense Ledger",
    category: "Finance Tools",
    description:
      "Organize taxable sales values, CGST/SGST/IGST calculations, and monthly Input Tax Credit records.",
    image: "/images/previews/finance-tools.png",
    alt: "GST Invoice and Expense Ledger spreadsheet showing taxable values, CGST, SGST, IGST splits, and invoice totals",
  },
  {
    id: "business-checklist",
    title: "Store Launch & Daily Operations Checklist",
    category: "Business Checklists",
    description:
      "Follow structured SOP checklists covering pre-launch pricing checks, listing SEO, dispatch, and weekly audits.",
    image: "/images/previews/business-checklist.png",
    alt: "Seller Launch and Daily Operations Checklist showing store phases, owners, priority badges, and completion status",
  },
  {
    id: "product-research",
    title: "Product Research & Margin Evaluator",
    category: "Profit Calculators",
    description:
      "Score new product ideas by sourcing cost, weight slab, target price, and estimated post-deduction margin.",
    image: "/images/previews/product-research.png",
    alt: "Product Research and Margin Evaluator spreadsheet comparing product candidates, weight brackets, and margin percentages",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: "Step 01",
    title: "Purchase the Toolkit",
    description: "Complete your secure one-time payment of ₹299.",
  },
  {
    step: "Step 02",
    title: "Download Your Files",
    description:
      "Receive access to your digital toolkit after successful payment.",
  },
  {
    step: "Step 03",
    title: "Start Using the Tools",
    description:
      "Open the included templates, calculators, and resources and start organizing your business.",
  },
];

export const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    title: "Meesho Sellers",
    description:
      "Calculate shipping slabs, return buffers, and daily order payouts with clarity.",
    tag: "Marketplace",
  },
  {
    title: "Amazon Sellers",
    description:
      "Track referral fees, FBA costs, ad ROAS, and SKU-level profitability.",
    tag: "Marketplace",
  },
  {
    title: "Flipkart Sellers",
    description:
      "Monitor settlement cycles, tier charges, inventory cover, and product margins.",
    tag: "Marketplace",
  },
  {
    title: "Shopify Store Owners",
    description:
      "Manage prepaid vs COD orders, marketing budgets, and D2C unit economics.",
    tag: "D2C Storefront",
  },
  {
    title: "D2C Brand Founders",
    description:
      "Centralize financial ledgers, GST summaries, and multi-channel KPIs.",
    tag: "Brand Ops",
  },
  {
    title: "E-Commerce Beginners",
    description:
      "Start with structured checklists and ready spreadsheets instead of blank sheets.",
    tag: "Getting Started",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    without: "Creating spreadsheets manually",
    with: "Ready-to-use templates",
  },
  {
    without: "Repeated calculations",
    with: "Prepared calculators",
  },
  {
    without: "Scattered business information",
    with: "Organized tracking resources",
  },
  {
    without: "Starting reports from zero",
    with: "Reusable dashboard templates",
  },
  {
    without: "Building checklists manually",
    with: "Ready-made checklists",
  },
  {
    without: "Planning everything independently",
    with: "Structured planning resources",
  },
];

export const SUMMARY_STATS: StatItem[] = [
  { value: "24+", label: "Business Modules" },
  { value: "350+", label: "Templates & Checklists" },
  { value: "100+", label: "Calculators & Tools" },
  { value: "Lifetime", label: "Access" },
];

export const SUMMARY_CHECKLIST: string[] = [
  "Ready-to-use spreadsheets",
  "Business calculators",
  "Inventory management templates",
  "Marketing planning resources",
  "Sales tracking dashboards",
  "Finance and invoice templates",
  "Customer support resources",
  "Step-by-step guides",
];

export const PRICING_INCLUDED: string[] = [
  "Complete toolkit bundle",
  "Digital download",
  "Ready-to-use templates",
  "Calculators and dashboards",
  "Business resources",
  "No recurring subscription fee",
];

export const TRUST_ITEMS = [
  {
    title: "One-Time Payment",
    subtitle: "Pay ₹299 once with no recurring fees",
  },
  {
    title: "Instant Digital Access",
    subtitle: "Download link delivered right after checkout",
  },
  {
    title: "No Monthly Subscription",
    subtitle: "Keep and use the purchased files permanently",
  },
  {
    title: "Beginner-Friendly Resources",
    subtitle: "Clean layouts with clear formulas and guides",
  },
] as const;

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "what-is-included",
    question: "What is included in the toolkit?",
    answer:
      "The Ultimate E-Commerce Seller Toolkit includes 24+ business modules, 350+ templates and checklists, and 100+ calculators and tools covering product research, profit and fee calculation, inventory and order tracking, marketing planning, analytics dashboards, GST and invoice templates, and customer support scripts.",
  },
  {
    id: "physical-or-digital",
    question: "Is this a physical or digital product?",
    answer:
      "This is a 100% digital product. Nothing is shipped physically. Once your payment is completed, you receive digital access to download the complete toolkit files directly to your device.",
  },
  {
    id: "how-to-receive",
    question: "How will I receive my files?",
    answer:
      "Immediately after completing checkout, you are directed to the download access page and receive a copy of your access details via email so you can download and save the files whenever needed.",
  },
  {
    id: "one-time-payment",
    question: "Is the payment one-time?",
    answer:
      "Yes. The ₹299 price is a one-time payment for lifetime access to the purchased toolkit bundle. There are no monthly or annual subscription fees.",
  },
  {
    id: "beginner-friendly",
    question: "Can beginners use these tools?",
    answer:
      "Yes. Each spreadsheet, calculator, and checklist is structured clearly with labeled input fields and step-by-step guides so both first-time sellers and experienced store owners can start using them right away.",
  },
  {
    id: "excel-google-sheets",
    question: "Will these templates work with Excel or Google Sheets?",
    answer:
      "The core spreadsheet templates and calculators are provided in standard spreadsheet formats designed for use with Microsoft Excel and Google Sheets. Review the file notes included inside the bundle folder for any tool-specific guidance.",
  },
  {
    id: "marketplaces",
    question: "Can I use this toolkit for Meesho, Amazon, or Flipkart?",
    answer:
      "Yes. The calculators, order logs, and pricing sheets are built around common Indian e-commerce workflows across Meesho, Amazon, Flipkart, and D2C storefronts like Shopify. This toolkit is an independent resource and is not affiliated with or endorsed by any marketplace.",
  },
  {
    id: "technical-knowledge",
    question: "Do I need technical knowledge?",
    answer:
      "No advanced technical or coding skills are required. If you can enter basic numbers such as product cost, shipping charges, or order counts into a spreadsheet cell, the built-in formulas handle the rest.",
  },
  {
    id: "future-updates",
    question: "Will I receive future updates?",
    answer:
      "Your ₹299 purchase gives you lifetime access to the complete current version of the toolkit you purchase. Any optional future version releases or additions are governed by the terms listed at checkout.",
  },
  {
    id: "download-trouble",
    question: "What if I have trouble accessing my download?",
    answer:
      "If you experience any issue opening your download link or accessing a file, reach out through our Contact Us page or support email with your payment reference and we will help restore your access promptly.",
  },
];
