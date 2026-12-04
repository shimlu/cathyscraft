import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#111310] text-[#F7F4EE] border-t border-[#F7F4EE]/15">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        {/* Main Colophon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 border-b border-[#F7F4EE]/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 py-14 lg:pr-10 lg:border-r border-[#F7F4EE]/15 space-y-6">
            <BrandLogo variant="dark" />
            <p className="text-sm text-[#F7F4EE]/70 leading-relaxed max-w-sm font-light">
              Davao City manufacturer and distributor of bespoke, all-weather
              synthetic rattan furniture engineered for luxury residences,
              resorts, and hospitality spaces.
            </p>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
              Crazy Weave · Rib Type · Non-Rust Architecture
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2 py-10 lg:py-14 lg:px-8 border-t md:border-t-0 lg:border-r border-[#F7F4EE]/15 space-y-4">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
              Collections
            </div>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/75 font-light">
              <li>
                <Link
                  href="/collections"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  All Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/collections?category=Loungers+%26+Daybeds"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  Loungers &amp; Daybeds
                </Link>
              </li>
              <li>
                <Link
                  href="/collections?category=Sectionals+%26+Sofas"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  Sectionals &amp; Sofas
                </Link>
              </li>
              <li>
                <Link
                  href="/collections?category=Dining+%26+Accent"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  Dining &amp; Accent
                </Link>
              </li>
              <li>
                <Link
                  href="/collections?category=Hospitality+%26+Resort"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  Hospitality &amp; Resort
                </Link>
              </li>
            </ul>
          </div>

          {/* Atelier & Craft */}
          <div className="lg:col-span-3 py-10 lg:py-14 lg:px-8 border-t lg:border-t-0 lg:border-r border-[#F7F4EE]/15 space-y-4">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
              Atelier &amp; Engineering
            </div>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/75 font-light">
              <li>
                <Link
                  href="/weave-lab"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  The Weave &amp; Weather Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/hospitality"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  Commercial &amp; Resort Fit-Outs
                </Link>
              </li>
              <li>
                <Link
                  href="/archive"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  The Installation Archive
                </Link>
              </li>
              <li>
                <Link
                  href="/workshop"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  Toril Manufacturing Workshop
                </Link>
              </li>
            </ul>
          </div>

          {/* Facility Details */}
          <div className="lg:col-span-3 py-10 lg:py-14 lg:pl-8 border-t lg:border-t-0 border-[#F7F4EE]/15 space-y-4">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
              Davao City Facility
            </div>
            <div className="space-y-3 text-sm text-[#F7F4EE]/75 font-light">
              <p>Upper Piedad, Toril, Davao City, Philippines, 8025</p>
              <p>
                <a
                  href="tel:+639662595401"
                  className="hover:text-[#A67C4E] transition-colors"
                >
                  +63 966 259 5401
                </a>
              </p>
              <p>
                <a
                  href="mailto:balinacatherine@gmail.com"
                  className="hover:text-[#A67C4E] transition-colors"
                >
                  balinacatherine@gmail.com
                </a>
              </p>
              <p className="pt-1 flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                <a
                  href="https://www.facebook.com/profile.php?id=61567268257491"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F7F4EE]/70 hover:text-[#A67C4E] transition-colors"
                >
                  Facebook
                </a>
                <span className="text-[#F7F4EE]/25">·</span>
                <a
                  href="https://m.me/61567268257491"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A67C4E] hover:text-[#F7F4EE] transition-colors"
                >
                  Messenger
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-[#F7F4EE]/50">
          <span>© 2026 Cathy’s Crafts Davao. All Rights Reserved.</span>
          <span>Hand-Woven in Toril, Davao City · Philippines</span>
        </div>
      </div>
    </footer>
  );
}

