"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { FIBER_TONES, WEAVE_SPECS, type WeaveType } from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

export function WeaveSpecDrawer() {
  const { inspectedProduct, closeSpecDrawer, commissionProduct } = useAtelier();
  const [selectedWeave, setSelectedWeave] = useState<WeaveType>("Crazy Weave");
  const [selectedTone, setSelectedTone] = useState<string>(FIBER_TONES[2].name);

  useEffect(() => {
    if (inspectedProduct) {
      setSelectedWeave(inspectedProduct.defaultWeave);
    }
  }, [inspectedProduct]);

  return (
    <AnimatePresence>
      {inspectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
          onClick={closeSpecDrawer}
          className="fixed inset-0 z-50 bg-[#111310]/65 backdrop-blur-xs flex justify-end"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Design Details"
            className="w-full max-w-lg bg-[#F7F4EE] text-[#1E1D1A] h-full overflow-y-auto border-l border-[#1E1D1A]/12 flex flex-col justify-between"
          >
            <div>
              {/* Top Bar */}
              <div className="sticky top-0 z-10 bg-[#F7F4EE]/98 backdrop-blur-xs px-6 py-4 border-b border-[#1E1D1A]/12 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E] font-medium">
                    DESIGN DETAILS
                  </div>
                  <div className="text-xs text-[#6F6A61] mt-0.5">
                    {inspectedProduct.primaryCategory}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeSpecDrawer}
                  aria-label="Close design details"
                  className="p-2.5 border border-[#1E1D1A]/25 hover:bg-[#1A1D19] hover:text-[#F7F4EE] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.25} />
                </button>
              </div>

              {/* Image + Title */}
              <div className="p-6 space-y-5 border-b border-[#1E1D1A]/12">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE8DE] border border-[#1E1D1A]/12">
                  <img
                    src={inspectedProduct.image}
                    alt={inspectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-serif text-3xl font-normal tracking-[-0.02em]">
                    {inspectedProduct.name}
                  </h2>
                  <p className="text-sm text-[#6F6A61] font-light leading-relaxed">
                    {inspectedProduct.shortDescription}
                  </p>
                </div>
              </div>

              {/* 1. Pick Weave Style */}
              <div className="p-6 space-y-3 border-b border-[#1E1D1A]/12">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#6F6A61]">
                  1. Pick Weave Style
                </div>

                <div className="grid grid-cols-2 border border-[#1E1D1A]/20 divide-x divide-[#1E1D1A]/20">
                  {(["Crazy Weave", "Rib Type"] as const).map((weave) => {
                    const available =
                      inspectedProduct.availableWeaves.includes(weave);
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
                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#A67C4E]">
                          {weave === "Crazy Weave" ? "Organic" : "Linear"}
                        </div>
                        <div className="text-xs uppercase tracking-[0.16em] mt-1 font-medium">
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

              {/* 2. Pick Color */}
              <div className="p-6 space-y-3 border-b border-[#1E1D1A]/12">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#6F6A61]">
                    2. Pick Color
                  </span>
                  <span className="text-xs text-[#1E1D1A] font-medium">
                    {selectedTone}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2.5">
                  {FIBER_TONES.map((tone) => {
                    const active = selectedTone === tone.name;
                    return (
                      <button
                        key={tone.name}
                        type="button"
                        onClick={() => setSelectedTone(tone.name)}
                        className={`p-2 border text-left transition-colors cursor-pointer ${
                          active
                            ? "border-[#A67C4E] bg-[#EDE8DE]"
                            : "border-[#1E1D1A]/15 hover:border-[#1E1D1A]/40"
                        }`}
                      >
                        <div
                          className="w-full h-7 border border-[#1E1D1A]/15"
                          style={{ backgroundColor: tone.hex }}
                        />
                        <div className="mt-1.5 text-[10px] uppercase tracking-[0.12em] leading-tight text-[#1E1D1A]">
                          {tone.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quick Facts (3 clean rows) */}
              <div className="p-6 space-y-2">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#6F6A61] mb-2">
                  Quick Facts
                </div>
                <dl className="divide-y divide-[#1E1D1A]/12 border-y border-[#1E1D1A]/12 text-xs">
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
                      Size
                    </dt>
                    <dd className="col-span-2 text-[#1E1D1A]">
                      {inspectedProduct.dimensions}
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
                      Materials
                    </dt>
                    <dd className="col-span-2 text-[#1E1D1A]">
                      UV Synthetic Rattan · Non-Rust Aluminum Frame
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-3">
                    <dt className="uppercase tracking-[0.16em] text-[#6F6A61]">
                      Ready In
                    </dt>
                    <dd className="col-span-2 text-[#1E1D1A]">
                      {inspectedProduct.leadTime}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Sticky Bottom Actions */}
            <div className="sticky bottom-0 bg-[#F7F4EE] px-6 py-4 border-t border-[#1E1D1A]/12 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  commissionProduct(
                    inspectedProduct,
                    selectedWeave,
                    selectedTone
                  )
                }
                className="flex-1 py-4 px-6 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#b88d5d] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Order This Design
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
              </button>

              <Link
                href={`/collections/${inspectedProduct.slug}`}
                onClick={closeSpecDrawer}
                className="py-4 px-5 border border-[#1E1D1A] text-[11px] uppercase tracking-[0.18em] text-center font-medium hover:bg-[#1A1D19] hover:text-[#F7F4EE] transition-colors"
              >
                Full Page
              </Link>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
