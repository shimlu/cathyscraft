"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CATALOG_PRODUCTS, type CollectionCategory } from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

interface SpotlightCategory {
  index: string;
  category: Exclude<CollectionCategory, "All Collections">;
  headline: string;
  summary: string;
  featuredSlug: string;
}

const SPOTLIGHT_CATEGORIES: SpotlightCategory[] = [
  {
    index: "01",
    category: "Loungers & Daybeds",
    headline: "Poolside Canopies & Sun Loungers",
    summary:
      "Circular arch booths, cocoon chairs, and reclining loungers woven for sun and splash.",
    featuredSlug: "samal-arch-canopy",
  },
  {
    index: "02",
    category: "Sectionals & Sofas",
    headline: "Curved & Modular Terrace Sofas",
    summary:
      "Deep outdoor seating in Rib Type and Crazy Weave with quick-dry sand cushions.",
    featuredSlug: "calinan-crescent-sectional",
  },
  {
    index: "03",
    category: "Dining & Accent",
    headline: "Stone-Top Dining & Leaf Accents",
    summary:
      "Four-to-six seater pavilion dining sets and sculptural botanical accent chairs.",
    featuredSlug: "lanang-marble-dining",
  },
  {
    index: "04",
    category: "Hospitality & Resort",
    headline: "Commercial Bars & Resort Fit-Outs",
    summary:
      "Heavy-duty waterfall bars and bulk-manufactured suites built for flagship resorts.",
    featuredSlug: "islavida-waterfall-bar",
  },
];

export function HomeCollectionShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
    lastX: 0,
    velocity: 0,
    rafId: 0,
  });

  const { openSpecDrawer } = useAtelier();

  useEffect(() => {
    const state = dragState.current;
    return () => {
      if (state.rafId) cancelAnimationFrame(state.rafId);
    };
  }, []);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    if (dragState.current.rafId) {
      cancelAnimationFrame(dragState.current.rafId);
    }
    dragState.current = {
      active: true,
      startX: e.pageX,
      scrollLeft: el.scrollLeft,
      moved: false,
      lastX: e.pageX,
      velocity: 0,
      rafId: 0,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 5) {
      dragState.current.moved = true;
    }
    dragState.current.velocity = e.pageX - dragState.current.lastX;
    dragState.current.lastX = e.pageX;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);

    let v = dragState.current.velocity * 1.1;
    const glide = () => {
      const el = trackRef.current;
      if (!el || Math.abs(v) < 0.4) return;
      el.scrollLeft -= v;
      v *= 0.93;
      dragState.current.rafId = requestAnimationFrame(glide);
    };
    if (Math.abs(v) > 1) {
      dragState.current.rafId = requestAnimationFrame(glide);
    }
  };

  const currentSpot = SPOTLIGHT_CATEGORIES[activeIdx];
  const currentProduct =
    CATALOG_PRODUCTS.find((p) => p.slug === currentSpot.featuredSlug) ??
    CATALOG_PRODUCTS[0];

  return (
    <div>
      {/* Desktop: Interactive 2-Column Editorial Spotlight */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-stretch pt-6">
        {/* Left: 4 Category Rows */}
        <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#1E1D1A]/12 border-y border-[#1E1D1A]/12">
          {SPOTLIGHT_CATEGORIES.map((item, idx) => {
            const active = activeIdx === idx;
            const count = CATALOG_PRODUCTS.filter((p) =>
              p.categories.includes(item.category)
            ).length;
            const href = `/collections?category=${encodeURIComponent(
              item.category
            )}`;

            return (
              <div
                key={item.category}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative py-7 px-6 transition-colors duration-300 cursor-pointer flex items-center justify-between gap-6 ${
                  active ? "bg-[#EDE8DE]" : "bg-[#F7F4EE] hover:bg-[#EDE8DE]/50"
                }`}
              >
                {active && (
                  <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#A67C4E]" />
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em]">
                    <span className="text-[#A67C4E] font-medium">
                      {item.index}
                    </span>
                    <span className="text-[#6F6A61]">{count} Designs</span>
                  </div>
                  <h3 className="font-serif text-3xl font-normal tracking-[-0.015em] text-[#1E1D1A]">
                    {item.category}
                  </h3>
                  <p className="text-xs text-[#6F6A61] font-light leading-relaxed max-w-md">
                    {item.summary}
                  </p>
                </div>

                <Link
                  href={href}
                  onClick={(e) => e.stopPropagation()}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 border text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? "border-[#1A1D19] bg-[#1A1D19] text-[#F7F4EE] hover:bg-[#A67C4E] hover:border-[#A67C4E] hover:text-[#111310]"
                      : "border-[#1E1D1A]/25 text-[#1E1D1A] hover:border-[#1A1D19]"
                  }`}
                >
                  Open
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Right: Animated Clip-Path Reveal Preview Stage */}
        <div className="lg:col-span-6 bg-[#EDE8DE] border border-[#1E1D1A]/12 p-6 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.slug}
              initial={{ opacity: 0, clipPath: "inset(4% 0% 0% 0%)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
              className="space-y-5"
            >
              <Link
                href={`/collections/${currentProduct.slug}`}
                className="block aspect-[4/3] w-full overflow-hidden bg-[#F7F4EE] border border-[#1E1D1A]/12 group"
              >
                <img
                  src={currentProduct.image}
                  alt={currentProduct.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </Link>

              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E]">
                    {currentSpot.headline}
                  </div>
                  <h4 className="font-serif text-3xl font-normal tracking-[-0.015em]">
                    {currentProduct.name}
                  </h4>
                  <p className="text-xs text-[#6F6A61] font-light">
                    {currentProduct.defaultWeave} · UV Synthetic Rattan · Non-Rust
                    Frame
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-6 mt-6 border-t border-[#1E1D1A]/12 flex items-center gap-3">
            <Link
              href={`/collections?category=${encodeURIComponent(
                currentSpot.category
              )}`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#1A1D19] text-[#F7F4EE] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#A67C4E] hover:text-[#111310] transition-colors"
            >
              Explore {currentSpot.category}
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </Link>

            <button
              type="button"
              onClick={() => openSpecDrawer(currentProduct)}
              className="px-5 py-3.5 border border-[#1E1D1A] bg-[#F7F4EE] text-[#1E1D1A] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#1A1D19] hover:text-[#F7F4EE] transition-colors cursor-pointer"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Touch-Swipe & Mouse-Drag Category Spotlight Cards */}
      <div className="lg:hidden pt-6">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className={`flex overflow-x-auto overflow-y-hidden overscroll-x-contain no-scrollbar gap-5 pb-3 select-none touch-auto ${
            isDragging
              ? "cursor-grabbing snap-none"
              : "cursor-grab snap-x snap-proximity"
          }`}
        >
          {SPOTLIGHT_CATEGORIES.map((item) => {
            const product =
              CATALOG_PRODUCTS.find((p) => p.slug === item.featuredSlug) ??
              CATALOG_PRODUCTS[0];
            const href = `/collections?category=${encodeURIComponent(
              item.category
            )}`;

            return (
              <div
                key={item.category}
                className="w-[82vw] sm:w-[340px] shrink-0 snap-start bg-[#EDE8DE] border border-[#1E1D1A]/12 p-4 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <Link
                    href={href}
                    draggable={false}
                    onClick={(e) => {
                      if (dragState.current.moved) e.preventDefault();
                    }}
                    className="block aspect-[4/3] overflow-hidden bg-[#F7F4EE] border border-[#1E1D1A]/12"
                  >
                    <img
                      src={product.image}
                      alt={item.category}
                      draggable={false}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E]">
                      {item.index} · {product.name}
                    </div>
                    <h3 className="font-serif text-2xl font-normal">
                      {item.category}
                    </h3>
                    <p className="text-xs text-[#6F6A61] font-light leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <Link
                  href={href}
                  draggable={false}
                  onClick={(e) => {
                    if (dragState.current.moved) e.preventDefault();
                  }}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1A1D19] text-[#F7F4EE] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#A67C4E] hover:text-[#111310] transition-colors"
                >
                  Explore Category
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Hairline Scroll Progress */}
        <div className="mt-4 flex items-center gap-4">
          <div className="flex-1 h-px bg-[#1E1D1A]/15">
            <div
              style={{ width: `${Math.max(25, scrollProgress * 100)}%` }}
              className="h-px bg-[#A67C4E] transition-all duration-150"
            />
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#6F6A61] whitespace-nowrap">
            Swipe or drag →
          </span>
        </div>
      </div>
    </div>
  );
}
