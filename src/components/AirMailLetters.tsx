"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Send } from "lucide-react";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

export default function AirMailLetters() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WEDDING_CONFIG.letters[activeIndex];

  return (
    <div className="mx-auto max-w-xl">
      {/* Header + Dotted Flight Line */}
      <div className="text-center">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
          LETTERS FROM THE COUPLE
        </p>
        <p className="mt-2 font-serif text-lg italic text-ivory-200/80 sm:text-xl">
          Written from the heart, kept for one lifetime.
        </p>

        {/* Romantic Dotted Air-Mail Trail */}
        <div className="mx-auto mt-5 flex max-w-xs items-center justify-center gap-3 text-roseaccent">
          <span className="h-2 w-2 rounded-full bg-roseaccent shadow-[0_0_10px_rgba(233,122,155,0.8)]" />
          <div className="h-px flex-1 border-b border-dashed border-gold-300/40" />
          <Send className="h-4 w-4 -rotate-12 text-gold-300" />
        </div>

        {/* Toggle Between Tobechukwu's & Nnena's Letters */}
        <div className="mt-6 inline-flex rounded-full border border-gold-400/25 bg-wine-900/80 p-1">
          {WEDDING_CONFIG.letters.map((letter, idx) => (
            <button
              key={letter.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full px-4 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] transition-all sm:px-5 ${
                activeIndex === idx
                  ? "gold-shimmer text-wine-950 shadow-sm"
                  : "text-ivory-200/75 hover:text-ivory-50"
              }`}
            >
              {letter.tabLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Vintage Par Avion Air Mail Postcard */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: -32, rotate: -0.6 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: 32, rotate: 0.6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="airmail-border rounded-2xl p-[6px] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            <div className="relative rounded-[12px] bg-[#FAF4EC] px-6 py-7 text-left text-wine-900 sm:px-9 sm:py-9">
              {/* Top Row: Par Avion Header + Postage Stamp */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-sans text-[9px] font-semibold uppercase tracking-[0.26em] text-wine-700/60">
                    PAR AVION &middot; BY AIR MAIL
                  </p>
                  <p className="mt-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-wine-600">
                    {current.fromTo}
                  </p>
                </div>

                {/* Decorative Postage Stamp */}
                <div className="flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-sm border border-dashed border-wine-700/40 bg-wine-50/90 p-1.5 text-center shadow-inner">
                  <Heart className="h-4 w-4 fill-wine-600/20 text-wine-700" />
                  <span className="mt-1 font-sans text-[7px] font-bold uppercase tracking-widest text-wine-800/75">
                    2027
                  </span>
                </div>
              </div>

              {/* Letter Body */}
              <p className="mt-6 font-serif text-lg italic leading-relaxed text-wine-900/90 sm:text-xl sm:leading-9">
                {current.body}
              </p>

              {/* Signature */}
              <div className="mt-7 border-t border-wine-800/10 pt-4">
                <p className="font-serif text-sm italic text-wine-700/75">
                  {current.closing}
                </p>
                <p className="mt-1 font-script text-4xl text-wine-800">
                  {current.signature}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
