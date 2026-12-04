import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import { FeaturedSlider } from "@/components/FeaturedSlider";
import { HomeCollectionShowcase } from "@/components/HomeCollectionShowcase";
import { CommercialStudioSplit } from "@/components/CommercialStudioSplit";
import { Reveal } from "@/components/MotionPrimitives";
import { ARCHIVE_INSTALLATIONS } from "@/data/archive";

const SHIFT_PILLARS = [
  {
    index: "01 — ARTISAN TENSION",
    title: "From Factory Moulds to Hand-Woven Permanence",
    body: "Meticulously hand-woven by skilled Davao artisans for tight weave tension and enduring structural integrity.",
  },
  {
    index: "02 — TROPICAL ENGINEERING",
    title: "From Fragile Wicker to All-Weather Resilience",
    body: "High-grade, UV-resistant synthetic rattan over non-rust frames built for intense sun, heavy rain, and humidity.",
  },
  {
    index: "03 — SCALABLE MANUFACTURING",
    title: "From Private Balconies to Commercial Resorts",
    body: "Produced in our expanded Davao City facility with full capacity for large-scale hospitality fit-outs and custom specs.",
  },
];

const LAB_PILLARS = [
  {
    roman: "I.",
    title: 'Signature "Crazy Weave"',
    body: "Organic, intricate, multi-directional hand-woven texture delivering sculptural depth and visual warmth.",
  },
  {
    roman: "II.",
    title: 'Sleek "Rib Type" Texture',
    body: "Clean, linear architectural ribbing tailored for contemporary villas, modern patios, and minimalist resorts.",
  },
  {
    roman: "III.",
    title: "UV-Resistant Synthetic Rattan",
    body: "High-grade synthetic fibers engineered to replicate natural rattan warmth without cracking, peeling, or fading.",
  },
  {
    roman: "IV.",
    title: "Non-Rust Structural Frames",
    body: "Corrosion-resistant internal frames built for coastal air, poolside splashes, and year-round monsoon exposure.",
  },
];

export default function HomePage() {
  const archivePreview = ARCHIVE_INSTALLATIONS.slice(0, 4);

  return (
    <>
      {/* 1. Full-Bleed Tropical Retreat Hero (100svh) */}
      <HeroSlider />

      {/* 2. Smooth Horizontal Featured Commissions Slider */}
      <FeaturedSlider />

      {/* 3. Curated Outdoor Collections Index (Interactive Filterable Catalog) */}
      <section className="bg-[#F7F4EE] text-[#1E1D1A] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                02 / CURATED COLLECTIONS
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em]">
                The Outdoor Index.
              </h2>
            </div>

            <Link
              href="/collections"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#1E1D1A] bg-[#F7F4EE] text-[11px] uppercase tracking-[0.2em] font-medium text-[#1E1D1A] hover:bg-[#1A1D19] hover:text-[#F7F4EE] transition-colors self-start md:self-auto"
            >
              View All Designs
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </Link>
          </Reveal>

          <HomeCollectionShowcase />
        </div>
      </section>

      {/* 4. The Artisan Manifesto (Warm Travertine #EDE8DE) */}
      <section className="bg-[#EDE8DE] text-[#1E1D1A] border-t border-[#1E1D1A]/12 py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#1E1D1A]/12 pb-14 lg:pb-18">
            <Reveal className="lg:col-span-4 lg:pr-10 pb-6 lg:pb-0 lg:border-r border-[#1E1D1A]/12">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                03 / MANIFESTO
              </div>
              <div className="mt-3 text-xs text-[#6F6A61] font-light">
                Davao Craftsmanship · Tropical Architecture
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8 lg:pl-12">
              <p className="font-serif text-2xl sm:text-4xl font-light tracking-[-0.015em] leading-[1.3] text-[#1E1D1A]">
                Cathy’s Crafts Davao unites local artisan hand-weaving with
                commercial-grade weather engineering. Every piece is sculpted
                for sunlit patios, poolside lounges, and flagship resorts across
                the archipelago. Built with tight weave tension over non-rust
                frames, our collections endure the tropics without losing their
                tactile grace.
              </p>
            </Reveal>
          </div>

          {/* 3-Column Shift Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#1E1D1A]/12 pt-12">
            {SHIFT_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.index}
                delay={idx * 0.08}
                className="py-8 md:py-0 md:px-8 first:pl-0 last:pr-0 space-y-3"
              >
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                  {pillar.index}
                </div>
                <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#6F6A61] font-light leading-relaxed">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. The Weave & Weather Engineering Lab (#1A1D19) */}
      <section className="bg-[#1A1D19] text-[#F7F4EE] py-20 lg:py-28 border-t border-[#F7F4EE]/15">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          {/* Top Split Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#F7F4EE]/15 items-end">
            <Reveal className="lg:col-span-6 space-y-3">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                04 / MATERIAL &amp; WEAVE LAB
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em] leading-[1.08]">
                Traditional Artistry.
                <br />
                Modern Engineering.
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
              <p className="text-sm sm:text-base text-[#F7F4EE]/75 font-light leading-relaxed max-w-xl">
                Every fiber, frame, and pattern is engineered to resist tropical
                fading and coastal corrosion. Hand-tensioned in Toril for
                year-round architectural permanence.
              </p>
              <Link
                href="/weave-lab"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#A67C4E] bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#b88d5d] transition-colors"
              >
                See Weave Lab
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
              </Link>
            </Reveal>
          </div>

          {/* Macro Texture Pair */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12 border-b border-[#F7F4EE]/15">
            <Reveal className="space-y-3">
              <div className="aspect-[16/10] overflow-hidden border border-[#F7F4EE]/15 bg-[#111310]">
                <img
                  src="/images/weave/crazy-weave-macro.jpg"
                  alt="Signature Crazy Weave synthetic rattan texture macro"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]">
                <span className="text-[#F7F4EE]">Signature Crazy Weave</span>
                <span className="text-[#A67C4E]">Multi-Directional Tension</span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-3">
              <div className="aspect-[16/10] overflow-hidden border border-[#F7F4EE]/15 bg-[#111310]">
                <img
                  src="/images/weave/rib-type-macro.jpg"
                  alt="Sleek Rib Type vertical synthetic rattan texture"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]">
                <span className="text-[#F7F4EE]">Sleek Rib Type Texture</span>
                <span className="text-[#A67C4E]">Linear Architectural Cord</span>
              </div>
            </Reveal>
          </div>

          {/* 4-Column Architectural Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F7F4EE]/15 pt-12">
            {LAB_PILLARS.map((item, idx) => (
              <Reveal
                key={item.roman}
                delay={idx * 0.06}
                className="py-6 lg:py-0 lg:px-7 first:pl-0 last:pr-0 space-y-3"
              >
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                  {item.roman}
                </div>
                <h3 className="font-serif text-2xl font-normal tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#F7F4EE]/70 font-light leading-relaxed">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. "The Archive" — Residential & Resort Installations */}
      <section className="bg-[#F7F4EE] text-[#1E1D1A] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#1E1D1A]/12">
            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                05 / THE ARCHIVE
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em]">
                Residential &amp; Resort Installations.
              </h2>
            </div>

            <Link
              href="/archive"
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#1E1D1A] bg-[#F7F4EE] text-[11px] uppercase tracking-[0.2em] font-medium text-[#1E1D1A] hover:bg-[#1A1D19] hover:text-[#F7F4EE] transition-colors self-start md:self-auto"
            >
              View All Projects
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </Link>
          </Reveal>

          {/* Staggered 2-Column Editorial Layout */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-start">
            {archivePreview.map((entry, idx) => (
              <Reveal
                key={entry.id}
                delay={idx * 0.08}
                className={idx % 2 === 1 ? "md:mt-16" : ""}
              >
                <article className="group space-y-4">
                  <Link
                    href="/archive"
                    className="block aspect-[4/5] overflow-hidden bg-[#EDE8DE] border border-[#1E1D1A]/12"
                  >
                    <img
                      src={entry.image}
                      alt={`${entry.typology} in ${entry.location}`}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="pt-2 border-t border-[#1E1D1A]/12 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em]">
                    <span className="text-[#1E1D1A] font-medium">
                      {entry.typology}
                    </span>
                    <span className="text-[#A67C4E]">{entry.weaveUsed}</span>
                    <span className="text-[#6F6A61]">{entry.location}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Commercial Fit-Outs & Davao Facility Contact */}
      <CommercialStudioSplit />
    </>
  );
}
