import { WEDDING_CONFIG } from "./wedding-config";
import type { SmsStatus } from "./store";

export interface SmsDispatchResult {
  status: SmsStatus;
  messageBody: string;
  provider: "twilio" | "simulated";
  error?: string;
}

export async function sendQrInvitationSms(params: {
  toPhone: string;
  guestName: string;
  inviteCode: string;
  passUrl: string;
}): Promise<SmsDispatchResult> {
  const { toPhone, guestName, inviteCode, passUrl } = params;

  const messageBody = `Dear ${guestName}, thank you for applying to celebrate with ${WEDDING_CONFIG.groomName} & ${WEDDING_CONFIG.brideName} on ${WEDDING_CONFIG.date}! Your personal QR wedding pass (${inviteCode}) is ready: ${passUrl} — Present or scan this QR code to confirm your spot on the attendee list.`;

  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_FROM_NUMBER;

  if (accountSid && authToken && fromNumber) {
    try {
      const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
      const body = new URLSearchParams({
        To: toPhone,
        From: fromNumber,
        Body: messageBody,
      });

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      });

      if (!response.ok) {
        const errText = await response.text();
        return {
          status: "failed",
          messageBody,
          provider: "twilio",
          error: `Twilio error (${response.status}): ${errText}`,
        };
      }

      return {
        status: "sent_twilio",
        messageBody,
        provider: "twilio",
      };
    } catch (err) {
      return {
        status: "failed",
        messageBody,
        provider: "twilio",
        error: err instanceof Error ? err.message : "Unknown SMS error",
      };
    }
  }

  // Built-in simulated SMS mode when Twilio env vars are not configured
  return {
    status: "sent_simulated",
    messageBody,
    provider: "simulated",
  };
}
