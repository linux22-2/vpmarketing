"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Calculator,
  Layers,
  RotateCcw,
  Wrench,
} from "lucide-react";

function formatINR(value: number): string {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

// Indicative Tamil Nadu wholesale unit rates (update anytime as daily market prices change)
const INDICATIVE_RATES = {
  cementPerBag: 380, // ~₹380 per 50 kg bag
  steelPerTon: 58000, // ~₹58,000 per Metric Ton (Fe 550D)
  paintPerUnit: 340, // ~₹340 per liter / putty pack average
  electricalPerUnit: 1650, // ~₹1,650 per ISI wire coil / switchboard set
  plumbingPerUnit: 450, // ~₹450 per CPVC/UPVC pipe length & fitting set
  bricksPerPiece: 52, // ~₹52 per AAC block / masonry lot unit
  sandPerUnit: 4500, // ~₹4,500 per Unit (100 cft M-Sand / P-Sand / Gravel)
} as const;

export function SavingsCalculator() {
  // 1. Cements (50 kg bags)
  const [cementBags, setCementBags] = useState<number>(100);
  // 2. TMT Steels (Metric Tons)
  const [steelTons, setSteelTons] = useState<number>(2);
  // 3. Paints & Putty (Liters / Putty Packs)
  const [paintUnits, setPaintUnits] = useState<number>(40);
  // 4. Electricals (Wire Coils & Switchgear Sets)
  const [electricalUnits, setElectricalUnits] = useState<number>(15);
  // 5. Plumbing (Pipes & Fitting Sets)
  const [plumbingUnits, setPlumbingUnits] = useState<number>(30);
  // 6. Bricks & AAC (Blocks / Bricks count)
  const [brickCount, setBrickCount] = useState<number>(500);
  // 7. Sands & Gravel (Units — 100 cft per Unit)
  const [sandUnits, setSandUnits] = useState<number>(4);

  const handleReset = () => {
    setCementBags(0);
    setSteelTons(0);
    setPaintUnits(0);
    setElectricalUnits(0);
    setPlumbingUnits(0);
    setBrickCount(0);
    setSandUnits(0);
  };

  const totals = useMemo(() => {
    const cementTotal = cementBags * INDICATIVE_RATES.cementPerBag;
    const steelTotal = steelTons * INDICATIVE_RATES.steelPerTon;
    const paintTotal = paintUnits * INDICATIVE_RATES.paintPerUnit;
    const electricalTotal = electricalUnits * INDICATIVE_RATES.electricalPerUnit;
    const plumbingTotal = plumbingUnits * INDICATIVE_RATES.plumbingPerUnit;
    const brickTotal = brickCount * INDICATIVE_RATES.bricksPerPiece;
    const sandTotal = sandUnits * INDICATIVE_RATES.sandPerUnit;

    const structuralTotal = cementTotal + steelTotal;
    const masonryTotal = brickTotal + sandTotal;
    const finishingMepTotal = paintTotal + electricalTotal + plumbingTotal;

    const grandTotal = structuralTotal + masonryTotal + finishingMepTotal;
    // Illustrative ~9% bulk wholesale savings compared to scattered retail buying
    const estimatedBulkSavings = grandTotal * 0.09;

    return {
      cementTotal,
      steelTotal,
      paintTotal,
      electricalTotal,
      plumbingTotal,
      brickTotal,
      sandTotal,
      structuralTotal,
      masonryTotal,
      finishingMepTotal,
      grandTotal,
      estimatedBulkSavings,
    };
  }, [
    cementBags,
    steelTons,
    paintUnits,
    electricalUnits,
    plumbingUnits,
    brickCount,
    sandUnits,
  ]);

  return (
    <section
      id="calculator"
      className="bg-dot-grid border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
            VP Marketing &bull; Material &amp; Cost Estimator
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Estimate Your Construction Material Total
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            Select the quantities you need across cements, TMT steel, paints,
            MEP, bricks, and aggregates to see an instant wholesale estimate.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: 7 Material Quantity Sliders */}
          <div className="rounded-2xl border border-white/10 bg-[#10182B] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Calculator
                  className="h-5 w-5 text-[#8AB6FF]"
                  aria-hidden="true"
                />
                <h3 className="text-base font-bold text-white sm:text-lg">
                  Select Material Quantities
                </h3>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#AAB7D0] transition hover:border-white/20 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="mt-6 space-y-5">
              {/* 1. Cements */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="slider-cements"
                    className="font-medium text-[#AAB7D0]"
                  >
                    1. Cements{" "}
                    <span className="text-xs text-[#AAB7D0]/60">
                      (~₹{INDICATIVE_RATES.cementPerBag}/bag)
                    </span>
                  </label>
                  <div className="text-right">
                    <span className="font-bold text-[#8AB6FF]">
                      {cementBags.toLocaleString("en-IN")} bags
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      ({formatINR(totals.cementTotal)})
                    </span>
                  </div>
                </div>
                <input
                  id="slider-cements"
                  type="range"
                  min={0}
                  max={1000}
                  step={10}
                  value={cementBags}
                  onChange={(e) => setCementBags(Number(e.target.value))}
                  className="toolkit-slider mt-2.5"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>0 bags</span>
                  <span>1,000 bags</span>
                </div>
              </div>

              {/* 2. TMT Steels */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="slider-steels"
                    className="font-medium text-[#AAB7D0]"
                  >
                    2. TMT Steels{" "}
                    <span className="text-xs text-[#AAB7D0]/60">
                      (~₹58k/ton)
                    </span>
                  </label>
                  <div className="text-right">
                    <span className="font-bold text-[#8AB6FF]">
                      {steelTons} Tons
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      ({formatINR(totals.steelTotal)})
                    </span>
                  </div>
                </div>
                <input
                  id="slider-steels"
                  type="range"
                  min={0}
                  max={25}
                  step={0.5}
                  value={steelTons}
                  onChange={(e) => setSteelTons(Number(e.target.value))}
                  className="toolkit-slider mt-2.5"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>0 Tons</span>
                  <span>25 Tons</span>
                </div>
              </div>

              {/* 3. Paints & Putty */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="slider-paints"
                    className="font-medium text-[#AAB7D0]"
                  >
                    3. Paints &amp; Putty{" "}
                    <span className="text-xs text-[#AAB7D0]/60">
                      (Nippon / Putty)
                    </span>
                  </label>
                  <div className="text-right">
                    <span className="font-bold text-[#8AB6FF]">
                      {paintUnits} L / packs
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      ({formatINR(totals.paintTotal)})
                    </span>
                  </div>
                </div>
                <input
                  id="slider-paints"
                  type="range"
                  min={0}
                  max={300}
                  step={5}
                  value={paintUnits}
                  onChange={(e) => setPaintUnits(Number(e.target.value))}
                  className="toolkit-slider mt-2.5"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>0</span>
                  <span>300 L / packs</span>
                </div>
              </div>

              {/* 4. Electricals */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="slider-electricals"
                    className="font-medium text-[#AAB7D0]"
                  >
                    4. Electricals{" "}
                    <span className="text-xs text-[#AAB7D0]/60">
                      (Wires &amp; MCBs)
                    </span>
                  </label>
                  <div className="text-right">
                    <span className="font-bold text-[#8AB6FF]">
                      {electricalUnits} coils / sets
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      ({formatINR(totals.electricalTotal)})
                    </span>
                  </div>
                </div>
                <input
                  id="slider-electricals"
                  type="range"
                  min={0}
                  max={150}
                  step={5}
                  value={electricalUnits}
                  onChange={(e) => setElectricalUnits(Number(e.target.value))}
                  className="toolkit-slider mt-2.5"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>0</span>
                  <span>150 coils / sets</span>
                </div>
              </div>

              {/* 5. Plumbing */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="slider-plumbing"
                    className="font-medium text-[#AAB7D0]"
                  >
                    5. Plumbing{" "}
                    <span className="text-xs text-[#AAB7D0]/60">
                      (CPVC / UPVC / SWR)
                    </span>
                  </label>
                  <div className="text-right">
                    <span className="font-bold text-[#8AB6FF]">
                      {plumbingUnits} pipes / sets
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      ({formatINR(totals.plumbingTotal)})
                    </span>
                  </div>
                </div>
                <input
                  id="slider-plumbing"
                  type="range"
                  min={0}
                  max={250}
                  step={5}
                  value={plumbingUnits}
                  onChange={(e) => setPlumbingUnits(Number(e.target.value))}
                  className="toolkit-slider mt-2.5"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>0</span>
                  <span>250 pipes / sets</span>
                </div>
              </div>

              {/* 6. Bricks & AAC */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="slider-bricks"
                    className="font-medium text-[#AAB7D0]"
                  >
                    6. Bricks &amp; AAC{" "}
                    <span className="text-xs text-[#AAB7D0]/60">
                      (4&quot;–9&quot; AAC / Red Bricks)
                    </span>
                  </label>
                  <div className="text-right">
                    <span className="font-bold text-[#8AB6FF]">
                      {brickCount.toLocaleString("en-IN")} pcs
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      ({formatINR(totals.brickTotal)})
                    </span>
                  </div>
                </div>
                <input
                  id="slider-bricks"
                  type="range"
                  min={0}
                  max={5000}
                  step={50}
                  value={brickCount}
                  onChange={(e) => setBrickCount(Number(e.target.value))}
                  className="toolkit-slider mt-2.5"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>0 pcs</span>
                  <span>5,000 pcs</span>
                </div>
              </div>

              {/* 7. Sands & Gravel */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label
                    htmlFor="slider-sands"
                    className="font-medium text-[#AAB7D0]"
                  >
                    7. Sands &amp; Gravel{" "}
                    <span className="text-xs text-[#AAB7D0]/60">
                      (M-Sand / P-Sand / Jalli)
                    </span>
                  </label>
                  <div className="text-right">
                    <span className="font-bold text-[#FFC83D]">
                      {sandUnits} Units
                    </span>
                    <span className="ml-2 text-xs font-semibold text-white/80">
                      ({formatINR(totals.sandTotal)})
                    </span>
                  </div>
                </div>
                <input
                  id="slider-sands"
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={sandUnits}
                  onChange={(e) => setSandUnits(Number(e.target.value))}
                  className="toolkit-slider mt-2.5"
                />
                <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
                  <span>0 Units</span>
                  <span>30 Units (100 cft/unit)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Wholesale Cost Breakdown */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#397BFF]/30 bg-[#151F35] p-6 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <h3 className="text-base font-bold text-white sm:text-lg">
                  Estimated Order Breakdown
                </h3>
                <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/15 px-2.5 py-1 text-[11px] font-semibold text-[#4ADE80]">
                  Wholesale Quote
                </span>
              </div>

              {/* Grouped Stage Totals */}
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
                  <div className="flex items-center gap-3">
                    <Building2
                      className="h-5 w-5 shrink-0 text-[#8AB6FF]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Cements &amp; TMT Steels
                      </p>
                      <p className="text-xs text-[#AAB7D0]">
                        {cementBags} bags cement + {steelTons} Tons Fe 550D TMT
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-lg font-extrabold text-white">
                    {formatINR(totals.structuralTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
                  <div className="flex items-center gap-3">
                    <Layers
                      className="h-5 w-5 shrink-0 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Bricks, AAC, Sands &amp; Gravel
                      </p>
                      <p className="text-xs text-[#AAB7D0]">
                        {brickCount.toLocaleString("en-IN")} blocks/bricks +{" "}
                        {sandUnits} Units aggregates
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-lg font-extrabold text-[#4ADE80]">
                    {formatINR(totals.masonryTotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
                  <div className="flex items-center gap-3">
                    <Wrench
                      className="h-5 w-5 shrink-0 text-[#FFC83D]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Paints, Electricals &amp; Plumbing
                      </p>
                      <p className="text-xs text-[#AAB7D0]">
                        Nippon Paint, ISI wiring &amp; CPVC/UPVC fittings
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-lg font-extrabold text-[#FFC83D]">
                    {formatINR(totals.finishingMepTotal)}
                  </span>
                </div>
              </div>

              {/* Itemized 7-Category Summary Pill Grid */}
              <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/[0.08] bg-[#10182B]/70 p-3.5 text-xs sm:grid-cols-3">
                <div>
                  <span className="text-[#AAB7D0]">Cements:</span>{" "}
                  <span className="font-semibold text-white">
                    {formatINR(totals.cementTotal)}
                  </span>
                </div>
                <div>
                  <span className="text-[#AAB7D0]">TMT Steels:</span>{" "}
                  <span className="font-semibold text-white">
                    {formatINR(totals.steelTotal)}
                  </span>
                </div>
                <div>
                  <span className="text-[#AAB7D0]">Paints:</span>{" "}
                  <span className="font-semibold text-white">
                    {formatINR(totals.paintTotal)}
                  </span>
                </div>
                <div>
                  <span className="text-[#AAB7D0]">Electricals:</span>{" "}
                  <span className="font-semibold text-white">
                    {formatINR(totals.electricalTotal)}
                  </span>
                </div>
                <div>
                  <span className="text-[#AAB7D0]">Plumbing:</span>{" "}
                  <span className="font-semibold text-white">
                    {formatINR(totals.plumbingTotal)}
                  </span>
                </div>
                <div>
                  <span className="text-[#AAB7D0]">Bricks/AAC:</span>{" "}
                  <span className="font-semibold text-white">
                    {formatINR(totals.brickTotal)}
                  </span>
                </div>
                <div className="col-span-2 sm:col-span-3 border-t border-white/10 pt-1.5">
                  <span className="text-[#AAB7D0]">Sands &amp; Gravel:</span>{" "}
                  <span className="font-semibold text-white">
                    {formatINR(totals.sandTotal)}
                  </span>
                </div>
              </div>

              {/* Grand Total Box */}
              <div className="mt-4 rounded-xl border border-[#397BFF]/40 bg-[#080D1B] p-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
                  Estimated Grand Total (All 7 Categories)
                </p>
                <p className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                  {formatINR(totals.grandTotal)}{" "}
                  <span className="block text-xs font-medium text-[#4ADE80] sm:inline sm:text-sm">
                    (~{formatINR(totals.estimatedBulkSavings)} saved vs retail)
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-5">
              <a
                href="#contact"
                className="cta-glow inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all sm:text-base"
              >
                <span>Request Exact Today&apos;s Wholesale Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-[#AAB7D0]/80">
                Indicative planning estimate based on typical Tamil Nadu market
                rates. Exact billing depends on chosen brand, steel diameter,
                GST, and site unloading distance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
// "use client";

// import { useMemo, useState } from "react";
// import { ArrowRight, Calculator, Clock, TrendingUp, Wallet } from "lucide-react";
// import { siteConfig } from "@/config/site";
// import { CheckoutLink } from "./CheckoutLink";

// function formatINR(value: number): string {
//   return "₹" + Math.round(value).toLocaleString("en-IN");
// }

// export function SavingsCalculator() {
//   const [monthlyOrders, setMonthlyOrders] = useState(200);
//   const [aov, setAov] = useState(500);
//   const [rtoRate, setRtoRate] = useState(20);
//   const [adSpend, setAdSpend] = useState(15000);
//   const [toolSpend, setToolSpend] = useState(3000);

//   const estimates = useMemo(() => {
//     const monthlyGmv = monthlyOrders * aov;
//     // Illustrative scenario: 3% to 5% improvement on RTO orders + 15% ad budget efficiency + 75% template replacement
//     const rtoSavedOrdersValue = monthlyGmv * (Math.min(rtoRate, 25) * 0.0025);
//     const adOptimization = adSpend * 0.15;
//     const spreadsheetConsolidation = toolSpend * 0.75;
//     const totalMonthlyEstimate =
//       rtoSavedOrdersValue + adOptimization + spreadsheetConsolidation;
//     const hoursSaved = Math.min(48, Math.max(12, Math.round(monthlyOrders * 0.04 + 10)));

//     return {
//       rtoSavedOrdersValue,
//       adOptimization,
//       spreadsheetConsolidation,
//       totalMonthlyEstimate,
//       hoursSaved,
//     };
//   }, [monthlyOrders, aov, rtoRate, adSpend, toolSpend]);

//   return (
//     <section
//       id="calculator"
//       className="bg-dot-grid border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
//     >
//       <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
//         <div className="mx-auto max-w-2xl text-center">
//           <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
//             Workflow &amp; Cost Estimator
//           </p>
//           <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
//             Estimate Your Operational &amp; Tooling Impact
//           </h2>
//           <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
//             Adjust the sliders to reflect your store volume and see an
//             illustrative breakdown of workflow efficiency and cost tracking.
//           </p>
//         </div>

//         <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
//           {/* Left: Sliders */}
//           <div className="rounded-2xl border border-white/10 bg-[#10182B] p-6 sm:p-7 lg:col-span-6">
//             <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
//               <Calculator className="h-5 w-5 text-[#8AB6FF]" aria-hidden="true" />
//               <h3 className="text-base font-bold text-white sm:text-lg">
//                 Your Store Inputs
//               </h3>
//             </div>

//             <div className="mt-6 space-y-6">
//               {/* Orders */}
//               <div>
//                 <div className="flex items-center justify-between text-sm">
//                   <label htmlFor="slider-orders" className="font-medium text-[#AAB7D0]">
//                     Monthly orders across platforms
//                   </label>
//                   <span className="font-bold text-[#8AB6FF]">
//                     {monthlyOrders.toLocaleString("en-IN")} orders
//                   </span>
//                 </div>
//                 <input
//                   id="slider-orders"
//                   type="range"
//                   min={50}
//                   max={3000}
//                   step={50}
//                   value={monthlyOrders}
//                   onChange={(e) => setMonthlyOrders(Number(e.target.value))}
//                   className="toolkit-slider mt-3"
//                 />
//                 <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
//                   <span>50</span>
//                   <span>3,000</span>
//                 </div>
//               </div>

//               {/* AOV */}
//               <div>
//                 <div className="flex items-center justify-between text-sm">
//                   <label htmlFor="slider-aov" className="font-medium text-[#AAB7D0]">
//                     Average order value (AOV)
//                   </label>
//                   <span className="font-bold text-[#8AB6FF]">
//                     {formatINR(aov)}
//                   </span>
//                 </div>
//                 <input
//                   id="slider-aov"
//                   type="range"
//                   min={150}
//                   max={3000}
//                   step={50}
//                   value={aov}
//                   onChange={(e) => setAov(Number(e.target.value))}
//                   className="toolkit-slider mt-3"
//                 />
//                 <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
//                   <span>₹150</span>
//                   <span>₹3,000</span>
//                 </div>
//               </div>

//               {/* RTO */}
//               <div>
//                 <div className="flex items-center justify-between text-sm">
//                   <label htmlFor="slider-rto" className="font-medium text-[#AAB7D0]">
//                     Current return / RTO rate
//                   </label>
//                   <span className="font-bold text-[#FFC83D]">{rtoRate}%</span>
//                 </div>
//                 <input
//                   id="slider-rto"
//                   type="range"
//                   min={5}
//                   max={45}
//                   step={1}
//                   value={rtoRate}
//                   onChange={(e) => setRtoRate(Number(e.target.value))}
//                   className="toolkit-slider mt-3"
//                 />
//                 <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
//                   <span>5%</span>
//                   <span>45%</span>
//                 </div>
//               </div>

//               {/* Ad Spend */}
//               <div>
//                 <div className="flex items-center justify-between text-sm">
//                   <label htmlFor="slider-ads" className="font-medium text-[#AAB7D0]">
//                     Monthly ad spend
//                   </label>
//                   <span className="font-bold text-[#8AB6FF]">
//                     {formatINR(adSpend)}
//                   </span>
//                 </div>
//                 <input
//                   id="slider-ads"
//                   type="range"
//                   min={1000}
//                   max={100000}
//                   step={1000}
//                   value={adSpend}
//                   onChange={(e) => setAdSpend(Number(e.target.value))}
//                   className="toolkit-slider mt-3"
//                 />
//                 <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
//                   <span>₹1,000</span>
//                   <span>₹1,00,000</span>
//                 </div>
//               </div>

//               {/* Software / Prep Spend */}
//               <div>
//                 <div className="flex items-center justify-between text-sm">
//                   <label htmlFor="slider-tools" className="font-medium text-[#AAB7D0]">
//                     Monthly template / reporting spend
//                   </label>
//                   <span className="font-bold text-[#8AB6FF]">
//                     {formatINR(toolSpend)}
//                   </span>
//                 </div>
//                 <input
//                   id="slider-tools"
//                   type="range"
//                   min={0}
//                   max={25000}
//                   step={500}
//                   value={toolSpend}
//                   onChange={(e) => setToolSpend(Number(e.target.value))}
//                   className="toolkit-slider mt-3"
//                 />
//                 <div className="mt-1 flex justify-between text-[11px] text-[#AAB7D0]/70">
//                   <span>₹0</span>
//                   <span>₹25,000</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right: Illustrative Output */}
//           <div className="flex flex-col justify-between rounded-2xl border border-[#397BFF]/30 bg-[#151F35] p-6 sm:p-7 lg:col-span-6">
//             <div>
//               <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
//                 <h3 className="text-base font-bold text-white sm:text-lg">
//                   Illustrative Monthly Breakdown
//                 </h3>
//                 <span className="rounded-full border border-[#22C55E]/30 bg-[#22C55E]/15 px-2.5 py-1 text-[11px] font-semibold text-[#4ADE80]">
//                   Estimate
//                 </span>
//               </div>

//               <div className="mt-5 space-y-3.5">
//                 <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
//                   <div className="flex items-center gap-3">
//                     <Clock className="h-5 w-5 shrink-0 text-[#8AB6FF]" aria-hidden="true" />
//                     <div>
//                       <p className="text-sm font-semibold text-white">
//                         Manual Spreadsheet Hours Saved
//                       </p>
//                       <p className="text-xs text-[#AAB7D0]">
//                         Ready formulas &amp; SOPs instead of blank sheets
//                       </p>
//                     </div>
//                   </div>
//                   <span className="shrink-0 text-lg font-extrabold text-white">
//                     ~{estimates.hoursSaved} hrs/mo
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
//                   <div className="flex items-center gap-3">
//                     <TrendingUp className="h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
//                     <div>
//                       <p className="text-sm font-semibold text-white">
//                         RTO &amp; Margin Leakage Visibility
//                       </p>
//                       <p className="text-xs text-[#AAB7D0]">
//                         Illustrative value of structured RTO &amp; fee tracking
//                       </p>
//                     </div>
//                   </div>
//                   <span className="shrink-0 text-lg font-extrabold text-[#4ADE80]">
//                     {formatINR(estimates.rtoSavedOrdersValue)}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10182B] p-4">
//                   <div className="flex items-center gap-3">
//                     <Wallet className="h-5 w-5 shrink-0 text-[#FFC83D]" aria-hidden="true" />
//                     <div>
//                       <p className="text-sm font-semibold text-white">
//                         Ad &amp; Template Consolidation
//                       </p>
//                       <p className="text-xs text-[#AAB7D0]">
//                         Unified PPC tracking + reusable office templates
//                       </p>
//                     </div>
//                   </div>
//                   <span className="shrink-0 text-lg font-extrabold text-[#FFC83D]">
//                     {formatINR(
//                       estimates.adOptimization +
//                         estimates.spreadsheetConsolidation
//                     )}
//                   </span>
//                 </div>
//               </div>

//               <div className="mt-5 rounded-xl border border-[#397BFF]/40 bg-[#080D1B] p-4 text-center">
//                 <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
//                   One-Time Toolkit Cost vs Illustrative Monthly Value
//                 </p>
//                 <p className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
//                   {siteConfig.priceDisplay} One-Time{" "}
//                   <span className="text-base font-medium text-[#AAB7D0]">
//                     (vs {formatINR(estimates.totalMonthlyEstimate)}/mo illustrative)
//                   </span>
//                 </p>
//               </div>
//             </div>

//             <div className="mt-6">
//               <CheckoutLink className="cta-glow inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold text-white transition-all sm:text-base">
//                 <span>Get Complete Toolkit — {siteConfig.priceDisplay}</span>
//                 <ArrowRight className="h-4 w-4" aria-hidden="true" />
//               </CheckoutLink>
//               <p className="mt-3 text-center text-[11px] leading-relaxed text-[#AAB7D0]/80">
//                 Illustrative calculator for planning purposes only. Actual
//                 business results vary by niche, pricing, and execution.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
