import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { generateBookingReferenceId } from "@/lib/booking-utils";
import { dispatchBookingNotifications } from "@/lib/email";
import { isAdminAuthenticated } from "@/lib/auth";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`booking:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "You have submitted several inquiries recently. Please wait a few minutes or message Anchor Shreyaa directly on WhatsApp (+91 9960437673).",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSeconds) },
        }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Silent honeypot rejection for automated spam bots
    if (
      rawBody &&
      typeof rawBody === "object" &&
      "website" in rawBody &&
      typeof (rawBody as { website?: unknown }).website === "string" &&
      (rawBody as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json(
        {
          booking: {
            referenceId: generateBookingReferenceId(),
            status: "NEW",
          },
          message: "Inquiry received.",
        },
        { status: 201 }
      );
    }

    const parsed = bookingSchema.safeParse(rawBody);
    if (!parsed.success) {
      const flat = parsed.error.flatten();
      return NextResponse.json(
        {
          error: "Please review the highlighted fields below.",
          fieldErrors: flat.fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    let referenceId = generateBookingReferenceId();
    for (let attempt = 0; attempt < 5; attempt++) {
      const existing = await prisma.booking.findUnique({
        where: { referenceId },
        select: { id: true },
      });
      if (!existing) break;
      referenceId = generateBookingReferenceId();
    }

    const created = await prisma.booking.create({
      data: {
        referenceId,
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        eventType: data.eventType,
        eventDate: data.eventDate,
        venueCity: data.venueCity,
        guestCount: data.guestCount ?? null,
        details: data.details,
        status: "NEW",
      },
    });

    // Dispatch emails gracefully without failing the booking if SMTP isn't configured yet
    let emailStatus: { ownerNotified: boolean; clientNotified: boolean; skipped: boolean } = {
      ownerNotified: false,
      clientNotified: false,
      skipped: true,
    };

    try {
      const mailResult = await dispatchBookingNotifications({
        referenceId: created.referenceId,
        fullName: created.fullName,
        phone: created.phone,
        email: created.email,
        eventType: created.eventType,
        eventDate: created.eventDate,
        venueCity: created.venueCity,
        guestCount: created.guestCount,
        details: created.details,
        createdAt: created.createdAt,
      });

      emailStatus = {
        ownerNotified: mailResult.ownerNotification.sent,
        clientNotified: mailResult.clientConfirmation.sent,
        skipped: Boolean(mailResult.ownerNotification.skipped),
      };
    } catch (emailErr) {
      console.error("[bookings:POST] Email dispatch error:", emailErr);
    }

    return NextResponse.json(
      {
        booking: {
          id: created.id,
          referenceId: created.referenceId,
          fullName: created.fullName,
          phone: created.phone,
          email: created.email,
          eventType: created.eventType,
          eventDate: created.eventDate,
          venueCity: created.venueCity,
          guestCount: created.guestCount,
          details: created.details,
          status: created.status,
          createdAt: created.createdAt.toISOString(),
        },
        emailStatus,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[bookings:POST] Unexpected error:", error);
    return NextResponse.json(
      {
        error:
          "We could not save your inquiry right now. Please try again or reach out directly on WhatsApp (+91 9960437673).",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status")?.trim();
    const eventType = searchParams.get("eventType")?.trim();
    const query = searchParams.get("q")?.trim();

    const where: Record<string, unknown> = {};
    if (status && status !== "ALL") {
      where.status = status;
    }
    if (eventType && eventType !== "ALL") {
      where.eventType = eventType;
    }
    if (query) {
      where.OR = [
        { referenceId: { contains: query } },
        { fullName: { contains: query } },
        { phone: { contains: query } },
        { email: { contains: query } },
        { venueCity: { contains: query } },
      ];
    }

    const [bookings, total, newCount, confirmedCount] = await Promise.all([
      prisma.booking.findMany({
        where,
        orderBy: { createdAt: "desc" },
      }),
      prisma.booking.count(),
      prisma.booking.count({ where: { status: "NEW" } }),
      prisma.booking.count({ where: { status: "CONFIRMED" } }),
    ]);

    return NextResponse.json({
      bookings,
      counts: {
        total,
        newCount,
        confirmedCount,
      },
    });
  } catch (error) {
    console.error("[bookings:GET] Error fetching bookings:", error);
    return NextResponse.json(
      { error: "Failed to load bookings." },
      { status: 500 }
    );
  }
}
