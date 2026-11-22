import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PainPoints } from "@/components/PainPoints";
import { BenefitsSection } from "@/components/BenefitsSection";
import { ToolkitModules } from "@/components/ToolkitModules";
import { ProductGallery } from "@/components/ProductGallery";
import { HowItWorks } from "@/components/HowItWorks";
import { AudienceSection } from "@/components/AudienceSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { ToolkitSummary } from "@/components/ToolkitSummary";
import { PricingSection } from "@/components/PricingSection";
import { FAQSection } from "@/components/FAQSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: siteConfig.productName,
    description: siteConfig.description,
    image: `${siteConfig.siteUrl}/images/hero-toolkit-showcase.png`,
    brand: {
      "@type": "Brand",
      name: siteConfig.brandName,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: siteConfig.currency,
      price: String(siteConfig.price),
      availability: "https://schema.org/InStock",
      url: siteConfig.siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Header />
      <main id="main-content">
        <HeroSection />
        <PainPoints />
        <BenefitsSection />
        <ToolkitModules />
        <ProductGallery />
        <HowItWorks />
        <AudienceSection />
        <ComparisonSection />
        <ToolkitSummary />
        <PricingSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
