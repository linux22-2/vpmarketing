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
  | "Cements"
  | "TMT Steels"
  | "Paints & Putty"
  | "Electricals"
  | "Plumbing"
  | "Bricks & AAC"
  | "Sands & Gravel";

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
  "1000+ Customers Served",
  "100+ Products",
  "100% Guaranteed Quality",
] as const;

export const PAIN_POINTS: PainPointItem[] = [
  {
    id: "profit-confusion",
    title: "Material & Cost Estimation",
    description:
      "Struggling to calculate exact cement bags, TMT steel tonnage, and paint liter coverage for your site budget?",
    icon: "calculator",
  },
  {
    id: "inventory-problems",
    title: "Multi-Brand Bulk Availability",
    description:
      "Tired of visiting multiple dealers because one shop lacks your preferred cement brand, steel gauge, or cable size?",
    icon: "boxes",
  },
  {
    id: "time-consuming-work",
    title: "On-Time Site Dispatch",
    description:
      "Losing valuable construction hours and daily mason wages waiting for delayed material deliveries to your site?",
    icon: "clock",
  },
  {
    id: "marketplace-fees",
    title: "Wholesale Rates & GST Clarity",
    description:
      "Facing fluctuating daily steel and cement prices, hidden unloading charges, or incomplete GST billing?",
    icon: "percent",
  },
  {
    id: "marketing-challenges",
    title: "Expert Product & Shade Guidance",
    description:
      "Need reliable advice on ISI electrical loads, waterproofing systems, or computerized paint shade matching?",
    icon: "megaphone",
  },
  {
    id: "business-growth",
    title: "Foundation-to-Finish Supply",
    description:
      "Want one trusted Tamil Nadu wholesale partner like VP Marketing from foundation concrete to final wall coat?",
    icon: "trending",
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    number: "01",
    title: "Get Accurate Material Quotes",
    description:
      "Share your bill of quantities for quick wholesale estimates on cement bags, steel tonnage, wiring, and paint coverage.",
  },
  {
    number: "02",
    title: "Source Everything in One Stop",
    description:
      "Procure structural cement, ISI steel bars, electrical fittings, and wall finishes from a single trusted yard.",
  },
  {
    number: "03",
    title: "Choose Verified Brands",
    description:
      "Access genuine, factory-fresh stock from leading cement, steel, electrical, and paint manufacturers across Tamil Nadu.",
  },
  {
    number: "04",
    title: "Speed Up Site Dispatch",
    description:
      "Cut down waiting hours with ready godown inventory and coordinated lorry or mini-truck delivery to your project site.",
  },
  {
    number: "05",
    title: "Match Exact Paint & Electrical Specs",
    description:
      "Get computerized shade tinting, waterproofing systems, and load-matched cables, MCBs, and conduits for every stage.",
  },
  {
    number: "06",
    title: "Streamline Project Billing",
    description:
      "Keep site accounts clear with weighbridge-verified weights, transparent daily wholesale rates, and proper GST invoices.",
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
  "Cements",
  "TMT Steels",
  "Paints & Putty",
  "Electricals",
  "Plumbing",
  "Bricks & AAC",
  "Sands & Gravel",
];

export const GALLERY_ITEMS: GalleryItem[] = [
//   {
//     id: "universal-margin-calculator",
//     title: "UltraTech, Ramco & Chettinad Cement",
//     fileName: "Universal Product Margin Calculator .xlsx",
//     format: "50 Kgs",
//     category: "Cements",
//     description:
//       "Enter cost, fees & ads spend — get true net margin per SKU instantly.",
//     image: "/images/real/tool-01.jpg",
//     alt: "Universal Product Margin Calculator spreadsheet showing SKU cost, marketplace fee, shipping, GST, and net margin percentage",
//   },
//   {
//     id: "master-inventory-tracker",
//     title: "Master Inventory Tracker",
//     fileName: "Master Inventory Tracker .xlsx",
//     format: "Excel",
//     category: "Paints & Putty",
//     description:
//       "Live stock levels, reorder alerts and dead-stock aging in one sheet.",
//     image: "/images/real/tool-02.jpg",
//     alt: "Master Inventory Tracker spreadsheet showing warehouse stock levels, reorder alerts, and stock aging chart",
//   },
//   {
//     id: "amazon-ppc-planner",
//     title: "Amazon PPC Campaign Planner",
//     fileName: "Amazon PPC Campaign Planner .xlsx",
//     format: "Excel",
//     category: "Plumbing",
//     description:
//       "Plan budgets and track ACOS, ROAS & CPC campaign by campaign.",
//     image: "/images/real/tool-03.jpg",
//     alt: "Amazon PPC Campaign Planner spreadsheet tracking campaign budgets, ACOS, ROAS, and CPC performance",
//   },
//   {
//     id: "keyword-research-tracker",
//     title: "Keyword Research Tracker",
//     fileName: "Keyword Research Tracker .xlsx",
//     format: "Sheets",
//     category: "Plumbing",
//     description:
//       "Rank tracking with search volume, difficulty and a weekly heatmap.",
//     image: "/images/real/tool-04.jpg",
//     alt: "Keyword Research Tracker sheet showing search volume, keyword difficulty, and weekly ranking heatmap",
//   },
//   {
//     id: "break-even-price-calculator",
//     title: "Break-Even Price Calculator",
//     fileName: "Break-Even Price Calculator .xlsx",
//     format: "Excel",
//     category: "Cements",
//     description:
//       "Know the exact price where you stop losing money on every order.",
//     image: "/images/real/tool-05.jpg",
//     alt: "Break-Even Price Calculator spreadsheet showing minimum viable selling price and cost-margin curve",
//   },
//   {
//     id: "marketplace-fee-comparator",
//     title: "Marketplace Fee Comparator",
//     fileName: "Marketplace Fee Comparator .xlsx",
//     format: "Excel",
//     category: "Cements",
//     description:
//       "Amazon vs Flipkart vs Meesho fees compared side by side per SKU.",
//     image: "/images/real/tool-06.jpg",
//     alt: "Marketplace Fee Comparator spreadsheet comparing referral, closing, and shipping fees across marketplaces",
//   },
//   {
//     id: "return-rto-analysis",
//     title: "Return & RTO Analysis Sheet",
//     fileName: "Return & RTO Analysis Sheet .xlsx",
//     format: "Excel",
//     category: "Electricals",
//     description:
//       "Find the real reason behind returns and cut RTO losses month on month.",
//     image: "/images/real/tool-07.jpg",
//     alt: "Return and RTO Analysis Sheet showing return reasons, RTO percentage, and monthly loss breakdown",
//   },
//   {
//     id: "master-sales-kpi-dashboard",
//     title: "Master Sales & KPI Dashboard",
//     fileName: "Master Sales & KPI Dashboard .xlsx",
//     format: "Excel",
//     category: "TMT Steels",
//     description:
//       "One screen for revenue, orders, AOV, margin and marketplace split.",
//     image: "/images/real/tool-08.jpg",
//     alt: "Master Sales and KPI Dashboard showing revenue, order count, AOV, net profit, and marketplace share charts",
//   },
//   {
//     id: "gst-profit-loss-tracker",
//     title: "GST & Profit-Loss Tracker",
//     fileName: "GST & Profit-Loss Tracker .xlsx",
//     format: "Excel",
//     category: "Bricks & AAC",
//     description:
//       "Monthly P&L with GST input/output and a clean profit waterfall.",
//     image: "/images/real/tool-09.jpg",
//     alt: "GST and Profit-Loss Tracker spreadsheet summarizing monthly revenue, GST input/output, and net profit waterfall",
//   },
//   {
//     id: "order-management-tracker",
//     title: "Order Management Tracker",
//     fileName: "Order Management Tracker .xlsx",
//     format: "Excel",
//     category: "Electricals",
//     description:
//       "Every order from placed to delivered with SLA and payment status.",
//     image: "/images/real/tool-10.jpg",
//     alt: "Order Management Tracker spreadsheet showing order IDs, COD vs prepaid split, courier status, and SLA funnel",
//   },
//   {
//     id: "shipping-partner-comparison",
//     title: "Shipping Partner Comparison",
//     fileName: "Shipping Partner Comparison .xlsx",
//     format: "Excel",
//     category: "Electricals",
//     description:
//       "Compare courier rates, zones, on-time % and RTO before you commit.",
//     image: "/images/real/tool-11.jpg",
//     alt: "Shipping Partner Comparison spreadsheet comparing courier charges, zone rates, and delivery performance",
//   },
//   {
//     id: "supplier-performance-scorecard",
//     title: "Supplier Performance Scorecard",
//     fileName: "Supplier Performance Scorecard .xlsx",
//     format: "Excel",
//     category: "Paints & Putty",
//     description:
//       "Rate every vendor on quality, price, delivery and communication.",
//     image: "/images/real/tool-12.jpg",
//     alt: "Supplier Performance Scorecard spreadsheet evaluating vendor quality, pricing, lead time, and reliability",
//   },
//   {
//     id: "product-research-score",
//     title: "Product Research Score Calculator",
//     fileName: "Product Research Score Calculator .xlsx",
//     format: "Excel",
//     category: "Sands & Gravel",
//     description:
//       "Score any product idea out of 100 before you invest a single rupee.",
//     image: "/images/real/tool-13.jpg",
//     alt: "Product Research Score Calculator spreadsheet scoring product ideas on demand, margin, competition, and viability",
//   },
//   {
//     id: "competitor-price-tracker",
//     title: "Competitor Price Tracker",
//     fileName: "Competitor Price Tracker .xlsx",
//     format: "Excel",
//     category: "Cements",
//     description:
//       "Daily price monitoring with gap analysis and repricing suggestions.",
//     image: "/images/real/tool-14.jpg",
//     alt: "Competitor Price Tracker spreadsheet comparing seller prices, competitor pricing, gaps, and repricing status",
//   },
//   {
//     id: "monthly-cash-flow-planner",
//     title: "Monthly Cash Flow Planner",
//     fileName: "Monthly Cash Flow Planner .xlsx",
//     format: "Excel",
//     category: "Bricks & AAC",
//     description:
//       "Track every rupee in and out with a 12-month running balance.",
//     image: "/images/real/tool-15.jpg",
//     alt: "Monthly Cash Flow Planner spreadsheet displaying inflows, outflows, net cash flow, and 12-month running balance",
//   },
//   {
//     id: "meta-ads-performance-dashboard",
//     title: "Meta Ads Performance Dashboard",
//     fileName: "Meta Ads Performance Dashboard .xlsx",
//     format: "Excel",
//     category: "TMT Steels",
//     description:
//       "Campaign, ad set and creative level ROAS tracking that scales.",
//     image: "/images/real/tool-16.jpg",
//     alt: "Meta Ads Performance Dashboard showing ad spend, revenue, ROAS, CPM, CTR, and creative comparison charts",
//   },
//   {
//     id: "social-media-content-calendar",
//     title: "Social Media Content Calendar",
//     fileName: "Social Media Content Calendar .xlsx",
//     format: "Sheets",
//     category: "Plumbing",
//     description:
//       "30-day posting plan for Instagram, YouTube and WhatsApp.",
//     image: "/images/real/tool-17.jpg",
//     alt: "Social Media Content Calendar spreadsheet organizing 30-day posts across Instagram, YouTube, and WhatsApp",
//   },
//   {
//     id: "amazon-listing-optimisation-checklist",
//     title: "Amazon Listing Optimisation Checklist",
//     fileName: "Amazon Listing Optimisation Checklist .xlsx",
//     format: "Excel",
//     category: "Sands & Gravel",
//     description:
//       "Score every listing out of 100 before it goes live.",
//     image: "/images/real/tool-18.jpg",
//     alt: "Amazon Listing Optimisation Checklist scoring titles, bullet points, images, A+ content, and keywords out of 100",
//   },
//   {
//     id: "employee-salary-attendance-sheet",
//     title: "Employee Salary & Attendance Sheet",
//     fileName: "Employee Salary & Attendance Sheet .xlsx",
//     format: "Excel",
//     category: "Bricks & AAC",
//     description:
//       "Payroll, leaves, overtime and incentives handled in one place.",
//     image: "/images/real/tool-19.jpg",
//     alt: "Employee Salary and Attendance Sheet calculating monthly attendance, overtime, deductions, and net payroll",
//   },
//   {
//     id: "festive-sale-planning-calculator",
//     title: "Festive Sale Planning Calculator",
//     fileName: "Festive Sale Planning Calculator .xlsx",
//     format: "Excel",
//     category: "Sands & Gravel",
//     description:
//       "Plan discounts, stock and ad budget for festive sale events.",
//     image: "/images/real/tool-20.jpg",
//     alt: "Festive Sale Planning Calculator spreadsheet planning discounts, inventory targets, and promotional budgets",
//   },
// ];

// export const HOW_IT_WORKS_STEPS: StepItem[] = [
//   {
//     step: "Step 01",
//     title: "Purchase the Toolkit",
//     description: "Complete your one-time payment of ₹299 at checkout.",
//   },
//   {
//     step: "Step 02",
//     title: "Download Your Files",
//     description:
//       "Receive access to your digital toolkit after successful payment.",
//   },
//   {
//     step: "Step 03",
//     title: "Start Using the Tools",
//     description:
//       "Open the included templates, calculators, and resources and start organizing your business.",
//   },
// ];

// export const AUDIENCE_ITEMS: AudienceItem[] = [
//   {
//     title: "Meesho Sellers",
//     description:
//       "Calculate shipping slabs, return buffers, and daily order payouts with clarity.",
//     tag: "Marketplace",
//   },
//   {
//     title: "Amazon Sellers",
//     description:
//       "Track referral fees, FBA costs, ad ROAS, and SKU-level profitability.",
//     tag: "Marketplace",
//   },
//   {
//     title: "Flipkart Sellers",
//     description:
//       "Monitor settlement cycles, tier charges, inventory cover, and product margins.",
//     tag: "Marketplace",
//   },
//   {
//     title: "Shopify Store Owners",
//     description:
//       "Manage prepaid vs COD orders, marketing budgets, and D2C unit economics.",
//     tag: "D2C Storefront",
//   },
//   {
//     title: "D2C Brand Founders",
//     description:
//       "Centralize financial ledgers, GST summaries, and multi-channel KPIs.",
//     tag: "Brand Ops",
//   },
//   {
//     title: "E-Commerce Beginners",
//     description:
//       "Start with structured checklists and ready spreadsheets instead of blank sheets.",
//     tag: "Getting Started",
//   },
// 1. CEMENTS (3 Images)
  {
    id: "cement-ultratech-ramco-chettinad",
    title: "UltraTech, Ramco & Chettinad Cement",
    fileName: "VP Marketing — Primary Cement Stock",
    format: "50 KG BAGS",
    category: "Cements",
    description:
      "Fresh-batch UltraTech, Ramco Supergrade, and Chettinad OPC & PPC 50 kg bags stored in dry, moisture-protected godowns.",
    image: "/images/vp-marketing/cement-01.jpg",
    alt: "Stacked bags of UltraTech, Ramco, and Chettinad cement inside VP Marketing covered godown",
  },
  {
    id: "cement-acc-series",
    title: "ACC, ACC Suraksha & ACC Concrete+",
    fileName: "VP Marketing — ACC Cement Range",
    format: "OPC & PPC",
    category: "Cements",
    description:
      "Complete ACC range including ACC Standard, ACC Suraksha Power, and ACC Concrete+ Xtra Strong for foundations, columns, and roof slabs.",
    image: "/images/vp-marketing/cement-02.jpg",
    alt: "ACC Cements, ACC Suraksha, and ACC Concrete+ bags arranged on pallets for wholesale dispatch",
  },
  {
    id: "cement-adani-coromandel-jsw-priya",
    title: "Adani, Coromandel, JSW, Parasakthi & Priya",
    fileName: "VP Marketing — Multi-Brand Cement Bay",
    format: "WHOLESALE",
    category: "Cements",
    description:
      "Ready wholesale lorry and mini-truck loads of Adani, Coromandel, JSW, Parasakthi, and Priya cements for residential and commercial sites.",
    image: "/images/vp-marketing/cement-03.jpg",
    alt: "Adani, Coromandel, JSW, Parasakthi, and Priya cement stacks ready for site loading",
  },

  // 2. TMT STEELS (3 Images)
  {
    id: "steel-tata-tiscon-pulkit",
    title: "TATA Tiscon & Pulkit TMT Steel Bars",
    fileName: "VP Marketing — Fe 550D Rebar Yard",
    format: "FE 550D / CRS",
    category: "TMT Steels",
    description:
      "ISI-certified TATA Tiscon 550SD and Pulkit Fe 550D / CRS TMT bars from 8 mm to 32 mm with electronic weighbridge verification.",
    image: "/images/vp-marketing/steel-01.jpg",
    alt: "Full-length bundles of TATA Tiscon and Pulkit TMT steel bars stacked in the VP Marketing yard",
  },
  {
    id: "steel-thirumala-ars",
    title: "Thirumala & ARS Fe 550D TMT Steel",
    fileName: "VP Marketing — Structural Steel Bundles",
    format: "8MM – 25MM",
    category: "TMT Steels",
    description:
      "High-tensile Thirumala and ARS Fe 550D TMT rebars engineered for superior concrete rib grip and coastal corrosion resistance.",
    image: "/images/vp-marketing/steel-02.jpg",
    alt: "Thirumala and ARS TMT steel bundles sorted by diameter size in the wholesale steel section",
  },
  {
    id: "steel-stirrups-binding-dispatch",
    title: "Ready Stirrups, Binding Wire & Weighbridge",
    fileName: "VP Marketing — Steel Loading & Rings",
    format: "WEIGHED LOAD",
    category: "TMT Steels",
    description:
      "Pre-bent TMT stirrup rings, annealed binding wire coils, and direct crane-assisted lorry loading with accurate weight slips.",
    image: "/images/vp-marketing/steel-03.jpg",
    alt: "Ready steel stirrup rings, binding wire coils, and TMT steel loading bay at VP Marketing",
  },

  // 3. PAINTS & PUTTY (3 Images)
  {
    id: "paints-nippon-emulsions",
    title: "Nippon Paint Interior & Exterior Range",
    fileName: "VP Marketing — Authorized Nippon Dealer",
    format: "NIPPON PAINT",
    category: "Paints & Putty",
    description:
      "Authorized Nippon Paint dealership stocking washable interior emulsions, Weatherbond exterior paints, and stain-guard finishes.",
    image: "/images/vp-marketing/paint-01.jpg",
    alt: "Shelves of Nippon Paint interior and exterior emulsion buckets at VP Marketing",
  },
  {
    id: "paints-computerized-tinting",
    title: "Computerized 2,000+ Shade Tinting Counter",
    fileName: "VP Marketing — Nippon Colour Creations",
    format: "SHADE MIXING",
    category: "Paints & Putty",
    description:
      "Instant computerized shade matching and fandeck consultation so contractors and homeowners get exact custom colors on the spot.",
    image: "/images/vp-marketing/paint-02.jpg",
    alt: "Nippon Paint computerized tinting machine and color shade cards at the VP Marketing counter",
  },
  {
    id: "paints-putty-primer-waterproofing",
    title: "Wall Putty, Primers & Waterproofing",
    fileName: "VP Marketing — Surface Prep & Coats",
    format: "FULL SYSTEM",
    category: "Paints & Putty",
    description:
      "Complete wall preparation systems including white cement putty, interior/exterior primers, wood enamels, rollers, and terrace waterproofing.",
    image: "/images/vp-marketing/paint-03.jpg",
    alt: "Wall putty bags, paint primers, waterproofing cans, and painting accessories in store",
  },

  // 4. ELECTRICALS (3 Images)
  {
    id: "electrical-wires-cables",
    title: "ISI FR & FRLS Copper House Wires",
    fileName: "VP Marketing — Wires & Cables Section",
    format: "ISI WIRES",
    category: "Electricals",
    description:
      "Branded flame-retardant multi-strand copper wires in 1.0, 1.5, 2.5, 4.0, and 6.0 sq. mm coils for safe residential and commercial wiring.",
    image: "/images/vp-marketing/electrical-01.jpg",
    alt: "Boxes of ISI-certified FR and FRLS copper house wire coils arranged on display racks",
  },
  {
    id: "electrical-switches-mcbs",
    title: "Modular Switches, MCBs & DB Boxes",
    fileName: "VP Marketing — Switchgear & Panels",
    format: "SWITCHGEAR",
    category: "Electricals",
    description:
      "Complete range of modular switches, sockets, cover plates, MCBs, RCCBs, isolators, and metal distribution boards.",
    image: "/images/vp-marketing/electrical-02.jpg",
    alt: "Modular switch boards, MCB circuit breakers, and distribution boxes displayed at VP Marketing",
  },
  {
    id: "electrical-conduits-lighting",
    title: "PVC Conduits, Junction Boxes & LED Lights",
    fileName: "VP Marketing — Conduits & Lighting",
    format: "ALL TYPES",
    category: "Electricals",
    description:
      "Heavy-gauge PVC electrical conduit pipes, bends, fan boxes, earthing kits, and energy-efficient LED panel and flood lights.",
    image: "/images/vp-marketing/electrical-03.jpg",
    alt: "Bundles of PVC electrical conduit pipes, junction boxes, and LED light fixtures in stock",
  },

  // 5. PLUMBING (3 Images)
  {
    id: "plumbing-cpvc-upvc-swr-pipes",
    title: "CPVC, UPVC & SWR Plumbing Pipes",
    fileName: "VP Marketing — Pipes & Water Lines",
    format: "CPVC / UPVC",
    category: "Plumbing",
    description:
      "Full line of CPVC hot-and-cold water pipes, Schedule 40/80 UPVC pressure pipes, and SWR drainage pipes in all standard diameters.",
    image: "/images/vp-marketing/plumbing-01.jpg",
    alt: "Racks of CPVC, UPVC, and SWR plumbing pipes sorted by size at VP Marketing",
  },
  {
    id: "plumbing-fittings-valves",
    title: "Pipe Fittings, Brass Valves & Solvent Cements",
    fileName: "VP Marketing — Fittings & Valves Rack",
    format: "ALL FITTINGS",
    category: "Plumbing",
    description:
      "Organized inventory of elbows, tees, couplers, unions, brass ball valves, NRVs, Teflon tapes, and CPVC/UPVC solvent cements.",
    image: "/images/vp-marketing/plumbing-02.jpg",
    alt: "Storage bins filled with CPVC and UPVC elbows, tees, brass valves, and plumbing fittings",
  },
  {
    id: "plumbing-water-tanks-sanitary",
    title: "Multi-Layer Water Tanks & Bath Fittings",
    fileName: "VP Marketing — Tanks & Sanitaryware",
    format: "500L – 2000L",
    category: "Plumbing",
    description:
      "UV-stabilized multi-layer overhead water storage tanks, taps, bib cocks, showers, and bathroom sanitary accessories.",
    image: "/images/vp-marketing/plumbing-03.jpg",
    alt: "Overhead water storage tanks and bathroom taps and sanitary fittings on display",
  },

  // 6. BRICKS & AAC (3 Images)
  {
    id: "bricks-aac-blocks-sizes",
    title: "AAC Blocks — 4\", 6\", 8\" & 9\" Sizes",
    fileName: "VP Marketing — Lightweight AAC Blocks",
    format: "4\" 6\" 8\" 9\"",
    category: "Bricks & AAC",
    description:
      "Precision autoclaved aerated concrete blocks in 4-inch, 6-inch, 8-inch, and 9-inch thicknesses for faster, heat-insulated masonry.",
    image: "/images/vp-marketing/bricks-01.jpg",
    alt: "Stacked 4-inch, 6-inch, 8-inch, and 9-inch AAC blocks at the VP Marketing yard",
  },
  {
    id: "bricks-tn-red-clay",
    title: "Tamil Nadu Chamber Red Clay Bricks",
    fileName: "VP Marketing — First-Class Red Bricks",
    format: "TN BRICKS",
    category: "Bricks & AAC",
    description:
      "Well-burnt Tamil Nadu chamber bricks and wire-cut clay bricks selected for uniform dimensions, high strength, and low breakage.",
    image: "/images/vp-marketing/bricks-02.jpg",
    alt: "Neat stacks of Tamil Nadu chamber-burnt red clay bricks ready for site delivery",
  },
  {
    id: "bricks-block-jointing-mortar",
    title: "AAC Block Jointing Mortar & Bulk Unloading",
    fileName: "VP Marketing — Masonry & Site Delivery",
    format: "BULK SUPPLY",
    category: "Bricks & AAC",
    description:
      "Ready-mix AAC block adhesive bags and full tractor or lorry load delivery directly to residential and commercial construction sites.",
    image: "/images/vp-marketing/bricks-03.jpg",
    alt: "AAC block jointing mortar bags alongside palletized blocks ready for truck dispatch",
  },

  // 7. SANDS & GRAVEL (3 Images)
  {
    id: "sands-double-washed-msand",
    title: "Double-Washed M-Sand (Concreting Grade)",
    fileName: "VP Marketing — M-Sand Stock Bay",
    format: "M-SAND",
    category: "Sands & Gravel",
    description:
      "Clean, silt-free double-washed M-Sand graded for high-strength RCC foundations, columns, beams, roof slabs, and brickwork.",
    image: "/images/vp-marketing/sand-01.jpg",
    alt: "Stockpile of double-washed M-Sand at the VP Marketing aggregates yard",
  },
  {
    id: "sands-fine-psand",
    title: "Fine-Graded P-Sand (Plastering Grade)",
    fileName: "VP Marketing — Plastering P-Sand",
    format: "P-SAND",
    category: "Sands & Gravel",
    description:
      "Uniformly screened plastering sand engineered for smooth interior and exterior wall finishes with minimal rebound loss.",
    image: "/images/vp-marketing/sand-02.jpg",
    alt: "Fine-graded P-Sand bay for interior and exterior wall plastering",
  },
  {
    id: "sands-blue-metal-gravel",
    title: "20 mm & 40 mm Crushed Blue Metal Gravel",
    fileName: "VP Marketing — Jalli & Aggregates",
    format: "20MM / 40MM",
    category: "Sands & Gravel",
    description:
      "Hard crushed blue metal aggregates (20 mm concrete jalli, 40 mm base metal, and 12 mm chips) delivered in bulk tipper loads.",
    image: "/images/vp-marketing/sand-03.jpg",
    alt: "Heaps of 20 mm and 40 mm crushed blue metal gravel aggregates ready for tipper loading",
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
    without: "Old-stock or moisture-hardened cement bags that weaken concrete strength",
    with: "Fresh-batch cement straight from company stockyards in dry, covered storage",
  },
  {
    without: "Underweight TMT steel bundles, mixed grades, and hidden loading charges",
    with: "Weighbridge-verified ISI TMT steel bars at transparent daily wholesale rates",
  },
  {
    without: "Running between separate shops for cement, steel, electricals, and paints",
    with: "Complete structural-to-finishing materials under one roof at bulk pricing",
  },
  {
    without: "Duplicate electrical wires, local switches, and zero manufacturer warranty",
    with: "100% genuine ISI-certified cables, MCBs, conduits, and branded fittings",
  },
  {
    without: "Mismatched paint shades, missing primers, and wrong coverage estimates",
    with: "Computerized shade tinting with complete putty, primer, and waterproofing systems",
  },
  {
    without: "Delayed site deliveries and sudden stockouts halting daily mason work",
    with: "Ready bulk inventory with on-time mini-truck and lorry dispatch to your site",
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
    id: "acc-cements",
    title: "ACC Cements",
    count: "4 Variants",
    summary: "Genuine factory-fresh ACC cement bags stored in dry godowns for structural and general construction.",
    tools: [
      "ACC OPC 43 Grade (50 kg Bag)",
      "ACC OPC 53 Grade (50 kg Bag)",
      "ACC PPC Portland Pozzolana Cement",
      "Bulk & Wholesale Site Load Supply",
    ],
  },
  {
    id: "acc-suraksha",
    title: "ACC Suraksha",
    count: "4 Variants",
    summary: "High-durability blended cement engineered for dense concrete, plastering, and crack-resistant masonry.",
    tools: [
      "ACC Suraksha Power Cement (50 kg Bag)",
      "Foundation & Column Concreting Grade",
      "Smooth Interior & Exterior Plastering",
      "Moisture-Resistant Tamper-Proof Packaging",
    ],
  },
  {
    id: "acc-concrete-plus",
    title: "ACC Concrete+",
    count: "4 Variants",
    summary: "Xtra Strong formula designed specifically for high-strength roofs, beams, columns, and heavy slabs.",
    tools: [
      "ACC Concrete+ Xtra Strong (50 kg Bag)",
      "High Early Strength RCC Slab Mix",
      "Dense Concrete for Corrosion Protection",
      "Direct Yard-to-Site Wholesale Dispatch",
    ],
  },
  {
    id: "adani-cement",
    title: "Adani Cement",
    count: "4 Variants",
    summary: "Consistent quality OPC and PPC cement bags for residential houses, apartments, and commercial sites.",
    tools: [
      "Adani OPC 53 Grade Cement",
      "Adani OPC 43 Grade Cement",
      "Adani PPC Blended Cement",
      "Full Lorry & Mini-Truck Wholesale Orders",
    ],
  },
  {
    id: "coromandel-cement",
    title: "Coromandel Cement",
    count: "4 Variants",
    summary: "Trusted South Indian cement brand known for high compressive strength and superior workability.",
    tools: [
      "Coromandel King OPC 53 Grade",
      "Coromandel King OPC 43 Grade",
      "Coromandel King PPC Cement",
      "Bulk Contractor & Dealer Supply",
    ],
  },
  {
    id: "ramco-cement",
    title: "Ramco Cement",
    count: "4 Variants",
    summary: "Tamil Nadu's leading cement range for long-lasting RCC structures, brickwork, and smooth finishes.",
    tools: [
      "Ramco Supergrade PPC Cement",
      "Ramco OPC 53 Grade Structural Cement",
      "Ramco Supercrete High-Strength Cement",
      "Fresh Batch Stock with GST Billing",
    ],
  },
  {
    id: "chettinad-cement",
    title: "Chettinad Cement",
    count: "4 Variants",
    summary: "High-fineness cement offering strong bonding, low heat of hydration, and durable concrete performance.",
    tools: [
      "Chettinad Super Grade PPC",
      "Chettinad OPC 53 Grade Cement",
      "Chettinad OPC 43 Grade Cement",
      "Wholesale Project & Retail Bag Supply",
    ],
  },
  {
    id: "ultratech-cement",
    title: "UltraTech Cement",
    count: "4 Variants",
    summary: "India's No. 1 cement available in fresh wholesale lots for foundations, roofs, and waterproofing.",
    tools: [
      "UltraTech OPC 53 Grade (50 kg Bag)",
      "UltraTech PPC Portland Pozzolana Cement",
      "UltraTech Weather Plus Damp-Proof Cement",
      "Scheduled Multi-Load Site Delivery",
    ],
  },
  {
    id: "jsw-cement",
    title: "JSW Cement",
    count: "4 Variants",
    summary: "Eco-friendly slag and composite cement delivering superior long-term strength and sulfate resistance.",
    tools: [
      "JSW Concreel HD High-Strength Cement",
      "JSW Portland Slag Cement (PSC)",
      "JSW Portland Pozzolana Cement (PPC)",
      "Coastal & Heavy Foundation Grade Supply",
    ],
  },
  {
    id: "parasakthi-cement",
    title: "Parasakthi Cement",
    count: "3 Variants",
    summary: "Reliable regional cement preferred by Tamil Nadu masons for uniform setting and strong brickwork.",
    tools: [
      "Parasakthi OPC 53 Grade Cement",
      "Parasakthi PPC Blended Cement",
      "Wholesale Bag & Lorry Load Dispatch",
    ],
  },
  {
    id: "priya-cement",
    title: "Priya Cement",
    count: "4 Variants",
    summary: "High-strength cement formulated for fast-paced residential construction, plastering, and RCC work.",
    tools: [
      "Priya OPC 53 Grade Cement",
      "Priya OPC 43 Grade Cement",
      "Priya PPC Portland Pozzolana Cement",
      "Ready Godown Stock at Wholesale Rates",
    ],
  },

  // --- BRICK MATERIALS (12–16) ---
  {
    id: "aac-block-4",
    title: "AAC Block — 4\"",
    count: "4 Specs",
    summary: "Lightweight 4-inch autoclaved aerated concrete blocks ideal for internal partition walls and remodeling.",
    tools: [
      "4-Inch Standard Size (600 × 200 × 100 mm)",
      "Lightweight Design Reduces Dead Load",
      "Precision Edges for Thin-Bed Mortar",
      "Palletized & Loose Load Site Delivery",
    ],
  },
  {
    id: "aac-block-6",
    title: "AAC Block — 6\"",
    count: "4 Specs",
    summary: "6-inch AAC blocks offering strong acoustic insulation and faster masonry for internal and corridor walls.",
    tools: [
      "6-Inch Standard Size (600 × 200 × 150 mm)",
      "High Fire & Sound Insulation Rating",
      "3× Faster Laying Than Conventional Bricks",
      "Bulk Contractor Pricing Available",
    ],
  },
  {
    id: "aac-block-8",
    title: "AAC Block — 8\"",
    count: "4 Specs",
    summary: "8-inch thermal-insulated AAC blocks built for exterior walls to keep interiors cooler in Tamil Nadu heat.",
    tools: [
      "8-Inch Standard Size (600 × 200 × 200 mm)",
      "Superior Heat & Thermal Insulation",
      "Low Water Absorption & Zero Efflorescence",
      "Full Truckload & Part-Load Dispatch",
    ],
  },
  {
    id: "aac-block-9",
    title: "AAC Block — 9\"",
    count: "4 Specs",
    summary: "Heavy-duty 9-inch AAC blocks engineered for main exterior walls and high-strength structural masonry.",
    tools: [
      "9-Inch Standard Size (600 × 200 × 225 mm)",
      "Maximum Wall Thickness & Load Stability",
      "High Compressive Strength & Crack Resistance",
      "Direct Site Unloading Support",
    ],
  },
  {
    id: "normal-bricks-tn",
    title: "Normal Bricks (TN)",
    count: "4 Types",
    summary: "Well-burnt Tamil Nadu red clay bricks sorted for uniform shape, ringing strength, and strong mortar grip.",
    tools: [
      "First-Class Chamber Burnt Red Bricks",
      "Machine-Made Wire-Cut Clay Bricks",
      "Traditional Country Bricks (Naatu Sengal)",
      "Full Tractor & Lorry Load Delivery",
    ],
  },

  // --- TMT STEELS (17–20) ---
  {
    id: "pulkit-steel",
    title: "Pulkit Steel",
    count: "6 Sizes",
    summary: "ISI-certified Fe 550D and CRS TMT bars offering high ductility, bendability, and earthquake resistance.",
    tools: [
      "8 mm & 10 mm TMT Bars (Stirrups & Slabs)",
      "12 mm & 16 mm TMT Bars (Beams & Columns)",
      "20 mm & 25 mm Heavy Structural TMT Bars",
      "Fe 550D & Corrosion-Resistant (CRS) Grades",
      "Weighbridge-Verified Exact Tonnage",
      "Binding Wire & Ready Stirrup Rings",
    ],
  },
  {
    id: "tata-tiscon",
    title: "TATA Tiscon",
    count: "6 Sizes",
    summary: "India's premier Fe 550SD TMT rebars with superior rib pattern for unmatched concrete bonding strength.",
    tools: [
      "8 mm & 10 mm TATA Tiscon 550SD Rebars",
      "12 mm & 16 mm TATA Tiscon 550SD Rebars",
      "20 mm, 25 mm & 32 mm Heavy Rebars",
      "TATA Tiscon Superlinks Ready Stirrups",
      "100% Genuine Mill Test Certificate (MTC)",
      "Transparent Daily Wholesale Steel Rates",
    ],
  },
  {
    id: "thirumala-steel",
    title: "Thirumala Steel",
    count: "6 Sizes",
    summary: "Trusted Tamil Nadu Fe 550D TMT steel bars engineered for high tensile strength and long-term durability.",
    tools: [
      "8 mm & 10 mm Thirumala Fe 550D Bars",
      "12 mm & 16 mm Thirumala Fe 550D Bars",
      "20 mm & 25 mm Thirumala Fe 550D Bars",
      "Uniform Rib Grip & Superior Weldability",
      "Electronic Weighbridge Slip with Every Load",
      "Direct Yard-to-Site Lorry Dispatch",
    ],
  },
  {
    id: "ars-steel",
    title: "ARS Steel",
    count: "6 Sizes",
    summary: "High-strength Fe 550D and CRS TMT bars built to withstand coastal humidity and heavy structural loads.",
    tools: [
      "8 mm & 10 mm ARS Fe 550D TMT Bars",
      "12 mm & 16 mm ARS Fe 550D TMT Bars",
      "20 mm & 25 mm ARS Fe 550D TMT Bars",
      "ARS CRS Corrosion-Resistant Steel Series",
      "ISI Certified Quality & Exact Bundle Weight",
      "Wholesale Contractor & Builder Supply",
    ],
  },

  // --- PAINTS, PLUMBING, ELECTRICALS & SANDS (21–24) ---
  {
    id: "nippon-paint",
    title: "Nippon Paint",
    count: "6 Solutions",
    summary: "Authorized Nippon Paint dealer offering computerized shade tinting and complete interior-exterior systems.",
    tools: [
      "Interior Luxury & Washable Emulsions",
      "Exterior Weatherbond Dust-Proof Paints",
      "Wall Putty, Interior & Exterior Primers",
      "Terrace & Bathroom Waterproofing Solutions",
      "Wood Finishes, Metal Enamels & Thinners",
      "Computerized 2,000+ Shade Tinting Machine",
    ],
  },
  {
    id: "plumbing-materials",
    title: "Plumbing Materials",
    count: "6 Categories",
    summary: "Complete residential and commercial plumbing pipes, fittings, valves, and water storage solutions.",
    tools: [
      "CPVC Hot & Cold Water Pipes & Fittings",
      "UPVC & Schedule 40/80 Pressure Pipes",
      "SWR Drainage Pipes, Bends & Traps",
      "Brass Ball Valves, Gate Valves & NRVs",
      "Overhead Multi-Layer Water Storage Tanks",
      "Taps, Showers, Solvent Cements & Clamps",
    ],
  },
  {
    id: "electrical-materials",
    title: "Electrical Materials",
    count: "6 Categories",
    summary: "100% genuine ISI-marked wires, switchgear, conduits, and lighting for safe residential and commercial wiring.",
    tools: [
      "FR & FRLS Multi-Strand Copper House Wires",
      "MCBs, RCCBs, Isolators & Distribution Boards",
      "Modular Switches, Sockets & Cover Plates",
      "Heavy-Gauge PVC Conduits, Bends & Junction Boxes",
      "LED Panel Lights, Flood Lights & Ceiling Fans",
      "Earthing Kits, Armoured Cables & Accessories",
    ],
  },
  {
    id: "sand-and-gravel",
    title: "M-Sand, P-Sand & Gravel",
    count: "5 Materials",
    summary: "Double-washed construction aggregates and crushed blue metal delivered in bulk tipper and lorry loads.",
    tools: [
      "Double-Washed M-Sand (Concreting & Brickwork)",
      "Fine Graded P-Sand (Smooth Wall Plastering)",
      "20 mm Blue Metal Gravel (RCC Roof & Column Jalli)",
      "40 mm & 12 mm Crushed Stone Aggregates",
      "Bulk Unit & Tonnage Delivery to Project Site",
    ],
  },
];

export const FORMAT_BREAKDOWN = [
  { label: "Excel / Google Sheets", detail: "Calculators, Quotations & Shipment" },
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
    question: "What building materials and brands are stocked at VP Marketing?",
    answer:
      "VP Marketing stocks complete foundation-to-finish materials under one roof: Cements (ACC, ACC Suraksha, ACC Concrete+, Adani, Coromandel, Ramco, Chettinad, UltraTech, JSW, Parasakthi, and Priya), TMT Steels (TATA Tiscon, Pulkit Steel, Thirumala, and ARS), Paints (Authorized Nippon Paint Dealer), Bricks & Blocks (4', 6', 8', and 9' AAC Blocks plus Tamil Nadu chamber red clay bricks), Plumbing & Electricals (all residential and commercial types), and Aggregates (double-washed M-Sand, P-Sand, and crushed blue metal gravel).",
  },
  {
    id: "physical-or-digital",
    question: "Do you supply both wholesale contractor loads and retail home-builder quantities?",
    answer:
      "Yes. Whether you are a civil contractor ordering full lorry loads of cement and steel or a homeowner buying materials stage-by-stage for an individual house, VP Marketing supplies both bulk project orders and smaller mini-truck or counter quantities at transparent wholesale pricing.",
  },
  {
    id: "how-to-receive",
    question: "How is TMT steel weight verified before dispatch?",
    answer:
      "All TATA Tiscon, Pulkit, Thirumala, and ARS TMT bars (8 mm to 32 mm, Fe 550D and CRS grades) follow BIS IS 1786 specifications and are weighed on an electronic weighbridge before leaving the yard, with printed weight slips and Mill Test Certificates provided on request.",
  },
  {
    id: "one-time-payment",
    question: "How do you ensure cement bags and AAC blocks arrive fresh and undamaged?",
    answer:
      "All 11 cement brands are stored on raised wooden pallets inside dry, covered godowns and dispatched on a first-in, first-out basis to prevent moisture hardening. AAC blocks (4', 6', 8', and 9') and Tamil Nadu red bricks are stacked cleanly for organized loading and minimal transit breakage.",
  },
  {
    id: "beginner-friendly",
    question: "Do you provide GST tax invoices and Tamil Nadu e-Way Bills?",
    answer:
      "Yes. Every purchase comes with a proper GST tax invoice so registered builders, contractors, and dealers can claim Input Tax Credit, and e-Way Bills are generated prior to dispatch for intra-state Tamil Nadu consignments exceeding ₹1,00,000.",
  },
  {
    id: "excel-google-sheets",
    question: "Can I get custom Nippon Paint shades mixed on the spot at VP Marketing?",
    answer:
      "Yes. As an authorized Nippon Paint dealer, VP Marketing operates an in-store computerized tinting counter with 2,000+ shades across interior emulsions, Weatherbond exterior paints, wall putty, primers, wood enamels, and terrace waterproofing chemicals.",
  },
  {
    id: "marketplaces",
    question: "Are your electrical wires and plumbing pipes ISI-certified?",
    answer:
      "Yes. Our electrical section stocks BIS/ISI-marked FR and FRLS multi-strand copper wires, MCBs, RCCBs, modular switches, and heavy-gauge PVC conduits, while our plumbing range covers standard CPVC, UPVC, and SWR pipes, brass valves, and multi-layer water tanks.",
  },
  {
    id: "technical-knowledge",
    question: "How are M-Sand, P-Sand, and blue metal gravel measured and delivered?",
    answer:
      "Double-washed concreting M-Sand, fine plastering P-Sand, and 20 mm / 40 mm crushed blue metal gravel are measured in standard Tamil Nadu construction units (100 cft per unit) or metric tonnage and delivered directly to your site by tipper lorry.",
  },
  {
    id: "future-updates",
    question: "How fast is site delivery across Tamil Nadu, and are unloading charges separate?",
    answer:
      "In-stock items are typically dispatched the same day or on your scheduled morning slot via mini-truck, lorry, or crane-mounted vehicle depending on order size and site distance. Any transport or site-unloading charges are confirmed upfront before billing.",
  },
  {
    id: "download-trouble",
    question: "How do I lock in today's wholesale rate for cement and TMT steel?",
    answer:
      "Because cement and TMT steel prices fluctuate with daily market rates, you can share your Bill of Quantities (BOQ) or material list at the VP Marketing counter or via phone/WhatsApp to receive an itemized same-day wholesale quote.",
  },
];
