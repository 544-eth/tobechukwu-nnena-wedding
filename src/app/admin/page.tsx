"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Lock,
  MessageSquare,
  QrCode,
  RefreshCw,
  Search,
  Send,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";

interface GuestRecord {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  guestsCount: number;
  dietaryNotes?: string;
  inviteCode: string;
  status: "pending" | "invited" | "checked_in" | "declined";
  smsStatus: string;
  createdAt: string;
  checkedInAt?: string;
}

interface Stats {
  totalApplications: number;
  invitedCount: number;
  checkedInCount: number;
  pendingCount: number;
  totalExpectedAttendees: number;
  checkedInHeadcount: number;
}

export default function AdminDashboardPage() {
  const [authorized, setAuthorized] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);

  const [guests, setGuests] = useState<GuestRecord[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [autoIssueQr, setAutoIssueQr] = useState(true);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<
    "all" | "checked_in" | "invited" | "pending"
  >("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  async function fetchDashboard() {
    setLoading(true);
    try {
      const res = await fetch("/api/applications");
      const json = await res.json();
      setGuests(json.guests || []);
      setStats(json.stats || null);
      if (typeof json.settings?.autoIssueQr === "boolean") {
        setAutoIssueQr(json.settings.autoIssueQr);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (authorized) {
      fetchDashboard();
    }
  }, [authorized]);

  async function handlePinSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPinError(null);
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin }),
    });
    if (res.ok) {
      setAuthorized(true);
    } else {
      const json = await res.json();
      setPinError(json.error || "Incorrect PIN.");
    }
  }

  async function toggleAutoIssue() {
    const next = !autoIssueQr;
    setAutoIssueQr(next);
    await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ autoIssueQr: next }),
    });
  }

  async function handleAction(
    id: string,
    action: "approve_and_send" | "resend_sms" | "check_in" | "decline"
  ) {
    setBusyId(id);
    try {
      await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      await fetchDashboard();
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    setBusyId(id);
    try {
      await fetch(`/api/applications/${id}`, { method: "DELETE" });
      await fetchDashboard();
    } finally {
      setBusyId(null);
    }
  }

  function handleExportCsv() {
    const headers = [
      "Full Name",
      "Phone",
      "Email",
      "Guests",
      "Invite Code",
      "Status",
      "Checked In At",
      "Notes",
    ];
    const rows = guests.map((g) => [
      g.fullName,
      g.phone,
      g.email || "",
      String(g.guestsCount),
      g.inviteCode,
      g.status,
      g.checkedInAt || "",
      (g.dietaryNotes || "").replace(/\n/g, " "),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tobechukwu-nnena-attendee-list.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredGuests = useMemo(() => {
    return guests.filter((g) => {
      if (filter !== "all" && g.status !== filter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        g.fullName.toLowerCase().includes(q) ||
        g.phone.toLowerCase().includes(q) ||
        g.inviteCode.toLowerCase().includes(q)
      );
    });
  }, [guests, filter, query]);

  if (!authorized) {
    return (
      <div className="paper-texture min-h-screen text-wine-800">
        <Navbar />
        <main className="mx-auto max-w-md px-4 py-20">
          <div className="paper-card rounded-3xl p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-wine-100 text-wine-800">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-4 font-editorial text-3xl text-wine-800">
              HOST DASHBOARD
            </h1>
            <p className="mt-2 font-serif text-base italic text-wine-800/80">
              Enter the host PIN to manage wedding applications, QR passes, and
              the live attendee list.
            </p>
            <form onSubmit={handlePinSubmit} className="mt-6 space-y-4">
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter PIN (default: 2026)"
                className="w-full rounded-full border border-wine-800/20 bg-white px-5 py-3 text-center font-mono text-base tracking-widest text-wine-900 focus:border-wine-700 focus:outline-none focus:ring-2 focus:ring-wine-800/15"
              />
              {pinError && (
                <p className="font-sans text-xs text-red-700">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-wine-800 py-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory-50 transition-colors hover:bg-wine-700"
              >
                Unlock Dashboard
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="paper-texture min-h-screen text-wine-800">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.3em] text-wine-700/75">
              Tobechukwu &amp; Nnena
            </p>
            <h1 className="mt-1 font-editorial text-3xl tracking-[0.06em] text-wine-800 sm:text-4xl">
              ATTENDEE &amp; QR DASHBOARD
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/check-in"
              className="inline-flex items-center gap-1.5 rounded-full bg-wine-800 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-50 hover:bg-wine-700"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Open QR Scanner</span>
            </Link>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-full border border-wine-800/25 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-wine-800 hover:bg-wine-50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={fetchDashboard}
              className="inline-flex items-center gap-1.5 rounded-full border border-wine-800/25 px-3.5 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-wine-800 hover:bg-wine-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="paper-card rounded-2xl p-5">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-wine-700/70">
              Applications
            </p>
            <p className="mt-2 font-editorial text-3xl text-wine-900">
              {stats?.totalApplications ?? 0}
            </p>
          </div>
          <div className="paper-card rounded-2xl p-5">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-wine-700/70">
              QR Passes Sent
            </p>
            <p className="mt-2 font-editorial text-3xl text-wine-900">
              {stats?.invitedCount ?? 0}
            </p>
          </div>
          <div className="paper-card rounded-2xl p-5">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-emerald-700">
              Scanned Attendees
            </p>
            <p className="mt-2 font-editorial text-3xl text-emerald-800">
              {stats?.checkedInCount ?? 0}
            </p>
          </div>
          <div className="paper-card rounded-2xl p-5">
            <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-wine-700/70">
              Total Headcount
            </p>
            <p className="mt-2 font-editorial text-3xl text-wine-900">
              {stats?.checkedInHeadcount ?? 0}
              <span className="font-serif text-lg italic text-wine-700/60">
                {" "}
                / {stats?.totalExpectedAttendees ?? 0}
              </span>
            </p>
          </div>
        </div>

        {/* Auto-Issue Setting Bar */}
        <div className="paper-card mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-wine-900">
              Auto-Send QR Code On Application
            </p>
            <p className="font-serif text-sm italic text-wine-800/75">
              {autoIssueQr
                ? "Guests receive their QR pass right after applying. Turn off to review applications first."
                : "New applications wait in Pending until you click Approve & Send QR."}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleAutoIssue}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              autoIssueQr ? "bg-wine-800" : "bg-wine-800/25"
            }`}
            aria-pressed={autoIssueQr}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-ivory-50 transition-transform ${
                autoIssueQr ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Filters & Search */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "All"],
                ["checked_in", "Confirmed Attendees"],
                ["invited", "QR Sent"],
                ["pending", "Pending"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-full px-4 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  filter === key
                    ? "bg-wine-800 text-ivory-50"
                    : "border border-wine-800/20 text-wine-800 hover:bg-wine-50"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-wine-700/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, phone, code..."
              className="w-full rounded-full border border-wine-800/20 bg-white py-2 pl-10 pr-4 font-sans text-xs text-wine-900 placeholder:text-wine-800/40 focus:border-wine-700 focus:outline-none"
            />
          </div>
        </div>

        {/* Guest List */}
        <div className="mt-6 space-y-3">
          {filteredGuests.length === 0 ? (
            <div className="paper-card rounded-2xl p-10 text-center font-serif text-lg italic text-wine-800/70">
              No wedding applications match this filter yet.
            </div>
          ) : (
            filteredGuests.map((guest) => (
              <div
                key={guest.id}
                className="paper-card flex flex-col justify-between gap-4 rounded-2xl p-5 lg:flex-row lg:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-editorial text-xl text-wine-900">
                      {guest.fullName}
                    </h3>
                    {guest.status === "checked_in" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-emerald-800 ring-1 ring-emerald-200">
                        <CheckCircle2 className="h-3 w-3" />
                        Confirmed Attendee
                      </span>
                    ) : guest.status === "invited" ? (
                      <span className="rounded-full bg-wine-100 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-wine-800">
                        QR Sent
                      </span>
                    ) : guest.status === "pending" ? (
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">
                        Pending Approval
                      </span>
                    ) : (
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                        Declined
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 font-sans text-xs text-wine-800/75">
                    <span>{guest.phone}</span>
                    <span>&middot;</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {guest.guestsCount}{" "}
                      {guest.guestsCount === 1 ? "Guest" : "Guests"}
                    </span>
                    <span>&middot;</span>
                    <span className="font-mono font-semibold text-wine-900">
                      {guest.inviteCode}
                    </span>
                  </div>

                  {guest.dietaryNotes && (
                    <p className="font-serif text-sm italic text-wine-800/75">
                      &ldquo;{guest.dietaryNotes}&rdquo;
                    </p>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {guest.status === "pending" && (
                    <button
                      type="button"
                      disabled={busyId === guest.id}
                      onClick={() => handleAction(guest.id, "approve_and_send")}
                      className="inline-flex items-center gap-1.5 rounded-full bg-wine-800 px-3.5 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-ivory-50 hover:bg-wine-700"
                    >
                      <Send className="h-3 w-3" />
                      <span>Approve &amp; Send QR</span>
                    </button>
                  )}

                  {guest.status !== "checked_in" && (
                    <button
                      type="button"
                      disabled={busyId === guest.id}
                      onClick={() => handleAction(guest.id, "check_in")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/30 bg-emerald-50 px-3.5 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-emerald-900 hover:bg-emerald-100"
                    >
                      <UserCheck className="h-3 w-3" />
                      <span>Check In</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={busyId === guest.id}
                    onClick={() => handleAction(guest.id, "resend_sms")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-wine-800/20 px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-wine-800 hover:bg-wine-50"
                  >
                    <MessageSquare className="h-3 w-3" />
                    <span>Resend QR</span>
                  </button>

                  <Link
                    href={`/pass/${guest.inviteCode}`}
                    className="inline-flex items-center gap-1 rounded-full border border-wine-800/20 px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-wider text-wine-800 hover:bg-wine-50"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Pass</span>
                  </Link>

                  <button
                    type="button"
                    disabled={busyId === guest.id}
                    onClick={() => handleDelete(guest.id)}
                    aria-label={`Delete ${guest.fullName}`}
                    className="inline-flex items-center justify-center rounded-full border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
