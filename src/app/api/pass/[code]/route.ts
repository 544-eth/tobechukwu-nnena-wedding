import { NextRequest, NextResponse } from "next/server";
import { findGuestByCode } from "@/lib/store";
import { buildPassUrl, generateWeddingQrDataUrl } from "@/lib/qr";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const guest = await findGuestByCode(code);
  if (!guest) {
    return NextResponse.json({ error: "Invitation pass not found." }, { status: 404 });
  }

  const passUrl = buildPassUrl(req.nextUrl.origin, guest.inviteCode);
  const qrDataUrl = await generateWeddingQrDataUrl(passUrl);

  return NextResponse.json({
    guest,
    passUrl,
    qrDataUrl,
  });
}
