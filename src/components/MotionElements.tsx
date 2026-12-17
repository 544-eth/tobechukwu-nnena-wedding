"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import MonogramTN from "@/components/MonogramTN";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function HeroReveal({
  tagline,
  groomName,
  brideName,
  date,
  location,
  heroImage,
}: {
  tagline: string;
  groomName: string;
  brideName: string;
  date: string;
  location: string;
  heroImage: string;
}) {
  return (
    <section
      id="home"
      className="relative overflow-x-hidden pt-10 sm:pt-14 lg:pt-16"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="font-serif text-xs italic uppercase tracking-[0.42em] text-wine-700/80 sm:text-sm"
        >
          {tagline}
        </motion.p>

        <h1 className="mt-5 flex flex-wrap items-center justify-center font-editorial text-4xl font-normal tracking-[0.06em] text-wine-800 sm:mt-6 sm:text-6xl md:text-7xl lg:text-[76px] lg:leading-[1.05]">
          <motion.span
            initial={{ opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.18, ease: LUXURY_EASE }}
            className="inline-block"
          >
            {groomName.toUpperCase()}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.42, ease: LUXURY_EASE }}
            className="mx-2 inline-block font-serif font-light text-wine-600/80 sm:mx-3"
          >
            +
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 0.18, ease: LUXURY_EASE }}
            className="inline-block"
          >
            {brideName.toUpperCase()}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: LUXURY_EASE }}
          className="mt-3 font-serif text-base italic tracking-wide text-wine-700/85 sm:mt-4 sm:text-xl"
        >
          {date}
          <span className="mx-2.5 text-wine-400">/</span>
          {location}
        </motion.p>

        {/* Iconic Oversized Interlocking Wine Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72, ease: LUXURY_EASE }}
          className="relative z-10 mt-6 sm:mt-8"
        >
          <MonogramTN />
        </motion.div>
      </div>

      {/* Couple Editorial Hero Photograph */}
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0, delay: 0.88, ease: LUXURY_EASE }}
        className="relative mx-auto mt-2 max-w-4xl px-4 sm:mt-4 sm:px-6 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-2xl border border-wine-800/15 bg-ivory-50 shadow-md">
          <img
            src={heroImage}
            alt={`${groomName} and ${brideName}`}
            className="h-[460px] w-full object-cover object-[center_20%] sm:h-[580px] md:h-[660px] lg:h-[720px]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-wine-950/30 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}

export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
}) {
  const initialOffset =
    direction === "left"
      ? { opacity: 0, x: -56, y: 0 }
      : direction === "right"
      ? { opacity: 0, x: 56, y: 0 }
      : { opacity: 0, x: 0, y: 32 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
