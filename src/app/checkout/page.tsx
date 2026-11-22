import type { Metadata } from "next";
import Link from "next/link";
import { Check, ExternalLink, Info } from "lucide-react";
import { PolicyShell } from "@/components/PolicyShell";
import { PRICING_INCLUDED } from "@/data/toolkit";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Checkout",
  description: `Complete your order for ${siteConfig.productName} (${siteConfig.priceDisplay} one-time payment).`,
};

export default function CheckoutPage() {
  const externalConfigured = siteConfig.isExternalCheckoutConfigured;

  return (
    <PolicyShell
      title="Order Summary & Checkout"
      subtitle={`${siteConfig.productName} — ${siteConfig.accessType}`}
    >
      <div className="rounded-xl border border-white/10 bg-[#151F35] p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
              Digital Product Bundle
            </p>
            <h2 className="mt-1 text-lg font-bold text-white">
              {siteConfig.productName}
            </h2>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-[#FFC83D]">
              {siteConfig.priceDisplay}
            </span>
            <p className="text-xs text-[#AAB7D0]">One-Time Payment</p>
          </div>
        </div>

        <ul className="mt-4 space-y-2.5">
          {PRICING_INCLUDED.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-sm text-white"
            >
              <Check
                className="h-4 w-4 shrink-0 text-[#22C55E]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {externalConfigured ? (
          <div className="mt-6">
            <a
              href={siteConfig.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#397BFF] px-5 py-3 text-base font-bold text-white transition-colors hover:bg-[#2B68E8]"
            >
              <span>Proceed to Payment ({siteConfig.priceDisplay})</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-[#FFC83D]/30 bg-[#080D1B]/80 p-4 text-sm">
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC83D]"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <p className="font-semibold text-white">
                  Checkout Link Configuration Point
                </p>
                <p className="text-[#AAB7D0]">
                  Connect your payment provider (such as Razorpay Payment Link,
                  Cashfree, Cosmofeed, or Topmate) by setting{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#FFC83D]">
                    NEXT_PUBLIC_CHECKOUT_URL
                  </code>{" "}
                  in your environment or updating{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-[#8AB6FF]">
                    src/config/site.ts
                  </code>
                  . Once configured, every CTA button routes directly to your
                  live payment checkout.
                </p>
                <p className="text-xs text-[#AAB7D0]">
                  Need help with an existing order or pre-purchase question?{" "}
                  <Link
                    href="/contact"
                    className="font-semibold text-[#8AB6FF] underline underline-offset-2 hover:text-white"
                  >
                    Contact Support
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </PolicyShell>
  );
}
