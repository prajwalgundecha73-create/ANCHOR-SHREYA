import { z } from "zod";

export const EVENT_TYPES = [
  "Wedding",
  "Corporate Function",
  "Baby Shower",
  "Birthday",
  "Anniversary",
  "Other",
] as const;

export const GUEST_COUNTS = ["< 50", "50–150", "150–300", "300+"] as const;

export const BOOKING_STATUSES = [
  "NEW",
  "CONTACTED",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];
export type GuestCount = (typeof GUEST_COUNTS)[number];
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

/**
 * Validates Indian 10-digit mobile numbers (optionally prefixed with +91 / 0)
 * as well as standard international phone numbers (8-15 digits).
 */
export function isValidPhoneNumber(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (/^(\+91|91|0)?[6-9]\d{9}$/.test(cleaned)) {
    return true;
  }
  return /^\+?[1-9]\d{7,14}$/.test(cleaned);
}

/**
 * Returns today's YYYY-MM-DD string in Asia/Kolkata timezone so Indian event
 * dates match the user's local calendar accurately.
 */
export function getTodayISTDateString(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

export const bookingSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  phone: z
    .string()
    .trim()
    .min(10, "Please enter a valid 10-digit mobile or WhatsApp number.")
    .max(20, "Phone number is too long.")
    .refine(isValidPhoneNumber, {
      message:
        "Enter a valid Indian 10-digit mobile number (e.g., 9960437673) or international number with country code.",
    }),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Enter an email address in the format name@example.com.")
    .max(160, "Email address is too long."),
  eventType: z.enum(EVENT_TYPES, {
    errorMap: () => ({ message: "Please select an event type." }),
  }),
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid event date.")
    .refine((dateStr) => dateStr >= getTodayISTDateString(), {
      message: "Please choose today or an upcoming future date.",
    }),
  venueCity: z
    .string()
    .trim()
    .min(2, "Please enter the event city or venue.")
    .max(160, "Venue or city name is too long."),
  guestCount: z
    .union([z.enum(GUEST_COUNTS), z.literal("")])
    .optional()
    .transform((val) => (val === "" ? undefined : val)),
  details: z
    .string()
    .trim()
    .min(10, "Please share a few details about your event (at least 10 characters).")
    .max(2000, "Event details must be under 2,000 characters."),
  // Honeypot field: must remain empty for genuine submissions
  website: z.string().optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const bookingUpdateSchema = z.object({
  status: z.enum(BOOKING_STATUSES).optional(),
  adminNotes: z.string().max(1500, "Notes must be under 1,500 characters.").optional(),
});

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Please enter the admin password."),
});
