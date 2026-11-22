import { Check } from "lucide-react";
import { SUMMARY_CHECKLIST, SUMMARY_STATS } from "@/data/toolkit";

export function ToolkitSummary() {
  return (
    <section
      id="bundle-summary"
      className="border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            A Complete Business Resource Bundle.
          </h2>
        </div>

        {/* 4 Key Stats */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {SUMMARY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-[#10182B] p-5 text-center"
            >
              <p className="text-2xl font-extrabold tracking-tight text-[#FFC83D] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#AAB7D0] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Checklist */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#10182B] p-6 sm:p-8">
          <h3 className="text-base font-bold text-white sm:text-lg">
            Everything Included in Your Download:
          </h3>
          <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {SUMMARY_CHECKLIST.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-medium text-[#E2E8F0] sm:text-base"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
