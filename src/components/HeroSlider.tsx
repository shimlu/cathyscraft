"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

interface HeroSlide {
  image: string;
  alt: string;
  headlineTop: string;
  headlineBottom: string;
  subhead: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero/hero-poolside-retreat.jpg",
    alt: "Sunlit tropical resort poolside terrace with dark espresso synthetic rattan loungers and sectional",
    headlineTop: "Hand-Woven",
    headlineBottom: "for the Elements.",
    subhead:
      "Weather-resistant synthetic rattan furniture crafted in Toril, Davao City for homes and resorts.",
  },
  {
    image: "/images/products/samal-arch-canopy.jpg",
    alt: "Architectural circular-arch woven rattan canopy booth beside warm travertine stone and infinity pool",
    headlineTop: "Sculpted Shade",
    headlineBottom: "for Resorts.",
    subhead:
      "Architectural arch daybeds and poolside cabanas hand-tensioned for coastal sun and monsoon rain.",
  },
  {
    image: "/images/products/calinan-crescent-sectional.jpg",
    alt: "Semi-circular dark espresso vertical rib-type synthetic rattan curved sectional sofa",
    headlineTop: "Architectural",
    headlineBottom: "Ribbed Comfort.",
    subhead:
      "Sweeping terrace sectionals built over marine-grade non-rust aluminum frames.",
  },
  {
    image: "/images/products/piedad-six-seater-dining.jpg",
    alt: "Six-seater rectangular outdoor dining set in dark charcoal synthetic rattan",
    headlineTop: "All-Weather",
    headlineBottom: "Terrace Dining.",
    subhead:
      "Commercial-grade dining sets and waterfall bars tailored for private patios and hospitality decks.",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const { openProjectDrawer } = useAtelier();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[index];

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    const diff = pointerStartX.current - e.clientX;
    if (Math.abs(diff) > 40) {
      setPaused(true);
      if (diff > 0) {
        setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
      }
    }
    pointerStartX.current = null;
  };

  return (
    <section
      aria-label="Cathy's Crafts Davao Hero Showcase"
      className="pt-20 bg-[#111310] text-[#F7F4EE]"
    >
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative min-h-[560px] h-[calc(100svh-80px)] max-h-[860px] overflow-hidden bg-[#1A1D19] select-none cursor-grab active:cursor-grabbing"
      >
        {/* Pre-mounted, GPU-composited slides for zero-flash silky crossfades */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === index;
          return (
            <motion.div
              key={slide.image}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive ? 1 : 1.04,
              }}
              transition={{
                opacity: { duration: 1.4, ease: ARCHITECTURAL_EASE },
                scale: { duration: 1.8, ease: ARCHITECTURAL_EASE },
              }}
              className={`absolute inset-0 will-change-transform ${
                isActive ? "z-1" : "z-0 pointer-events-none"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                draggable={false}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          );
        })}

        {/* Clean Directional Dark Scrim */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#111310]/88 via-[#111310]/48 to-[#111310]/20 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#111310]/70 to-transparent pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-20 h-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 lg:px-14 py-8 sm:py-12 flex flex-col justify-between">
          {/* Top Location Badge */}
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 bg-[#111310]/80 border border-[#F7F4EE]/15 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F7F4EE]/90">
              <span className="w-1.5 h-1.5 bg-[#A67C4E]" />
              <span>TORIL · DAVAO CITY · PHILIPPINES</span>
            </div>

            <div className="text-[11px] uppercase tracking-[0.22em] text-[#F7F4EE]/75 tabular-nums">
              0{index + 1} / 0{HERO_SLIDES.length}
            </div>
          </div>

          {/* Center-Left Editorial Headline & Actions */}
          <div className="max-w-2xl space-y-5 my-auto py-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
                className="space-y-3.5"
              >
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-light tracking-[-0.02em] leading-[1.03] text-[#F7F4EE]">
                  {current.headlineTop}
                  <br />
                  <span className="italic">{current.headlineBottom}</span>
                </h1>

                <p className="text-sm sm:text-base text-[#F7F4EE]/80 font-light leading-relaxed max-w-lg">
                  {current.subhead}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openProjectDrawer()}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#b88d5d] active:scale-[0.98] transition-all cursor-pointer"
              >
                Order / Inquire
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </button>

              <Link
                href="/collections"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#F7F4EE]/65 bg-[#111310]/45 text-[#F7F4EE] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#F7F4EE] hover:text-[#111310] active:scale-[0.98] transition-all"
              >
                Browse Designs
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          {/* Bottom-Right Minimal Hairline Indicators */}
          <div className="flex items-center justify-between gap-4">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#F7F4EE]/55 sm:hidden">
              Swipe to preview →
            </span>
            <div className="hidden sm:block" />

            <div className="flex items-center gap-2.5">
              {HERO_SLIDES.map((slide, idx) => {
                const active = index === idx;
                return (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => {
                      setPaused(true);
                      setIndex(idx);
                    }}
                    aria-label={`View slide ${idx + 1}`}
                    className={`h-[3px] transition-all duration-500 cursor-pointer ${
                      active
                        ? "w-8 bg-[#A67C4E]"
                        : "w-4 bg-[#F7F4EE]/30 hover:bg-[#F7F4EE]/60"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
