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
      className="relative overflow-hidden border-t border-wine-800/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="relative text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-wine-700/75">
            Apply To Attend
          </p>
          <h2 className="mt-2 font-editorial text-4xl tracking-[0.06em] text-wine-800 sm:text-5xl">
            RSVP &amp; QR PASS
          </h2>
          <p className="-mt-3 font-script text-3xl text-blush sm:text-4xl">
            Celebrate With Us
          </p>
          <p className="mx-auto mt-4 max-w-xl font-serif text-lg italic leading-relaxed text-wine-800/85">
            Enter your name and mobile number below to request your invitation.
            We&apos;ll send your unique QR pass directly to your phone—once
            scanned, you&apos;re officially confirmed on our attendee list.
          </p>
        </div>

        {/* Form or Issued QR Card */}
        <div className="paper-card mt-12 rounded-2xl p-6 shadow-sm sm:p-10">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 font-sans text-sm text-red-800">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-wine-800"
                  >
                    <User className="h-3.5 w-3.5 text-wine-600" />
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Chinedu Okonkwo"
                    className="w-full rounded-xl border border-wine-800/20 bg-white/90 px-4 py-3 font-serif text-lg text-wine-900 placeholder:text-wine-800/35 focus:border-wine-700 focus:outline-none focus:ring-2 focus:ring-wine-800/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-wine-800"
                  >
                    <Phone className="h-3.5 w-3.5 text-wine-600" />
                    Mobile Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +234 801 234 5678"
                    className="w-full rounded-xl border border-wine-800/20 bg-white/90 px-4 py-3 font-serif text-lg text-wine-900 placeholder:text-wine-800/35 focus:border-wine-700 focus:outline-none focus:ring-2 focus:ring-wine-800/15"
                  />
                  <p className="mt-1.5 font-sans text-[11px] text-wine-800/60">
                    Include country code so we can deliver your QR code via SMS
                    or WhatsApp.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="guestsCount"
                    className="mb-2 flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-wine-800"
                  >
                    <Users className="h-3.5 w-3.5 text-wine-600" />
                    Number of Guests
                  </label>
                  <select
                    id="guestsCount"
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-wine-800/20 bg-white/90 px-4 py-3 font-serif text-lg text-wine-900 focus:border-wine-700 focus:outline-none focus:ring-2 focus:ring-wine-800/15"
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
                    className="mb-2 block font-sans text-xs font-medium uppercase tracking-[0.16em] text-wine-800"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-wine-800/20 bg-white/90 px-4 py-3 font-serif text-lg text-wine-900 placeholder:text-wine-800/35 focus:border-wine-700 focus:outline-none focus:ring-2 focus:ring-wine-800/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="dietaryNotes"
                  className="mb-2 block font-sans text-xs font-medium uppercase tracking-[0.16em] text-wine-800"
                >
                  Message for the Couple / Dietary Notes (Optional)
                </label>
                <textarea
                  id="dietaryNotes"
                  rows={3}
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  placeholder="Share a warm wish or any dietary preferences..."
                  className="w-full rounded-xl border border-wine-800/20 bg-white/90 px-4 py-3 font-serif text-lg text-wine-900 placeholder:text-wine-800/35 focus:border-wine-700 focus:outline-none focus:ring-2 focus:ring-wine-800/15"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-wine-800 px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory-50 shadow-sm transition-all hover:bg-wine-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submitting
                      ? "Generating Your QR Pass..."
                      : "Apply & Receive QR Code"}
                  </span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-col items-center text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-wine-100 text-wine-800">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-editorial text-2xl tracking-wide text-wine-800 sm:text-3xl">
                  {result.guest.status === "pending"
                    ? "Application Received"
                    : "Your Wedding QR Pass Is Ready"}
                </h3>
                <p className="mt-2 max-w-lg font-serif text-lg italic text-wine-800/80">
                  {result.message}
                </p>
              </div>

              {result.qrDataUrl && (
                <div className="mx-auto max-w-md rounded-2xl border border-wine-800/20 bg-ivory-50 p-6 text-center shadow-sm">
                  <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-wine-700/70">
                    {WEDDING_CONFIG.displayNames}
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium text-wine-900">
                    {result.guest.fullName}
                  </p>
                  <p className="font-sans text-xs text-wine-800/70">
                    {result.guest.phone} &middot; {result.guest.guestsCount}{" "}
                    {result.guest.guestsCount === 1 ? "Guest" : "Guests"}
                  </p>

                  <div className="my-5 flex justify-center">
                    <div className="rounded-2xl border border-wine-800/15 bg-ivory-100 p-3 shadow-inner">
                      <img
                        src={result.qrDataUrl}
                        alt={`Wedding QR Pass for ${result.guest.fullName}`}
                        className="h-52 w-52 sm:h-56 sm:w-56"
                      />
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full bg-wine-800/10 px-4 py-1.5 font-mono text-sm font-semibold tracking-wider text-wine-900">
                    <Sparkles className="h-3.5 w-3.5 text-wine-700" />
                    <span>{result.guest.inviteCode}</span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadQr}
                      className="inline-flex items-center gap-1.5 rounded-full bg-wine-800 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-wine-700"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download QR</span>
                    </button>
                    <Link
                      href={`/pass/${result.guest.inviteCode}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-wine-800/30 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-wine-800 transition-colors hover:bg-wine-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Open Pass</span>
                    </Link>
                    <a
                      href={whatsappShareHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-wine-800/30 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-wine-800 transition-colors hover:bg-wine-50"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* SMS Delivery Preview */}
              {result.guest.smsPreview && (
                <div className="mx-auto max-w-xl rounded-xl border border-wine-800/15 bg-white/80 p-4 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-wine-800">
                      Mobile SMS Dispatch ({result.guest.phone})
                    </span>
                    <span className="rounded-full bg-wine-100 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-wider text-wine-800">
                      {result.guest.smsStatus === "sent_twilio"
                        ? "Sent via SMS"
                        : "SMS Preview Mode"}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-wine-900/80">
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
                  className="font-serif text-base italic text-wine-700 underline underline-offset-4 hover:text-wine-900"
                >
                  Register another guest
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
