import type { Metadata } from "next";
import { Mail, Clock } from "lucide-react";
import { PolicyShell } from "@/components/PolicyShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get support for ${siteConfig.productName} downloads, order queries, and general assistance.`,
};

export default function ContactPage() {
  return (
    <PolicyShell
      title="Contact Us"
      subtitle={`Support for ${siteConfig.productName}`}
    >
      <p>
        If you have questions before purchasing, need help accessing your
        digital download, or require assistance with an existing order, please
        reach out using the support details below.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#151F35] p-5">
          <div className="flex items-center gap-2.5 text-white">
            <Mail className="h-5 w-5 text-[#8AB6FF]" aria-hidden="true" />
            <h2 className="text-base font-bold">Support Email</h2>
          </div>
          <p className="mt-2 text-sm text-[#AAB7D0]">
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="font-semibold text-[#FFC83D] underline underline-offset-2 hover:text-white"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#151F35] p-5">
          <div className="flex items-center gap-2.5 text-white">
            <Clock className="h-5 w-5 text-[#8AB6FF]" aria-hidden="true" />
            <h2 className="text-base font-bold">Support Hours</h2>
          </div>
          <p className="mt-2 text-sm text-[#AAB7D0]">
            {siteConfig.supportHours}
          </p>
        </div>
      </div>

      <section className="space-y-2 pt-2">
        <h2 className="text-lg font-bold text-white">
          For Faster Download Assistance
        </h2>
        <p>
          When writing about an order or download link, please include the email
          address used during checkout and your payment transaction reference so
          we can locate your order quickly.
        </p>
      </section>
    </PolicyShell>
  );
}
