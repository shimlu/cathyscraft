"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CATALOG_PRODUCTS,
  COLLECTION_CATEGORIES,
  type CollectionCategory,
  type WeaveType,
} from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

interface CollectionGridProps {
  initialCategory?: CollectionCategory;
  showWeaveFilter?: boolean;
  limit?: number;
}

export function CollectionGrid({
  initialCategory = "All Collections",
  showWeaveFilter = false,
  limit,
}: CollectionGridProps) {
  const [activeCategory, setActiveCategory] =
    useState<CollectionCategory>(initialCategory);
  const [weaveFilter, setWeaveFilter] = useState<"All" | WeaveType>("All");

  const filtered = CATALOG_PRODUCTS.filter((item) => {
    const matchesCategory =
      activeCategory === "All Collections" ||
      item.categories.includes(activeCategory);
    const matchesWeave =
      weaveFilter === "All" || item.availableWeaves.includes(weaveFilter);
    return matchesCategory && matchesWeave;
  });

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {/* Filter Bar — Horizontally scrollable on mobile */}
      <div className="border-b border-[#1E1D1A]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Collection Categories"
          className="flex overflow-x-auto whitespace-nowrap no-scrollbar items-center gap-x-7"
        >
          {COLLECTION_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-4 shrink-0 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 cursor-pointer ${
                  active
                    ? "text-[#1E1D1A] font-medium"
                    : "text-[#6F6A61] hover:text-[#1E1D1A]"
                }`}
              >
                {category}
                {active && (
                  <motion.span
                    layoutId="activeCollectionTab"
                    transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
                    className="absolute left-0 right-0 bottom-0 h-px bg-[#A67C4E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {showWeaveFilter && (
          <div className="flex items-center gap-3 pb-4 overflow-x-auto no-scrollbar">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6F6A61] shrink-0">
              Weave:
            </span>
            {(["All", "Crazy Weave", "Rib Type"] as const).map((weave) => {
              const active = weaveFilter === weave;
              return (
                <button
                  key={weave}
                  type="button"
                  onClick={() => setWeaveFilter(weave)}
                  className={`shrink-0 text-[11px] uppercase tracking-[0.16em] px-3 py-1.5 border transition-colors cursor-pointer ${
                    active
                      ? "border-[#1A1D19] bg-[#1A1D19] text-[#F7F4EE]"
                      : "border-[#1E1D1A]/20 text-[#6F6A61] hover:text-[#1E1D1A]"
                  }`}
                >
                  {weave}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 3-Column Architectural Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeCategory}-${weaveFilter}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {displayed.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
