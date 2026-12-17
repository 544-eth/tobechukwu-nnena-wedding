import { NextRequest, NextResponse } from "next/server";
import { getStoreSettings, updateStoreSettings } from "@/lib/store";
import { WEDDING_CONFIG } from "@/lib/wedding-config";

export async function GET() {
  return NextResponse.json({ settings: await getStoreSettings() });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const pin = String(body.pin || "");
  if (pin === WEDDING_CONFIG.hostPin) {
    return NextResponse.json({ authorized: true });
  }
  return NextResponse.json(
    { authorized: false, error: "Incorrect host PIN." },
    { status: 401 }
  );
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  if (typeof body.autoIssueQr === "boolean") {
    const settings = await updateStoreSettings({ autoIssueQr: body.autoIssueQr });
    return NextResponse.json({ settings });
  }
  return NextResponse.json({ error: "Invalid settings payload." }, { status: 400 });
}
