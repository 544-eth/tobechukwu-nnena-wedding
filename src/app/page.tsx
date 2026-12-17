import Link from "next/link";
import { Calendar, Clock, MapPin, Shirt } from "lucide-react";
import Navbar from "@/components/Navbar";
import RsvpSection from "@/components/RsvpSection";
import {
  HeroReveal,
  MotionProvider,
  ScrollReveal,
} from "@/components/MotionElements";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

function BotanicalShadows() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.14]"
    >
      {/* Left palm shadow */}
      <svg
        viewBox="0 0 320 420"
        fill="none"
        className="absolute -left-16 bottom-0 h-72 w-56 blur-[6px] sm:h-96 sm:w-72"
      >
        <path
          d="M20 420 C60 320 90 250 150 160 C110 210 70 230 15 245 C75 215 115 170 175 100 C130 150 90 160 30 155 C95 140 140 105 210 40 C165 115 145 175 135 235 C180 185 225 160 285 150 C225 190 180 230 140 295 C195 265 245 260 305 270 C235 295 175 320 115 420 Z"
          fill="#5C1227"
        />
      </svg>
      {/* Right palm shadow */}
      <svg
        viewBox="0 0 320 420"
        fill="none"
        className="absolute -right-16 bottom-0 h-72 w-56 -scale-x-100 blur-[6px] sm:h-96 sm:w-72"
      >
        <path
          d="M20 420 C60 320 90 250 150 160 C110 210 70 230 15 245 C75 215 115 170 175 100 C130 150 90 160 30 155 C95 140 140 105 210 40 C165 115 145 175 135 235 C180 185 225 160 285 150 C225 190 180 230 140 295 C195 265 245 260 305 270 C235 295 175 320 115 420 Z"
          fill="#5C1227"
        />
      </svg>
    </div>
  );
}

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="paper-texture min-h-screen overflow-x-hidden text-wine-800">
        <Navbar />

        {/* HERO SECTION — Animated Couple Name Reveal on Page Open */}
        <HeroReveal
          tagline={WEDDING_CONFIG.tagline}
          groomName={WEDDING_CONFIG.groomName}
          brideName={WEDDING_CONFIG.brideName}
          date={WEDDING_CONFIG.date}
          location={WEDDING_CONFIG.location}
          heroImage={WEDDING_CONFIG.heroImage}
        />

        {/* OUR STORY SECTION — Botanical Shadow Overlay & Scroll Reveal */}
        <section
          id="our-story"
          className="relative overflow-hidden py-20 sm:py-28"
        >
          <BotanicalShadows />
          <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
            <ScrollReveal direction="up">
              <h2 className="font-editorial text-4xl tracking-[0.08em] text-wine-800 sm:text-5xl">
                {WEDDING_CONFIG.story.heading}
              </h2>
              <p className="-mt-4 font-script text-4xl text-blush sm:-mt-5 sm:text-5xl">
                {WEDDING_CONFIG.story.subheading}
              </p>
            </ScrollReveal>

            <div className="mt-8 space-y-5 font-serif text-lg italic leading-relaxed text-wine-800/90 sm:text-xl sm:leading-9">
              {WEDDING_CONFIG.story.paragraphs.map((paragraph, idx) => (
                <ScrollReveal
                  key={idx}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.1}
                >
                  <p>{paragraph}</p>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal direction="up" delay={0.15} className="mt-10">
              <Link
                href="/#rsvp"
                className="inline-flex items-center justify-center rounded-full bg-wine-800 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.22em] text-ivory-50 transition-all hover:bg-wine-700"
              >
                Apply To Attend
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* WEDDING DETAILS & SCHEDULE */}
        <section
          id="details"
          className="overflow-x-hidden border-t border-wine-800/10 bg-ivory-50/75 py-20 sm:py-28"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal direction="up" className="text-center">
              <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-wine-700/75">
                The Celebration
              </p>
              <h2 className="mt-2 font-editorial text-4xl tracking-[0.08em] text-wine-800 sm:text-5xl">
                WEDDING DETAILS
              </h2>
              <p className="-mt-3 font-script text-3xl text-blush sm:text-4xl">
                When &amp; Where
              </p>
            </ScrollReveal>

            {/* Key Info Cards — Left, Center-Up, Right */}
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <ScrollReveal direction="left">
                <div className="paper-card h-full rounded-2xl p-7 text-center">
                  <Calendar className="mx-auto h-6 w-6 text-wine-700" />
                  <h3 className="mt-4 font-editorial text-xl tracking-wider text-wine-800">
                    THE DATE
                  </h3>
                  <p className="mt-2 font-serif text-lg italic text-wine-800/85">
                    {WEDDING_CONFIG.date}
                  </p>
                  <p className="mt-1 font-sans text-xs text-wine-800/60">
                    Ceremony begins promptly at 11:00 AM
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <div className="paper-card h-full rounded-2xl p-7 text-center">
                  <MapPin className="mx-auto h-6 w-6 text-wine-700" />
                  <h3 className="mt-4 font-editorial text-xl tracking-wider text-wine-800">
                    THE VENUE
                  </h3>
                  <p className="mt-2 font-serif text-lg italic text-wine-800/85">
                    {WEDDING_CONFIG.venueName}
                  </p>
                  <p className="mt-1 font-sans text-xs text-wine-800/60">
                    {WEDDING_CONFIG.venueAddress}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="right" delay={0.15}>
                <div className="paper-card h-full rounded-2xl p-7 text-center">
                  <Shirt className="mx-auto h-6 w-6 text-wine-700" />
                  <h3 className="mt-4 font-editorial text-xl tracking-wider text-wine-800">
                    DRESS CODE
                  </h3>
                  <p className="mt-2 font-serif text-lg italic text-wine-800/85">
                    {WEDDING_CONFIG.dressCode}
                  </p>
                  <p className="mt-1 font-sans text-xs text-wine-800/60">
                    QR pass required for venue entry
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Order of Events */}
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {WEDDING_CONFIG.schedule.map((item, idx) => (
                <ScrollReveal
                  key={item.title}
                  direction={idx === 0 ? "left" : idx === 2 ? "right" : "up"}
                  delay={idx * 0.08}
                >
                  <div className="h-full rounded-2xl border border-wine-800/12 bg-white/60 p-6">
                    <div className="inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-wine-700">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{item.time}</span>
                    </div>
                    <h3 className="mt-2 font-editorial text-xl text-wine-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-serif text-base italic leading-relaxed text-wine-800/80">
                      {item.detail}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* WEDDING PARTY */}
        <section
          id="wedding-party"
          className="overflow-x-hidden border-t border-wine-800/10 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollReveal direction="up">
              <h2 className="font-editorial text-4xl tracking-[0.08em] text-wine-800 sm:text-5xl">
                WEDDING PARTY
              </h2>
              <p className="-mt-3 font-script text-3xl text-blush sm:text-4xl">
                By Our Side
              </p>
            </ScrollReveal>

            <div className="mt-12 flex flex-wrap justify-center gap-6">
              {WEDDING_CONFIG.weddingParty.map((person, idx) => (
                <ScrollReveal
                  key={person.name}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.07}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <div className="paper-card h-full rounded-2xl px-6 py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-wine-800/20 bg-wine-50 font-editorial text-xl text-wine-800">
                      {person.name
                        .split(" ")
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <h3 className="mt-4 font-editorial text-xl text-wine-900">
                      {person.name}
                    </h3>
                    <p className="mt-1 font-serif text-base italic text-wine-700/80">
                      {person.role}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ACCOMMODATIONS */}
        <section
          id="accommodations"
          className="overflow-x-hidden border-t border-wine-800/10 bg-ivory-50/75 py-20 sm:py-24"
        >
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollReveal direction="up">
              <h2 className="font-editorial text-4xl tracking-[0.08em] text-wine-800 sm:text-5xl">
                ACCOMMODATIONS
              </h2>
              <p className="-mt-3 font-script text-3xl text-blush sm:text-4xl">
                Stay Close By
              </p>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {WEDDING_CONFIG.accommodations.map((hotel, idx) => (
                <ScrollReveal
                  key={hotel.name}
                  direction={idx % 2 === 0 ? "left" : "right"}
                  delay={idx * 0.1}
                >
                  <div className="paper-card h-full rounded-2xl p-7 text-left">
                    <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-wine-700/75">
                      {hotel.distance}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl text-wine-900">
                      {hotel.name}
                    </h3>
                    <p className="mt-2 font-serif text-base italic leading-relaxed text-wine-800/80">
                      {hotel.note}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* RSVP / APPLY TO ATTEND + QR CODE ISSUANCE */}
        <ScrollReveal direction="up">
          <RsvpSection />
        </ScrollReveal>

        {/* FOOTER */}
        <footer className="border-t border-wine-800/15 bg-wine-900 py-12 text-ivory-100">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
            <div>
              <p className="font-editorial text-2xl tracking-[0.12em]">
                {WEDDING_CONFIG.displayNames}
              </p>
              <p className="mt-1 font-serif text-sm italic text-ivory-200/80">
                {WEDDING_CONFIG.date} &middot; {WEDDING_CONFIG.location}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 font-sans text-xs uppercase tracking-[0.18em] text-ivory-200/90">
              <Link href="/#rsvp" className="hover:text-white">
                RSVP
              </Link>
              <Link href="/check-in" className="hover:text-white">
                QR Check-In Scanner
              </Link>
              <Link href="/admin" className="hover:text-white">
                Host Dashboard
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </MotionProvider>
  );
}
