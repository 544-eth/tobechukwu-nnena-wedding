"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Clock, Volume2, VolumeX } from "lucide-react";
import Navbar from "@/components/Navbar";
import EntryCover from "@/components/EntryCover";
import ScratchDateCard from "@/components/ScratchDateCard";
import LoveGallery from "@/components/LoveGallery";
import AirMailLetters from "@/components/AirMailLetters";
import CountdownDials from "@/components/CountdownDials";
import VenueDetailsSection from "@/components/VenueDetailsSection";
import ColoursOfTheDay from "@/components/ColoursOfTheDay";
import RsvpSection from "@/components/RsvpSection";
import FloatingControls, {
  useAmbientWeddingAudio,
} from "@/components/FloatingControls";
import {
  MotionProvider,
  ScrollReveal,
  UnfoldingNames,
} from "@/components/MotionElements";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

export default function WeddingExperience() {
  const [coverOpened, setCoverOpened] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const portraitVideoRef = useRef<HTMLVideoElement | null>(null);
  const { playing, startAudio, toggleAudio } = useAmbientWeddingAudio();

  function handleOpenInvitation() {
    setCoverOpened(true);
    startAudio();
  }

  function handleToggleVideoMute() {
    const next = !videoMuted;
    setVideoMuted(next);
    if (portraitVideoRef.current) {
      portraitVideoRef.current.muted = next;
    }
  }

  return (
    <MotionProvider>
      <EntryCover isOpen={coverOpened} onOpen={handleOpenInvitation} />

      <div className="royal-wine-bg min-h-screen overflow-x-hidden text-ivory-100">
        <Navbar />

        {/* 1. FULL-BLEED EDITORIAL HERO COVER */}
        <section
          id="home"
          className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-4 py-16 text-center sm:min-h-[92vh]"
        >
          <img
            src={WEDDING_CONFIG.heroImage}
            alt={`${WEDDING_CONFIG.groomName} and ${WEDDING_CONFIG.brideName}`}
            className="absolute inset-0 h-full w-full object-cover object-[center_20%] opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-wine-950/75 via-wine-950/55 to-wine-950" />

          <div className="relative z-10 mx-auto w-full max-w-2xl px-6 py-12 sm:px-12 sm:py-16">
            <span className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-l border-t border-gold-400/55" />
            <span className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-r border-t border-gold-400/55" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b border-l border-gold-400/55" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b border-r border-gold-400/55" />

            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-ivory-100/85 sm:text-xs">
              {WEDDING_CONFIG.tagline}
            </p>

            <div className="mt-6">
              <UnfoldingNames
                groomName={WEDDING_CONFIG.groomName}
                brideName={WEDDING_CONFIG.brideName}
                ready={coverOpened}
              />
            </div>

            <p className="mt-5 font-serif text-lg italic text-ivory-100/90 sm:text-2xl">
              invite you to the celebration of their marriage
            </p>

            <div className="mx-auto my-6 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-400/60" />
              <span className="h-1.5 w-1.5 rotate-45 bg-roseaccent" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-400/60" />
            </div>

            <p className="font-sans text-xs font-semibold uppercase tracking-[0.36em] text-gold-300">
              SAVE THE DATE
            </p>
            <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.32em] text-ivory-200/85">
              {WEDDING_CONFIG.locationDot}
            </p>

            <div className="mt-8">
              <Link
                href="/#rsvp"
                className="gold-shimmer inline-flex items-center justify-center rounded-md px-10 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-wine-950 shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform hover:scale-[1.02]"
              >
                RSVP
              </Link>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE SCRATCH-TO-REVEAL WEDDING DATE */}
        <section
          id="the-date"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <ScratchDateCard />
            </ScrollReveal>
          </div>
        </section>

        {/* 2B. A LOVE LIKE OURS — SWIPEABLE ENGAGEMENT GALLERY */}
        <section
          id="gallery"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <ScrollReveal>
            <LoveGallery />
          </ScrollReveal>
        </section>

        {/* 3. GOLD-FRAMED ROYAL PORTRAIT + MUSEUM PLAQUE */}
        <section
          id="portrait"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
                {WEDDING_CONFIG.courtPortrait.eyebrow}
              </p>
              <h2 className="mt-3 font-editorial text-4xl tracking-wide text-ivory-50 sm:text-5xl">
                {WEDDING_CONFIG.courtPortrait.title}
              </h2>
              <p className="mx-auto mt-3 max-w-lg font-serif text-lg italic leading-relaxed text-ivory-200/80 sm:text-xl">
                {WEDDING_CONFIG.courtPortrait.subtitle}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12} className="mt-10">
              <div className="mx-auto max-w-3xl rounded-sm border-[3px] border-gold-400/85 bg-wine-950 p-2 shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:p-3">
                <div className="relative aspect-video w-full overflow-hidden border border-gold-300/40 bg-black">
                  <video
                    ref={portraitVideoRef}
                    src="/videos/royal-portrait.mp4"
                    poster="/images/gallery/gallery-5.jpg"
                    autoPlay
                    loop
                    muted={videoMuted}
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleToggleVideoMute}
                    aria-label={videoMuted ? "Unmute video" : "Mute video"}
                    className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/50 bg-wine-950/80 text-gold-200 backdrop-blur-md transition-colors hover:bg-wine-900"
                  >
                    {videoMuted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mx-auto mt-5 max-w-md border border-gold-400/35 bg-wine-900/75 px-6 py-4 text-center backdrop-blur-sm">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-300">
                  {WEDDING_CONFIG.courtPortrait.plaqueTitle}
                </p>
                <p className="mt-1 font-serif text-sm italic text-ivory-200/80">
                  {WEDDING_CONFIG.courtPortrait.plaqueCaption}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 4. THE FAMILIES FORMAL INVITATION */}
        <section
          id="families"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
            <ScrollReveal>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.38em] text-gold-300/85">
                THE FAMILIES
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="font-editorial text-2xl tracking-wide text-ivory-50 sm:text-3xl">
                    {WEDDING_CONFIG.families.groomFamily}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-gold-200/80">
                    {WEDDING_CONFIG.families.groomOrigin}
                  </p>
                </div>

                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.36em] text-roseaccent">
                  AND
                </p>

                <div>
                  <h3 className="font-editorial text-2xl tracking-wide text-ivory-50 sm:text-3xl">
                    {WEDDING_CONFIG.families.brideFamily}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-gold-200/80">
                    {WEDDING_CONFIG.families.brideOrigin}
                  </p>
                </div>
              </div>

              <div className="mx-auto my-8 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-gold-400/35" />
                <span className="h-1.5 w-1.5 rotate-45 bg-roseaccent" />
                <span className="h-px w-16 bg-gold-400/35" />
              </div>

              <p className="font-serif text-xl italic leading-relaxed text-ivory-100/90 sm:text-2xl">
                {WEDDING_CONFIG.families.invitationLine}
              </p>
              <p className="mt-5 font-serif text-base italic leading-relaxed text-ivory-200/70 sm:text-lg">
                {WEDDING_CONFIG.families.closingLine}
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* 5. LETTERS FROM THE COUPLE — STACKED PAR AVION AIR MAIL */}
        <section
          id="letters"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <AirMailLetters />
          </div>
        </section>

        {/* 5B. THE EVENING BEFORE FOREVER — SECOND GOLD-FRAMED MOMENT */}
        <section className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
                THE EVENING BEFORE FOREVER
              </p>

              <div className="mx-auto mt-8 max-w-xl rounded-sm border-[3px] border-gold-400/85 bg-wine-950 p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:p-3.5">
                <div className="overflow-hidden border border-gold-300/40">
                  <img
                    src="/images/gallery/gallery-3.jpg"
                    alt="Tobechukwu and Nnena — Will You Marry Me"
                    className="h-[420px] w-full object-cover object-[center_20%] sm:h-[520px]"
                  />
                </div>
              </div>

              <div className="mx-auto mt-5 max-w-md border border-gold-400/35 bg-wine-900/75 px-6 py-4 text-center backdrop-blur-sm">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-300">
                  THE PROPOSAL, FOREVER REMEMBERED
                </p>
                <p className="mt-1 font-serif text-sm italic text-ivory-200/80">
                  She said yes — hand in hand toward January 16, 2027.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 6. LIVE CIRCULAR DIAL COUNTDOWN */}
        <section
          id="countdown"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <CountdownDials />
            </ScrollReveal>
          </div>
        </section>

        {/* 7. WHERE & WHEN — THE DETAILS WITH MAPS & CALENDAR */}
        <section
          id="details"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <VenueDetailsSection />
            </ScrollReveal>
          </div>
        </section>

        {/* 8. COLOURS OF THE DAY — HANGING FABRIC SWATCHES */}
        <section
          id="colours"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <ColoursOfTheDay />
            </ScrollReveal>
          </div>
        </section>

        {/* 9. ORDER OF THE DAY — VERTICAL GLOWING TIMELINE */}
        <section
          id="schedule"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="text-center">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
                ORDER OF THE DAY
              </p>
              <h2 className="mt-2 font-editorial text-4xl tracking-[0.04em] text-ivory-50 sm:text-5xl">
                The Schedule
              </h2>
            </ScrollReveal>

            <div className="mx-auto mt-14 max-w-xl">
              <div className="relative space-y-9 border-l border-gold-400/25 pl-7 sm:pl-9">
                {WEDDING_CONFIG.schedule.map((item, idx) => (
                  <ScrollReveal key={item.title} delay={idx * 0.08}>
                    <div className="relative">
                      <span className="absolute -left-[35px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-gold-300 bg-wine-950 shadow-[0_0_12px_rgba(226,178,124,0.65)] sm:-left-[43px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
                      </span>
                      <div className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                        <Clock className="h-3 w-3" />
                        <span>{item.time}</span>
                      </div>
                      <h3 className="mt-1 font-editorial text-2xl text-ivory-50">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-serif text-base italic leading-relaxed text-ivory-200/75">
                        {item.detail}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. WEDDING PARTY */}
        <section
          id="wedding-party"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
                BY OUR SIDE
              </p>
              <h2 className="mt-2 font-editorial text-4xl tracking-[0.06em] text-ivory-50 sm:text-5xl">
                WEDDING PARTY
              </h2>
            </ScrollReveal>

            <div className="mt-12 flex flex-wrap justify-center gap-5">
              {WEDDING_CONFIG.weddingParty.map((person, idx) => (
                <ScrollReveal
                  key={person.name}
                  delay={idx * 0.08}
                  className="w-full sm:w-[calc(50%-0.65rem)] lg:w-[calc(33.333%-0.9rem)]"
                >
                  <div className="luxury-card h-full rounded-2xl px-6 py-7 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/40 bg-wine-900/90 font-editorial text-xl text-gold-200">
                      {person.name
                        .split(" ")
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <h3 className="mt-4 font-editorial text-xl text-ivory-50">
                      {person.name}
                    </h3>
                    <p className="mt-1 font-serif text-base italic text-gold-300/85">
                      {person.role}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 11. ACCOMMODATIONS */}
        <section
          id="accommodations"
          className="overflow-x-hidden border-t border-gold-400/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
                STAY CLOSE BY
              </p>
              <h2 className="mt-2 font-editorial text-4xl tracking-[0.06em] text-ivory-50 sm:text-5xl">
                ACCOMMODATIONS
              </h2>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {WEDDING_CONFIG.accommodations.map((hotel, idx) => (
                <ScrollReveal key={hotel.name} delay={idx * 0.1}>
                  <div className="luxury-card h-full rounded-2xl p-7 text-left">
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-300">
                      {hotel.distance}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl text-ivory-50">
                      {hotel.name}
                    </h3>
                    <p className="mt-2 font-serif text-base italic leading-relaxed text-ivory-200/75">
                      {hotel.note}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 12. KINDLY RESPOND — RSVP & QR PASS */}
        <ScrollReveal>
          <RsvpSection />
        </ScrollReveal>

        {/* FOOTER */}
        <footer className="border-t border-gold-400/15 bg-wine-950 py-12 text-ivory-200">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <div>
              <p className="font-editorial text-2xl tracking-[0.1em] text-ivory-50">
                {WEDDING_CONFIG.displayNames}
              </p>
              <p className="mt-1 font-serif text-sm italic text-gold-200/75">
                {WEDDING_CONFIG.date} &middot; {WEDDING_CONFIG.location}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 font-sans text-[11px] uppercase tracking-[0.2em] text-ivory-200/80">
              <Link href="/#rsvp" className="hover:text-gold-300">
                RSVP
              </Link>
              <Link href="/check-in" className="hover:text-gold-300">
                QR Scanner
              </Link>
              <Link href="/admin" className="hover:text-gold-300">
                Host Dashboard
              </Link>
            </div>
          </div>
        </footer>

        <FloatingControls playing={playing} onToggleAudio={toggleAudio} />
      </div>
    </MotionProvider>
  );
}
