"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ARCHIVE_INSTALLATIONS,
  ARCHIVE_TYPOLOGIES,
  type SpaceTypology,
} from "@/data/archive";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { useAtelier } from "@/context/AtelierContext";
import {
  ARCHITECTURAL_EASE,
  PageTransition,
  Reveal,
} from "@/components/MotionPrimitives";

export default function ArchivePage() {
  const [selectedTypology, setSelectedTypology] = useState<
    "All" | SpaceTypology
  >("All");
  const { openSpecDrawer } = useAtelier();

  const filtered = ARCHIVE_INSTALLATIONS.filter(
    (item) => selectedTypology === "All" || item.typology === selectedTypology
  );

  return (
    <PageTransition className="pt-20 bg-[#F7F4EE] text-[#1E1D1A]">
      <section className="py-16 lg:py-24 border-b border-[#1E1D1A]/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                THE ARCHIVE · RESIDENTIAL &amp; RESORT INSTALLATIONS
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.05]">
                Installed Across Davao &amp; Beyond.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#6F6A61] font-light leading-relaxed">
                A quiet index of private terraces, beachfront decks, and
                hospitality courtyards outfitted with Cathy’s Crafts Davao
                synthetic rattan.
              </p>
            </div>
          </Reveal>

          {/* Typology Filter Tabs */}
          <div className="mt-12 pt-6 border-t border-[#1E1D1A]/12 flex flex-wrap gap-x-8 gap-y-3">
            {ARCHIVE_TYPOLOGIES.map((typology) => {
              const active = selectedTypology === typology;
              return (
                <button
                  key={typology}
                  type="button"
                  onClick={() => setSelectedTypology(typology)}
                  className={`relative pb-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? "text-[#1E1D1A] font-medium"
                      : "text-[#6F6A61] hover:text-[#1E1D1A]"
                  }`}
                >
                  {typology}
                  {active && (
                    <motion.span
                      layoutId="archiveTypologyTab"
                      transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-px bg-[#A67C4E]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Staggered 2-Column Editorial Gallery */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTypology}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 items-start"
            >
              {filtered.map((entry, idx) => {
                const primaryPiece = CATALOG_PRODUCTS.find(
                  (p) => p.slug === entry.pieceSlugs[0]
                );
                return (
                  <article
                    key={entry.id}
                    className={`group space-y-4 ${
                      idx % 2 === 1 ? "md:mt-16" : ""
                    }`}
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-[#EDE8DE] border border-[#1E1D1A]/12">
                      <img
                        src={entry.image}
                        alt={`${entry.typology} — ${entry.location}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="pt-2 border-t border-[#1E1D1A]/12 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em]">
                      <span className="text-[#1E1D1A] font-medium">
                        {entry.typology}
                      </span>
                      <span className="text-[#A67C4E]">{entry.weaveUsed}</span>
                      <span className="text-[#6F6A61]">{entry.location}</span>
                    </div>

                    {primaryPiece && (
                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => openSpecDrawer(primaryPiece)}
                          className="px-4 py-2 border border-[#1E1D1A] bg-[#F7F4EE] text-[11px] uppercase tracking-[0.18em] font-medium text-[#1E1D1A] hover:bg-[#1A1D19] hover:text-[#F7F4EE] transition-colors cursor-pointer"
                        >
                          View Details →
                        </button>
                        <Link
                          href={`/collections/${primaryPiece.slug}`}
                          className="text-[11px] uppercase tracking-[0.18em] text-[#6F6A61] hover:text-[#1E1D1A] transition-colors"
                        >
                          {primaryPiece.name}
                        </Link>
                      </div>
                    )}
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  );
}

