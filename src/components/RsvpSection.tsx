"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

interface ApplicationResponse {
  guest: {
    id: string;
    fullName: string;
    phone: string;
    guestsCount: number;
    inviteCode: string;
    status: "pending" | "invited" | "checked_in" | "declined";
    smsStatus: "pending" | "sent_twilio" | "sent_simulated" | "failed";
    smsPreview?: string;
  };
  passUrl: string;
  qrDataUrl: string | null;
  alreadyRegistered?: boolean;
  message: string;
}

export default function RsvpSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApplicationResponse | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          guestsCount,
          dietaryNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleDownloadQr() {
    if (!result?.qrDataUrl) return;
    const link = document.createElement("a");
    link.href = result.qrDataUrl;
    link.download = `TN-Wedding-Pass-${result.guest.inviteCode}.png`;
    link.click();
  }

  const whatsappShareHref = result
    ? `https://wa.me/${result.guest.phone.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
        `Hi ${result.guest.fullName}! Here is your personal QR wedding pass (${result.guest.inviteCode}) for ${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName}'s wedding: ${result.passUrl}`
      )}`
    : "#";

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden border-t border-gold-400/15 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading — Matches "KINDLY RESPOND" from screenshots */}
        <div className="text-center">
          <div className="mx-auto mb-6 h-[2px] w-20 bg-gradient-to-r from-transparent via-roseaccent to-transparent" />
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.36em] text-gold-300/85">
            KINDLY RESPOND
          </p>
          <h2 className="mt-3 font-serif text-3xl italic text-ivory-50 sm:text-4xl">
            We request the honour of your reply
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-serif text-base italic leading-relaxed text-ivory-200/75 sm:text-lg">
            Enter your name and mobile number to receive your personal QR
            wedding pass. Once scanned, you&apos;re officially confirmed on our
            attendee list.
          </p>
        </div>

        {/* Form or Issued QR Pass */}
        <div className="luxury-card mt-10 rounded-3xl p-6 shadow-2xl sm:p-10">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-xl border border-red-400/40 bg-red-950/60 px-4 py-3 font-sans text-sm text-red-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-300"
                  >
                    <User className="h-3.5 w-3.5" />
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Chinedu Okonkwo"
                    className="w-full rounded-xl border border-gold-400/25 bg-wine-950/75 px-4 py-3 font-serif text-lg text-ivory-50 placeholder:text-ivory-200/35 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-300"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Mobile Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +234 801 234 5678"
                    className="w-full rounded-xl border border-gold-400/25 bg-wine-950/75 px-4 py-3 font-serif text-lg text-ivory-50 placeholder:text-ivory-200/35 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
                  />
                  <p className="mt-1.5 font-sans text-[11px] text-ivory-200/55">
                    Include country code to receive your QR pass via SMS or
                    WhatsApp.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="guestsCount"
                    className="mb-2 flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-300"
                  >
                    <Users className="h-3.5 w-3.5" />
                    Number of Guests
                  </label>
                  <select
                    id="guestsCount"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-gold-400/25 bg-wine-950/90 px-4 py-3 font-serif text-lg text-ivory-50 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
                  >
                    <option value={1}>1 Guest (Just Me)</option>
                    <option value={2}>2 Guests (With Plus-One)</option>
                    <option value={3}>3 Guests (Family)</option>
                    <option value={4}>4 Guests (Family)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-300"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gold-400/25 bg-wine-950/75 px-4 py-3 font-serif text-lg text-ivory-50 placeholder:text-ivory-200/35 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="dietaryNotes"
                  className="mb-2 block font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-gold-300"
                >
                  Goodwill Note / Dietary Preference (Optional)
                </label>
                <textarea
                  id="dietaryNotes"
                  rows={3}
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  placeholder="Share a warm wish for Tobechukwu & Nnena..."
                  className="w-full rounded-xl border border-gold-400/25 bg-wine-950/75 px-4 py-3 font-serif text-lg text-ivory-50 placeholder:text-ivory-200/35 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="gold-shimmer inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-9 py-4 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-wine-950 shadow-lg transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting
                      ? "Generating Your QR Pass..."
                      : "Joyfully Accept & Get QR Pass"}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/15 text-gold-300">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-editorial text-2xl tracking-wide text-ivory-50 sm:text-3xl">
                  {result.guest.status === "pending"
                    ? "Application Received"
                    : "Joyfully Accepted"}
                </h3>
                <p className="mt-2 max-w-lg font-serif text-lg italic text-ivory-200/85">
                  {result.message}
                </p>
              </div>

              {result.qrDataUrl && (
                <div className="mx-auto max-w-md rounded-2xl border border-gold-400/35 bg-wine-950/90 p-6 text-center shadow-xl">
                  <p className="font-sans text-[10px] uppercase tracking-[0.3em] text-gold-300/85">
                    {WEDDING_CONFIG.displayNames}
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-ivory-50">
                    {result.guest.fullName}
                  </p>
                  <p className="font-sans text-xs text-ivory-200/70">
                    {result.guest.phone} &middot; {result.guest.guestsCount}{" "}
                    {result.guest.guestsCount === 1 ? "Guest" : "Guests"}
                  </p>

                  <div className="my-5 flex justify-center">
                    <div className="rounded-2xl border-2 border-gold-400/45 bg-ivory-100 p-3 shadow-inner">
                      <img
                        src={result.qrDataUrl}
                        alt={`Wedding QR Pass for ${result.guest.fullName}`}
                        className="h-52 w-52 sm:h-56 sm:w-56"
                      />
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-4 py-1.5 font-mono text-sm font-semibold tracking-wider text-gold-200">
                    <Sparkles className="h-3.5 w-3.5 text-gold-300" />
                    <span>{result.guest.inviteCode}</span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadQr}
                      className="gold-shimmer inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-wine-950 transition-opacity hover:opacity-90"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download QR</span>
                    </button>
                    <Link
                      href={`/pass/${result.guest.inviteCode}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-gold-200 transition-colors hover:bg-gold-400/15"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Pass</span>
                    </Link>
                    <a
                      href={whatsappShareHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/35 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-gold-200 transition-colors hover:bg-gold-400/15"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {result.guest.smsPreview && (
                <div className="mx-auto max-w-xl rounded-xl border border-gold-400/20 bg-wine-950/75 p-4 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                      Mobile SMS Dispatch ({result.guest.phone})
                    </span>
                    <span className="rounded-full bg-gold-400/15 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-gold-200">
                      {result.guest.smsStatus === "sent_twilio"
                        ? "Sent via SMS"
                        : "SMS Preview Mode"}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-ivory-200/80">
                    {result.guest.smsPreview}
                  </p>
                </div>
              )}

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setFullName("");
                    setPhone("");
                    setEmail("");
                    setGuestsCount(1);
                    setDietaryNotes("");
                  }}
                  className="font-sans text-[11px] uppercase tracking-[0.22em] text-gold-300/85 underline underline-offset-4 hover:text-gold-200"
                >
                  Update Response / Register Another Guest
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
