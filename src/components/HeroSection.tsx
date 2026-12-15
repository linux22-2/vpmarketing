import Image from "next/image";
import { ArrowDown, ArrowRight, Check, Layers, Package, ShoppingBag, Store } from "lucide-react";
import { HERO_HIGHLIGHTS } from "@/data/toolkit";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

const HERO_PLATFORMS = [
  { label: "100% Guaranteed", icon: ShoppingBag },
  { label: "Shipping", icon: Package },
  { label: "Site Delivery", icon: Store },
  { label: "Easy Setup", icon: Layers },
] as const;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="bg-dot-grid relative border-b border-white/[0.06] bg-[#080D1B] py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Text & Value Block */}
          <div className="contents lg:col-span-6 lg:block">
            <div className="order-1">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#397BFF]/35 bg-[#10182B]/90 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
                <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
                <span>Hardware Materials</span>
              </p>

              <h1 className="mt-4 text-[1.9rem] font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.95rem]">
                Cement, Steels &amp; Electricals {" "}
                <span className="text-[#397BFF]">Hardware things</span>{" "}
                <span className="whitespace-nowrap">
                  — Starts{" "}
                  <span className="underline decoration-[#22C55E] decoration-4 underline-offset-4">
                    {siteConfig.priceDisplay}
                  </span>
                </span>
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#AAB7D0] sm:text-lg">
                We are VP Marketing, a trusted supplier of construction materials, offering a wide range of products including Cement, Steels, Electrical supplies, and Paints. Our platform is designed to help Contractors, Builders, and Retailers succeed in the hardware business.
              </p>

              {/* Platform & Bundle Pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                {HERO_PLATFORMS.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#10182B] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#8AB6FF]" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>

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

            {/* Desktop CTA */}
            <div className="hidden lg:mt-8 lg:block">
              <div className="flex flex-wrap items-center gap-4">
                <CheckoutLink className="cta-glow inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-base font-bold text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC83D]">
                  <span>Material starts from — {siteConfig.priceDisplay}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </CheckoutLink>

                <a
                  href="#whats-inside"
                  className="inline-flex min-h-[48px] items-center gap-1.5 px-2 text-sm font-semibold text-[#AAB7D0] transition-colors hover:text-white"
                >
                  <span>Explore our Materials</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-3 text-xs font-medium text-[#AAB7D0]">
                • Single Payment  • One day delivery • Trusted Supplier
              </p>
            </div>
          </div>

          {/* Product Visual Showcase */}
          <div className="order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-lg overflow-hidden rounded-2xl border border-[#397BFF]/25 bg-[#10182B] p-2 shadow-2xl shadow-[#397BFF]/10 sm:p-3 lg:max-w-none">
              <div className="overflow-hidden rounded-xl bg-[#080D1B]">
                <Image
                  src="/images/vp-marketing/hero-poster.png"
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

          {/* Mobile CTA */}
          <div className="order-3 flex flex-col items-stretch lg:hidden">
            <CheckoutLink
              ariaLabel={`Get Complete Toolkit for ${siteConfig.priceDisplay}`}
              className="cta-glow inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-center text-base font-bold text-white transition-all"
            >
              <span>Get Complete Toolkit — {siteConfig.priceDisplay}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </CheckoutLink>
            <p className="mt-2.5 text-center text-xs font-medium text-[#AAB7D0]">
              One-Time Payment • Instant Digital Access • Lifetime Access
            </p>
            <a
              href="#whats-inside"
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-semibold text-[#8AB6FF] hover:text-white"
            >
              <span>Explore our Materials</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
