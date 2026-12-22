import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard — LieArkNest Hotel Management",
  description:
    "Hotel and resort management dashboard tracking occupancy, bookings, inquiries, revenue charts, and upcoming events.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
