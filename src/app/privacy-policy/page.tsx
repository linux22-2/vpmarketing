import type { Metadata } from "next";
import { PolicyShell } from "@/components/PolicyShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.brandName} and ${siteConfig.productName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyShell
      title="Privacy Policy"
      subtitle={`Last updated: ${siteConfig.lastUpdated}`}
    >
      <p>
        {siteConfig.brandName} respects your privacy. This Privacy Policy
        explains how information is handled when you browse this website or
        purchase the {siteConfig.productName}.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          1. Information Collected During Checkout
        </h2>
        <p>
          When you purchase the toolkit, our configured payment processor
          collects the details necessary to process your transaction and deliver
          your digital files (such as your name, email address, and payment
          reference). Payment card or UPI credentials are handled directly by
          the payment provider and are not stored on this website.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          2. How Your Information Is Used
        </h2>
        <p>
          Contact information is used strictly to deliver your digital download
          link, send order confirmation receipts, and respond to support
          requests sent to{" "}
          <span className="text-white">{siteConfig.supportEmail}</span>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          3. Data Sharing &amp; Retention
        </h2>
        <p>
          We do not sell or rent customer contact details to third parties.
          Order records are retained only as needed for customer support,
          download re-delivery, and applicable accounting requirements.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">4. Contact</h2>
        <p>
          For privacy-related questions or requests, email{" "}
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="font-semibold text-[#8AB6FF] underline underline-offset-2"
          >
            {siteConfig.supportEmail}
          </a>
          .
        </p>
      </section>
    </PolicyShell>
  );
}
