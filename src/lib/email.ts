import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/site";
import {
  buildOwnerToClientWhatsAppUrl,
  escapeHtml,
  formatEventDate,
  formatTimestampIST,
  toTelHref,
} from "@/lib/booking-utils";

export interface BookingEmailPayload {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  venueCity: string;
  guestCount?: string | null;
  details: string;
  createdAt: Date;
}

interface MailSendResult {
  sent: boolean;
  provider?: "smtp" | "resend";
  skipped?: boolean;
  error?: string;
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || "465");
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const from =
    process.env.SMTP_FROM?.trim() ||
    (user ? `Anchor Shreyaa <${user}>` : `Anchor Shreyaa <${SITE_CONFIG.email}>`);

  return { host, port, user, pass, from };
}

async function sendViaResend(params: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<MailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, skipped: true };
  }

  const from =
    process.env.RESEND_FROM?.trim() || `Anchor Shreyaa <${SITE_CONFIG.email}>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return {
        sent: false,
        provider: "resend",
        error: `Resend HTTP ${response.status}: ${errText}`,
      };
    }

    return { sent: true, provider: "resend" };
  } catch (err) {
    return {
      sent: false,
      provider: "resend",
      error: err instanceof Error ? err.message : "Resend request failed",
    };
  }
}

async function sendEmail(params: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<MailSendResult> {
  const smtp = getSmtpConfig();

  if (smtp.user && smtp.pass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtp.host,
        port: smtp.port,
        secure: smtp.port === 465,
        auth: {
          user: smtp.user,
          pass: smtp.pass,
        },
      });

      await transporter.sendMail({
        from: smtp.from,
        to: params.to,
        subject: params.subject,
        html: params.html,
        ...(params.replyTo ? { replyTo: params.replyTo } : {}),
      });

      return { sent: true, provider: "smtp" };
    } catch (smtpError) {
      const smtpErrMsg =
        smtpError instanceof Error ? smtpError.message : "SMTP send failed";
      console.warn(`[email] SMTP failed (${smtpErrMsg}), checking Resend fallback...`);

      const resendResult = await sendViaResend(params);
      if (resendResult.sent) return resendResult;

      return {
        sent: false,
        provider: "smtp",
        error: smtpErrMsg,
      };
    }
  }

  // Fallback to Resend if configured when SMTP credentials are absent
  if (process.env.RESEND_API_KEY?.trim()) {
    return sendViaResend(params);
  }

  return { sent: false, skipped: true };
}

function buildOwnerNotificationHtml(booking: BookingEmailPayload): string {
  const readableDate = formatEventDate(booking.eventDate);
  const submittedAt = formatTimestampIST(booking.createdAt);
  const whatsappUrl = buildOwnerToClientWhatsAppUrl({
    referenceId: booking.referenceId,
    fullName: booking.fullName,
    phone: booking.phone,
    eventType: booking.eventType,
    eventDate: booking.eventDate,
  });
  const telHref = toTelHref(booking.phone);
  const mailtoHref = `mailto:${encodeURIComponent(
    booking.email
  )}?subject=${encodeURIComponent(
    `Re: Your ${booking.eventType} Inquiry [${booking.referenceId}] — Anchor Shreyaa`
  )}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Booking Inquiry ${escapeHtml(booking.referenceId)}</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF8F5;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1C1917;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF8F5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#FFFFFF;border:1px solid rgba(197,160,89,0.45);border-radius:12px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="background-color:#F3EFE8;padding:28px 32px;border-bottom:1px solid rgba(197,160,89,0.3);">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#A6813B;font-weight:700;">
                New Event Booking Inquiry
              </p>
              <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:600;color:#1C1917;line-height:1.25;">
                ${escapeHtml(booking.eventType)} &bull; ${escapeHtml(readableDate)}
              </h1>
              <p style="margin:10px 0 0;font-size:13px;color:#57534E;">
                Reference ID: <strong style="color:#1C1917;">${escapeHtml(booking.referenceId)}</strong>
                &nbsp;&bull;&nbsp;
                Submitted ${escapeHtml(submittedAt)} IST
              </p>
            </td>
          </tr>

          <!-- Quick Action Bar -->
          <tr>
            <td style="padding:24px 32px 8px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding:0 0 10px;">
                    <a href="${escapeHtml(whatsappUrl)}" style="display:inline-block;background-color:#C5A059;color:#FFFFFF;text-decoration:none;font-size:14px;font-weight:600;padding:13px 22px;border-radius:8px;margin-right:10px;margin-bottom:8px;">
                      Message Client on WhatsApp
                    </a>
                    <a href="${escapeHtml(telHref)}" style="display:inline-block;background-color:#1C1917;color:#FAF8F5;text-decoration:none;font-size:14px;font-weight:600;padding:13px 20px;border-radius:8px;margin-right:10px;margin-bottom:8px;">
                      Call Client
                    </a>
                    <a href="${escapeHtml(mailtoHref)}" style="display:inline-block;background-color:#F3EFE8;color:#1C1917;border:1px solid rgba(197,160,89,0.5);text-decoration:none;font-size:14px;font-weight:600;padding:12px 18px;border-radius:8px;margin-bottom:8px;">
                      Reply via Email
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Details Card -->
          <tr>
            <td style="padding:8px 32px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF8F5;border:1px solid rgba(197,160,89,0.28);border-radius:10px;">
                <tr>
                  <td style="padding:18px 22px;border-bottom:1px solid rgba(197,160,89,0.2);">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#A6813B;font-weight:700;">Client Details</p>
                    <p style="margin:0;font-size:16px;font-weight:600;color:#1C1917;">${escapeHtml(booking.fullName)}</p>
                    <p style="margin:4px 0 0;font-size:14px;color:#57534E;">
                      Phone / WhatsApp: <strong style="color:#1C1917;">${escapeHtml(booking.phone)}</strong><br>
                      Email: <a href="mailto:${escapeHtml(booking.email)}" style="color:#A6813B;text-decoration:none;">${escapeHtml(booking.email)}</a>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px 22px;border-bottom:1px solid rgba(197,160,89,0.2);">
                    <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#A6813B;font-weight:700;">Event Overview</p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;color:#1C1917;">
                      <tr>
                        <td style="padding:4px 0;color:#57534E;width:140px;">Event Type:</td>
                        <td style="padding:4px 0;font-weight:600;">${escapeHtml(booking.eventType)}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#57534E;">Event Date:</td>
                        <td style="padding:4px 0;font-weight:600;">${escapeHtml(readableDate)}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#57534E;">Venue / City:</td>
                        <td style="padding:4px 0;font-weight:600;">${escapeHtml(booking.venueCity)}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#57534E;">Estimated Guests:</td>
                        <td style="padding:4px 0;font-weight:600;">${escapeHtml(booking.guestCount || "Not specified")}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px 22px;">
                    <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#A6813B;font-weight:700;">Event Requirements & Notes</p>
                    <p style="margin:0;font-size:14px;line-height:1.6;color:#1C1917;white-space:pre-line;">${escapeHtml(booking.details)}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#F3EFE8;padding:18px 32px;border-top:1px solid rgba(197,160,89,0.25);text-align:center;">
              <p style="margin:0;font-size:12px;color:#57534E;">
                Shreya Khabiya (Anchor Shreyaa) &bull; Pune (Pimpri-Chinchwad)<br>
                <span style="color:#A6813B;">${escapeHtml(SITE_CONFIG.hashtag)}</span>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildClientConfirmationHtml(booking: BookingEmailPayload): string {
  const firstName = booking.fullName.trim().split(/\s+/)[0] || booking.fullName;
  const readableDate = formatEventDate(booking.eventDate);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Inquiry Received — Anchor Shreyaa</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF8F5;font-family:'Plus Jakarta Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1C1917;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF8F5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid rgba(197,160,89,0.45);border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background-color:#F3EFE8;padding:28px 32px;border-bottom:1px solid rgba(197,160,89,0.3);text-align:center;">
              <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#A6813B;font-weight:700;">
                Shreya Khabiya &bull; Anchor Shreyaa
              </p>
              <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:600;color:#1C1917;">
                Thank You for Reaching Out
              </h1>
              <p style="margin:8px 0 0;font-size:14px;color:#57534E;font-style:italic;">
                &ldquo;For engaging and memorable hosting... Let&rsquo;s make it unforgettable!&rdquo;
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 32px;">
              <p style="margin:0 0 14px;font-size:15px;line-height:1.65;color:#1C1917;">
                Dear ${escapeHtml(firstName)},
              </p>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.65;color:#57534E;">
                Thank you for submitting your event inquiry. Shreya Khabiya has received your details and will personally review availability and get back to you shortly.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#FAF8F5;border:1px solid rgba(197,160,89,0.32);border-radius:10px;margin-bottom:22px;">
                <tr>
                  <td style="padding:18px 22px;">
                    <p style="margin:0 0 10px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#A6813B;font-weight:700;">
                      Your Inquiry Summary
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;">
                      <tr>
                        <td style="padding:4px 0;color:#57534E;width:140px;">Booking ID:</td>
                        <td style="padding:4px 0;font-weight:700;color:#1C1917;">${escapeHtml(booking.referenceId)}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#57534E;">Event Type:</td>
                        <td style="padding:4px 0;font-weight:600;color:#1C1917;">${escapeHtml(booking.eventType)}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#57534E;">Preferred Date:</td>
                        <td style="padding:4px 0;font-weight:600;color:#1C1917;">${escapeHtml(readableDate)}</td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#57534E;">Venue / City:</td>
                        <td style="padding:4px 0;font-weight:600;color:#1C1917;">${escapeHtml(booking.venueCity)}</td>
                      </tr>
                      ${
                        booking.guestCount
                          ? `<tr>
                        <td style="padding:4px 0;color:#57534E;">Guest Count:</td>
                        <td style="padding:4px 0;font-weight:600;color:#1C1917;">${escapeHtml(booking.guestCount)}</td>
                      </tr>`
                          : ""
                      }
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#57534E;">
                Need an immediate discussion? Reach out directly:
              </p>
              <p style="margin:0;font-size:14px;line-height:1.8;color:#1C1917;">
                <strong>Phone / WhatsApp:</strong> <a href="${escapeHtml(SITE_CONFIG.whatsappHref)}" style="color:#A6813B;text-decoration:none;">${escapeHtml(SITE_CONFIG.phoneDisplay)}</a><br>
                <strong>Email:</strong> <a href="mailto:${escapeHtml(SITE_CONFIG.email)}" style="color:#A6813B;text-decoration:none;">${escapeHtml(SITE_CONFIG.email)}</a><br>
                <strong>Instagram:</strong> <a href="${escapeHtml(SITE_CONFIG.instagramHref)}" style="color:#A6813B;text-decoration:none;">${escapeHtml(SITE_CONFIG.instagramHandle)}</a>
              </p>
            </td>
          </tr>

          <tr>
            <td style="background-color:#F3EFE8;padding:18px 32px;border-top:1px solid rgba(197,160,89,0.25);text-align:center;">
              <p style="margin:0;font-size:12px;color:#57534E;">
                Certified Professional Anchor &bull; ${escapeHtml(SITE_CONFIG.location)}<br>
                <span style="color:#A6813B;">${escapeHtml(SITE_CONFIG.hashtag)}</span>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function dispatchBookingNotifications(
  booking: BookingEmailPayload
): Promise<{
  ownerNotification: MailSendResult;
  clientConfirmation: MailSendResult;
}> {
  const ownerEmail = process.env.OWNER_EMAIL?.trim() || SITE_CONFIG.email;
  const readableDate = formatEventDate(booking.eventDate);

  const ownerSubject = `New Event Booking Inquiry [${booking.referenceId}] — ${booking.eventType} on ${readableDate}`;
  const clientSubject = `Booking Inquiry Received [${booking.referenceId}] — Anchor Shreyaa`;

  const [ownerNotification, clientConfirmation] = await Promise.all([
    sendEmail({
      to: ownerEmail,
      subject: ownerSubject,
      html: buildOwnerNotificationHtml(booking),
      replyTo: booking.email,
    }),
    sendEmail({
      to: booking.email,
      subject: clientSubject,
      html: buildClientConfirmationHtml(booking),
      replyTo: ownerEmail,
    }),
  ]);

  if (ownerNotification.skipped) {
    console.warn(
      `[booking:${booking.referenceId}] Email credentials (SMTP_USER/SMTP_PASS or RESEND_API_KEY) are not configured. Booking saved to DB; owner notification skipped.`
    );
  } else if (!ownerNotification.sent) {
    console.error(
      `[booking:${booking.referenceId}] Failed to send owner notification email: ${ownerNotification.error}`
    );
  }

  if (!clientConfirmation.sent && !clientConfirmation.skipped) {
    console.error(
      `[booking:${booking.referenceId}] Failed to send client auto-reply email: ${clientConfirmation.error}`
    );
  }

  return { ownerNotification, clientConfirmation };
}
