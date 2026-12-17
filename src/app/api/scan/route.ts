import { NextRequest, NextResponse } from "next/server";
import { findGuestByCode, updateGuest } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawCode = String(body.code || "").trim();

    if (!rawCode) {
      return NextResponse.json(
        { error: "Please provide or scan a QR invite code." },
        { status: 400 }
      );
    }

    const guest = await findGuestByCode(rawCode);
    if (!guest) {
      return NextResponse.json(
        {
          valid: false,
          error: "QR code not recognized. No matching wedding application found.",
        },
        { status: 404 }
      );
    }

    if (guest.status === "declined") {
      return NextResponse.json(
        {
          valid: false,
          guest,
          error: "This invitation has been declined or revoked.",
        },
        { status: 403 }
      );
    }

    if (guest.status === "checked_in") {
      return NextResponse.json({
        valid: true,
        alreadyCheckedIn: true,
        guest,
        message: `${guest.fullName} is already confirmed on the attendee list.`,
      });
    }

    const updated = await updateGuest(guest.id, {
      status: "checked_in",
      checkedInAt: new Date().toISOString(),
    });

    return NextResponse.json({
      valid: true,
      alreadyCheckedIn: false,
      guest: updated,
      message: `Welcome, ${guest.fullName}! You are now confirmed on the wedding attendee list.`,
    });
  } catch (err) {
    console.error("Scan verification error:", err);
    return NextResponse.json(
      { error: "Unable to verify QR code right now." },
      { status: 500 }
    );
  }
}
