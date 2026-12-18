"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Camera,
  CameraOff,
  CheckCircle2,
  QrCode,
  Search,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

interface ScanResult {
  valid: boolean;
  alreadyCheckedIn?: boolean;
  message?: string;
  error?: string;
  guest?: {
    id: string;
    fullName: string;
    phone: string;
    guestsCount: number;
    inviteCode: string;
    status: string;
    checkedInAt?: string;
  };
}

interface BarcodeDetectorLike {
  detect: (source: HTMLVideoElement) => Promise<Array<{ rawValue: string }>>;
}

declare global {
  interface Window {
    BarcodeDetector?: new (options?: { formats?: string[] }) => BarcodeDetectorLike;
  }
}

export default function CheckInScannerPage() {
  const [manualCode, setManualCode] = useState("");
  const [scanning, setScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [recentScans, setRecentScans] = useState<ScanResult[]>([]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastScannedRef = useRef<string>("");

  async function verifyCode(rawCode: string) {
    const trimmed = rawCode.trim();
    if (!trimmed) return;
    setScanning(true);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: trimmed }),
      });
      const json: ScanResult = await res.json();
      setResult(json);
      if (json.guest) {
        setRecentScans((prev) => [json, ...prev.slice(0, 7)]);
      }
    } catch {
      setResult({
        valid: false,
        error: "Network error while verifying QR code.",
      });
    } finally {
      setScanning(false);
    }
  }

  function stopCamera() {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }

  async function startCamera() {
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        "Camera access is not available in this browser. Use the manual invite code box below."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);

      requestAnimationFrame(async () => {
        if (!videoRef.current) return;
        videoRef.current.srcObject = stream;
        await videoRef.current.play();

        if (!window.BarcodeDetector) {
          setCameraError(
            "Live QR detection isn't supported in this browser engine—scan with your phone's native camera app (which opens the pass link) or type the code below."
          );
          return;
        }

        const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
        const tick = async () => {
          if (!videoRef.current || !streamRef.current) return;
          try {
            const barcodes = await detector.detect(videoRef.current);
            if (barcodes.length > 0 && barcodes[0].rawValue) {
              const val = barcodes[0].rawValue;
              if (val !== lastScannedRef.current) {
                lastScannedRef.current = val;
                await verifyCode(val);
                setTimeout(() => {
                  lastScannedRef.current = "";
                }, 3500);
              }
            }
          } catch {
            // ignore transient frame errors
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      });
    } catch {
      setCameraError(
        "Camera permission was denied or no camera was found. You can enter the invite code manually below."
      );
    }
  }

  useEffect(() => {
    return () => stopCamera();
  }, []);

  function handleManualSubmit(e: React.FormEvent) {
    e.preventDefault();
    verifyCode(manualCode);
  }

  return (
    <div className="royal-wine-bg min-h-screen text-ivory-100">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-gold-300/85">
            Venue Entrance Verification
          </p>
          <h1 className="mt-2 font-editorial text-4xl tracking-[0.06em] text-ivory-50 sm:text-5xl">
            QR CHECK-IN SCANNER
          </h1>
          <p className="mx-auto mt-3 max-w-lg font-serif text-lg italic text-ivory-200/75">
            Scan a guest&apos;s QR wedding pass or enter their invite code to
            verify and confirm them onto the attendee list.
          </p>
        </div>

        <div className="luxury-card mt-10 rounded-3xl p-6 shadow-2xl sm:p-8">
          <div className="flex flex-col items-center">
            {cameraActive ? (
              <div className="w-full max-w-md overflow-hidden rounded-2xl border-2 border-gold-400/40 bg-black">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="aspect-square w-full object-cover"
                />
              </div>
            ) : (
              <div className="flex h-52 w-full max-w-md flex-col items-center justify-center rounded-2xl border border-dashed border-gold-400/30 bg-wine-950/70 p-6 text-center">
                <QrCode className="h-12 w-12 text-gold-300/75" />
                <p className="mt-3 font-serif text-base italic text-ivory-200/75">
                  Use your device camera to scan guest QR codes at the entrance.
                </p>
              </div>
            )}

            <div className="mt-4">
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="gold-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-wine-950 transition-opacity hover:opacity-90"
                >
                  <Camera className="h-4 w-4" />
                  <span>Start Camera Scanner</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex items-center gap-2 rounded-full border border-gold-400/35 px-6 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-gold-200 hover:bg-gold-400/15"
                >
                  <CameraOff className="h-4 w-4" />
                  <span>Stop Camera</span>
                </button>
              )}
            </div>

            {cameraError && (
              <p className="mt-3 max-w-md text-center font-sans text-xs text-amber-300">
                {cameraError}
              </p>
            )}
          </div>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-gold-400/20" />
            <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-gold-300/70">
              Or Enter Invite Code
            </span>
            <div className="h-px flex-1 bg-gold-400/20" />
          </div>

          <form
            onSubmit={handleManualSubmit}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="e.g. TN-A1B2-C3D4 or paste QR pass link"
              className="flex-1 rounded-full border border-gold-400/25 bg-wine-950/80 px-5 py-3 font-mono text-sm text-ivory-50 placeholder:font-sans placeholder:text-ivory-200/35 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/20"
            />
            <button
              type="submit"
              disabled={scanning || !manualCode.trim()}
              className="gold-shimmer inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-wine-950 transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <Search className="h-4 w-4" />
              <span>{scanning ? "Checking..." : "Verify & Check In"}</span>
            </button>
          </form>

          {result && (
            <div
              className={`mt-6 rounded-2xl border p-5 ${
                result.valid && !result.alreadyCheckedIn
                  ? "border-emerald-400/40 bg-emerald-950/70 text-emerald-100"
                  : result.valid && result.alreadyCheckedIn
                  ? "border-amber-400/40 bg-amber-950/70 text-amber-100"
                  : "border-red-400/40 bg-red-950/70 text-red-100"
              }`}
            >
              <div className="flex items-start gap-3">
                {result.valid ? (
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" />
                )}
                <div className="flex-1">
                  <p className="font-editorial text-xl">
                    {result.valid && !result.alreadyCheckedIn
                      ? "Attendee Confirmed!"
                      : result.valid && result.alreadyCheckedIn
                      ? "Already Checked In"
                      : "Invalid QR Pass"}
                  </p>
                  <p className="mt-1 font-serif text-base italic">
                    {result.message || result.error}
                  </p>
                  {result.guest && (
                    <div className="mt-3 flex flex-wrap items-center gap-3 font-sans text-xs opacity-90">
                      <span className="font-semibold">
                        {result.guest.fullName}
                      </span>
                      <span>&middot;</span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {result.guest.guestsCount}{" "}
                        {result.guest.guestsCount === 1 ? "Guest" : "Guests"}
                      </span>
                      <span>&middot;</span>
                      <span className="font-mono">
                        {result.guest.inviteCode}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {recentScans.length > 0 && (
          <div className="mt-8">
            <h2 className="font-editorial text-xl tracking-wide text-ivory-50">
              Recent Verifications
            </h2>
            <div className="mt-3 space-y-2.5">
              {recentScans.map((item, idx) => (
                <div
                  key={`${item.guest?.id}-${idx}`}
                  className="luxury-card flex items-center justify-between rounded-xl px-4 py-3"
                >
                  <div>
                    <p className="font-serif text-lg font-medium text-ivory-50">
                      {item.guest?.fullName}
                    </p>
                    <p className="font-mono text-xs text-gold-300/80">
                      {item.guest?.inviteCode} &middot; {item.guest?.guestsCount}{" "}
                      {item.guest?.guestsCount === 1 ? "guest" : "guests"}
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-950/70 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    Confirmed
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/admin"
            className="font-serif text-base italic text-gold-300 underline underline-offset-4 hover:text-gold-200"
          >
            View full attendee list in Host Dashboard &rarr;
          </Link>
        </div>
      </main>
    </div>
  );
}
