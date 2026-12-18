"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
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
      initial={{ opacity: 0, x: -56 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function UnfoldingNames({
  groomName,
  brideName,
  ready = true,
}: {
  groomName: string;
  brideName: string;
  ready?: boolean;
}) {
  return (
    <div style={{ perspective: "1000px" }} className="w-full">
      <motion.h1
        initial={{
          opacity: 0,
          clipPath: "inset(0% 50% 0% 50%)",
          rotateX: -36,
          scale: 0.94,
        }}
        animate={
          ready
            ? {
                opacity: 1,
                clipPath: "inset(0% 0% 0% 0%)",
                rotateX: 0,
                scale: 1,
              }
            : undefined
        }
        transition={{ duration: 1.25, delay: 0.15, ease: LUXURY_EASE }}
        style={{ transformOrigin: "center top" }}
        className="flex max-w-full flex-col items-center justify-center font-editorial text-[clamp(2.4rem,9vw,4.75rem)] font-normal leading-[1.06] tracking-[0.03em] text-ivory-50 drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
      >
        <span>{groomName}</span>
        <span className="my-1 font-serif text-[0.5em] italic text-roseaccent">
          &amp;
        </span>
        <span>{brideName}</span>
      </motion.h1>
    </div>
  );
}
