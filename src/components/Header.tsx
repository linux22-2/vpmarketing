"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

const NAV_LINKS = [
  { href: "#whats-inside", label: "Modules" },
  { href: "#gallery", label: "Tool Previews" },
  // { href: "#platforms", label: "Platforms" },
  { href: "#calculator", label: "Estimator" },
  // { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "contact", label: "Contact Us" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080D1B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-[44px] items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397BFF]"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#397BFF] text-white shadow-sm">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="4"
                width="8"
                height="7"
                rx="1.5"
                fill="currentColor"
              />
              <rect
                x="13"
                y="4"
                width="8"
                height="11"
                rx="1.5"
                fill="currentColor"
                fillOpacity="0.8"
              />
              <rect
                x="3"
                y="13"
                width="8"
                height="7"
                rx="1.5"
                fill="currentColor"
                fillOpacity="0.8"
              />
              <rect
                x="13"
                y="17"
                width="8"
                height="3"
                rx="1.5"
                fill="#FFC83D"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-white">
              {siteConfig.brandName}
            </span>
            <span className="hidden text-[11px] font-medium text-[#AAB7D0] sm:block">
              Hardware shop
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#AAB7D0] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#397BFF]"
            >
              {item.label}
            </a>
          ))}
          <CheckoutLink className="cta-glow inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC83D]">
            <span>Cement Starts — {siteConfig.priceDisplay}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CheckoutLink>
        </nav>

        {/* Mobile actions */}
        <div className="flex items-center gap-1.5 md:hidden">
          <CheckoutLink className="cta-glow inline-flex min-h-[44px] items-center justify-center rounded-full px-3.5 py-2 text-xs font-semibold text-white transition-all sm:text-sm">
            Get Toolkit
          </CheckoutLink>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-[#10182B] text-[#AAB7D0] transition-colors hover:text-white"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#10182B] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#AAB7D0] transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
