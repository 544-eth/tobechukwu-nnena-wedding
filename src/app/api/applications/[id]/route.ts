import { NextRequest, NextResponse } from "next/server";
import { deleteGuest, findGuestById, updateGuest } from "@/lib/store";
import { buildPassUrl, generateWeddingQrDataUrl } from "@/lib/qr";
import { sendQrInvitationSms } from "@/lib/sms";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const guest = await findGuestById(id);
    if (!guest) {
      return NextResponse.json({ error: "Guest not found." }, { status: 404 });
    }

    const body = await req.json();
    const action = String(body.action || "");
    const origin = req.nextUrl.origin;
    const passUrl = buildPassUrl(origin, guest.inviteCode);

    if (action === "approve_and_send" || action === "resend_sms") {
      const smsResult = await sendQrInvitationSms({
        toPhone: guest.phone,
        guestName: guest.fullName,
        inviteCode: guest.inviteCode,
        passUrl,
      });

      const updated = await updateGuest(id, {
        status: guest.status === "checked_in" ? "checked_in" : "invited",
        smsStatus: smsResult.status,
        smsPreview: smsResult.messageBody,
      });
      const qrDataUrl = await generateWeddingQrDataUrl(passUrl);

      return NextResponse.json({
        guest: updated,
        passUrl,
        qrDataUrl,
        smsResult,
      });
    }

    if (action === "check_in") {
      const updated = await updateGuest(id, {
        status: "checked_in",
        checkedInAt: new Date().toISOString(),
      });
      return NextResponse.json({ guest: updated });
    }

    if (action === "decline") {
      const updated = await updateGuest(id, { status: "declined" });
      return NextResponse.json({ guest: updated });
    }

    return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  } catch (err) {
    console.error("Error updating guest:", err);
    return NextResponse.json(
      { error: "Unable to update guest." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const deleted = await deleteGuest(id);
  if (!deleted) {
    return NextResponse.json({ error: "Guest not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
