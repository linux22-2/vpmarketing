import { Check, X } from "lucide-react";
import { COMPARISON_ROWS } from "@/data/toolkit";

export function ComparisonSection() {
  return (
    <section
      id="comparison"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC83D]">
            Why Sellers Switch
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Stop Building Every Business Tool From Scratch.
          </h2>
        </div>

        {/* Desktop & Tablet Table */}
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-white/10 bg-[#080D1B] md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="w-1/2 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-[#AAB7D0]">
                  Without Toolkit
                </th>
                <th className="w-1/2 bg-[#151F35] px-6 py-4 text-sm font-semibold uppercase tracking-wider text-[#22C55E]">
                  With Toolkit
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.without}>
                  <td className="px-6 py-4 text-sm text-[#AAB7D0]">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[#AAB7D0]">
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{row.without}</span>
                    </div>
                  </td>
                  <td className="bg-[#151F35] px-6 py-4 text-sm font-medium text-white">
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      <span>{row.with}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.without}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#080D1B]"
            >
              <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3 text-sm text-[#AAB7D0]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[#AAB7D0]">
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#AAB7D0]/70">
                    Without Toolkit
                  </span>
                  <span>{row.without}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-[#151F35] px-4 py-3 text-sm font-medium text-white">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#22C55E]">
                    With Toolkit
                  </span>
                  <span>{row.with}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
