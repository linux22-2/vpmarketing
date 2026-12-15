import {
  Calculator,
  Boxes,
  Clock,
  Percent,
  Megaphone,
  TrendingUp,
} from "lucide-react";
import { PAIN_POINTS, type PainPointItem } from "@/data/toolkit";

function PainIcon({ icon }: { icon: PainPointItem["icon"] }) {
  const cls = "h-5 w-5 text-[#FFC83D]";
  switch (icon) {
    case "calculator":
      return <Calculator className={cls} aria-hidden="true" />;
    case "boxes":
      return <Boxes className={cls} aria-hidden="true" />;
    case "clock":
      return <Clock className={cls} aria-hidden="true" />;
    case "percent":
      return <Percent className={cls} aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className={cls} aria-hidden="true" />;
    case "trending":
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

export function PainPoints() {
  return (
    <section
      id="problems"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Sourcing Construction Materials Shouldn't Feel This Complicated.
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            Every builder, contractor, and homeowner faces supply hurdles. 
            VP Marketing makes wholesale hardware sourcing across Tamil Nadu fast, transparent, and hassle-free.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {PAIN_POINTS.map((point) => (
            <article
              key={point.id}
              className="rounded-xl border border-white/[0.08] bg-[#151F35] p-5 sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#FFC83D]/20 bg-[#FFC83D]/10">
                <PainIcon icon={point.icon} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {point.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#AAB7D0]">
                {point.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-[#397BFF]/25 bg-[#080D1B]/70 px-5 py-4 text-center">
          <p className="text-base font-bold text-white sm:text-lg">
            VP Marketing.{" "}
            <span className="text-[#FFC83D]">
              Multiple Construction Problems Solved.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
