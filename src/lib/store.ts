import fs from "fs";
import path from "path";
import crypto from "crypto";

export type GuestStatus = "pending" | "invited" | "checked_in" | "declined";
export type SmsStatus = "pending" | "sent_twilio" | "sent_simulated" | "failed";

export interface GuestRecord {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  guestsCount: number;
  dietaryNotes?: string;
  inviteCode: string;
  status: GuestStatus;
  smsStatus: SmsStatus;
  smsPreview?: string;
  createdAt: string;
  checkedInAt?: string;
}

export interface StoreSettings {
  autoIssueQr: boolean;
}

interface StoreData {
  settings: StoreSettings;
  guests: GuestRecord[];
}

const DEFAULT_DATA: StoreData = {
  settings: {
    autoIssueQr: true,
  },
  guests: [],
};

const REDIS_KEY = "tobechukwu_nnena_wedding_store_v1";

function getRedisConfig() {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

function getLocalStorePath(): { dir: string; file: string } {
  // Vercel serverless functions only allow writes inside /tmp
  if (process.env.VERCEL) {
    return {
      dir: "/tmp",
      file: "/tmp/tobechukwu-nnena-guests.json",
    };
  }
  const dir = path.join(process.cwd(), "data");
  return {
    dir,
    file: path.join(dir, "guests.json"),
  };
}

function normalizeStore(parsed: Partial<StoreData> | null): StoreData {
  return {
    settings: {
      autoIssueQr: parsed?.settings?.autoIssueQr ?? true,
    },
    guests: Array.isArray(parsed?.guests) ? parsed.guests : [],
  };
}

async function readStore(): Promise<StoreData> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) {
          return normalizeStore(JSON.parse(json.result) as Partial<StoreData>);
        }
      }
      return structuredClone(DEFAULT_DATA);
    } catch (err) {
      console.error("Redis read error, falling back to default:", err);
      return structuredClone(DEFAULT_DATA);
    }
  }

  const { dir, file } = getLocalStorePath();
  try {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify(DEFAULT_DATA, null, 2), "utf-8");
      return structuredClone(DEFAULT_DATA);
    }
    const raw = fs.readFileSync(file, "utf-8");
    return normalizeStore(JSON.parse(raw) as Partial<StoreData>);
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

async function writeStore(data: StoreData): Promise<void> {
  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(`${redis.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      throw new Error(`Redis write failed (${res.status})`);
    }
    return;
  }

  const { dir, file } = getLocalStorePath();
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

export function isDurableStoreConfigured(): boolean {
  return Boolean(getRedisConfig()) || !process.env.VERCEL;
}

export function normalizePhone(phone: string): string {
  return phone.trim().replace(/[^\d+]/g, "");
}

export function generateInviteCode(): string {
  const part1 = crypto.randomBytes(2).toString("hex").toUpperCase();
  const part2 = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `TN-${part1}-${part2}`;
}

export function extractInviteCode(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/TN-[A-Za-z0-9]{4}-[A-Za-z0-9]{4}/i);
  if (match) {
    return match[0].toUpperCase();
  }
  return trimmed.toUpperCase();
}

export async function getStoreSettings(): Promise<StoreSettings> {
  return (await readStore()).settings;
}

export async function updateStoreSettings(
  patch: Partial<StoreSettings>
): Promise<StoreSettings> {
  const store = await readStore();
  store.settings = { ...store.settings, ...patch };
  await writeStore(store);
  return store.settings;
}

export async function listGuests(): Promise<GuestRecord[]> {
  const store = await readStore();
  return [...store.guests].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function findGuestById(id: string): Promise<GuestRecord | undefined> {
  const store = await readStore();
  return store.guests.find((g) => g.id === id);
}

export async function findGuestByCode(
  code: string
): Promise<GuestRecord | undefined> {
  const clean = extractInviteCode(code);
  const store = await readStore();
  return store.guests.find(
    (g) => g.inviteCode.toUpperCase() === clean.toUpperCase()
  );
}

export async function findGuestByPhone(
  phone: string
): Promise<GuestRecord | undefined> {
  const normalized = normalizePhone(phone);
  const store = await readStore();
  return store.guests.find((g) => normalizePhone(g.phone) === normalized);
}

export async function createGuest(input: {
  fullName: string;
  phone: string;
  email?: string;
  guestsCount: number;
  dietaryNotes?: string;
  status: GuestStatus;
  smsStatus: SmsStatus;
  smsPreview?: string;
}): Promise<GuestRecord> {
  const store = await readStore();
  const guest: GuestRecord = {
    id: crypto.randomUUID(),
    fullName: input.fullName.trim(),
    phone: normalizePhone(input.phone),
    email: input.email?.trim() || undefined,
    guestsCount: Math.max(1, Math.min(6, Number(input.guestsCount) || 1)),
    dietaryNotes: input.dietaryNotes?.trim() || undefined,
    inviteCode: generateInviteCode(),
    status: input.status,
    smsStatus: input.smsStatus,
    smsPreview: input.smsPreview,
    createdAt: new Date().toISOString(),
  };
  store.guests.push(guest);
  await writeStore(store);
  return guest;
}

export async function updateGuest(
  id: string,
  patch: Partial<Omit<GuestRecord, "id" | "createdAt">>
): Promise<GuestRecord | null> {
  const store = await readStore();
  const idx = store.guests.findIndex((g) => g.id === id);
  if (idx === -1) return null;
  store.guests[idx] = { ...store.guests[idx], ...patch };
  await writeStore(store);
  return store.guests[idx];
}

export async function deleteGuest(id: string): Promise<boolean> {
  const store = await readStore();
  const before = store.guests.length;
  store.guests = store.guests.filter((g) => g.id !== id);
  if (store.guests.length === before) return false;
  await writeStore(store);
  return true;
}

export function getGuestStats(guests: GuestRecord[]) {
  const totalApplications = guests.length;
  const invitedCount = guests.filter(
    (g) => g.status === "invited" || g.status === "checked_in"
  ).length;
  const checkedInCount = guests.filter((g) => g.status === "checked_in").length;
  const pendingCount = guests.filter((g) => g.status === "pending").length;
  const totalExpectedAttendees = guests
    .filter((g) => g.status === "invited" || g.status === "checked_in")
    .reduce((sum, g) => sum + g.guestsCount, 0);
  const checkedInHeadcount = guests
    .filter((g) => g.status === "checked_in")
    .reduce((sum, g) => sum + g.guestsCount, 0);

  return {
    totalApplications,
    invitedCount,
    checkedInCount,
    pendingCount,
    totalExpectedAttendees,
    checkedInHeadcount,
  };
}
