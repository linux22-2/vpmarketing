const DEFAULT_CHECKOUT_URL =
  "https://www.earlycaves.com/dp/6b02df31c69870d06948b7f8";

const rawCheckoutUrl =
  process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim() || DEFAULT_CHECKOUT_URL;
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://sellerkit.example.com";
const rawSupportEmail =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
  "support@sellerkit.example.com";

export const siteConfig = {
  brandName: "SellerKit",
  productName: "Ultimate E-Commerce Seller Toolkit",
  tagline: "Sell Smarter. Grow Faster.",
  description:
    "Ready-to-use e-commerce profit calculators, inventory trackers, seller dashboards, finance templates, and checklists for Indian online sellers.",
  price: 299,
  priceDisplay: "₹299",
  currency: "INR",
  accessType: "Lifetime Access — One-Time Payment",
  siteUrl: rawSiteUrl.replace(/\/+$/, ""),
  supportEmail: rawSupportEmail,
  supportHours: "Monday to Saturday, 10:00 AM – 6:00 PM IST",
  checkoutUrl: rawCheckoutUrl,
  isExternalCheckoutConfigured: rawCheckoutUrl.length > 0,
  getCheckoutHref(): string {
    return this.isExternalCheckoutConfigured ? this.checkoutUrl : "/checkout";
  },
  isExternalCheckout(): boolean {
    return (
      this.isExternalCheckoutConfigured &&
      /^https?:\/\//i.test(this.checkoutUrl)
    );
  },
  lastUpdated: "November 2026",
} as const;
