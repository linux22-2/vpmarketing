import Image from "next/image";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { HERO_HIGHLIGHTS } from "@/data/toolkit";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative border-b border-white/[0.06] bg-[#080D1B] py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Text & Value Block */}
          <div className="contents lg:col-span-6 lg:block">
            <div className="order-1">
              <p className="inline-flex items-center rounded-md border border-[#397BFF]/30 bg-[#397BFF]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
                Ultimate E-Commerce Seller Toolkit
              </p>

              <h1 className="mt-4 text-[1.75rem] font-extrabold leading-[1.18] tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
                Everything You Need to Run, Manage &amp; Grow Your E-Commerce
                Business.{" "}
                <span className="text-[#FFC83D]">One Powerful Toolkit.</span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#AAB7D0] sm:text-lg">
                Stop wasting hours managing spreadsheets, calculating profits,
                tracking inventory, and creating business documents from
                scratch.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#AAB7D0] sm:text-base">
                Get ready-to-use tools, calculators, templates, dashboards, and
                checklists designed to help online sellers work smarter.
              </p>

              <ul className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2.5">
                {HERO_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-white"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22C55E]/15 text-[#22C55E]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Desktop CTA (shown in left column on lg+) */}
            <div className="hidden lg:mt-8 lg:block">
              <div className="flex flex-wrap items-center gap-4">
                <CheckoutLink className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#397BFF] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-[#397BFF]/20 transition-colors hover:bg-[#2B68E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC83D]">
                  <span>Get Complete Toolkit — {siteConfig.priceDisplay}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </CheckoutLink>

                <a
                  href="#whats-inside"
                  className="inline-flex min-h-[48px] items-center gap-1.5 px-2 text-sm font-semibold text-[#AAB7D0] transition-colors hover:text-white"
                >
                  <span>Explore What&apos;s Inside</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3 text-xs font-medium text-[#AAB7D0]">
                One-Time Payment • Instant Digital Access
              </p>
            </div>
          </div>

          {/* Product Visual Showcase */}
          <div className="order-2 lg:col-span-6">
            <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#10182B] p-2 shadow-2xl sm:p-3 lg:max-w-none">
              <div className="overflow-hidden rounded-xl bg-[#080D1B]">
                <Image
                  src="/images/real/hero-poster.png"
                  alt="Ultimate E-Commerce Seller Toolkit promotional showcase featuring business dashboard, modules, checklist, and ₹299 lifetime validity"
                  width={1254}
                  height={1254}
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mobile CTA (strictly ordered after product image on mobile) */}
          <div className="order-3 flex flex-col items-stretch lg:hidden">
            <CheckoutLink
              ariaLabel={`Get Complete Toolkit for ${siteConfig.priceDisplay}`}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#397BFF] px-5 py-3.5 text-center text-base font-bold text-white shadow-lg shadow-[#397BFF]/20 transition-colors hover:bg-[#2B68E8]"
            >
              <span>Get Complete Toolkit — {siteConfig.priceDisplay}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </CheckoutLink>
            <p className="mt-2.5 text-center text-xs font-medium text-[#AAB7D0]">
              One-Time Payment • Instant Digital Access
            </p>
            <a
              href="#whats-inside"
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-semibold text-[#8AB6FF] hover:text-white"
            >
              <span>Explore What&apos;s Inside</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
