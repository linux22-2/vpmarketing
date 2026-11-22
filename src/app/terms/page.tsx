import type { Metadata } from "next";
import { PolicyShell } from "@/components/PolicyShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using ${siteConfig.productName}.`,
};

export default function TermsPage() {
  return (
    <PolicyShell
      title="Terms & Conditions"
      subtitle={`Last updated: ${siteConfig.lastUpdated}`}
    >
      <p>
        By purchasing or downloading the {siteConfig.productName} from{" "}
        {siteConfig.brandName}, you agree to the following terms of use.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          1. Digital Product License
        </h2>
        <p>
          Your one-time payment of {siteConfig.priceDisplay} grants you a
          non-exclusive, non-transferable license for personal and internal
          business use across your online stores and seller accounts.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          2. Permitted &amp; Prohibited Use
        </h2>
        <p>
          You may customize the included spreadsheets, calculators, dashboards,
          and templates for your own business operations. You may not resell,
          redistribute, publish, or share the raw toolkit files as a competing
          product or free bundle.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          3. Marketplace Disclaimer
        </h2>
        <p>
          This toolkit is an independent digital resource. References to Meesho,
          Amazon, Flipkart, or Shopify are purely descriptive. {siteConfig.brandName}{" "}
          is not affiliated with, sponsored by, or endorsed by any marketplace.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          4. Informational Purpose
        </h2>
        <p>
          Calculators, tax templates, and planning sheets are provided to help
          organize business data. Always verify marketplace commission updates,
          shipping slabs, and GST filings with official portal records or your
          qualified accountant.
        </p>
      </section>
    </PolicyShell>
  );
}
