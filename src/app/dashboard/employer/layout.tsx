import type { ReactNode } from "react";
import DashboardGuard from "@/components/dashboard/DashboardGuard";
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function EmployerLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <DashboardGuard expectedRole="employer">
      <DashboardShell role="employer">
        {children}
      </DashboardShell>
    </DashboardGuard>
  );
}