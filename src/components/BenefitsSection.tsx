import { CheckCircle2 } from "lucide-react";
import { BENEFITS } from "@/data/toolkit";

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
              PRACTICAL BUILDER BENEFITS
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Spend Less Time Sourcing. More Time Building.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#AAB7D0]">
              VP Marketing brings cement, TMT steel, electricals, and painting solutions 
              together under one roof so contractors and homeowners can procure faster 
              and keep projects on schedule.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {BENEFITS.map((benefit) => (
                <div
                  key={benefit.number}
                  className="border-t border-white/10 pt-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tracking-wider text-[#FFC83D]">
                      {benefit.number}
                    </span>
                    <CheckCircle2
                      className="h-4 w-4 text-[#22C55E]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#AAB7D0]">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
