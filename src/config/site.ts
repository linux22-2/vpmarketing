// const DEFAULT_CHECKOUT_URL =
//   "https://www.earlycaves.com/dp/6b02df31c69870d06948b7f8";

// const rawCheckoutUrl =
//   process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim() || DEFAULT_CHECKOUT_URL;
// const rawSiteUrl =
//   process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://sellerkit.example.com";
const rawSupportEmail =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
  "support@sellerkit.example.com";

export const siteConfig = {
  brandName: "VP Marketing",
  productName: "Cement, Steel, Electrical & Paint Shop",
  tagline: "Buy Smarter. Build Faster.",
  description:
    "VP Marketing is a comprehensive e-commerce platform designed to streamline the buying process for construction materials. Our platform offers a wide range of products, including cement, steel, electrical supplies, and paint, all sourced from trusted suppliers. With our user-friendly interface and advanced search capabilities, customers can easily find the materials they need for their construction projects. We prioritize quality, affordability, and convenience, ensuring that our customers have access to the best products at competitive prices. Whether you're a contractor, builder, or DIY enthusiast, VP Marketing is your go-to destination for all your construction material needs.",
  price: 300,
  priceDisplay: "₹300",
  currency: "INR",
  accessType: "100% Guaranteed",
  siteUrl: "https://vpmarketing.netlify.app",
  supportEmail: rawSupportEmail,
  supportHours: "Monday to Saturday, 09:00 AM – 08:00 PM IST",
  checkoutUrl: "#contact",
  isExternalCheckoutConfigured: false,
  // checkoutUrl: rawCheckoutUrl,
  // isExternalCheckoutConfigured: rawCheckoutUrl.length > 0,
  // getCheckoutHref(): string {
  //   return this.isExternalCheckoutConfigured ? this.checkoutUrl : "/checkout";
  // },
  // isExternalCheckout(): boolean {
  //   return (
  //     this.isExternalCheckoutConfigured &&
  //     /^https?:\/\//i.test(this.checkoutUrl)
  //   );
  // },
  lastUpdated: "January 2027",
} as const;
