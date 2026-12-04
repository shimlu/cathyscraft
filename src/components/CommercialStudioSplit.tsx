"use client";

import React from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";
import { Reveal } from "./MotionPrimitives";

export function CommercialStudioSplit() {
  const { openProjectDrawer } = useAtelier();

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 border-t border-[#1E1D1A]/12">
      {/* Left Half: Warm Travertine Hospitality & Resort Distribution */}
      <div className="bg-[#EDE8DE] text-[#1E1D1A] px-6 md:px-12 lg:px-16 py-20 lg:py-28 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1E1D1A]/12">
        <Reveal className="space-y-6 max-w-lg">
          <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
            05 / HOSPITALITY &amp; TRADE
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em] leading-[1.08]">
            Commercial Fit-Outs at Resort Scale.
          </h2>
          <p className="text-sm sm:text-base text-[#6F6A61] font-light leading-relaxed">
            Partnering with architects, resort developers, and hospitality
            buyers for custom dimensions, curated weave tones, and bulk
            manufacturing from our Davao City workshop.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="pt-12">
          <button
            type="button"
            onClick={() =>
              openProjectDrawer({
                scale: "Resort / Hotel / Commercial Fit-Out",
                weave: "Undecided / Recommend",
              })
            }
            className="inline-flex items-center gap-3 py-4 px-7 bg-[#1A1D19] text-[#F7F4EE] text-[11px] uppercase tracking-[0.22em] hover:bg-[#A67C4E] hover:text-[#111310] transition-colors duration-300 cursor-pointer"
          >
            Request Commercial / Resort Catalog
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
          </button>
        </Reveal>
      </div>

      {/* Right Half: Deep Palm Charcoal Davao Workshop Studio Card */}
      <div className="bg-[#1A1D19] text-[#F7F4EE] px-6 md:px-12 lg:px-16 py-20 lg:py-28 flex flex-col justify-between">
        <Reveal className="space-y-8">
          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
              06 / DAVAO WORKSHOP &amp; SHOWROOM
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[-0.02em]">
              Upper Piedad, Toril Atelier
            </h2>
          </div>

          <dl className="divide-y divide-[#F7F4EE]/15 border-y border-[#F7F4EE]/15 text-sm">
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F7F4EE]/55 flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#A67C4E]" strokeWidth={1.25} />
                Facility
              </dt>
              <dd className="sm:col-span-2 text-[#F7F4EE]/90 font-light">
                Upper Piedad, Toril, Davao City, Philippines, 8025
              </dd>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F7F4EE]/55 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#A67C4E]" strokeWidth={1.25} />
                WhatsApp / Direct
              </dt>
              <dd className="sm:col-span-2 font-light">
                <a
                  href="tel:+639662595401"
                  className="hover:text-[#A67C4E] transition-colors"
                >
                  +63 966 259 5401
                </a>
              </dd>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F7F4EE]/55 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#A67C4E]" strokeWidth={1.25} />
                Email
              </dt>
              <dd className="sm:col-span-2 font-light">
                <a
                  href="mailto:balinacatherine@gmail.com"
                  className="hover:text-[#A67C4E] transition-colors"
                >
                  balinacatherine@gmail.com
                </a>
              </dd>
            </div>

            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F7F4EE]/55">
                Facebook &amp; Chat
              </dt>
              <dd className="sm:col-span-2 flex flex-wrap items-center gap-4 font-light">
                <a
                  href="https://www.facebook.com/profile.php?id=61567268257491"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F7F4EE]/85 hover:text-[#A67C4E] underline underline-offset-4 transition-colors"
                >
                  @cathys.crafts.davao
                </a>
                <span className="text-[#F7F4EE]/30">·</span>
                <a
                  href="https://m.me/61567268257491"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A67C4E] hover:text-[#F7F4EE] transition-colors"
                >
                  Message on Messenger →
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="pt-10 flex flex-wrap items-center gap-4">
          <a
            href="https://maps.google.com/?q=Upper+Piedad,+Toril,+Davao+City,+Philippines+8025"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 border border-[#F7F4EE]/30 text-[11px] uppercase tracking-[0.2em] text-[#F7F4EE] hover:border-[#F7F4EE] hover:bg-[#F7F4EE]/10 transition-colors"
          >
            Get Directions
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
          </a>

          <button
            type="button"
            onClick={() => openProjectDrawer()}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#b88d5d] transition-colors cursor-pointer"
          >
            Order / Inquire
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

