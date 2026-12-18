"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  MapPin,
  QrCode,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

interface PassData {
  guest: {
    id: string;
    fullName: string;
    phone: string;
    guestsCount: number;
    inviteCode: string;
    status: "pending" | "invited" | "checked_in" | "declined";
    checkedInAt?: string;
    createdAt: string;
  };
  passUrl: string;
  qrDataUrl: string;
}

export default function GuestPassPage() {
  const params = useParams<{ code: string }>();
  const code = params?.code || "";

  const [data, setData] = useState<PassData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState<string | null>(null);

  async function loadPass() {
    if (!code) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/pass/${encodeURIComponent(code)}`);
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Invitation pass not found.");
      } else {
        setData(json);
      }
    } catch {
      setError("Could not load your wedding pass.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPass();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  async function handleConfirmScan() {
    if (!data) return;
    setConfirming(true);
    setConfirmMessage(null);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: data.guest.inviteCode }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Unable to confirm pass.");
      } else {
        setConfirmMessage(json.message);
        setData((prev) => (prev ? { ...prev, guest: json.guest } : prev));
      }
    } catch {
      setError("Network error while confirming attendance.");
    } finally {
      setConfirming(false);
    }
  }

  function handleDownload() {
    if (!data?.qrDataUrl) return;
    const a = document.createElement("a");
    a.href = data.qrDataUrl;
    a.download = `TN-Wedding-Pass-${data.guest.inviteCode}.png`;
    a.click();
  }

  return (
    <div className="royal-wine-bg min-h-screen text-ivory-100">
      <Navbar />

      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.18em] text-gold-300 hover:text-gold-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Invitation</span>
        </Link>

        {loading && (
          <div className="luxury-card mt-8 rounded-2xl p-12 text-center font-serif text-xl italic text-ivory-200/75">
            Loading your personal wedding pass...
          </div>
        )}

        {!loading && error && (
          <div className="luxury-card mt-8 rounded-2xl p-10 text-center">
            <h1 className="font-editorial text-3xl text-ivory-50">
              Pass Not Found
            </h1>
            <p className="mt-3 font-serif text-lg italic text-ivory-200/80">
              {error}
            </p>
            <Link
              href="/#rsvp"
              className="gold-shimmer mt-6 inline-flex rounded-full px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-wine-950"
            >
              Apply To Attend
            </Link>
          </div>
        )}

        {!loading && data && (
          <div className="luxury-card mt-8 overflow-hidden rounded-3xl shadow-2xl">
            <div className="border-b border-gold-400/20 bg-wine-900/90 px-6 py-8 text-center sm:px-10">
              <p className="font-sans text-[10px] uppercase tracking-[0.34em] text-gold-300/85">
                Official Wedding Pass
              </p>
              <h1 className="mt-2 font-editorial text-3xl tracking-[0.06em] text-ivory-50 sm:text-4xl">
                {WEDDING_CONFIG.displayNames}
              </h1>
              <p className="mt-2 font-serif text-base italic text-gold-200/85">
                {WEDDING_CONFIG.fullDate} &middot; {WEDDING_CONFIG.location}
              </p>
            </div>

            <div className="p-6 text-center sm:p-10">
              <div className="flex justify-center">
                {data.guest.status === "checked_in" ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/70 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Confirmed On Attendee List
                  </span>
                ) : data.guest.status === "invited" ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/15 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-200">
                    <QrCode className="h-4 w-4" />
                    Invited &mdash; Ready To Scan
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-950/70 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-amber-200">
                    Pending Host Approval
                  </span>
                )}
              </div>

              {confirmMessage && (
                <div className="mt-5 rounded-xl border border-emerald-400/35 bg-emerald-950/60 px-4 py-3 font-serif text-base italic text-emerald-200">
                  {confirmMessage}
                </div>
              )}

              <h2 className="mt-6 font-editorial text-3xl text-ivory-50">
                {data.guest.fullName}
              </h2>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-4 font-sans text-xs text-ivory-200/75">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-gold-300" />
                  Admits {data.guest.guestsCount}{" "}
                  {data.guest.guestsCount === 1 ? "Guest" : "Guests"}
                </span>
                <span>&middot;</span>
                <span>{data.guest.phone}</span>
              </div>

              <div className="my-7 flex justify-center">
                <div className="rounded-2xl border-2 border-gold-400/50 bg-ivory-100 p-4 shadow-xl">
                  <img
                    src={data.qrDataUrl}
                    alt={`QR Pass ${data.guest.inviteCode}`}
                    className="h-56 w-56 sm:h-64 sm:w-64"
                  />
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-4 py-1.5 font-mono text-sm font-semibold tracking-wider text-gold-200">
                <Sparkles className="h-3.5 w-3.5 text-gold-300" />
                <span>{data.guest.inviteCode}</span>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-gold-400/15 bg-wine-950/70 p-4 text-left sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold-300/75">
                      Date &amp; Time
                    </p>
                    <p className="font-serif text-base text-ivory-50">
                      {WEDDING_CONFIG.date}, 11:00 AM
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-gold-300/75">
                      Reception Venue
                    </p>
                    <p className="font-serif text-base text-ivory-50">
                      {WEDDING_CONFIG.venueName}, {WEDDING_CONFIG.venueAddress}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {data.guest.status !== "checked_in" &&
                  data.guest.status !== "declined" && (
                    <button
                      type="button"
                      onClick={handleConfirmScan}
                      disabled={confirming}
                      className="gold-shimmer inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-wine-950 transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {confirming
                          ? "Confirming..."
                          : "Confirm Onto Attendee List"}
                      </span>
                    </button>
                  )}

                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-400/35 px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.16em] text-gold-200 transition-colors hover:bg-gold-400/15 sm:w-auto"
                >
                  <Download className="h-4 w-4" />
                  <span>Save QR Image</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
