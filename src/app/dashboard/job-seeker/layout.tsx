import type { ReactNode } from "react";
import DashboardGuard from "@/components/dashboard/DashboardGuard";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function JobSeekerLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <DashboardGuard expectedRole="job-seeker">
      <DashboardShell role="job-seeker">
        {children}
      </DashboardShell>
    </DashboardGuard>
  );
}