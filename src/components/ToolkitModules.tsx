"use client";

import { useState } from "react";
import { ArrowRight, Check, FileSpreadsheet, FileText, FolderKanban, Presentation } from "lucide-react";
import { FORMAT_BREAKDOWN, MODULE_EXPLORER_ITEMS } from "@/data/toolkit";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

const FORMAT_ICONS = [FileSpreadsheet, FileText, Presentation, FolderKanban];

export function ToolkitModules() {
  const [activeId, setActiveId] = useState(MODULE_EXPLORER_ITEMS[0].id);

  const activeModule =
    MODULE_EXPLORER_ITEMS.find((item) => item.id === activeId) ??
    MODULE_EXPLORER_ITEMS[0];

  return (
    <section
      id="whats-inside"
      className="bg-dot-grid border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
            WHAT'S IN STOCK
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Complete Wholesale Building Materials Under One Roof
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            11+ Cement Brands · 4 TMT Steel Brands · Authorized Nippon Paint Dealer · Plumbing Materials · Bricks, Sands & MEP
          </p>
        </div>

        {/* Interactive 24-Module Pill Selector */}
        <div
          role="tablist"
          aria-label="Explore all 24 toolkit modules"
          className="no-scrollbar mt-9 flex gap-2.5 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
        >
          {MODULE_EXPLORER_ITEMS.map((mod, idx) => {
            const isSelected = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(mod.id)}
                className={`flex min-h-[48px] shrink-0 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all sm:shrink sm:text-sm ${
                  isSelected
                    ? "border-[#397BFF] bg-[#397BFF]/20 text-white shadow-md shadow-[#397BFF]/15"
                    : "border-white/10 bg-[#10182B] text-[#AAB7D0] hover:border-white/25 hover:text-white"
                }`}
              >
                <span className="truncate">
                  <span className="mr-1.5 text-[11px] font-bold text-[#8AB6FF]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {mod.title}
                </span>
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                    isSelected
                      ? "bg-[#397BFF] text-white"
                      : "bg-white/[0.06] text-[#AAB7D0]"
                  }`}
                >
                  {mod.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Module Detail Panel */}
        <div className="mt-6 rounded-2xl border border-[#397BFF]/30 bg-[#151F35] p-6 shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center rounded-md border border-[#397BFF]/40 bg-[#397BFF]/15 px-2.5 py-1 text-xs font-semibold text-[#8AB6FF]">
                {activeModule.count}
              </span>
              <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                {activeModule.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#AAB7D0] sm:text-base">
                {activeModule.summary}
              </p>
            </div>
            <CheckoutLink className="cta-glow inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition-all">
              <span>Material Starts from — {siteConfig.priceDisplay}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CheckoutLink>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeModule.tools.map((tool) => (
              <li
                key={tool}
                className="flex items-center gap-2.5 rounded-lg border border-white/[0.07] bg-[#10182B] px-3.5 py-2.5 text-sm text-white"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                </span>
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4-Format Breakdown Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FORMAT_BREAKDOWN.map((item, idx) => {
            const Icon = FORMAT_ICONS[idx] ?? FileSpreadsheet;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#10182B] p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#397BFF]/30 bg-[#397BFF]/10 text-[#8AB6FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">{item.label}</p>
                  <p className="text-xs text-[#AAB7D0]">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
