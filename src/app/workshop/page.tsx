"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { PageTransition, Reveal } from "@/components/MotionPrimitives";

export default function WorkshopPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [scale, setScale] = useState("Residential Patio / Home");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <PageTransition className="pt-20 bg-[#F7F4EE] text-[#1E1D1A]">
      {/* Editorial Intro */}
      <section className="py-16 lg:py-24 border-b border-[#1E1D1A]/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                DAVAO WORKSHOP &amp; SHOWROOM
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl font-light tracking-[-0.02em] leading-[1.05]">
                Woven in Upper Piedad, Toril.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#6F6A61] font-light leading-relaxed">
                Our expanded Davao City manufacturing facility houses frame
                fabrication, hand-weaving benches, and material swatch archives
                open by appointment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Split Studio Card & Direct Custom Project Form */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Dark Studio Card */}
        <div className="bg-[#1A1D19] text-[#F7F4EE] px-6 md:px-12 lg:px-16 py-16 lg:py-24 flex flex-col justify-between">
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                ATELIER COORDINATES
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light">
                Cathy’s Crafts Davao
              </h2>
            </div>

            <dl className="divide-y divide-[#F7F4EE]/15 border-y border-[#F7F4EE]/15 text-sm">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F7F4EE]/55 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#A67C4E]" strokeWidth={1.25} />
                  Address
                </dt>
                <dd className="sm:col-span-2 text-[#F7F4EE]/90 font-light">
                  Upper Piedad, Toril, Davao City, Philippines, 8025
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F7F4EE]/55 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#A67C4E]" strokeWidth={1.25} />
                  Phone / WhatsApp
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
                  Hours
                </dt>
                <dd className="sm:col-span-2 text-[#F7F4EE]/80 font-light">
                  Monday – Saturday · 08:30 AM – 05:30 PM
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
          </div>

          <div className="pt-10">
            <a
              href="https://maps.google.com/?q=Upper+Piedad,+Toril,+Davao+City,+Philippines+8025"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#A67C4E] border-b border-[#A67C4E] pb-1.5 hover:text-[#F7F4EE] hover:border-[#F7F4EE] transition-colors"
            >
              Get Directions to Toril Workshop
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
            </a>
          </div>
        </div>

        {/* Right: Warm Travertine Inline Custom Project Form */}
        <div className="bg-[#EDE8DE] text-[#1E1D1A] px-6 md:px-12 lg:px-16 py-16 lg:py-24">
          {sent ? (
            <div className="h-full flex flex-col justify-center space-y-6 max-w-md">
              <div className="w-10 h-10 border border-[#A67C4E] flex items-center justify-center text-[#A67C4E]">
                <Check className="w-5 h-5" strokeWidth={1.25} />
              </div>
              <h2 className="font-serif text-3xl font-light">
                Workshop Inquiry Logged.
              </h2>
              <p className="text-sm text-[#6F6A61] font-light leading-relaxed">
                Thank you, {name}. Our Toril workshop coordinator will contact
                you shortly to review dimensions, weave samples, and lead
                times.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                  QUICK MESSAGE
                </div>
                <h2 className="font-serif text-3xl font-light">
                  Order or Ask a Question.
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6F6A61] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-4 py-3.5 bg-[#F7F4EE] border border-[#1E1D1A]/20 text-sm focus:outline-none focus:border-[#A67C4E]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6F6A61] mb-1.5">
                    Phone or WhatsApp
                  </label>
                  <input
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="e.g., 0966 259 5401"
                    className="w-full px-4 py-3.5 bg-[#F7F4EE] border border-[#1E1D1A]/20 text-sm focus:outline-none focus:border-[#A67C4E]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6F6A61] mb-1.5">
                    Where Is It For?
                  </label>
                  <select
                    value={scale}
                    onChange={(e) => setScale(e.target.value)}
                    className="w-full px-4 py-3.5 bg-[#F7F4EE] border border-[#1E1D1A]/20 text-sm focus:outline-none focus:border-[#A67C4E]"
                  >
                    <option value="Residential Patio / Home">
                      Home / Patio
                    </option>
                    <option value="Resort / Hotel / Commercial Fit-Out">
                      Resort / Hotel
                    </option>
                    <option value="Custom Design Fabrication">
                      Custom Size
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#6F6A61] mb-1.5">
                    What Are You Looking For?
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Design name, quantity, or delivery location..."
                    className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E1D1A]/20 text-sm focus:outline-none focus:border-[#A67C4E] resize-none"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 py-4 px-8 bg-[#1A1D19] text-[#F7F4EE] text-[11px] uppercase tracking-[0.2em] font-semibold hover:bg-[#A67C4E] hover:text-[#111310] active:scale-[0.98] transition-all cursor-pointer"
                >
                  Send Message
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                </button>
                <a
                  href="https://m.me/61567268257491"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center py-4 px-6 border border-[#1E1D1A] text-[#1E1D1A] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#F7F4EE] transition-colors"
                >
                  Messenger
                </a>
                <a
                  href="https://wa.me/639662595401"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center py-4 px-6 border border-[#1E1D1A] text-[#1E1D1A] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#F7F4EE] transition-colors"
                >
                  WhatsApp Direct
                </a>
              </div>
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
}

