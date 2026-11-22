"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { MODULE_EXPLORER_ITEMS, PLATFORM_COVERAGE_ITEMS } from "@/data/toolkit";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

const EXTRA_MODULE_PILLS = MODULE_EXPLORER_ITEMS.filter(
  (m) =>
    !["amazon-tools", "flipkart-tools", "meesho-tools", "shopify-d2c"].includes(
      m.id
    )
);

export function PlatformCoverage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="platforms"
      className="border-b border-white/[0.06] bg-[#10182B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#FFC83D]">
            Platform Coverage
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            One Toolkit. Every Platform.
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            Dedicated calculators, trackers, and checklists structured for each
            selling channel.
          </p>
        </div>

        {/* 4 Platform Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {PLATFORM_COVERAGE_ITEMS.map((platform) => {
            const isExpanded = expandedId === platform.id;
            return (
              <div
                key={platform.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#151F35] p-6 transition-colors hover:border-[#397BFF]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-white">
                      {platform.name}
                    </h3>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-bold ${platform.accent}`}
                    >
                      {platform.toolCount}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#AAB7D0]">
                    {platform.summary}
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {platform.highlights.map((tool) => (
                      <li
                        key={tool}
                        className="flex items-center gap-2 text-sm text-white"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-[#22C55E]"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>

                  {isExpanded && (
                    <div className="mt-4 border-t border-white/10 pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
                        Additional {platform.name} Tools Included
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {platform.allTools.map((tool) => (
                          <li
                            key={tool}
                            className="flex items-center gap-2 text-xs text-[#AAB7D0]"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#397BFF]"
                              aria-hidden="true"
                            />
                            <span>{tool}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : platform.id)
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#8AB6FF] transition-colors hover:text-white"
                  >
                    <span>
                      {isExpanded
                        ? "Hide full tool list"
                        : `Explore all ${platform.toolCount.toLowerCase()}`}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* +20 More Modules Cloud */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#080D1B] p-5 sm:p-7">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Layers className="h-4 w-4 text-[#8AB6FF]" aria-hidden="true" />
              <span>+ 20 More Modules Covering Every Business Function</span>
            </div>
            <span className="text-xs text-[#AAB7D0]">
              Included in one {siteConfig.priceDisplay} bundle
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {EXTRA_MODULE_PILLS.map((mod) => (
              <span
                key={mod.id}
                className="rounded-lg border border-white/10 bg-[#10182B] px-3 py-1.5 text-xs font-medium text-[#AAB7D0]"
              >
                {mod.title}{" "}
                <span className="text-[#8AB6FF]">({mod.count})</span>
              </span>
            ))}
          </div>

          {/* Summary Bar */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <div className="grid w-full grid-cols-3 gap-4 text-center sm:w-auto sm:text-left">
              <div>
                <p className="text-xl font-extrabold text-[#397BFF] sm:text-2xl">
                  24+
                </p>
                <p className="text-xs text-[#AAB7D0]">Business Modules</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-[#397BFF] sm:text-2xl">
                  350+
                </p>
                <p className="text-xs text-[#AAB7D0]">Templates &amp; Checklists</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-[#397BFF] sm:text-2xl">
                  100+
                </p>
                <p className="text-xs text-[#AAB7D0]">Calculators &amp; Tools</p>
              </div>
            </div>

            <CheckoutLink className="cta-glow inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white transition-all sm:w-auto">
              <span>Get All Modules — {siteConfig.priceDisplay}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CheckoutLink>
          </div>

          <p className="mt-4 text-center text-[11px] text-[#AAB7D0]/80 sm:text-left">
            Marketplace names (Amazon, Flipkart, Meesho, Shopify) are referenced
            descriptively for seller workflow compatibility and do not imply
            affiliation or official endorsement.
          </p>
        </div>
      </div>
    </section>
  );
}
