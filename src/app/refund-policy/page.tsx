import type { Metadata } from "next";
import Link from "next/link";
import { PolicyShell } from "@/components/PolicyShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `Order assistance and refund review policy for ${siteConfig.productName}.`,
};

export default function RefundPolicyPage() {
  return (
    <PolicyShell
      title="Refund Policy"
      subtitle={`Last updated: ${siteConfig.lastUpdated}`}
    >
      <p>
        We want your purchase of the {siteConfig.productName} to be smooth and
        transparent. If you encounter any technical problem accessing your
        files, duplicate payment, or billing discrepancy, our support team is
        here to help resolve it promptly.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          1. Access &amp; Technical Issues
        </h2>
        <p>
          If your download link does not open, a file fails to download
          properly, or you did not receive your access email after payment,
          contact us with your order details and we will verify your purchase
          and provide direct access assistance.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          2. Duplicate Charges &amp; Billing Review
        </h2>
        <p>
          In the event of an accidental duplicate transaction or failed payment
          deduction, share your payment reference ID with{" "}
          <a
            href={`mailto:${siteConfig.supportEmail}`}
            className="font-semibold text-[#8AB6FF] underline underline-offset-2"
          >
            {siteConfig.supportEmail}
          </a>{" "}
          so we can review and coordinate resolution with the payment provider.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-white">
          3. How to Submit a Request
        </h2>
        <p>
          Please reach out via our{" "}
          <Link
            href="/contact"
            className="font-semibold text-[#8AB6FF] underline underline-offset-2"
          >
            Contact Us
          </Link>{" "}
          page with the email address used at checkout and your transaction
          reference number.
        </p>
      </section>
    </PolicyShell>
  );
}
