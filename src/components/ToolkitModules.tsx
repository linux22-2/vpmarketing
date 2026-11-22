import {
  Search,
  Calculator,
  Package,
  Megaphone,
  BarChart3,
  Receipt,
  Headphones,
  Compass,
} from "lucide-react";
import { TOOLKIT_MODULES, type ModuleItem } from "@/data/toolkit";

function ModuleIcon({ icon }: { icon: ModuleItem["icon"] }) {
  const cls = "h-5 w-5 text-[#8AB6FF]";
  switch (icon) {
    case "search":
      return <Search className={cls} aria-hidden="true" />;
    case "calculator":
      return <Calculator className={cls} aria-hidden="true" />;
    case "package":
      return <Package className={cls} aria-hidden="true" />;
    case "megaphone":
      return <Megaphone className={cls} aria-hidden="true" />;
    case "barChart":
      return <BarChart3 className={cls} aria-hidden="true" />;
    case "receipt":
      return <Receipt className={cls} aria-hidden="true" />;
    case "headphones":
      return <Headphones className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function ToolkitModules() {
  return (
    <section
      id="whats-inside"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC83D]">
            Inside The Bundle
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Everything Your Online Business Needs, Organized in One Place.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLKIT_MODULES.map((mod) => (
            <article
              key={mod.id}
              className="group flex flex-col rounded-xl border border-white/[0.08] bg-[#151F35] p-5 transition-colors hover:border-[#397BFF]/45"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#397BFF]/25 bg-[#397BFF]/10">
                  <ModuleIcon icon={mod.icon} />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#AAB7D0]">
                  {mod.number}
                </span>
              </div>
              <p className="mt-4 text-xs font-medium text-[#8AB6FF]">
                {mod.category}
              </p>
              <h3 className="mt-1 text-base font-bold text-white">
                {mod.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#AAB7D0]">
                {mod.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
