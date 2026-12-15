import { Check, X } from "lucide-react";
import { COMPARISON_ROWS } from "@/data/toolkit";

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC83D]">
            Why choose VP Marketing for your Hardware Business?
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Every Builder & Contractor Knows This Hassle
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            Stop losing time, money, and site momentum dealing with fragmented suppliers and inconsistent material quality.
          </p>
        </div>

        {/* Desktop & Tablet Side-by-Side Comparison Cards with VS Badge */}
        <div className="relative mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-8">
          {/* VS pill on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#080D1B] text-xs font-extrabold tracking-wider text-white shadow-xl lg:flex"
          >
            VS
          </div>

          {/* Left: Without Toolkit */}
          <div className="rounded-2xl border border-red-500/20 bg-[#080D1B] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Buying From Unorganized Retailers
              </h3>
              <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-300">
                Poor Supply
              </span>
            </div>
            <ul className="mt-5 space-y-4">
              {COMPARISON_ROWS.map((row) => (
                <li
                  key={row.without}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#AAB7D0] sm:text-base"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-400">
                    <X className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{row.without}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: With Toolkit */}
          <div className="rounded-2xl border border-[#22C55E]/35 bg-[#151F35] p-6 shadow-xl shadow-[#22C55E]/5 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white sm:text-xl">
                Selling WITH This Toolkit
              </h3>
              <span className="rounded-full border border-[#22C55E]/35 bg-[#22C55E]/15 px-3 py-1 text-xs font-semibold text-[#4ADE80]">
                Organized System
              </span>
            </div>
            <ul className="mt-5 space-y-4">
              {COMPARISON_ROWS.map((row) => (
                <li
                  key={row.with}
                  className="flex items-start gap-3 text-sm font-medium leading-relaxed text-white sm:text-base"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/20 text-[#22C55E]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                  </span>
                  <span>{row.with}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
