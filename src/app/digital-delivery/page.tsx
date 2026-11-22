import type { Metadata } from "next";
import Link from "next/link";
import { PolicyShell } from "@/components/PolicyShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Digital Delivery Policy",
  description: `How ${siteConfig.productName} digital files are delivered after checkout.`,
};

export default function DigitalDeliveryPolicyPage() {
  return (
    <PolicyShell
      title="Digital Delivery Policy"
      subtitle={`Last updated: ${siteConfig.lastUpdated}`}
    >
      <p>
        The {siteConfig.productName} is a 100% digital product. No physical
        package or printed material is shipped.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          1. Instant Access After Payment
        </h2>
        <p>
          Upon successful completion of your {siteConfig.priceDisplay} one-time
          payment, you receive immediate digital access to download the toolkit
          bundle, along with an email copy containing your access link.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          2. Email &amp; Spam Folder Check
        </h2>
        <p>
          Please ensure your email address is entered accurately during
          checkout. If you do not see the confirmation email within a few
          minutes, check your Promotions or Spam folder.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          3. Re-Delivery Support
        </h2>
        <p>
          If you misplace your download link or run into any access error,
          visit our{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#8AB6FF] underline underline-offset-2"
          >
            Contact Us
          </Link>{" "}
          page or email{" "}
          <span className="text-white">{siteConfig.supportEmail}</span> with
          your payment reference for re-delivery.
        </p>
      </section>
    </PolicyShell>
  );
}
