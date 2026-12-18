"use client";

import { useEffect, useState } from "react";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

// Saturday, January 16, 2027 at 11:00 AM WAT (UTC+1, Abuja)
const TARGET_TIMESTAMP = new Date("2027-01-16T11:00:00+01:00").getTime();

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeParts(now: number): TimeParts {
  const diff = TARGET_TIMESTAMP - now;
  const isPast = diff <= 0;
  const abs = Math.abs(diff);

  const days = Math.floor(abs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((abs / (1000 * 60)) % 60);
  const seconds = Math.floor((abs / 1000) % 60);

  return { days, hours, minutes, seconds, isPast };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export default function CountdownDials() {
  const [parts, setParts] = useState<TimeParts | null>(null);

  useEffect(() => {
    setParts(computeParts(Date.now()));
    const id = window.setInterval(() => {
      setParts(computeParts(Date.now()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const items = [
    { label: "DAYS", value: parts ? pad2(parts.days) : "--" },
    { label: "HOURS", value: parts ? pad2(parts.hours) : "--" },
    { label: "MINUTES", value: parts ? pad2(parts.minutes) : "--" },
    { label: "SECONDS", value: parts ? pad2(parts.seconds) : "--" },
  ];

  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
        {parts?.isPast ? "HAPPILY MARRIED FOR" : "COUNTING DOWN TO FOREVER"}
      </p>

      <div className="mt-8 grid grid-cols-4 gap-3 sm:gap-6">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col items-center">
            <div className="relative flex aspect-square w-full max-w-[116px] items-center justify-center rounded-full border border-gold-400/50 bg-[radial-gradient(circle_at_50%_18%,rgba(233,122,155,0.22),rgba(45,8,21,0.92)_62%,rgba(23,4,11,0.98)_100%)] shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
              {/* Inner hairline ring */}
              <div className="pointer-events-none absolute inset-[5px] rounded-full border border-gold-300/20" />
              {/* Glowing rose-gold 12 o'clock indicator dot */}
              <span className="pointer-events-none absolute top-2.5 h-1.5 w-1.5 rounded-full bg-roseaccent shadow-[0_0_8px_rgba(233,122,155,0.9)] sm:top-3 sm:h-2 sm:w-2" />
              <span className="font-editorial text-2xl tracking-wider text-ivory-50 sm:text-4xl">
                {item.value}
              </span>
            </div>
            <span className="mt-3 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-ivory-200/70 sm:text-[10px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-7 font-serif text-lg italic text-gold-200/90 sm:text-xl">
        {WEDDING_CONFIG.fullDate}
      </p>
    </div>
  );
}
