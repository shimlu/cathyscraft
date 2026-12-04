"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, MessageCircle, X } from "lucide-react";
import { useAtelier } from "@/context/AtelierContext";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

const PROJECT_SCALES = [
  { label: "Home / Patio", value: "Residential Patio / Home" },
  { label: "Resort / Hotel", value: "Resort / Hotel / Commercial Fit-Out" },
  { label: "Custom Size", value: "Custom Design Fabrication" },
] as const;

const WEAVE_PREFERENCES = [
  { label: "Crazy Weave", value: "Crazy Weave" },
  { label: "Rib Type", value: "Rib Type" },
  { label: "Help Me Choose", value: "Undecided / Recommend" },
] as const;

export function ProjectInquiryDrawer() {
  const { projectDrawerOpen, projectPreset, closeProjectDrawer } = useAtelier();

  const [scale, setScale] = useState<string>(PROJECT_SCALES[0].value);
  const [weave, setWeave] = useState<string>(WEAVE_PREFERENCES[0].value);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (projectDrawerOpen) {
      setSubmitted(false);
      if (projectPreset?.scale) setScale(projectPreset.scale);
      if (projectPreset?.weave) setWeave(projectPreset.weave);
      if (projectPreset?.productName) {
        setNotes(
          `Interested in ${projectPreset.productName}${
            projectPreset.fiberTone ? ` — ${projectPreset.fiberTone}` : ""
          }`
        );
      }
    }
  }, [projectDrawerOpen, projectPreset]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/639662595401?text=${encodeURIComponent(
    `Hello Cathy's Crafts Davao! I'd like to order (${scale}, ${weave}). ${
      notes ? notes : ""
    }`
  )}`;

  return (
    <AnimatePresence>
      {projectDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
          onClick={closeProjectDrawer}
          className="fixed inset-0 z-50 bg-[#111310]/70 backdrop-blur-xs flex justify-end"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Order and Custom Inquiry"
            className="w-full max-w-lg bg-[#1A1D19] text-[#F7F4EE] h-full overflow-y-auto border-l border-[#F7F4EE]/15 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="sticky top-0 z-10 bg-[#1A1D19]/98 backdrop-blur-xs px-6 py-4 border-b border-[#F7F4EE]/15 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[#A67C4E] font-medium">
                    QUICK ORDER &amp; INQUIRY
                  </div>
                  <div className="text-xs text-[#F7F4EE]/65 mt-0.5">
                    Upper Piedad, Toril · Davao City
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeProjectDrawer}
                  aria-label="Close order drawer"
                  className="p-2.5 border border-[#F7F4EE]/25 hover:bg-[#F7F4EE] hover:text-[#1A1D19] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.25} />
                </button>
              </div>

              {submitted ? (
                <div className="p-7 sm:p-10 space-y-6">
                  <div className="w-11 h-11 border border-[#A67C4E] flex items-center justify-center text-[#A67C4E]">
                    <Check className="w-5 h-5" strokeWidth={1.25} />
                  </div>
                  <div className="space-y-2.5">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                      INQUIRY SENT
                    </div>
                    <h2 className="font-serif text-3xl font-light tracking-[-0.02em]">
                      Thank You, {name || "Friend"}.
                    </h2>
                    <p className="text-sm text-[#F7F4EE]/75 font-light leading-relaxed">
                      We received your request for{" "}
                      <span className="text-[#F7F4EE]">{scale}</span> ({weave}).
                      Our Davao workshop team will message you shortly, or you
                      can chat with us right away on WhatsApp.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F7F4EE]/15 flex flex-col gap-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href="https://m.me/61567268257491"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-4 px-4 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.18em] text-center font-semibold hover:bg-[#b88d5d] transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.25} />
                        Messenger
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-4 px-4 border border-[#F7F4EE]/30 text-[#F7F4EE] text-[11px] uppercase tracking-[0.18em] text-center hover:border-[#A67C4E] transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.25} />
                        WhatsApp
                      </a>
                    </div>
                    <a
                      href="mailto:balinacatherine@gmail.com"
                      className="w-full py-3.5 px-5 border border-[#F7F4EE]/20 text-[11px] uppercase tracking-[0.2em] text-center text-[#F7F4EE]/80 hover:border-[#A67C4E] transition-colors"
                    >
                      Send Email Instead
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  {/* 1. For */}
                  <div className="space-y-2.5">
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A67C4E]">
                      1. Where Is It For?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {PROJECT_SCALES.map((option) => {
                        const active = scale === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setScale(option.value)}
                            className={`py-3.5 px-2.5 border text-center text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? "border-[#A67C4E] bg-[#F7F4EE] text-[#1E1D1A]"
                                : "border-[#F7F4EE]/20 text-[#F7F4EE]/80 hover:border-[#F7F4EE]/50"
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Weave */}
                  <div className="space-y-2.5">
                    <label className="block text-[11px] uppercase tracking-[0.2em] text-[#A67C4E]">
                      2. Weave Style
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {WEAVE_PREFERENCES.map((option) => {
                        const active = weave === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setWeave(option.value)}
                            className={`py-3 px-2 border text-center text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                              active
                                ? "border-[#A67C4E] bg-[#A67C4E] text-[#111310] font-semibold"
                                : "border-[#F7F4EE]/20 text-[#F7F4EE]/80 hover:border-[#F7F4EE]/50"
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 3. Your Details */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F7F4EE]/70 mb-1.5">
                        3. Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-4 py-3.5 bg-[#F7F4EE]/8 border border-[#F7F4EE]/20 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/35 focus:outline-none focus:border-[#A67C4E] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F7F4EE]/70 mb-1.5">
                        Phone or WhatsApp Number
                      </label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="e.g., 0966 259 5401"
                        className="w-full px-4 py-3.5 bg-[#F7F4EE]/8 border border-[#F7F4EE]/20 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/35 focus:outline-none focus:border-[#A67C4E] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F7F4EE]/70 mb-1.5">
                        Quick Note (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Design name, quantity, or delivery city..."
                        className="w-full px-4 py-3 bg-[#F7F4EE]/8 border border-[#F7F4EE]/20 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/35 focus:outline-none focus:border-[#A67C4E] transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 bg-[#A67C4E] text-[#111310] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#b88d5d] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Send Order Inquiry
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href="https://m.me/61567268257491"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-4 border border-[#F7F4EE]/30 text-[#F7F4EE] text-[11px] uppercase tracking-[0.18em] hover:bg-[#F7F4EE]/10 transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.25} />
                        Messenger
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-4 border border-[#F7F4EE]/30 text-[#F7F4EE] text-[11px] uppercase tracking-[0.18em] hover:bg-[#F7F4EE]/10 transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.25} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#F7F4EE]/15 text-[10px] uppercase tracking-[0.2em] text-[#F7F4EE]/55 flex items-center justify-between">
              <span>+63 966 259 5401</span>
              <span>balinacatherine@gmail.com</span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
