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
  fileName: string;
  format: "Excel" | "Sheets";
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
    id: "universal-margin-calculator",
    title: "Universal Product Margin Calculator",
    fileName: "Universal Product Margin Calculator .xlsx",
    format: "Excel",
    category: "Profit Calculators",
    description:
      "Enter cost, fees & ads spend — get true net margin per SKU instantly.",
    image: "/images/real/tool-01.jpg",
    alt: "Universal Product Margin Calculator spreadsheet showing SKU cost, marketplace fee, shipping, GST, and net margin percentage",
  },
  {
    id: "master-inventory-tracker",
    title: "Master Inventory Tracker",
    fileName: "Master Inventory Tracker .xlsx",
    format: "Excel",
    category: "Inventory Templates",
    description:
      "Live stock levels, reorder alerts and dead-stock aging in one sheet.",
    image: "/images/real/tool-02.jpg",
    alt: "Master Inventory Tracker spreadsheet showing warehouse stock levels, reorder alerts, and stock aging chart",
  },
  {
    id: "amazon-ppc-planner",
    title: "Amazon PPC Campaign Planner",
    fileName: "Amazon PPC Campaign Planner .xlsx",
    format: "Excel",
    category: "Marketing Planners",
    description:
      "Plan budgets and track ACOS, ROAS & CPC campaign by campaign.",
    image: "/images/real/tool-03.jpg",
    alt: "Amazon PPC Campaign Planner spreadsheet tracking campaign budgets, ACOS, ROAS, and CPC performance",
  },
  {
    id: "keyword-research-tracker",
    title: "Keyword Research Tracker",
    fileName: "Keyword Research Tracker .xlsx",
    format: "Sheets",
    category: "Marketing Planners",
    description:
      "Rank tracking with search volume, difficulty and a weekly heatmap.",
    image: "/images/real/tool-04.jpg",
    alt: "Keyword Research Tracker sheet showing search volume, keyword difficulty, and weekly ranking heatmap",
  },
  {
    id: "break-even-price-calculator",
    title: "Break-Even Price Calculator",
    fileName: "Break-Even Price Calculator .xlsx",
    format: "Excel",
    category: "Profit Calculators",
    description:
      "Know the exact price where you stop losing money on every order.",
    image: "/images/real/tool-05.jpg",
    alt: "Break-Even Price Calculator spreadsheet showing minimum viable selling price and cost-margin curve",
  },
  {
    id: "marketplace-fee-comparator",
    title: "Marketplace Fee Comparator",
    fileName: "Marketplace Fee Comparator .xlsx",
    format: "Excel",
    category: "Profit Calculators",
    description:
      "Amazon vs Flipkart vs Meesho fees compared side by side per SKU.",
    image: "/images/real/tool-06.jpg",
    alt: "Marketplace Fee Comparator spreadsheet comparing referral, closing, and shipping fees across marketplaces",
  },
  {
    id: "return-rto-analysis",
    title: "Return & RTO Analysis Sheet",
    fileName: "Return & RTO Analysis Sheet .xlsx",
    format: "Excel",
    category: "Order Trackers",
    description:
      "Find the real reason behind returns and cut RTO losses month on month.",
    image: "/images/real/tool-07.jpg",
    alt: "Return and RTO Analysis Sheet showing return reasons, RTO percentage, and monthly loss breakdown",
  },
  {
    id: "master-sales-kpi-dashboard",
    title: "Master Sales & KPI Dashboard",
    fileName: "Master Sales & KPI Dashboard .xlsx",
    format: "Excel",
    category: "Business Dashboards",
    description:
      "One screen for revenue, orders, AOV, margin and marketplace split.",
    image: "/images/real/tool-08.jpg",
    alt: "Master Sales and KPI Dashboard showing revenue, order count, AOV, net profit, and marketplace share charts",
  },
  {
    id: "gst-profit-loss-tracker",
    title: "GST & Profit-Loss Tracker",
    fileName: "GST & Profit-Loss Tracker .xlsx",
    format: "Excel",
    category: "Finance Tools",
    description:
      "Monthly P&L with GST input/output and a clean profit waterfall.",
    image: "/images/real/tool-09.jpg",
    alt: "GST and Profit-Loss Tracker spreadsheet summarizing monthly revenue, GST input/output, and net profit waterfall",
  },
  {
    id: "order-management-tracker",
    title: "Order Management Tracker",
    fileName: "Order Management Tracker .xlsx",
    format: "Excel",
    category: "Order Trackers",
    description:
      "Every order from placed to delivered with SLA and payment status.",
    image: "/images/real/tool-10.jpg",
    alt: "Order Management Tracker spreadsheet showing order IDs, COD vs prepaid split, courier status, and SLA funnel",
  },
  {
    id: "shipping-partner-comparison",
    title: "Shipping Partner Comparison",
    fileName: "Shipping Partner Comparison .xlsx",
    format: "Excel",
    category: "Order Trackers",
    description:
      "Compare courier rates, zones, on-time % and RTO before you commit.",
    image: "/images/real/tool-11.jpg",
    alt: "Shipping Partner Comparison spreadsheet comparing courier charges, zone rates, and delivery performance",
  },
  {
    id: "supplier-performance-scorecard",
    title: "Supplier Performance Scorecard",
    fileName: "Supplier Performance Scorecard .xlsx",
    format: "Excel",
    category: "Inventory Templates",
    description:
      "Rate every vendor on quality, price, delivery and communication.",
    image: "/images/real/tool-12.jpg",
    alt: "Supplier Performance Scorecard spreadsheet evaluating vendor quality, pricing, lead time, and reliability",
  },
  {
    id: "product-research-score",
    title: "Product Research Score Calculator",
    fileName: "Product Research Score Calculator .xlsx",
    format: "Excel",
    category: "Business Checklists",
    description:
      "Score any product idea out of 100 before you invest a single rupee.",
    image: "/images/real/tool-13.jpg",
    alt: "Product Research Score Calculator spreadsheet scoring product ideas on demand, margin, competition, and viability",
  },
  {
    id: "competitor-price-tracker",
    title: "Competitor Price Tracker",
    fileName: "Competitor Price Tracker .xlsx",
    format: "Excel",
    category: "Profit Calculators",
    description:
      "Daily price monitoring with gap analysis and repricing suggestions.",
    image: "/images/real/tool-14.jpg",
    alt: "Competitor Price Tracker spreadsheet comparing seller prices, competitor pricing, gaps, and repricing status",
  },
  {
    id: "monthly-cash-flow-planner",
    title: "Monthly Cash Flow Planner",
    fileName: "Monthly Cash Flow Planner .xlsx",
    format: "Excel",
    category: "Finance Tools",
    description:
      "Track every rupee in and out with a 12-month running balance.",
    image: "/images/real/tool-15.jpg",
    alt: "Monthly Cash Flow Planner spreadsheet displaying inflows, outflows, net cash flow, and 12-month running balance",
  },
  {
    id: "meta-ads-performance-dashboard",
    title: "Meta Ads Performance Dashboard",
    fileName: "Meta Ads Performance Dashboard .xlsx",
    format: "Excel",
    category: "Business Dashboards",
    description:
      "Campaign, ad set and creative level ROAS tracking that scales.",
    image: "/images/real/tool-16.jpg",
    alt: "Meta Ads Performance Dashboard showing ad spend, revenue, ROAS, CPM, CTR, and creative comparison charts",
  },
  {
    id: "social-media-content-calendar",
    title: "Social Media Content Calendar",
    fileName: "Social Media Content Calendar .xlsx",
    format: "Sheets",
    category: "Marketing Planners",
    description:
      "30-day posting plan for Instagram, YouTube and WhatsApp.",
    image: "/images/real/tool-17.jpg",
    alt: "Social Media Content Calendar spreadsheet organizing 30-day posts across Instagram, YouTube, and WhatsApp",
  },
  {
    id: "amazon-listing-optimisation-checklist",
    title: "Amazon Listing Optimisation Checklist",
    fileName: "Amazon Listing Optimisation Checklist .xlsx",
    format: "Excel",
    category: "Business Checklists",
    description:
      "Score every listing out of 100 before it goes live.",
    image: "/images/real/tool-18.jpg",
    alt: "Amazon Listing Optimisation Checklist scoring titles, bullet points, images, A+ content, and keywords out of 100",
  },
  {
    id: "employee-salary-attendance-sheet",
    title: "Employee Salary & Attendance Sheet",
    fileName: "Employee Salary & Attendance Sheet .xlsx",
    format: "Excel",
    category: "Finance Tools",
    description:
      "Payroll, leaves, overtime and incentives handled in one place.",
    image: "/images/real/tool-19.jpg",
    alt: "Employee Salary and Attendance Sheet calculating monthly attendance, overtime, deductions, and net payroll",
  },
  {
    id: "festive-sale-planning-calculator",
    title: "Festive Sale Planning Calculator",
    fileName: "Festive Sale Planning Calculator .xlsx",
    format: "Excel",
    category: "Business Checklists",
    description:
      "Plan discounts, stock and ad budget for festive sale events.",
    image: "/images/real/tool-20.jpg",
    alt: "Festive Sale Planning Calculator spreadsheet planning discounts, inventory targets, and promotional budgets",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: "Step 01",
    title: "Purchase the Toolkit",
    description: "Complete your one-time payment of ₹299 at checkout.",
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
    without: "Building GST & reconciliation sheets from scratch every month",
    with: "GST, input/output & P&L templates ready in minutes",
  },
  {
    without: "Guessing ad budgets and PPC bids across campaigns",
    with: "PPC planner & ROAS calculators to evaluate ad spend clearly",
  },
  {
    without: "Return & RTO deductions eating into profits untracked",
    with: "Dedicated RTO & return analysis sheets per marketplace",
  },
  {
    without: "Managing Amazon, Flipkart, Meesho & Shopify in scattered sheets",
    with: "Unified calculators & trackers built for multi-channel sellers",
  },
  {
    without: "Stockouts or dead-stock inventory piling up unnoticed",
    with: "Inventory trackers with reorder alerts & stock aging views",
  },
  {
    without: "Writing SOPs, checklists & buyer support replies repeatedly",
    with: "350+ ready-to-use templates, SOPs & support scripts",
  },
];

export interface ExplorerModuleItem {
  id: string;
  title: string;
  count: string;
  summary: string;
  tools: string[];
}

export const MODULE_EXPLORER_ITEMS: ExplorerModuleItem[] = [
  {
    id: "product-research",
    title: "Product Research & Sourcing",
    count: "18 Tools",
    summary: "Evaluate product ideas, demand trends, landed costs, and sourcing viability before investing.",
    tools: [
      "Product Research Score Calculator",
      "Winning Product Validator",
      "Niche Selection Matrix",
      "Competitor Product Analysis",
      "Supplier Quotation Comparison",
      "Import Duty & Landed Cost Calculator",
      "Demand Seasonality Planner",
      "New Product Launch Checklist",
    ],
  },
  {
    id: "vendor-mgmt",
    title: "Supplier & Vendor Management",
    count: "14 Tools",
    summary: "Compare suppliers on pricing, lead times, sample quality, and MOQ terms.",
    tools: [
      "Supplier Performance Scorecard",
      "Vendor Onboarding Checklist",
      "MOQ & Payment Term Tracker",
      "Sample Quality Inspection Sheet",
      "Purchase Order Template",
      "Raw Material Cost Tracker",
    ],
  },
  {
    id: "amazon-tools",
    title: "Amazon India Seller Tools",
    count: "20 Tools",
    summary: "Tools built around Amazon seller pricing, PPC planning, listing audits, and inventory restock.",
    tools: [
      "Amazon PPC Campaign Planner",
      "FBA vs FBM Cost Comparator",
      "Amazon Listing Optimisation Checklist",
      "Amazon Fee & Margin Calculator",
      "Search Term Report Analyzer",
      "Account Health & Case Log Tracker",
    ],
  },
  {
    id: "flipkart-tools",
    title: "Flipkart Seller Tools",
    count: "16 Tools",
    summary: "Plan festive sale readiness, track tier charges, returns, and catalog quality.",
    tools: [
      "Festive Sale Planning Calculator",
      "Flipkart Fee & Profit Calculator",
      "Listing Quality Checklist",
      "Flipkart Return & Exchange Tracker",
      "Catalog Compliance Checklist",
      "Dispatch & SLA Tracker",
    ],
  },
  {
    id: "meesho-tools",
    title: "Meesho Seller Tools",
    count: "16 Tools",
    summary: "Monitor RTO percentages, NDR follow-ups, shipping slabs, and order settlements.",
    tools: [
      "RTO Rate Calculator & Analyzer",
      "Meesho Pricing & Margin Calculator",
      "NDR Follow-Up Tracker",
      "Payment Reconciliation Sheet",
      "Catalog Bulk Upload Tracker",
      "Meesho Growth Dashboard",
    ],
  },
  {
    id: "shopify-d2c",
    title: "Shopify / D2C Store Tools",
    count: "18 Tools",
    summary: "Manage storefront launch audits, COD vs prepaid ratios, and customer LTV.",
    tools: [
      "Shopify Store Setup Checklist",
      "Customer LTV Calculator",
      "COD vs Prepaid Analysis Sheet",
      "Abandoned Cart Recovery Tracker",
      "D2C Website Audit Checklist",
      "Email & WhatsApp Campaign Planner",
    ],
  },
  {
    id: "listing-seo",
    title: "Listing & SEO Optimization",
    count: "16 Tools",
    summary: "Organize high-intent keywords, titles, bullet points, and search rank tracking.",
    tools: [
      "Keyword Research Tracker",
      "Title & Bullet Point Copy Framework",
      "Backend Search Term Planner",
      "A+ Content Structure Planner",
      "Weekly Rank Heatmap Sheet",
      "Category Keyword Matrix",
    ],
  },
  {
    id: "pricing-margins",
    title: "Pricing & Margin Calculators",
    count: "18 Tools",
    summary: "Know your exact break-even price, net margin, and fee impact per SKU.",
    tools: [
      "Universal Product Margin Calculator",
      "Break-Even Price Calculator",
      "Marketplace Fee Comparator",
      "Competitor Price Tracker",
      "Bundle & Combo Pricing Sheet",
      "Discount Impact Calculator",
    ],
  },
  {
    id: "inventory",
    title: "Inventory Management",
    count: "16 Tools",
    summary: "Track live stock across warehouses, reorder points, and slow-moving inventory.",
    tools: [
      "Master Inventory Tracker",
      "Reorder Point & Safety Stock Sheet",
      "Dead-Stock Aging Report",
      "Multi-Warehouse Stock Split",
      "SKU Velocity Tracker",
      "Stock Audit Checklist",
    ],
  },
  {
    id: "orders",
    title: "Order Management",
    count: "14 Tools",
    summary: "Track orders from placed to delivered with COD/prepaid splits and SLA timers.",
    tools: [
      "Order Management Tracker",
      "Daily Dispatch Checklist",
      "COD Remittance Reconciliation",
      "Order Cancellation Log",
      "Pending Settlement Tracker",
      "Fulfillment SLA Dashboard",
    ],
  },
  {
    id: "shipping",
    title: "Shipping & Logistics",
    count: "14 Tools",
    summary: "Compare courier zones, weight slabs, on-time rates, and volumetric weights.",
    tools: [
      "Shipping Partner Comparison",
      "Volumetric Weight Calculator",
      "Zone-Wise Freight Matrix",
      "Courier RTO Rate Tracker",
      "Packaging Dimension Planner",
      "AWB & NDR Tracking Log",
    ],
  },
  {
    id: "returns-rto",
    title: "Returns & RTO Management",
    count: "14 Tools",
    summary: "Identify top return reasons, damaged-in-transit claims, and RTO cost leaks.",
    tools: [
      "Return & RTO Analysis Sheet",
      "Claim & Dispute Tracker",
      "RTO Reduction Action Plan",
      "Customer Return Reason Log",
      "Wrong Return Evidence Checklist",
      "Refurbishment & Recovery Sheet",
    ],
  },
  {
    id: "customer-service",
    title: "Customer Service",
    count: "12 Tools",
    summary: "Handle buyer queries, delivery updates, and review follow-ups consistently.",
    tools: [
      "WhatsApp & Email Reply Templates",
      "Order Delay Notification Scripts",
      "Replacement & Refund Workflow",
      "Feedback Request Templates",
      "Escalation Handling SOP",
      "Support Ticket Tracker",
    ],
  },
  {
    id: "meta-ads",
    title: "Meta Ads Toolkit",
    count: "16 Tools",
    summary: "Track campaign, ad set, and creative-level CPM, CTR, CPA, and ROAS.",
    tools: [
      "Meta Ads Performance Dashboard",
      "Creative Testing Matrix",
      "Ad Budget Pacing Calculator",
      "Audience Hook & Copy Planner",
      "Break-Even ROAS Calculator",
      "Retargeting Funnel Checklist",
    ],
  },
  {
    id: "google-ads",
    title: "Google Ads & Shopping",
    count: "14 Tools",
    summary: "Structure search campaigns, negative keywords, and shopping feed audits.",
    tools: [
      "Google Shopping Feed Checklist",
      "Search Campaign Planner",
      "Negative Keyword Master List",
      "CPC & Impression Share Sheet",
      "PMax Asset Group Planner",
      "Landing Page Alignment Audit",
    ],
  },
  {
    id: "social-media",
    title: "Social Media & Influencer",
    count: "14 Tools",
    summary: "Plan 30-day content calendars and track creator collaborations cleanly.",
    tools: [
      "Social Media Content Calendar",
      "Influencer Outreach Tracker",
      "Creator ROI & Coupon Log",
      "Reels & Shorts Hook Bank",
      "UGC Brief Template",
      "Monthly Engagement Tracker",
    ],
  },
  {
    id: "photography",
    title: "Content & Photography",
    count: "12 Tools",
    summary: "Standardize product shoot briefs, infographic callouts, and listing visuals.",
    tools: [
      "Product Shoot Shot-List",
      "Infographic Copy Planner",
      "Marketplace Image Spec Guide",
      "Lifestyle Shoot Checklist",
      "Video Demo Script Template",
      "Visual QA Checklist",
    ],
  },
  {
    id: "brand-packaging",
    title: "Brand & Packaging",
    count: "12 Tools",
    summary: "Organize unboxing inserts, barcode labels, and packaging cost per order.",
    tools: [
      "Packaging Cost Calculator",
      "Thank-You Card Copy Templates",
      "Barcode & SKU Label Checklist",
      "Protective Packaging SOP",
      "Brand Style Reference Sheet",
      "Unboxing Experience Audit",
    ],
  },
  {
    id: "seasonal-sales",
    title: "Seasonal Sale Planning",
    count: "14 Tools",
    summary: "Prepare inventory buffers, promo discounts, and ad spend for peak sale days.",
    tools: [
      "Festive Sale Planning Calculator",
      "Peak Season Stock Forecast",
      "Deal & Coupon Margin Check",
      "Hourly Sale Tracking Sheet",
      "Post-Sale Reconciliation Log",
      "Sale Readiness Checklist",
    ],
  },
  {
    id: "finance-gst",
    title: "Financial Management & GST",
    count: "18 Tools",
    summary: "Organize GST input/output summaries, cash flow forecasts, and monthly P&L.",
    tools: [
      "Monthly Cash Flow Planner",
      "GST & Profit-Loss Tracker",
      "GST Invoice & Expense Ledger",
      "TCS / TDS Reconciliation Sheet",
      "Working Capital Planner",
      "Monthly Expense Categorizer",
    ],
  },
  {
    id: "hr-team",
    title: "HR & Team Management",
    count: "12 Tools",
    summary: "Manage team attendance, payroll sheets, and daily warehouse role checklists.",
    tools: [
      "Employee Salary & Attendance Sheet",
      "Warehouse Staff Shift Roster",
      "Packing Team KPI Sheet",
      "Role Onboarding Checklist",
      "Leave & Overtime Tracker",
      "Weekly Ops Standup Template",
    ],
  },
  {
    id: "strategy",
    title: "Business Planning & Strategy",
    count: "16 Tools",
    summary: "Set quarterly revenue targets, SKU expansion plans, and channel roadmaps.",
    tools: [
      "Quarterly OKR & Goal Planner",
      "90-Day Brand Launch Roadmap",
      "Channel Expansion Checklist",
      "Unit Economics Model",
      "Competitor Benchmarking Matrix",
      "Monthly Review Deck Template",
    ],
  },
  {
    id: "dashboards",
    title: "Master Dashboards & KPIs",
    count: "16 Tools",
    summary: "See revenue, orders, AOV, net margin, and channel split in unified views.",
    tools: [
      "Master Sales & KPI Dashboard",
      "Daily Executive Snapshot",
      "Weekly Channel Scorecard",
      "SKU Profitability Leaderboard",
      "Return vs Delivered Ratio View",
      "Monthly Trend Comparison",
    ],
  },
  {
    id: "legal-compliance",
    title: "Legal & Compliance",
    count: "12 Tools",
    summary: "Keep seller registrations, trademark checklists, and vendor agreements organized.",
    tools: [
      "Seller Compliance Checklist",
      "Vendor Agreement Draft Template",
      "Trademark Filing Prep Sheet",
      "FSSAI / BIS / Legal Metrology Log",
      "NDA Template for Agencies",
      "Document Renewal Calendar",
    ],
  },
];

export const FORMAT_BREAKDOWN = [
  { label: "Excel / Google Sheets", detail: "Calculators, Trackers & Dashboards" },
  { label: "Word Documents", detail: "SOPs, Scripts & Agreements" },
  { label: "Presentation Decks", detail: "Planning & Review Templates" },
  { label: "PDF Guides", detail: "Print-Ready Checklists & Manuals" },
] as const;

export interface PlatformCoverageItem {
  id: string;
  name: string;
  toolCount: string;
  summary: string;
  highlights: string[];
  allTools: string[];
  accent: string;
}

export const PLATFORM_COVERAGE_ITEMS: PlatformCoverageItem[] = [
  {
    id: "amazon",
    name: "Amazon India",
    toolCount: "20 Tools",
    summary:
      "Calculators and checklists built around Amazon search workflows, PPC ACOS tracking, FBA/FBM comparison, and listing audits.",
    highlights: [
      "Amazon PPC Campaign Planner",
      "FBA vs FBM Cost Comparator",
      "Listing Optimisation Checklist",
      "Account Health & Case Log Tracker",
    ],
    allTools: [
      "Amazon Keyword Research Tracker",
      "Amazon A+ Content Planner",
      "Amazon Fee & Profit Calculator",
      "Amazon Inventory Restock Planner",
      "Amazon Review & Rating Tracker",
      "Amazon Brand Registry Checklist",
      "Amazon Deal & Coupon Planner",
      "Amazon Return Rate Analyzer",
      "Amazon Competitor Price Tracker",
      "Search Term Report Analyzer",
      "Suppressed Listing Fix Checklist",
      "Amazon Seller SOP Manual",
    ],
    accent: "text-[#FFC83D] border-[#FFC83D]/30 bg-[#FFC83D]/10",
  },
  {
    id: "flipkart",
    name: "Flipkart",
    toolCount: "16 Tools",
    summary:
      "Structured sheets for festive sale planning, tier fee checks, inventory cover, and return tracking.",
    highlights: [
      "Festive Sale Planning Calculator",
      "Flipkart Fee & Profit Calculator",
      "Listing Quality Checklist",
      "Return & Exchange Tracker",
    ],
    allTools: [
      "Flipkart Keyword Optimization Sheet",
      "Inventory & Dispatch Tracker",
      "Catalog Compliance Checklist",
      "Price Recommendation Tracker",
      "Order Defect Log",
      "Competitor Analysis Sheet",
      "Account Penalty Tracker",
      "Flipkart Seller SOP",
    ],
    accent: "text-[#8AB6FF] border-[#397BFF]/35 bg-[#397BFF]/10",
  },
  {
    id: "meesho",
    name: "Meesho",
    toolCount: "16 Tools",
    summary:
      "Track shipping weight slabs, RTO percentages, NDR follow-ups, and marketplace payouts accurately.",
    highlights: [
      "RTO Rate Calculator & Analyzer",
      "Pricing & Margin Calculator",
      "NDR Follow-Up Tracker",
      "Payment Reconciliation Sheet",
    ],
    allTools: [
      "Meesho Listing Optimization Checklist",
      "Supplier Panel Order Tracker",
      "Return & RTO Analysis Sheet",
      "Catalog Bulk Upload Tracker",
      "Meesho Ads Campaign Planner",
      "Rating & Quality Tracker",
      "Stock Availability Planner",
      "Meesho Growth Dashboard",
    ],
    accent: "text-[#C4B5FD] border-[#7C3AED]/35 bg-[#7C3AED]/10",
  },
  {
    id: "shopify-d2c",
    name: "Shopify / D2C",
    toolCount: "18 Tools",
    summary:
      "Organize storefront launch steps, COD vs prepaid splits, customer LTV, and conversion checklists.",
    highlights: [
      "Shopify Store Setup Checklist",
      "Customer LTV Calculator",
      "COD vs Prepaid Analysis Sheet",
      "Conversion Rate Tracker",
    ],
    allTools: [
      "Product Page Optimization Checklist",
      "Abandoned Cart Recovery Tracker",
      "Discount Code Planner",
      "D2C Website Speed Audit",
      "App Stack Comparison Sheet",
      "D2C Shipping Partner Comparison",
      "Email & SMS Marketing Calendar",
      "D2C Brand Launch Checklist",
    ],
    accent: "text-[#4ADE80] border-[#22C55E]/35 bg-[#22C55E]/10",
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
  "24+ Business Modules — Product Research to Legal",
  "350+ Templates & Checklists — Ready to Use",
  "100+ Calculators & KPI Dashboards",
  "Amazon, Flipkart, Meesho & Shopify / D2C Workflows",
  "GST, Invoice & P&L Financial Templates",
  "Editable Excel, Word, PPT & PDF Resources",
  "Lifetime Access — One-Time Payment, No Subscription",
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
