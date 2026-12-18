"use client";

import { AnimatePresence, motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function EntryCover({
  isOpen,
  onOpen,
}: {
  isOpen: boolean;
  onOpen: () => void;
}) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="entry-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="royal-wine-bg fixed inset-0 z-[100] flex flex-col items-center justify-between px-6 py-12 text-center text-ivory-100"
        >
          {/* Top tracked header */}
          <motion.p
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-gold-300/85 sm:text-xs"
          >
            {WEDDING_CONFIG.coverHeader}
          </motion.p>

          {/* Center glowing heart ring + couple names */}
          <div className="flex flex-col items-center">
            <motion.button
              type="button"
              onClick={onOpen}
              aria-label="Open wedding invitation"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group relative flex h-44 w-44 items-center justify-center rounded-full focus:outline-none sm:h-52 sm:w-52"
            >
              {/* Soft radial glow */}
              <div className="absolute inset-3 rounded-full bg-roseaccent/15 blur-2xl transition-opacity duration-500 group-hover:bg-roseaccent/25" />

              {/* Rotating delicate dashed outer ring */}
              <svg
                viewBox="0 0 200 200"
                className="animate-slow-spin absolute inset-0 h-full w-full"
                fill="none"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="94"
                  stroke="#E97A9B"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="3 6"
                />
              </svg>

              {/* Glowing outlined heart */}
              <motion.svg
                viewBox="0 0 80 72"
                fill="none"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-20 w-20 drop-shadow-[0_0_16px_rgba(233,122,155,0.65)] sm:h-24 sm:w-24"
              >
                <path
                  d="M40 65 C37 62 8 44 8 23 C8 12.5 16.5 5 26.5 5 C33 5 37.8 8.5 40 13.5 C42.2 8.5 47 5 53.5 5 C63.5 5 72 12.5 72 23 C72 44 43 62 40 65 Z"
                  stroke="#F38AA9"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="mt-8 font-serif text-lg italic text-ivory-200/80 sm:text-xl"
            >
              {WEDDING_CONFIG.coverSubtitle}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.85, ease: LUXURY_EASE }}
              className="mt-2 font-editorial text-3xl tracking-[0.05em] text-ivory-50 sm:text-5xl"
            >
              {WEDDING_CONFIG.groomName}{" "}
              <span className="font-serif italic text-gold-400">&amp;</span>{" "}
              {WEDDING_CONFIG.brideName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-3 font-sans text-[11px] uppercase tracking-[0.34em] text-ivory-200/75"
            >
              {WEDDING_CONFIG.locationDot}
            </motion.p>
          </div>

          {/* Bottom tap prompt */}
          <motion.button
            type="button"
            onClick={onOpen}
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-gold-300 transition-colors hover:text-gold-100"
          >
            Tap To Open Invitation
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
