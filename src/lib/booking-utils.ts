import crypto from "crypto";
import { SITE_CONFIG } from "@/data/site";

/**
 * Generates a unique booking reference ID like AS-2026-4821.
 */
export function generateBookingReferenceId(): string {
  const year = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(new Date());
  const randomDigits = crypto.randomInt(1000, 10000);
  return `AS-${year}-${randomDigits}`;
}

/**
 * Formats an ISO YYYY-MM-DD date string into an editorial readable date.
 */
export function formatEventDate(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const [year, month, day] = parts.map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) return dateStr;

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/**
 * Formats a timestamp in IST for owner notifications and admin dashboard.
 */
export function formatTimestampIST(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(d);
}

/**
 * Normalizes a phone string into digits suitable for https://wa.me/<digits>.
 * Defaults 10-digit Indian mobile numbers to country code 91.
 */
export function toWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `91${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Normalizes a phone string into a tel: URI.
 */
export function toTelHref(rawPhone: string): string {
  const trimmed = rawPhone.trim();
  if (trimmed.startsWith("+")) {
    return `tel:+${trimmed.replace(/\D/g, "")}`;
  }
  const digits = toWhatsAppDigits(trimmed);
  return `tel:+${digits}`;
}

/**
 * Builds a pre-filled WhatsApp URL for a client sending their inquiry summary to Anchor Shreyaa.
 */
export function buildClientToOwnerWhatsAppUrl(params: {
  referenceId: string;
  fullName: string;
  eventType: string;
  eventDate: string;
  venueCity: string;
  guestCount?: string | null;
  details: string;
}): string {
  const lines = [
    `Hello Anchor Shreyaa! I just submitted a booking inquiry on your website.`,
    ``,
    `*Booking Ref:* ${params.referenceId}`,
    `*Name:* ${params.fullName}`,
    `*Event:* ${params.eventType}`,
    `*Date:* ${formatEventDate(params.eventDate)}`,
    `*Venue / City:* ${params.venueCity}`,
    params.guestCount ? `*Guests:* ${params.guestCount}` : null,
    `*Notes:* ${params.details}`,
  ].filter(Boolean);

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

/**
 * Builds a pre-filled WhatsApp URL for Shreya (the owner) to reply to the client in one tap.
 */
export function buildOwnerToClientWhatsAppUrl(params: {
  referenceId: string;
  fullName: string;
  phone: string;
  eventType: string;
  eventDate: string;
}): string {
  const firstName = params.fullName.trim().split(/\s+/)[0] || params.fullName;
  const digits = toWhatsAppDigits(params.phone);
  const message = [
    `Hello ${firstName}! Thank you for reaching out to Anchor Shreyaa regarding your ${params.eventType} on ${formatEventDate(params.eventDate)} (Ref: ${params.referenceId}).`,
    `I would love to hear more about your vision and discuss how we can make it unforgettable!`,
  ].join("\n\n");

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Escapes HTML special characters for safe interpolation inside HTML email templates.
 */
export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
