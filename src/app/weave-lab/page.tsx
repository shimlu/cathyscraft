"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FIBER_TONES, WEAVE_SPECS, type WeaveType } from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";
import { PageTransition, Reveal } from "@/components/MotionPrimitives";

const ENGINEERING_PILLARS = [
  {
    code: "01 / UV STABILITY",
    title: "3,000-Hour Tropical Sun Rating",
    body: "Virgin HDPE synthetic rattan fibers are UV-stabilized throughout the core to prevent chalking, cracking, or brittle peeling under equatorial sunlight.",
  },
  {
    code: "02 / NON-RUST FRAMES",
    title: "Marine-Grade Aluminum Architecture",
    body: "Concealed tubular frames resist salt mist, poolside chlorine splashes, and heavy monsoon humidity without structural corrosion.",
  },
  {
    code: "03 / WEAVE TENSION",
    title: "Hand-Tensioned in Toril",
    body: "Master weavers anchor every strand by hand, ensuring taut rebound across curved backrests and load-bearing seats.",
  },
  {
    code: "04 / QUICK-DRY TEXTILES",
    title: "Reticulated Foam & Linen",
    body: "Open-cell outdoor cushioning drains rapidly after tropical downpours while retaining tailored resort proportions.",
  },
];

export default function WeaveLabPage() {
  const [activeWeave, setActiveWeave] = useState<WeaveType>("Crazy Weave");
  const [activeTone, setActiveTone] = useState(FIBER_TONES[2]);
  const { openProjectDrawer } = useAtelier();

  return (
    <PageTransition className="pt-20">
      {/* Dark Hero Header */}
      <section className="bg-[#1A1D19] text-[#F7F4EE] py-20 lg:py-28 border-b border-[#F7F4EE]/15">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                MATERIAL &amp; WEAVE LAB · TORIL, DAVAO
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.05]">
                Traditional Artistry.
                <br />
                <span className="italic">Modern Engineering.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#F7F4EE]/75 font-light leading-relaxed">
                Every Cathy’s Crafts piece pairs hand-woven Davao tension with
                UV-resistant synthetic rattan and non-rust frames built for
                coastal and poolside exposure.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Weave Architecture Comparison */}
      <section className="bg-[#F7F4EE] text-[#1E1D1A] py-20 lg:py-28 border-b border-[#1E1D1A]/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                01 / WEAVE COMPARISON
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[-0.02em]">
                Two Signature Textures.
              </h2>

              <div className="border border-[#1E1D1A]/15 divide-y divide-[#1E1D1A]/15">
                {(["Crazy Weave", "Rib Type"] as const).map((weave) => {
                  const active = activeWeave === weave;
                  return (
                    <button
                      key={weave}
                      type="button"
                      onClick={() => setActiveWeave(weave)}
                      className={`w-full p-6 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#1A1D19] text-[#F7F4EE]"
                          : "bg-[#F7F4EE] hover:bg-[#EDE8DE]"
                      }`}
                    >
                      <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E]">
                        {WEAVE_SPECS[weave].code}
                      </div>
                      <div className="font-serif text-2xl mt-1">
                        {WEAVE_SPECS[weave].title}
                      </div>
                      <p
                        className={`text-xs mt-2 font-light leading-relaxed ${
                          active ? "text-[#F7F4EE]/75" : "text-[#6F6A61]"
                        }`}
                      >
                        {WEAVE_SPECS[weave].summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="p-6 bg-[#EDE8DE] border border-[#1E1D1A]/12 space-y-2">
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E]">
                  IDEAL APPLICATION
                </div>
                <p className="text-sm text-[#1E1D1A] font-light">
                  {WEAVE_SPECS[activeWeave].idealSetting}
                </p>
                <p className="text-xs text-[#6F6A61] font-light">
                  {WEAVE_SPECS[activeWeave].tensionNote}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="aspect-[16/11] w-full overflow-hidden border border-[#1E1D1A]/12 bg-[#EDE8DE]">
                <img
                  src={
                    activeWeave === "Crazy Weave"
                      ? "/images/weave/crazy-weave-macro.jpg"
                      : "/images/weave/rib-type-macro.jpg"
                  }
                  alt={WEAVE_SPECS[activeWeave].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#6F6A61]">
                <span>{WEAVE_SPECS[activeWeave].title}</span>
                <span className="text-[#A67C4E]">UV-Stabilized Virgin HDPE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Fiber Tone Swatch Explorer */}
      <section className="bg-[#EDE8DE] text-[#1E1D1A] py-20 lg:py-24 border-b border-[#1E1D1A]/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                02 / FIBER PALETTE
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[-0.02em]">
                Woven Earth Finishes.
              </h2>
              <p className="text-sm text-[#6F6A61] font-light leading-relaxed">
                Color-compounded directly into each synthetic strand so surface
                scuffs never reveal a contrasting core.
              </p>
              <div className="pt-2 space-y-1">
                <div className="text-xs uppercase tracking-[0.2em] text-[#1E1D1A]">
                  {activeTone.name}
                </div>
                <p className="text-sm text-[#6F6A61] font-light">
                  {activeTone.description}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {FIBER_TONES.map((tone) => {
                const active = activeTone.name === tone.name;
                return (
                  <button
                    key={tone.name}
                    type="button"
                    onClick={() => setActiveTone(tone)}
                    className={`p-4 bg-[#F7F4EE] border text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#A67C4E]"
                        : "border-[#1E1D1A]/12 hover:border-[#1E1D1A]/35"
                    }`}
                  >
                    <div
                      className="w-full h-24 border border-[#1E1D1A]/15"
                      style={{ backgroundColor: tone.hex }}
                    />
                    <div className="mt-3 text-[11px] uppercase tracking-[0.18em]">
                      {tone.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Pillar Non-Rust & Weather Engineering */}
      <section className="bg-[#1A1D19] text-[#F7F4EE] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F7F4EE]/15 border-y border-[#F7F4EE]/15">
            {ENGINEERING_PILLARS.map((item) => (
              <div
                key={item.code}
                className="py-10 lg:px-7 first:pl-0 last:pr-0 space-y-3"
              >
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                  {item.code}
                </div>
                <h3 className="font-serif text-2xl font-normal">{item.title}</h3>
                <p className="text-sm text-[#F7F4EE]/70 font-light leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-12 flex justify-end">
            <button
              type="button"
              onClick={() =>
                openProjectDrawer({
                  weave: activeWeave,
                  fiberTone: activeTone.name,
                })
              }
              className="inline-flex items-center gap-3 py-4 px-7 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.22em] font-semibold hover:bg-[#b88d5d] transition-colors cursor-pointer"
            >
              Ask About Samples ({activeWeave})
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

