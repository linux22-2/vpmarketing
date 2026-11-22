import { ArrowRight } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/toolkit";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC83D]">
            Simple Digital Delivery
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Get Started in Three Simple Steps.
          </h2>
        </div>

        <div className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col rounded-xl border border-white/10 bg-[#151F35] p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#397BFF]/15 font-mono text-sm font-bold text-[#8AB6FF] ring-1 ring-[#397BFF]/30">
                  0{idx + 1}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FFC83D]">
                  {item.step}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#AAB7D0]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <CheckoutLink className="inline-flex min-h-[52px] w-full max-w-sm items-center justify-center gap-2 rounded-xl bg-[#397BFF] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[#397BFF]/20 transition-colors hover:bg-[#2B68E8] sm:w-auto">
            <span>Get Instant Access — {siteConfig.priceDisplay}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CheckoutLink>
        </div>
      </div>
    </section>
  );
}
