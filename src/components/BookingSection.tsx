"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import {
  bookingSchema,
  EVENT_TYPES,
  GUEST_COUNTS,
  getTodayISTDateString,
  type EventType,
} from "@/lib/validation";
import {
  buildClientToOwnerWhatsAppUrl,
  formatEventDate,
} from "@/lib/booking-utils";

interface BookingSectionProps {
  selectedEventType: EventType;
  onEventTypeChange: (eventType: EventType) => void;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: EventType;
  eventDate: string;
  venueCity: string;
  guestCount: string;
  details: string;
  website: string; // honeypot
}

type FieldKey = Exclude<keyof FormState, "website">;

interface ConfirmedBooking {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  venueCity: string;
  guestCount?: string | null;
  details: string;
}

export function BookingSection({
  selectedEventType,
  onEventTypeChange,
}: BookingSectionProps) {
  const formHeadingId = useId();
  const minDate = useMemo(() => getTodayISTDateString(), []);

  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    eventType: selectedEventType,
    eventDate: "",
    venueCity: "",
    guestCount: "",
    details: "",
    website: "",
  });

  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const fieldRefs = useRef<Partial<Record<FieldKey, HTMLElement | null>>>({});

  useEffect(() => {
    setForm((prev) => ({ ...prev, eventType: selectedEventType }));
    if (confirmed) {
      setConfirmed(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEventType]);

  const validateSingleField = (
    name: FieldKey,
    nextForm: FormState
  ): string | undefined => {
    const result = bookingSchema.safeParse(nextForm);
    if (result.success) return undefined;
    const errors = result.error.flatten().fieldErrors;
    const messages = errors[name];
    return messages?.[0];
  };

  const handleFieldChange = (name: FieldKey, value: string) => {
    const nextForm: FormState = {
      ...form,
      [name]: value,
    };
    setForm(nextForm);

    if (name === "eventType") {
      onEventTypeChange(value as EventType);
    }

    if (fieldErrors[name]) {
      const err = validateSingleField(name, nextForm);
      setFieldErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleFieldBlur = (name: FieldKey) => {
    if (!form[name] && !touched[name]) return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateSingleField(name, form);
    setFieldErrors((prev) => ({ ...prev, [name]: err }));
    if (err) {
      setLiveAnnouncement(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const parsed = bookingSchema.safeParse(form);

    if (!parsed.success) {
      const flat = parsed.error.flatten().fieldErrors;
      const nextErrors: Partial<Record<FieldKey, string>> = {};
      const nextTouched: Partial<Record<FieldKey, boolean>> = {};
      const orderedKeys: FieldKey[] = [
        "fullName",
        "phone",
        "email",
        "eventType",
        "eventDate",
        "venueCity",
        "guestCount",
        "details",
      ];

      let firstInvalidKey: FieldKey | null = null;
      for (const key of orderedKeys) {
        const msg = flat[key]?.[0];
        if (msg) {
          nextErrors[key] = msg;
          nextTouched[key] = true;
          if (!firstInvalidKey) firstInvalidKey = key;
        }
      }

      setFieldErrors(nextErrors);
      setTouched((prev) => ({ ...prev, ...nextTouched }));

      if (firstInvalidKey) {
        const firstEl = fieldRefs.current[firstInvalidKey];
        firstEl?.focus();
        setLiveAnnouncement(
          `Please check your details: ${nextErrors[firstInvalidKey]}`
        );
      }
      return;
    }

    setIsSubmitting(true);
    setLiveAnnouncement("Submitting your booking inquiry...");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload?.fieldErrors) {
          const nextErrors: Partial<Record<FieldKey, string>> = {};
          for (const [k, msgs] of Object.entries(payload.fieldErrors)) {
            if (Array.isArray(msgs) && msgs[0]) {
              nextErrors[k as FieldKey] = msgs[0];
            }
          }
          setFieldErrors(nextErrors);
        }
        const errMsg =
          payload?.error ||
          "Something went wrong while saving your inquiry. Please try again.";
        setSubmitError(errMsg);
        setLiveAnnouncement(errMsg);
        return;
      }

      const saved = payload.booking as ConfirmedBooking;
      setConfirmed(saved);
      setLiveAnnouncement(
        `Booking inquiry confirmed with reference ${saved.referenceId}.`
      );
      setForm({
        fullName: "",
        phone: "",
        email: "",
        eventType: selectedEventType,
        eventDate: "",
        venueCity: "",
        guestCount: "",
        details: "",
        website: "",
      });
      setFieldErrors({});
      setTouched({});
    } catch {
      const networkErr =
        "Unable to connect right now. Please check your connection or message Shreya directly on WhatsApp.";
      setSubmitError(networkErr);
      setLiveAnnouncement(networkErr);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappSummaryUrl = confirmed
    ? buildClientToOwnerWhatsAppUrl({
        referenceId: confirmed.referenceId,
        fullName: confirmed.fullName,
        eventType: confirmed.eventType,
        eventDate: confirmed.eventDate,
        venueCity: confirmed.venueCity,
        guestCount: confirmed.guestCount,
        details: confirmed.details,
      })
    : SITE_CONFIG.whatsappHref;

  return (
    <section id="book" className="bg-[#FFFBF4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Editorial Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-bold tracking-[0.24em] text-[#B57A14] uppercase sm:text-xs">
              Reserve Your Date
            </p>
            <h2
              id={formHeadingId}
              className="mt-3 font-serif font-medium tracking-tight text-[#231B15]"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.1rem)", lineHeight: 1.12 }}
            >
              Let&rsquo;s Craft an{" "}
              <span className="italic text-[#DF7E38]">Unforgettable</span> Event
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#66584D]">
              Share your event date, occasion, and vision below. You will receive an instant
              booking reference ID along with a confirmation email, and Shreya personally responds
              with availability and bespoke hosting ideas.
            </p>

            {/* Sunlit Light-Yellow & Apricot Concierge Contact Card */}
            <div className="mt-8 space-y-4 rounded-3xl border border-[#F2C96B]/65 bg-gradient-to-br from-[#FFF4D6] via-[#FFE8D1] to-[#FFF7DF] p-6 shadow-[0_18px_40px_-22px_rgba(217,132,46,0.32)] sm:p-7">
              <p className="text-xs font-bold tracking-[0.22em] text-[#B5541A] uppercase">
                Direct Booking Concierge
              </p>

              <div className="space-y-3.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex min-h-[48px] items-center gap-3.5 rounded-2xl border border-[#E8BE5A]/45 bg-white/90 px-4 py-3 text-sm font-medium text-[#231B15] transition hover:bg-white hover:shadow-sm"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DF7E38] to-[#D49D2E] text-white">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#B57A14] uppercase">
                      Call / WhatsApp
                    </p>
                    <p className="font-semibold text-[#231B15]">{SITE_CONFIG.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.emailHref}
                  className="flex min-h-[48px] items-center gap-3.5 rounded-2xl border border-[#E8BE5A]/45 bg-white/90 px-4 py-3 text-sm font-medium text-[#231B15] transition hover:bg-white hover:shadow-sm"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DF7E38] to-[#D49D2E] text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-[#B57A14] uppercase">
                      Email
                    </p>
                    <p className="truncate font-semibold text-[#231B15]">{SITE_CONFIG.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-[#E8BE5A]/45 bg-white/90 px-4 py-3 text-sm">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#DF7E38] to-[#D49D2E] text-white">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#B57A14] uppercase">
                      Base Location
                    </p>
                    <p className="font-semibold text-[#231B15]">{SITE_CONFIG.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form / Confirmation Card Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            {/* Single centralized polite live region */}
            <div aria-live="polite" className="visually-hidden">
              {liveAnnouncement}
            </div>

            {confirmed ? (
              <div className="luxury-card rounded-3xl border-t-4 border-t-[#3F8262] p-6 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF6EE] text-[#2F7556]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.2em] text-[#2F7556] uppercase">
                      Inquiry Received
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-[#231B15] sm:text-3xl">
                      Thank You, {confirmed.fullName.split(" ")[0]}!
                    </h3>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-[#F2C96B]/60 bg-gradient-to-br from-[#FFF9E8] to-[#FFF2E0] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8BE5A]/35 pb-4">
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.2em] text-[#C86425] uppercase">
                        Booking Reference ID
                      </p>
                      <p className="mt-1 font-serif text-2xl font-semibold tracking-wider text-[#231B15]">
                        {confirmed.referenceId}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#96CEB0]/70 bg-[#EAF6EE] px-3.5 py-1 text-xs font-bold text-[#2F7556]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      Saved &amp; Logged
                    </span>
                  </div>

                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-[#66584D]">Event Type</dt>
                      <dd className="font-semibold text-[#231B15]">{confirmed.eventType}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#66584D]">Preferred Date</dt>
                      <dd className="font-semibold text-[#231B15]">
                        {formatEventDate(confirmed.eventDate)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#66584D]">Venue / City</dt>
                      <dd className="font-semibold text-[#231B15]">{confirmed.venueCity}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#66584D]">Guest Count</dt>
                      <dd className="font-semibold text-[#231B15]">
                        {confirmed.guestCount || "Not specified"}
                      </dd>
                    </div>
                  </dl>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#66584D]">
                  Want an instant response on WhatsApp? Tap below to send your complete booking
                  summary directly to{" "}
                  <strong className="text-[#231B15]">{SITE_CONFIG.phoneDisplay}</strong>.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-full bg-[#247A57] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1B5F43]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Summary on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#E8BE5A]/70 bg-[#FFF8E6] px-6 py-3 text-sm font-semibold text-[#B5541A] transition hover:bg-[#FFEAD6]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby={formHeadingId}
                className="luxury-card rounded-3xl border-t-4 border-t-[#DF7E38] p-6 sm:p-8 lg:p-10"
              >
                {/* Accessible Honeypot Field */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="booking-website">Leave this field empty</label>
                  <input
                    id="booking-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, website: e.target.value }))
                    }
                  />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="mb-6 flex items-start gap-3 rounded-xl border border-[#B42318]/30 bg-[#FEF3F2] p-4 text-sm text-[#B42318]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label
                      htmlFor="booking-fullName"
                      className="text-sm font-semibold text-[#231B15]"
                    >
                      Full Name <span className="text-[#DF7E38]" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={(el) => {
                        fieldRefs.current.fullName = el;
                      }}
                      id="booking-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      placeholder="e.g., Aarav Kulkarni"
                      value={form.fullName}
                      onChange={(e) => handleFieldChange("fullName", e.target.value)}
                      onBlur={() => handleFieldBlur("fullName")}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={
                        fieldErrors.fullName ? "err-fullName" : undefined
                      }
                      className={`luxury-input ${
                        fieldErrors.fullName ? "user-invalid-fallback" : ""
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p
                        id="err-fullName"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone / WhatsApp */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-phone"
                      className="text-sm font-semibold text-[#231B15]"
                    >
                      Phone / WhatsApp Number{" "}
                      <span className="text-[#DF7E38]" aria-hidden="true">*</span>
                    </label>
                    <span id="hint-phone" className="text-xs text-[#66584D]">
                      10-digit Indian mobile or +country code
                    </span>
                    <input
                      ref={(el) => {
                        fieldRefs.current.phone = el;
                      }}
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      enterKeyHint="next"
                      placeholder="+91 98XXXXXXXX"
                      value={form.phone}
                      onChange={(e) => handleFieldChange("phone", e.target.value)}
                      onBlur={() => handleFieldBlur("phone")}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={
                        fieldErrors.phone ? "hint-phone err-phone" : "hint-phone"
                      }
                      className={`luxury-input ${
                        fieldErrors.phone ? "user-invalid-fallback" : ""
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p
                        id="err-phone"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-email"
                      className="text-sm font-semibold text-[#231B15]"
                    >
                      Email Address{" "}
                      <span className="text-[#DF7E38]" aria-hidden="true">*</span>
                    </label>
                    <span id="hint-email" className="text-xs text-[#66584D]">
                      For your booking confirmation
                    </span>
                    <input
                      ref={(el) => {
                        fieldRefs.current.email = el;
                      }}
                      id="booking-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      onBlur={() => handleFieldBlur("email")}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "hint-email err-email" : "hint-email"
                      }
                      className={`luxury-input ${
                        fieldErrors.email ? "user-invalid-fallback" : ""
                      }`}
                    />
                    {fieldErrors.email && (
                      <p
                        id="err-email"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Event Type */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-eventType"
                      className="text-sm font-semibold text-[#231B15]"
                    >
                      Event Type <span className="text-[#DF7E38]" aria-hidden="true">*</span>
                    </label>
                    <select
                      ref={(el) => {
                        fieldRefs.current.eventType = el;
                      }}
                      id="booking-eventType"
                      name="eventType"
                      required
                      value={form.eventType}
                      onChange={(e) => handleFieldChange("eventType", e.target.value)}
                      onBlur={() => handleFieldBlur("eventType")}
                      aria-invalid={Boolean(fieldErrors.eventType)}
                      aria-describedby={
                        fieldErrors.eventType ? "err-eventType" : undefined
                      }
                      className={`luxury-input ${
                        fieldErrors.eventType ? "user-invalid-fallback" : ""
                      }`}
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.eventType && (
                      <p
                        id="err-eventType"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.eventType}</span>
                      </p>
                    )}
                  </div>

                  {/* Event Date */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-eventDate"
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#231B15]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#DF7E38]" aria-hidden="true" />
                      <span>
                        Event Date <span className="text-[#DF7E38]" aria-hidden="true">*</span>
                      </span>
                    </label>
                    <input
                      ref={(el) => {
                        fieldRefs.current.eventDate = el;
                      }}
                      id="booking-eventDate"
                      name="eventDate"
                      type="date"
                      required
                      min={minDate}
                      value={form.eventDate}
                      onChange={(e) => handleFieldChange("eventDate", e.target.value)}
                      onBlur={() => handleFieldBlur("eventDate")}
                      aria-invalid={Boolean(fieldErrors.eventDate)}
                      aria-describedby={
                        fieldErrors.eventDate ? "err-eventDate" : undefined
                      }
                      className={`luxury-input ${
                        fieldErrors.eventDate ? "user-invalid-fallback" : ""
                      }`}
                    />
                    {fieldErrors.eventDate && (
                      <p
                        id="err-eventDate"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.eventDate}</span>
                      </p>
                    )}
                  </div>

                  {/* Event City / Venue */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-venueCity"
                      className="text-sm font-semibold text-[#231B15]"
                    >
                      Event City / Venue{" "}
                      <span className="text-[#DF7E38]" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={(el) => {
                        fieldRefs.current.venueCity = el;
                      }}
                      id="booking-venueCity"
                      name="venueCity"
                      type="text"
                      required
                      enterKeyHint="next"
                      placeholder="Pune / Pimpri-Chinchwad"
                      value={form.venueCity}
                      onChange={(e) => handleFieldChange("venueCity", e.target.value)}
                      onBlur={() => handleFieldBlur("venueCity")}
                      aria-invalid={Boolean(fieldErrors.venueCity)}
                      aria-describedby={
                        fieldErrors.venueCity ? "err-venueCity" : undefined
                      }
                      className={`luxury-input ${
                        fieldErrors.venueCity ? "user-invalid-fallback" : ""
                      }`}
                    />
                    {fieldErrors.venueCity && (
                      <p
                        id="err-venueCity"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.venueCity}</span>
                      </p>
                    )}
                  </div>

                  {/* Estimated Guest Count */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="booking-guestCount"
                      className="text-sm font-semibold text-[#231B15]"
                    >
                      Estimated Guest Count{" "}
                      <span className="font-normal text-[#66584D]">(Optional)</span>
                    </label>
                    <select
                      ref={(el) => {
                        fieldRefs.current.guestCount = el;
                      }}
                      id="booking-guestCount"
                      name="guestCount"
                      value={form.guestCount}
                      onChange={(e) => handleFieldChange("guestCount", e.target.value)}
                      className="luxury-input"
                    >
                      <option value="">Select approximate guest count</option>
                      {GUEST_COUNTS.map((range) => (
                        <option key={range} value={range}>
                          {range} guests
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Event Details / Requirements */}
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label
                      htmlFor="booking-details"
                      className="text-sm font-semibold text-[#231B15]"
                    >
                      Event Details &amp; Requirements{" "}
                      <span className="text-[#DF7E38]" aria-hidden="true">*</span>
                    </label>
                    <span id="hint-details" className="text-xs text-[#66584D]">
                      Share timings, rituals or agenda, language preference, or any special moments
                      you have in mind.
                    </span>
                    <textarea
                      ref={(el) => {
                        fieldRefs.current.details = el;
                      }}
                      id="booking-details"
                      name="details"
                      rows={4}
                      required
                      placeholder="Tell Shreya about your celebration, timings, and hosting expectations..."
                      value={form.details}
                      onChange={(e) => handleFieldChange("details", e.target.value)}
                      onBlur={() => handleFieldBlur("details")}
                      aria-invalid={Boolean(fieldErrors.details)}
                      aria-describedby={
                        fieldErrors.details ? "hint-details err-details" : "hint-details"
                      }
                      className={`luxury-input min-h-[120px] resize-y ${
                        fieldErrors.details ? "user-invalid-fallback" : ""
                      }`}
                    />
                    {fieldErrors.details && (
                      <p
                        id="err-details"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.details}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#66584D]">
                    Instant booking reference ID &amp; email confirmation included.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-sunlit-gold inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide transition-all disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-[#FFF4C2]" aria-hidden="true" />
                        <span>Request Availability &amp; Quote</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
