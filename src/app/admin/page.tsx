import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  AdminDashboardClient,
  type AdminBookingRecord,
} from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Dashboard | Anchor Shreyaa",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return (
      <AdminDashboardClient
        initialAuthenticated={false}
        initialBookings={[]}
        initialCounts={{ total: 0, newCount: 0, confirmedCount: 0 }}
      />
    );
  }

  const [rows, total, newCount, confirmedCount] = await Promise.all([
    prisma.booking.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "NEW" } }),
    prisma.booking.count({ where: { status: "CONFIRMED" } }),
  ]);

  const initialBookings: AdminBookingRecord[] = rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }));

  return (
    <AdminDashboardClient
      initialAuthenticated={true}
      initialBookings={initialBookings}
      initialCounts={{ total, newCount, confirmedCount }}
    />
  );
}
