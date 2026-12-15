"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Layers,
  X,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/toolkit";

export function ProductGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [showAll, setShowAll] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const visibleItems = useMemo(() => {
    if (selectedCategory !== "All" || showAll) return filteredItems;
    return filteredItems.slice(0, 6);
  }, [filteredItems, selectedCategory, showAll]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const hasMoreToShow =
    selectedCategory === "All" && filteredItems.length > 6;

  return (
    <section
      id="gallery"
      className="border-b border-white/[0.06] bg-[#080D1B] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8AB6FF]">
            YARD & STOCK PREVIEWS
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Inspect Our Wholesale Stock Before You Order.
          </h2>
          <p className="mt-3 text-base text-[#AAB7D0] sm:text-lg">
            Browse real photos of our covered cement godowns, weighbridge-verified TMT steel bundles, Nippon Paint tinting counter, and MEP inventory at VP Marketing.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter toolkit previews by category"
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`min-h-[44px] shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-[#397BFF] bg-[#397BFF] text-white"
                    : "border-white/10 bg-[#10182B] text-[#AAB7D0] hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#151F35] transition-colors hover:border-[#397BFF]/50"
            >
              {/* macOS Window Frame Header */}
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#10182B] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <span className="truncate text-[11px] font-medium text-[#AAB7D0]">
                  {item.fileName}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Expand preview: ${item.title}`}
                className="relative block w-full overflow-hidden bg-[#0B1222] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#397BFF]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={1200}
                  height={896}
                  loading={idx < 6 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-full border border-[#397BFF]/40 bg-[#080D1B]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  {item.format}
                </span>
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#080D1B]/85 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tap to expand</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8AB6FF]">
                  {item.category}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#AAB7D0]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {hasMoreToShow && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-[#10182B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#397BFF]/60 hover:bg-[#151F35]"
            >
              <Layers className="h-4 w-4 text-[#8AB6FF]" aria-hidden="true" />
              <span>
                {showAll
                  ? "Show Fewer Previews"
                  : `View More Tools (${filteredItems.length - 6} More)`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Tap-to-Expand Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#10182B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8AB6FF]">
                  {activeLightboxItem.category} • {activeLightboxItem.format}
                </p>
                <h3 className="truncate text-sm font-bold text-white sm:text-base">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close preview"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#151F35] text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex w-full items-center justify-center bg-[#080D1B]">
              <Image
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                width={1200}
                height={896}
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="h-auto max-h-[75vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 sm:px-6">
              <p className="max-w-2xl text-xs text-[#AAB7D0] sm:text-sm">
                {activeLightboxItem.description}
              </p>
              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous preview"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-[#151F35] text-white hover:border-[#397BFF]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <span className="text-xs font-medium text-[#AAB7D0]">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next preview"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % filteredItems.length
                      )
                    }
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/10 bg-[#151F35] text-white hover:border-[#397BFF]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
