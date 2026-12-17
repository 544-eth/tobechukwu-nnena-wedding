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
      <div
        className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"
        style={{ perspective: "1000px" }}
      >
        <motion.p
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="font-serif text-xs italic uppercase tracking-[0.42em] text-wine-700/80 sm:text-sm"
        >
          {tagline}
        </motion.p>

        {/* Unfolding reveal from center crease for the couple's names */}
        <motion.h1
          initial={{
            opacity: 0,
            clipPath: "inset(0% 50% 0% 50%)",
            rotateX: -38,
            scale: 0.94,
          }}
          animate={{
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            rotateX: 0,
            scale: 1,
          }}
          transition={{ duration: 1.25, delay: 0.15, ease: LUXURY_EASE }}
          style={{ transformOrigin: "center top" }}
          className="mt-5 flex max-w-full flex-wrap items-center justify-center gap-x-2 font-editorial text-[clamp(1.35rem,5.8vw,4.75rem)] font-normal leading-[1.12] tracking-[0.04em] text-wine-800 sm:mt-6 sm:gap-x-3 sm:tracking-[0.06em]"
        >
          <span>{groomName.toUpperCase()}</span>
          <span className="font-serif font-light text-wine-600/80">+</span>
          <span>{brideName.toUpperCase()}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.65, ease: LUXURY_EASE }}
          className="mt-3 font-serif text-base italic tracking-wide text-wine-700/85 sm:mt-4 sm:text-xl"
        >
          {date}
          <span className="mx-2.5 text-wine-400">/</span>
          {location}
        </motion.p>

        {/* Iconic Oversized Interlocking Wine Monogram — left to center */}
        <motion.div
          initial={{ opacity: 0, x: -56 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: LUXURY_EASE }}
          className="relative z-10 mt-6 sm:mt-8"
        >
          <MonogramTN />
        </motion.div>
      </div>

      {/* Couple Editorial Hero Photograph — left to center */}
      <motion.div
        initial={{ opacity: 0, x: -64 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.0, delay: 0.95, ease: LUXURY_EASE }}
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
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -64 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
