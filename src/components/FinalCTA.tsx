import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          Your Business Deserves Better Tools.
        </h2>

        <p className="mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-[#AAB7D0] sm:text-lg">
          Spend less time building spreadsheets and organizing repetitive tasks.
          Get practical resources designed for everyday e-commerce operations.
        </p>

        <p className="mt-6 text-xl font-extrabold text-[#FFC83D] sm:text-2xl">
          {siteConfig.priceDisplay} — One-Time Payment
        </p>

        <div className="mt-6 flex justify-center">
          <CheckoutLink className="inline-flex min-h-[52px] w-full max-w-sm items-center justify-center gap-2 rounded-xl bg-[#397BFF] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-[#397BFF]/25 transition-colors hover:bg-[#2B68E8] sm:w-auto">
            <span>Get Your Toolkit Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CheckoutLink>
        </div>

        <p className="mt-3 text-xs font-medium text-[#AAB7D0]">
          Instant Digital Access • Lifetime Use
        </p>
      </div>
    </section>
  );
}
