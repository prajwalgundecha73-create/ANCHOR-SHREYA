"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import {
  BOOKING_STATUSES,
  EVENT_TYPES,
  type BookingStatus,
} from "@/lib/validation";
import {
  buildOwnerToClientWhatsAppUrl,
  formatEventDate,
  formatTimestampIST,
  toTelHref,
} from "@/lib/booking-utils";
import { SITE_CONFIG } from "@/data/site";
    
export interface AdminBookingRecord {
  id: string;
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  venueCity: string;
  guestCount: string | null;
  details: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface Counts {
  total: number;
  newCount: number;
  confirmedCount: number;
}

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialBookings: AdminBookingRecord[];
  initialCounts: Counts;
}

const STATUS_BADGE_STYLES: Record<BookingStatus, string> = {
  NEW: "border-[#C5A059] bg-[#FAF8F5] text-[#A6813B]",
  CONTACTED: "border-[#2563EB]/30 bg-[#EFF6FF] text-[#1D4ED8]",
  CONFIRMED: "border-[#15803D]/30 bg-[#ECFDF5] text-[#15803D]",
  COMPLETED: "border-[#57534E]/30 bg-[#F3EFE8] text-[#1C1917]",
  CANCELLED: "border-[#B42318]/30 bg-[#FEF3F2] text-[#B42318]",
};

export function AdminDashboardClient({
  initialAuthenticated,
  initialBookings,
  initialCounts,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [bookings, setBookings] = useState<AdminBookingRecord[]>(initialBookings);
  const [counts, setCounts] = useState<Counts>(initialCounts);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [eventTypeFilter, setEventTypeFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [dashboardError, setDashboardError] = useState<string | null>(null);

  const fetchBookings = useCallback(
    async (opts?: { status?: string; eventType?: string; q?: string }) => {
      setLoadingBookings(true);
      setDashboardError(null);
      try {
        const params = new URLSearchParams();
        const st = opts?.status ?? statusFilter;
        const et = opts?.eventType ?? eventTypeFilter;
        const q = opts?.q ?? searchQuery;

        if (st && st !== "ALL") params.set("status", st);
        if (et && et !== "ALL") params.set("eventType", et);
        if (q.trim()) params.set("q", q.trim());

        const res = await fetch(`/api/bookings?${params.toString()}`, {
          cache: "no-store",
        });

        if (res.status === 401) {
          setAuthenticated(false);
          return;
        }

        if (!res.ok) {
          throw new Error("Could not load bookings.");
        }

        const data = await res.json();
        setBookings(data.bookings ?? []);
        if (data.counts) {
          setCounts(data.counts);
        }
      } catch (err) {
        setDashboardError(
          err instanceof Error ? err.message : "Failed to refresh bookings."
        );
      } finally {
        setLoadingBookings(false);
      }
    },
    [statusFilter, eventTypeFilter, searchQuery]
  );

  useEffect(() => {
    if (!authenticated) return;
    const timer = setTimeout(() => {
      fetchBookings();
    }, 220);
    return () => clearTimeout(timer);
  }, [authenticated, statusFilter, eventTypeFilter, searchQuery, fetchBookings]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loggingIn) return;
    setLoginError(null);
    setLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setLoginError(data?.error || "Unable to sign in.");
        return;
      }

      setPassword("");
      setAuthenticated(true);
      await fetchBookings({ status: "ALL", eventType: "ALL", q: "" });
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setBookings([]);
  };

  const handleStatusChange = async (id: string, nextStatus: BookingStatus) => {
    setUpdatingId(id);
    setDashboardError(null);

    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }

      if (!res.ok) {
        throw new Error("Could not update booking status.");
      }

      await fetchBookings();
    } catch (err) {
      setDashboardError(
        err instanceof Error ? err.message : "Status update failed."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (!authenticated) {
    return (
      <div className="hero-ambient-glow flex min-h-screen flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#66584D] transition hover:text-[#C86425]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="luxury-card rounded-3xl border-t-4 border-t-[#DF7E38] p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F2C96B]/60 bg-[#FFF4D1] text-[#C86425]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold tracking-[0.22em] text-[#C86425] uppercase">
                  Private Owner Portal
                </p>
                <h1 className="font-serif text-2xl font-semibold text-[#231B15]">
                  {SITE_CONFIG.brandHandle}
                </h1>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
              Sign in with your owner password to review event inquiries, update booking
              statuses, and message clients directly on WhatsApp.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-5">
              {loginError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
                >
                  {loginError}
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="admin-password"
                  className="text-sm font-semibold text-[#1C1917]"
                >
                  Owner Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your admin password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="luxury-input pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-pressed={showPassword}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2 inline-flex min-h-[40px] min-w-[40px] -translate-y-1/2 items-center justify-center rounded-lg text-[#57534E] transition hover:text-[#1C1917]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="btn-sunlit-gold inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-75"
              >
                {loggingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Sign In to Dashboard</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFBF4] text-[#231B15]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E8BE5A]/35 bg-[#FFFBF4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C5A059]/35 bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#F3EFE8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Site</span>
            </Link>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#A6813B] uppercase">
                Owner Booking Console
              </p>
              <h1 className="font-serif text-xl font-semibold text-[#1C1917] sm:text-2xl">
                {SITE_CONFIG.name} ({SITE_CONFIG.brandHandle})
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fetchBookings()}
              disabled={loadingBookings}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C5A059]/35 bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#F3EFE8]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#A6813B] ${
                  loadingBookings ? "animate-spin" : ""
                }`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#A6813B]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        {/* Summary Counters */}
        <section aria-label="Booking summary" className="grid gap-4 sm:grid-cols-3">
          <div className="luxury-card rounded-2xl p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#57534E] uppercase">
              Total Inquiries
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-[#1C1917]">
              {counts.total}
            </p>
          </div>

          <div className="luxury-ivory-card rounded-2xl p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#A6813B] uppercase">
              New Inquiries
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-[#1C1917]">
              {counts.newCount}
            </p>
          </div>

          <div className="luxury-card rounded-2xl p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#15803D] uppercase">
              Confirmed Events
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold text-[#1C1917]">
              {counts.confirmedCount}
            </p>
          </div>
        </section>

        {/* Search & Filter Controls */}
        <section
          aria-label="Filter inquiries"
          className="luxury-card mt-6 rounded-2xl p-4 sm:p-5"
        >
          <search>
            <div className="grid gap-3.5 md:grid-cols-12">
              <div className="relative md:col-span-6">
                <label htmlFor="admin-search" className="visually-hidden">
                  Search bookings by name, reference ID, phone, email, or city
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                  aria-hidden="true"
                />
                <input
                  id="admin-search"
                  type="search"
                  placeholder="Search by client name, Ref ID (AS-...), phone, or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="luxury-input pl-10"
                />
              </div>

              <div className="md:col-span-3">
                <label htmlFor="admin-status-filter" className="visually-hidden">
                  Filter by booking status
                </label>
                <select
                  id="admin-status-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="luxury-input"
                >
                  <option value="ALL">All Statuses</option>
                  {BOOKING_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <label htmlFor="admin-type-filter" className="visually-hidden">
                  Filter by event type
                </label>
                <select
                  id="admin-type-filter"
                  value={eventTypeFilter}
                  onChange={(e) => setEventTypeFilter(e.target.value)}
                  className="luxury-input"
                >
                  <option value="ALL">All Event Types</option>
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </search>
        </section>

        {dashboardError && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-sm text-[#B42318]"
          >
            {dashboardError}
          </div>
        )}

        {/* Bookings List */}
        <section aria-label="Booking inquiries" className="mt-6 space-y-4">
          {bookings.length === 0 ? (
            <div className="luxury-card rounded-2xl p-10 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-[#C5A059]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-2xl font-medium text-[#1C1917]">
                No matching inquiries yet
              </h2>
              <p className="mt-1.5 text-sm text-[#57534E]">
                New inquiries submitted on the portfolio page will appear here immediately.
              </p>
            </div>
          ) : (
            bookings.map((booking) => {
              const badgeStyle =
                STATUS_BADGE_STYLES[booking.status as BookingStatus] ||
                STATUS_BADGE_STYLES.NEW;
              const whatsappUrl = buildOwnerToClientWhatsAppUrl({
                referenceId: booking.referenceId,
                fullName: booking.fullName,
                phone: booking.phone,
                eventType: booking.eventType,
                eventDate: booking.eventDate,
              });
              const telHref = toTelHref(booking.phone);

              return (
                <article
                  key={booking.id}
                  className="luxury-card rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-4 border-b border-[#C5A059]/20 pb-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full bg-[#F3EFE8] px-3 py-1 text-xs font-bold tracking-wider text-[#1C1917]">
                          {booking.referenceId}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-bold tracking-wider uppercase ${badgeStyle}`}
                        >
                          {booking.status}
                        </span>
                        <span className="text-xs text-[#57534E]">
                          Submitted {formatTimestampIST(booking.createdAt)} IST
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917]">
                        {booking.fullName}
                      </h2>
                    </div>

                    {/* One-Tap Owner Actions */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C5A059] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#A6813B]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp Client</span>
                      </a>

                      <a
                        href={telHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1C1917] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#A6813B]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call</span>
                      </a>

                      <a
                        href={`mailto:${booking.email}?subject=${encodeURIComponent(
                          `Re: Your ${booking.eventType} Inquiry [${booking.referenceId}] — Anchor Shreyaa`
                        )}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C5A059]/40 bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#F3EFE8]"
                      >
                        <Mail className="h-4 w-4 text-[#A6813B]" aria-hidden="true" />
                        <span>Email</span>
                      </a>
                    </div>
                  </div>

                  {/* Metadata Grid */}
                  <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-2.5">
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#A6813B]" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#57534E]">Event Type</p>
                        <p className="font-semibold text-[#1C1917]">{booking.eventType}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#A6813B]" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#57534E]">Event Date</p>
                        <p className="font-semibold text-[#1C1917]">
                          {formatEventDate(booking.eventDate)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A6813B]" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#57534E]">Venue / City</p>
                        <p className="font-semibold text-[#1C1917]">{booking.venueCity}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#A6813B]" aria-hidden="true" />
                      <div>
                        <p className="text-xs text-[#57534E]">Guest Count &amp; Contact</p>
                        <p className="font-semibold text-[#1C1917]">
                          {booking.guestCount || "Not specified"} &bull; {booking.phone}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Requirements */}
                  <div className="mt-4 rounded-xl border border-[#C5A059]/20 bg-[#FAF8F5] p-4">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A6813B] uppercase">
                      Event Requirements
                    </p>
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-[#1C1917]">
                      {booking.details}
                    </p>
                  </div>

                  {/* One-Click Status Controls */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs font-semibold tracking-wider text-[#57534E] uppercase">
                      Quick Status Update:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {BOOKING_STATUSES.map((statusOption) => {
                        const isActive = booking.status === statusOption;
                        return (
                          <button
                            key={statusOption}
                            type="button"
                            disabled={updatingId === booking.id || isActive}
                            onClick={() => handleStatusChange(booking.id, statusOption)}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                              isActive
                                ? "border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]"
                                : "border-[#C5A059]/35 bg-white text-[#1C1917] hover:border-[#A6813B] hover:bg-[#F3EFE8]"
                            } disabled:cursor-default`}
                          >
                            {isActive && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#C5A059]" aria-hidden="true" />
                            )}
                            <span>{statusOption}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </main>
    </div>
  );
}
