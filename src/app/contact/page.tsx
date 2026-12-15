import type { Metadata } from "next";
import { Phone, Clock } from "lucide-react";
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
        If you have questions before purchasing, need help for materials doubts
        ,or require assistance with an existing order, please
        reach out using the support details below.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#151F35] p-5">
          <div className="flex items-center gap-2.5 text-white">
            <Phone className="h-5 w-5 text-[#8AB6FF]" aria-hidden="true" />
            <h2 className="text-base font-bold">Support Phone & What's app number</h2>
          </div>
          <p className="mt-2 text-sm text-[#AAB7D0]">
            <a
              href="tel:+917667701770"
              className="font-semibold text-[#FFC83D] underline underline-offset-2 hover:text-white"
            >
              7667701770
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
          For Faster Quote &amp; Dispatch Assistance
        </h2>
        <p>
          When calling or messaging{" "}
          <a
            href="tel:+917667701770"
            className="font-semibold text-[#FFC83D] underline underline-offset-2 hover:text-white"
          >
            7667701770
          </a>{" "}
          for a material quote or delivery update, please share your site location,
          required brands and quantities (cement bags, TMT steel sizes, paint, or
          aggregates), or your GST invoice / weighbridge slip number so our yard team
          can assist you quickly.
        </p>
      </section>
    </PolicyShell>
  );
}
