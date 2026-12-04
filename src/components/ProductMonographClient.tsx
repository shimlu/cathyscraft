"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  FIBER_TONES,
  WEAVE_SPECS,
  type ProductItem,
  type WeaveType,
} from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";

export function ProductMonographClient({ product }: { product: ProductItem }) {
  const [selectedWeave, setSelectedWeave] = useState<WeaveType>(
    product.defaultWeave
  );
  const [selectedTone, setSelectedTone] = useState<string>(FIBER_TONES[2].name);
  const { commissionProduct } = useAtelier();

  return (
    <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left: Architectural 3:4 Portrait */}
      <div className="lg:col-span-6">
        <div className="aspect-[3/4] w-full overflow-hidden bg-[#EDE8DE] border border-[#1E1D1A]/12">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Right: Monograph Details & Interactive Spec Selectors */}
      <div className="lg:col-span-6 space-y-8">
        <div className="space-y-4 pb-8 border-b border-[#1E1D1A]/12">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
            {product.idealFor}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-light tracking-[-0.02em] leading-[1.06]">
            {product.name}
          </h1>
          <p className="text-base text-[#6F6A61] font-light leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Weave Selector */}
        <div className="space-y-3">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#6F6A61]">
            01 · Weave Pattern
          </div>
          <div className="grid grid-cols-2 border border-[#1E1D1A]/15 divide-x divide-[#1E1D1A]/15">
            {(["Crazy Weave", "Rib Type"] as const).map((weave) => {
              const available = product.availableWeaves.includes(weave);
              const active = selectedWeave === weave;
              return (
                <button
                  key={weave}
                  type="button"
                  disabled={!available}
                  onClick={() => setSelectedWeave(weave)}
                  className={`py-3.5 px-4 text-left transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                    active
                      ? "bg-[#1A1D19] text-[#F7F4EE]"
                      : "bg-[#F7F4EE] text-[#1E1D1A] hover:bg-[#EDE8DE]"
                  }`}
                >
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E]">
                    {weave === "Crazy Weave" ? "Organic" : "Linear"}
                  </div>
                  <div className="text-xs uppercase tracking-[0.18em] mt-1">
                    {weave}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-[#6F6A61] font-light leading-relaxed">
            {WEAVE_SPECS[selectedWeave].summary}
          </p>
        </div>

        {/* Fiber Tone Selector */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#6F6A61]">
              02 · Curated Fiber Tone
            </span>
            <span className="text-xs font-medium">{selectedTone}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {FIBER_TONES.map((tone) => {
              const active = selectedTone === tone.name;
              return (
                <button
                  key={tone.name}
                  type="button"
                  onClick={() => setSelectedTone(tone.name)}
                  className={`p-2.5 border text-left transition-colors cursor-pointer ${
                    active
                      ? "border-[#A67C4E] bg-[#EDE8DE]"
                      : "border-[#1E1D1A]/12 hover:border-[#1E1D1A]/35"
                  }`}
                >
                  <div
                    className="w-full h-8 border border-[#1E1D1A]/15"
                    style={{ backgroundColor: tone.hex }}
                  />
                  <div className="mt-2 text-[10px] uppercase tracking-[0.14em] leading-tight">
                    {tone.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Technical Spec Table */}
        <dl className="divide-y divide-[#1E1D1A]/12 border-y border-[#1E1D1A]/12 text-xs">
          <div className="py-3.5 grid grid-cols-3 gap-4">
            <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
              Dimensions
            </dt>
            <dd className="col-span-2">{product.dimensions}</dd>
          </div>
          <div className="py-3.5 grid grid-cols-3 gap-4">
            <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
              Frame
            </dt>
            <dd className="col-span-2">{product.frameSpec}</dd>
          </div>
          <div className="py-3.5 grid grid-cols-3 gap-4">
            <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
              UV Rating
            </dt>
            <dd className="col-span-2">{product.uvRating}</dd>
          </div>
          <div className="py-3.5 grid grid-cols-3 gap-4">
            <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
              Upholstery
            </dt>
            <dd className="col-span-2">{product.cushionSpec}</dd>
          </div>
          <div className="py-3.5 grid grid-cols-3 gap-4">
            <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
              Lead Time
            </dt>
            <dd className="col-span-2">{product.leadTime}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() =>
            commissionProduct(product, selectedWeave, selectedTone)
          }
          className="w-full py-4 px-8 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#b88d5d] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
        >
          Order This Design
          <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
        </button>
      </div>
    </div>
  );
}

