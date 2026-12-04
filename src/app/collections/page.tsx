import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CollectionGrid } from "@/components/CollectionGrid";
import {
  COLLECTION_CATEGORIES,
  type CollectionCategory,
} from "@/data/catalog";
import { PageTransition, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Collections — Cathy’s Crafts Davao",
  description:
    "Explore bespoke all-weather synthetic rattan loungers, daybeds, curved sectionals, dining sets, and hospitality collections crafted in Davao City.",
};

async function CollectionsGridWithParams({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const resolved = await searchParams;
  const rawCategory = resolved.category ?? "All Collections";
  const initialCategory: CollectionCategory = COLLECTION_CATEGORIES.includes(
    rawCategory as CollectionCategory
  )
    ? (rawCategory as CollectionCategory)
    : "All Collections";

  return (
    <CollectionGrid
      initialCategory={initialCategory}
      showWeaveFilter={true}
    />
  );
}

export default function CollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <PageTransition className="pt-20 bg-[#F7F4EE] text-[#1E1D1A]">
      <section className="py-16 lg:py-24 border-b border-[#1E1D1A]/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                COLLECTIONS INDEX · DAVAO ATELIER
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.05]">
                Sculpted for Sunlit Living.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#6F6A61] font-light leading-relaxed">
                Each silhouette is hand-woven in Toril using UV-resistant
                synthetic rattan over non-rust aluminum architecture. Select any
                piece to inspect weave tension and fiber tones.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Suspense
            fallback={
              <div className="py-12 text-[11px] uppercase tracking-[0.22em] text-[#6F6A61]">
                Loading Collections Index...
              </div>
            }
          >
            <CollectionsGridWithParams searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </PageTransition>
  );
}
