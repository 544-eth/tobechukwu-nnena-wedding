"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, QrCode, ShieldCheck } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "The Date", href: "/#the-date" },
  { label: "Portrait", href: "/#portrait" },
  { label: "Families", href: "/#families" },
  { label: "Letters", href: "/#letters" },
  { label: "Schedule", href: "/#details" },
  { label: "Party", href: "/#wedding-party" },
  { label: "RSVP", href: "/#rsvp" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold-400/15 bg-wine-950/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Compact monogram brand */}
        <Link
          href="/#home"
          className="font-editorial text-xl tracking-[0.18em] text-ivory-50 transition-colors hover:text-gold-300 sm:text-2xl"
        >
          T<span className="font-serif italic text-gold-400">&amp;</span>N
        </Link>

        {/* Horizontal Navigation — Tablet (iPad) & Desktop */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-4 md:flex lg:gap-6"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-serif text-[15px] italic tracking-wide text-ivory-200/85 transition-colors hover:text-gold-300 lg:text-[16px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right utility actions — Tablet & Desktop */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/check-in"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 px-3.5 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-gold-200 transition-all hover:border-gold-300 hover:bg-gold-400/15"
          >
            <QrCode className="h-3.5 w-3.5" />
            <span>Scan QR</span>
          </Link>
          <Link
            href="/admin"
            className="gold-shimmer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-wine-950 transition-opacity hover:opacity-90"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Host</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/#rsvp"
            className="gold-shimmer rounded-full px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-wine-950"
          >
            RSVP
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/25 text-ivory-100 transition-colors hover:bg-wine-900"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold-400/15 bg-wine-950/95 px-5 pb-6 pt-4 shadow-2xl backdrop-blur-xl md:hidden">
          <nav className="grid grid-cols-2 gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 font-serif text-lg italic text-ivory-100/90 transition-colors hover:bg-wine-900 hover:text-gold-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-gold-400/15 pt-4 sm:flex-row">
            <Link
              href="/check-in"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gold-400/35 px-4 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-gold-200"
            >
              <QrCode className="h-4 w-4" />
              <span>Scan QR Check-In</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="gold-shimmer inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-wine-950"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Host Dashboard</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
