import QRCode from "qrcode";

export async function generateWeddingQrDataUrl(passUrl: string): Promise<string> {
  return QRCode.toDataURL(passUrl, {
    width: 420,
    margin: 2,
    color: {
      dark: "#5C1227", // Deep Wine
      light: "#FAF7F2", // Warm Ivory
    },
    errorCorrectionLevel: "M",
  });
}

export function buildPassUrl(origin: string, inviteCode: string): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  return `${cleanOrigin}/pass/${encodeURIComponent(inviteCode)}`;
}
