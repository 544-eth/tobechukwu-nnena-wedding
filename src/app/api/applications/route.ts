import { NextRequest, NextResponse } from "next/server";
import {
  createGuest,
  findGuestByPhone,
  getGuestStats,
  getStoreSettings,
  listGuests,
  normalizePhone,
  updateGuest,
} from "@/lib/store";
import { buildPassUrl, generateWeddingQrDataUrl } from "@/lib/qr";
import { sendQrInvitationSms } from "@/lib/sms";

export async function GET() {
  const guests = await listGuests();
  const stats = getGuestStats(guests);
  const settings = await getStoreSettings();
  return NextResponse.json({ guests, stats, settings });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const phone = normalizePhone(String(body.phone || ""));
    const email = body.email ? String(body.email).trim() : undefined;
    const guestsCount = Number(body.guestsCount || 1);
    const dietaryNotes = body.dietaryNotes ? String(body.dietaryNotes).trim() : undefined;

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!phone || phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid mobile phone number." },
        { status: 400 }
      );
    }

    const origin = req.nextUrl.origin;
    const settings = await getStoreSettings();

    // If this phone already applied, return their existing pass
    const existing = await findGuestByPhone(phone);
    if (existing) {
      const passUrl = buildPassUrl(origin, existing.inviteCode);
      const qrDataUrl = await generateWeddingQrDataUrl(passUrl);
      return NextResponse.json({
        guest: existing,
        passUrl,
        qrDataUrl,
        alreadyRegistered: true,
        message: "We found your existing application and retrieved your QR pass.",
      });
    }

    const initialStatus = settings.autoIssueQr ? "invited" : "pending";
    const guest = await createGuest({
      fullName,
      phone,
      email,
      guestsCount,
      dietaryNotes,
      status: initialStatus,
      smsStatus: "pending",
    });

    const passUrl = buildPassUrl(origin, guest.inviteCode);
    const qrDataUrl = await generateWeddingQrDataUrl(passUrl);

    let updatedGuest = guest;
    if (settings.autoIssueQr) {
      const smsResult = await sendQrInvitationSms({
        toPhone: guest.phone,
        guestName: guest.fullName,
        inviteCode: guest.inviteCode,
        passUrl,
      });
      updatedGuest =
        (await updateGuest(guest.id, {
          smsStatus: smsResult.status,
          smsPreview: smsResult.messageBody,
        })) || guest;
    }

    return NextResponse.json(
      {
        guest: updatedGuest,
        passUrl,
        qrDataUrl: settings.autoIssueQr ? qrDataUrl : null,
        alreadyRegistered: false,
        message: settings.autoIssueQr
          ? "Application received! Your QR code pass has been sent to your mobile number."
          : "Application received! Once the couple approves your request, your QR pass will be sent to your mobile number.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error creating application:", err);
    return NextResponse.json(
      { error: "Unable to process your application right now." },
      { status: 500 }
    );
  }
}
