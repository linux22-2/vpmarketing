import { Store } from "lucide-react";
import { AUDIENCE_ITEMS } from "@/data/toolkit";

export function AudienceSection() {
  return (
    <section
      id="who-its-for"
      className="border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
            Who It&apos;s For
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Built for Sellers at Every Stage.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-xl border border-white/[0.08] bg-[#10182B] p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#151F35] text-[#FFC83D]">
                <Store className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8AB6FF]">
                  {item.tag}
                </span>
                <h3 className="mt-0.5 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#AAB7D0]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#AAB7D0]/80">
          Note: Marketplace names (Meesho, Amazon, Flipkart, Shopify) are
          referenced descriptively to indicate workflow compatibility. This
          toolkit is an independent resource and is not affiliated with or
          endorsed by any marketplace.
        </p>
      </div>
    </section>
  );
}
