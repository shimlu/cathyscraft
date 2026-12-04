"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";
import { Reveal } from "./MotionPrimitives";

export function FeaturedSlider() {
  const featured = CATALOG_PRODUCTS.filter((p) => p.featured);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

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

    // Smooth momentum glide on release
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

  return (
    <section className="bg-[#EDE8DE] text-[#1E1D1A] border-b border-[#1E1D1A]/12 py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14">
        {/* Top Split Header — Pure Swipe, Zero Arrow Buttons */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 sm:pb-10 border-b border-[#1E1D1A]/12">
          <div className="space-y-2.5">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
              01 / FEATURED DESIGNS
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em] leading-[1.08]">
              Sculpted for Sunlit Spaces.
            </h2>
          </div>

          <span className="text-[11px] uppercase tracking-[0.2em] text-[#6F6A61]">
            Swipe or drag to explore
          </span>
        </Reveal>

        {/* Smooth Touch-Swipe & Momentum-Drag Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          className={`mt-10 flex overflow-x-auto overflow-y-hidden overscroll-x-contain no-scrollbar gap-6 pb-4 select-none touch-auto ${
            isDragging
              ? "cursor-grabbing snap-none"
              : "cursor-grab snap-x snap-proximity"
          }`}
        >
          {featured.map((item, idx) => (
            <article
              key={item.id}
              className="w-[78vw] sm:w-[340px] lg:w-[370px] shrink-0 snap-start group flex flex-col"
            >
              <Link
                href={`/collections/${item.slug}`}
                onClick={(e) => {
                  if (dragState.current.moved) e.preventDefault();
                }}
                draggable={false}
                className="block aspect-[3/4] w-full overflow-hidden bg-[#F7F4EE] border border-[#1E1D1A]/12"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </Link>

              <div className="pt-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#A67C4E]">
                    <span>{item.primaryCategory}</span>
                    <span className="text-[#6F6A61]">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-[-0.01em] text-[#1E1D1A]">
                    <Link
                      href={`/collections/${item.slug}`}
                      onClick={(e) => {
                        if (dragState.current.moved) e.preventDefault();
                      }}
                      className="hover:text-[#A67C4E] transition-colors duration-300"
                    >
                      {item.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs text-[#6F6A61] font-light tracking-wide">
                    {item.defaultWeave} · UV Synthetic Rattan
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => openSpecDrawer(item)}
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 border border-[#1E1D1A] bg-[#F7F4EE] text-[#1E1D1A] text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#1A1D19] hover:text-[#F7F4EE] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Hairline Scroll Progress */}
        <div className="mt-8 flex items-center gap-5">
          <div className="flex-1 h-px bg-[#1E1D1A]/15 relative">
            <div
              style={{ width: `${Math.max(18, scrollProgress * 100)}%` }}
              className="h-px bg-[#A67C4E] transition-all duration-150"
            />
          </div>
          <Link
            href="/collections"
            className="px-4 py-2 border border-[#1E1D1A]/30 bg-[#F7F4EE] text-[11px] uppercase tracking-[0.18em] text-[#1E1D1A] hover:bg-[#1A1D19] hover:text-[#F7F4EE] transition-colors whitespace-nowrap"
          >
            All {CATALOG_PRODUCTS.length} Designs →
          </Link>
        </div>
      </div>
    </section>
  );
}
