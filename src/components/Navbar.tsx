"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, QrCode, ShieldCheck } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Our Story", href: "/#our-story" },
  { label: "Details", href: "/#details" },
  { label: "Wedding Party", href: "/#wedding-party" },
  { label: "Accommodations", href: "/#accommodations" },
  { label: "RSVP", href: "/#rsvp" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-wine-800/10 bg-ivory-100/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Compact monogram brand */}
        <Link
          href="/#home"
          className="font-editorial text-xl tracking-[0.18em] text-wine-800 transition-colors hover:text-wine-600 sm:text-2xl"
        >
          T<span className="font-serif italic text-blush-dark">&amp;</span>N
        </Link>

        {/* Horizontal Navigation — Tablet (iPad) & Desktop */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-serif text-base italic tracking-wide text-wine-800/90 transition-colors hover:text-wine-600 lg:text-[17px]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right utility actions — Tablet & Desktop */}
        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/check-in"
            className="inline-flex items-center gap-1.5 rounded-full border border-wine-800/25 px-3.5 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-wine-800 transition-all hover:border-wine-800 hover:bg-wine-800 hover:text-ivory-50"
          >
            <QrCode className="h-3.5 w-3.5" />
            <span>Scan QR</span>
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full bg-wine-800 px-3.5 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-50 transition-all hover:bg-wine-700"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Host</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/#rsvp"
            className="rounded-full bg-wine-800 px-3.5 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-ivory-50"
          >
            RSVP
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-wine-800/20 text-wine-800 transition-colors hover:bg-wine-50"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="border-t border-wine-800/10 bg-ivory-50 px-5 pb-6 pt-4 shadow-lg md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 font-serif text-lg italic text-wine-800 transition-colors hover:bg-wine-50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-wine-800/10 pt-4 sm:flex-row">
            <Link
              href="/check-in"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-wine-800/30 px-4 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.15em] text-wine-800"
            >
              <QrCode className="h-4 w-4" />
              <span>Scan QR Check-In</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-wine-800 px-4 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.15em] text-ivory-50"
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
