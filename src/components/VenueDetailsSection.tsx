"use client";

import { CalendarPlus, MapPin } from "lucide-react";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

function downloadIcsEvent(params: {
  title: string;
  location: string;
  description: string;
  startUtc: string;
  endUtc: string;
  filename: string;
}) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tobechukwu & Nnena Wedding//EN",
    "BEGIN:VEVENT",
    `DTSTART:${params.startUtc}`,
    `DTEND:${params.endUtc}`,
    `SUMMARY:${params.title}`,
    `LOCATION:${params.location}`,
    `DESCRIPTION:${params.description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = params.filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function VenueDetailsSection() {
  const churchMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    WEDDING_CONFIG.churchName
  )}`;
  const receptionMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}`
  )}`;

  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
        WHERE &amp; WHEN
      </p>
      <h2 className="mt-2 font-editorial text-4xl tracking-[0.04em] text-ivory-50 sm:text-5xl">
        The Details
      </h2>

      {/* Block 1: White Wedding / Church Ceremony */}
      <div className="mt-12 space-y-3">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-300/85">
          WHITE WEDDING
        </p>
        <h3 className="font-editorial text-3xl text-ivory-50 sm:text-4xl">
          Light Nation Church
        </h3>
        <p className="font-serif text-lg italic text-ivory-200/80">
          Utako, Abuja, Nigeria
        </p>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-gold-300">
          11:00 AM
        </p>
        <p className="font-serif text-base italic text-roseaccent">
          Sacred vows &amp; blessing of the union
        </p>

        <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
          <a
            href={churchMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-shimmer inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-wine-950 transition-opacity hover:opacity-90 sm:w-auto"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Open Maps</span>
          </a>
          <button
            type="button"
            onClick={() =>
              downloadIcsEvent({
                title: "Tobechukwu & Nnena — White Wedding",
                location: WEDDING_CONFIG.churchName,
                description:
                  "Church Ceremony for Tobechukwu & Nnena in Abuja, Nigeria.",
                startUtc: "20270116T100000Z", // 11:00 AM WAT
                endUtc: "20270116T123000Z",
                filename: "tobechukwu-nnena-church-ceremony.ics",
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-gold-400/35 px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-ivory-100 transition-colors hover:border-gold-300 hover:bg-gold-400/10 sm:w-auto"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-gold-300" />
            <span>Add To Calendar</span>
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="mx-auto my-12 flex items-center justify-center gap-3">
        <span className="h-px w-16 bg-gold-400/30" />
        <span className="h-1.5 w-1.5 rotate-45 bg-roseaccent" />
        <span className="h-px w-16 bg-gold-400/30" />
      </div>

      {/* Block 2: Reception */}
      <div className="space-y-3">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-300/85">
          RECEPTION
        </p>
        <h3 className="font-editorial text-3xl text-ivory-50 sm:text-4xl">
          {WEDDING_CONFIG.venueName}
        </h3>
        <p className="font-serif text-lg italic text-ivory-200/80">
          {WEDDING_CONFIG.venueAddress}
        </p>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.26em] text-gold-300">
          3:00 PM
        </p>
        <p className="font-serif text-base italic text-roseaccent">
          QR pass required for venue entry
        </p>

        <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
          <a
            href={receptionMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-shimmer inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-wine-950 transition-opacity hover:opacity-90 sm:w-auto"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Open Maps</span>
          </a>
          <button
            type="button"
            onClick={() =>
              downloadIcsEvent({
                title: "Tobechukwu & Nnena — Wedding Reception",
                location: `${WEDDING_CONFIG.venueName}, ${WEDDING_CONFIG.venueAddress}`,
                description:
                  "Wedding Reception & Dinner for Tobechukwu & Nnena. Please bring your QR Wedding Pass.",
                startUtc: "20270116T140000Z", // 3:00 PM WAT
                endUtc: "20270116T200000Z",
                filename: "tobechukwu-nnena-reception.ics",
              })
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-gold-400/35 px-6 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-ivory-100 transition-colors hover:border-gold-300 hover:bg-gold-400/10 sm:w-auto"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-gold-300" />
            <span>Add To Calendar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
