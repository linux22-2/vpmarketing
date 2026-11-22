"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Calculator, Clock, TrendingUp, Wallet } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

function formatINR(value: number): string {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

export function SavingsCalculator() {
  const [monthlyOrders, setMonthlyOrders] = useState(200);
  const [aov, setAov] = useState(500);
  const [rtoRate, setRtoRate] = useState(20);
  const [adSpend, setAdSpend] = useState(15000);
  const [toolSpend, setToolSpend] = useState(3000);

  const estimates = useMemo(() => {
    const monthlyGmv = monthlyOrders * aov;
    // Illustrative scenario: 3% to 5% improvement on RTO orders + 15% ad budget efficiency + 75% template replacement
    const rtoSavedOrdersValue = monthlyGmv * (Math.min(rtoRate, 25) * 0.0025);
    const adOptimization = adSpend * 0.15;
    const spreadsheetConsolidation = toolSpend * 0.75;
    const totalMonthlyEstimate =
      rtoSavedOrdersValue + adOptimization + spreadsheetConsolidation;
    const hoursSaved = Math.min(48, Math.max(12, Math.round(monthlyOrders * 0.04 + 10)));

    return {
      rtoSavedOrdersValue,
      adOptimization,
      spreadsheetConsolidation,
      totalMonthlyEstimate,
      hoursSaved,
    };
  }, [monthlyOrders, aov, rtoRate, adSpend, toolSpend]);

  return (
    <section
      id="calculator"
      className="bg-dot-grid border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
            Workflow &amp; Cost Estimator
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Estimate Your Operational &amp; Tooling Impact
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            Adjust the sliders to reflect your store volume and see an
            illustrative breakdown of workflow efficiency and cost tracking.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Sliders */}
          <div className="rounded-2xl border border-white/10 bg-[#10182B] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
              <Calculator className="h-5 w-5 text-[#8AB6FF]" aria-hidden="true" />
              <h3 className="text-base font-bold text-white sm:text-lg">
                Your Store Inputs
              </h3>
            </div>

            <div className="mt-6 space-y-6">
              {/* Orders */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-orders" className="font-medium text-[#AAB7D0]">
                    Monthly orders across platforms
                  </label>
                  <span className="font-bold text-[#8AB6FF]">
                    {monthlyOrders.toLocaleString("en-IN")} orders
                  </span>
                </div>
                <input
                  id="slider-orders"
                  type="range"
                  min={50}
                  max={3000}
                  step={50}
                  value={monthlyOrders}
                  onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                  className="toolkit-slider mt-3"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>50</span>
                  <span>3,000</span>
                </div>
              </div>

              {/* AOV */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-aov" className="font-medium text-[#AAB7D0]">
                    Average order value (AOV)
                  </label>
                  <span className="font-bold text-[#8AB6FF]">
                    {formatINR(aov)}
                  </span>
                </div>
                <input
                  id="slider-aov"
                  type="range"
                  min={150}
                  max={3000}
                  step={50}
                  value={aov}
                  onChange={(e) => setAov(Number(e.target.value))}
                  className="toolkit-slider mt-3"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>₹150</span>
                  <span>₹3,000</span>
                </div>
              </div>

              {/* RTO */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-rto" className="font-medium text-[#AAB7D0]">
                    Current return / RTO rate
                  </label>
                  <span className="font-bold text-[#FFC83D]">{rtoRate}%</span>
                </div>
                <input
                  id="slider-rto"
                  type="range"
                  min={5}
                  max={45}
                  step={1}
                  value={rtoRate}
                  onChange={(e) => setRtoRate(Number(e.target.value))}
                  className="toolkit-slider mt-3"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>5%</span>
                  <span>45%</span>
                </div>
              </div>

              {/* Ad Spend */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-ads" className="font-medium text-[#AAB7D0]">
                    Monthly ad spend
                  </label>
                  <span className="font-bold text-[#8AB6FF]">
                    {formatINR(adSpend)}
                  </span>
                </div>
                <input
                  id="slider-ads"
                  type="range"
                  min={1000}
                  max={100000}
                  step={1000}
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  className="toolkit-slider mt-3"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>₹1,000</span>
                  <span>₹1,00,000</span>
                </div>
              </div>

              {/* Software / Prep Spend */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="slider-tools" className="font-medium text-[#AAB7D0]">
                    Monthly template / reporting spend
                  </label>
                  <span className="font-bold text-[#8AB6FF]">
                    {formatINR(toolSpend)}
                  </span>
                </div>
                <input
                  id="slider-tools"
                  type="range"
                  min={0}
                  max={25000}
                  step={500}
                  value={toolSpend}
                  onChange={(e) => setToolSpend(Number(e.target.value))}
                  className="toolkit-slider mt-3"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>₹0</span>
                  <span>₹25,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Illustrative Output */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#397BFF]/30 bg-[#151F35] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <h3 className="text-base font-bold text-white sm:text-lg">
                  Illustrative Monthly Breakdown
                </h3>
                <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/15 px-2.5 py-1 text-[11px] font-semibold text-[#4ADE80]">
                  Estimate
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 shrink-0 text-[#8AB6FF]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Manual Spreadsheet Hours Saved
                      </p>
                      <p className="text-xs text-[#AAB7D0]">
                        Ready formulas &amp; SOPs instead of blank sheets
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-lg font-extrabold text-white">
                    ~{estimates.hoursSaved} hrs/mo
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        RTO &amp; Margin Leakage Visibility
                      </p>
                      <p className="text-xs text-[#AAB7D0]">
                        Illustrative value of structured RTO &amp; fee tracking
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-lg font-extrabold text-[#4ADE80]">
                    {formatINR(estimates.rtoSavedOrdersValue)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
                  <div className="flex items-center gap-3">
                    <Wallet className="h-5 w-5 shrink-0 text-[#FFC83D]" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Ad &amp; Template Consolidation
                      </p>
                      <p className="text-xs text-[#AAB7D0]">
                        Unified PPC tracking + reusable office templates
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-lg font-extrabold text-[#FFC83D]">
                    {formatINR(
                      estimates.adOptimization +
                        estimates.spreadsheetConsolidation
                    )}
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-[#397BFF]/40 bg-[#080D1B] p-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
                  One-Time Toolkit Cost vs Illustrative Monthly Value
                </p>
                <p className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                  {siteConfig.priceDisplay} One-Time{" "}
                  <span className="text-base font-medium text-[#AAB7D0]">
                    (vs {formatINR(estimates.totalMonthlyEstimate)}/mo illustrative)
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-6">
              <CheckoutLink className="cta-glow inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all sm:text-base">
                <span>Get Complete Toolkit — {siteConfig.priceDisplay}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CheckoutLink>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-[#AAB7D0]/80">
                Illustrative calculator for planning purposes only. Actual
                business results vary by niche, pricing, and execution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
