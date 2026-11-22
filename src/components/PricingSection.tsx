import {
  ArrowRight,
  Check,
  CreditCard,
  Download,
  Repeat,
  Sparkles,
} from "lucide-react";
import { PRICING_INCLUDED, TRUST_ITEMS } from "@/data/toolkit";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

const TRUST_ICONS = [CreditCard, Download, Repeat, Sparkles];

export function PricingSection() {
  const subLabel = "One-Time Payment • Instant Digital Delivery";

  return (
    <section
      id="pricing"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC83D]">
            Transparent One-Time Pricing
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Get the Complete Toolkit for Just{" "}
            <span className="text-[#397BFF]">{siteConfig.priceDisplay}</span>
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            One payment. Lifetime access to your purchased bundle. No monthly fees.
          </p>
        </div>

        {/* Single Focused Pricing Card */}
        <div className="mx-auto mt-10 max-w-xl overflow-hidden rounded-2xl border border-[#397BFF]/50 bg-[#151F35] shadow-2xl shadow-[#397BFF]/15">
          <div className="h-1.5 w-full bg-gradient-to-r from-[#397BFF] via-[#60A5FA] to-[#7C3AED]" />

          <div className="p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#8AB6FF]">
              {siteConfig.productName}
            </p>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-4xl font-extrabold tracking-tight text-[#FFC83D] sm:text-5xl">
                {siteConfig.priceDisplay}
              </span>
              <span className="rounded-md border border-white/10 bg-[#080D1B] px-2.5 py-1 text-xs font-semibold text-white">
                One-Time Payment
              </span>
            </div>

            <p className="mt-2 text-sm font-medium text-[#AAB7D0]">
              Lifetime Access to the Purchased Toolkit
            </p>

            <div className="my-6 h-px bg-white/10" />

            <ul className="space-y-3">
              {PRICING_INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-white sm:text-base"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <CheckoutLink className="cta-glow mt-8 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-center text-[15px] font-bold text-white transition-all sm:px-6 sm:text-base">
              <span>Get Instant Access for {siteConfig.priceDisplay}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </CheckoutLink>

            <p className="mt-3 text-center text-xs font-medium text-[#AAB7D0]">
              {subLabel}
            </p>
          </div>
        </div>

        {/* Trust & Purchase Reassurance */}
        <div className="mt-12 border-t border-white/10 pt-10">
          <h3 className="text-center text-lg font-bold text-white sm:text-xl">
            Simple, Secure &amp; Ready When You Are.
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = TRUST_ICONS[idx];
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#080D1B]/60 p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#397BFF]/15 text-[#8AB6FF]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#AAB7D0]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
