"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { CheckoutLink } from "./CheckoutLink";

export function MobileStickyCTA() {
  const [pastHero, setPastHero] = useState(false);
  const [purchaseSectionVisible, setPurchaseSectionVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 420);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const targets = [
      document.getElementById("pricing"),
      document.getElementById("final-cta"),
    ].filter((el): el is HTMLElement => el !== null);

    let observer: IntersectionObserver | null = null;
    if (targets.length > 0 && "IntersectionObserver" in window) {
      const visibleMap = new Map<Element, boolean>();
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibleMap.set(entry.target, entry.isIntersecting);
          }
          const anyVisible = Array.from(visibleMap.values()).some(Boolean);
          setPurchaseSectionVisible(anyVisible);
        },
        { threshold: 0.12 }
      );
      targets.forEach((el) => observer?.observe(el));
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !purchaseSectionVisible;

  return (
    <div
      aria-hidden={!visible}
      className={`fixed right-0 bottom-0 left-0 z-40 border-t border-white/15 bg-[#10182B]/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-200 md:hidden ${
        visible
          ? "translate-y-0"
          : "pointer-events-none translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#AAB7D0]">
            ULTIMATE TOOLKIT
          </p>
          <p className="truncate text-sm font-extrabold text-white">
            <span className="text-[#FFC83D]">{siteConfig.priceDisplay}</span>{" "}
            <span className="font-medium text-[#AAB7D0]">| Lifetime Access</span>
          </p>
        </div>

        <CheckoutLink
          ariaLabel="Get Instant Access to Ultimate Toolkit"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg bg-[#397BFF] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#2B68E8] sm:text-sm"
        >
          Get Instant Access
        </CheckoutLink>
      </div>
    </div>
  );
}
