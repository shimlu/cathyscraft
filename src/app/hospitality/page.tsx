"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { useAtelier } from "@/context/AtelierContext";
import { PageTransition, Reveal } from "@/components/MotionPrimitives";

const TRADE_STEPS = [
  {
    step: "01 / SPECIFICATION",
    title: "Floorplan & Typology Review",
    body: "Share architectural drawings, terrace dimensions, or target seating counts with our Davao atelier.",
  },
  {
    step: "02 / CURATION",
    title: "Weave & Fiber Pairing",
    body: "Select Crazy Weave or Rib Type textures with custom fiber tones and marine-grade upholstery.",
  },
  {
    step: "03 / FABRICATION",
    title: "Scalable Toril Production",
    body: "Welded non-rust frames and hand-woven shells fabricated in batches at our Upper Piedad facility.",
  },
  {
    step: "04 / DISPATCH",
    title: "Archipelago Delivery",
    body: "Protected logistics from Davao City across Mindanao, Visayas, and flagship resort destinations.",
  },
];

export default function HospitalityPage() {
  const { openProjectDrawer } = useAtelier();
  const hospitalityPieces = CATALOG_PRODUCTS.filter((p) =>
    p.categories.includes("Hospitality & Resort")
  );

  return (
    <PageTransition className="pt-20 bg-[#F7F4EE] text-[#1E1D1A]">
      {/* Header */}
      <section className="bg-[#EDE8DE] py-20 lg:py-28 border-b border-[#1E1D1A]/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                HOSPITALITY &amp; TRADE · COMMERCIAL SCALE
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.05]">
                Engineered for Flagship Resorts.
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm sm:text-base text-[#6F6A61] font-light leading-relaxed">
                From boutique coastal cafes to multi-acre resort pool decks,
                our expanded Toril workshop delivers commercial volume with
                bespoke artisan finish.
              </p>
              <button
                type="button"
                onClick={() =>
                  openProjectDrawer({
                    scale: "Resort / Hotel / Commercial Fit-Out",
                    weave: "Undecided / Recommend",
                  })
                }
                className="inline-flex items-center gap-3 py-4 px-7 bg-[#1A1D19] text-[#F7F4EE] text-[11px] uppercase tracking-[0.22em] hover:bg-[#A67C4E] hover:text-[#111310] transition-colors cursor-pointer"
              >
                Request Commercial / Resort Catalog
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4-Step Commissioning Process */}
      <section className="bg-[#1A1D19] text-[#F7F4EE] py-20 border-b border-[#F7F4EE]/15">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="pb-10 border-b border-[#F7F4EE]/15 flex items-end justify-between">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
              TRADE COMMISSIONING WORKFLOW
            </div>
            <Link
              href="/workshop"
              className="text-[11px] uppercase tracking-[0.22em] text-[#F7F4EE]/75 hover:text-[#A67C4E] transition-colors"
            >
              Visit Toril Facility →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F7F4EE]/15 pt-10">
            {TRADE_STEPS.map((item) => (
              <div
                key={item.step}
                className="py-6 lg:py-0 lg:px-7 first:pl-0 last:pr-0 space-y-3"
              >
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                  {item.step}
                </div>
                <h2 className="font-serif text-2xl font-normal">{item.title}</h2>
                <p className="text-sm text-[#F7F4EE]/70 font-light leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial-Grade Pieces */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="pb-10 border-b border-[#1E1D1A]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                RESORT &amp; HOSPITALITY CATALOG
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[-0.02em]">
                Heavy-Duty Commercial Silhouettes.
              </h2>
            </div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#6F6A61]">
              {hospitalityPieces.length} Proven Configurations
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {hospitalityPieces.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

