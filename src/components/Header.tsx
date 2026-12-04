"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useAtelier } from "@/context/AtelierContext";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

const LEFT_NAV = [
  { label: "Collections", href: "/collections" },
  { label: "Weave Lab", href: "/weave-lab" },
  { label: "Hospitality", href: "/hospitality" },
];

const RIGHT_NAV = [
  { label: "Archive", href: "/archive" },
  { label: "Workshop", href: "/workshop" },
];

const ALL_NAV = [...LEFT_NAV, ...RIGHT_NAV];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openProjectDrawer } = useAtelier();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 h-20 bg-[#F7F4EE]/98 backdrop-blur-sm text-[#1E1D1A] border-b border-[#1E1D1A]/12">
        <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 md:px-10 lg:px-14 grid grid-cols-3 items-center">
          {/* Left Zone: Mobile Menu Toggle + Desktop Left Links */}
          <div className="flex items-center justify-start gap-7">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="xl:hidden inline-flex items-center gap-2 py-2 pr-2 text-[11px] uppercase tracking-[0.18em] text-[#1E1D1A] cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.25} />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <nav aria-label="Primary Left" className="hidden xl:flex items-center gap-7">
              {LEFT_NAV.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-[11px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                      active ? "opacity-100 font-medium" : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#A67C4E]" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center Zone: Centered Brand Logo */}
          <div className="flex items-center justify-center">
            <BrandLogo variant="light" compact />
          </div>

          {/* Right Zone: Desktop Right Links + Highlighted Order CTA */}
          <div className="flex items-center justify-end gap-6">
            <nav aria-label="Primary Right" className="hidden xl:flex items-center gap-7">
              {RIGHT_NAV.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 text-[11px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                      active ? "opacity-100 font-medium" : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#A67C4E]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => openProjectDrawer()}
              className="px-3.5 sm:px-5 py-2.5 bg-[#1A1D19] text-[#F7F4EE] text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-[#A67C4E] hover:text-[#111310] active:scale-[0.98] transition-all duration-300 cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Order</span>
              <span className="hidden sm:inline">Order Now</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-50 bg-[#111310]/60 backdrop-blur-xs flex justify-start"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#1A1D19] text-[#F7F4EE] h-full flex flex-col justify-between p-7 border-r border-[#F7F4EE]/15"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#F7F4EE]/15">
                  <BrandLogo variant="dark" compact />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2.5 border border-[#F7F4EE]/20 text-[#F7F4EE]/80 hover:text-[#F7F4EE] cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.25} />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col divide-y divide-[#F7F4EE]/12">
                  {ALL_NAV.map((item, idx) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="min-h-[52px] py-3.5 flex items-center justify-between group"
                      >
                        <span className="font-serif text-2xl tracking-[-0.01em] group-hover:text-[#A67C4E] transition-colors">
                          {item.label}
                        </span>
                        <span
                          className={`text-[11px] uppercase tracking-[0.22em] ${
                            active ? "text-[#A67C4E]" : "text-[#F7F4EE]/45"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#F7F4EE]/15 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openProjectDrawer();
                  }}
                  className="w-full py-4 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#b78c5d] active:scale-[0.98] transition-all cursor-pointer"
                >
                  Order / Inquire Now
                </button>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[#F7F4EE]/60 leading-relaxed">
                  Upper Piedad, Toril, Davao City · +63 966 259 5401
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
