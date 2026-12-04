"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProductItem } from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";

export function ProductCard({ product }: { product: ProductItem }) {
  const { openSpecDrawer } = useAtelier();

  return (
    <article className="group flex flex-col">
      <Link
        href={`/collections/${product.slug}`}
        className="block aspect-[3/4] w-full overflow-hidden bg-[#EDE8DE] border border-[#1E1D1A]/12"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </Link>

      <div className="pt-4 space-y-2.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E]">
            {product.primaryCategory}
          </div>

          <h3 className="mt-1 font-serif text-2xl font-normal tracking-[-0.01em] text-[#1E1D1A]">
            <Link
              href={`/collections/${product.slug}`}
              className="hover:text-[#A67C4E] transition-colors duration-300"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-1 text-xs text-[#6F6A61] font-light tracking-wide">
            {product.defaultWeave} · UV Synthetic Rattan
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => openSpecDrawer(product)}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 border border-[#1E1D1A] bg-[#F7F4EE] text-[#1E1D1A] text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#1A1D19] hover:text-[#F7F4EE] active:scale-[0.98] transition-all duration-300 cursor-pointer"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
          </button>
        </div>
      </div>
    </article>
  );
}
