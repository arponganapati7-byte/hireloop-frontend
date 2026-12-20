
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  Building2,
  FileText,
  LayoutDashboard,
  Search,
  Settings,
  Bookmark,
  Users,
  PlusCircle,
  UserRound,
  Bell,
} from "lucide-react";

type DashboardRole = "job-seeker" | "employer";

type DashboardShellProps = {
  role: DashboardRole;
  children: ReactNode;
};

const seekerNavigation = [
  {
    label: "Overview",
    href: "/dashboard/job-seeker",
    icon: LayoutDashboard,
  },
  {
    label: "Find Jobs",
    href: "/jobs",
    icon: Search,
  },
  {
    label: "My Applications",
    href: "/dashboard/job-seeker/applications",
    icon: FileText,
  },
  {
    label: "Saved Jobs",
    href: "/dashboard/job-seeker/saved-jobs",
    icon: Bookmark,
  },
  {
    label: "My Profile",
    href: "/dashboard/job-seeker/profile",
    icon: UserRound,
  },
];

const employerNavigation = [
  {
    label: "Overview",
    href: "/dashboard/employer",
    icon: LayoutDashboard,
  },
  {
    label: "My Job Posts",
    href: "/dashboard/employer/jobs",
    icon: BriefcaseBusiness,
  },
  {
    label: "Post a Job",
    href: "/dashboard/employer/jobs/new",
    icon: PlusCircle,
  },
  {
    label: "Applicants",
    href: "/dashboard/employer/applicants",
    icon: Users,
  },
  {
    label: "Company Profile",
    href: "/dashboard/employer/company",
    icon: Building2,
  },
];

export default function DashboardShell({
  role,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();

  const isEmployer = role === "employer";

  const navigation = isEmployer
    ? employerNavigation
    : seekerNavigation;

  const workspaceName = isEmployer
    ? "Employer Workspace"
    : "Job Seeker Workspace";

  return (
    <div className="min-h-screen bg-[#0E0B1D] text-white lg:flex">
      {/* Sidebar */}
      <aside className="hidden w-[270px] shrink-0 flex-col border-r border-white/[0.07] bg-[#17112B] lg:flex">
        <Link
          href="/"
          className="flex h-20 items-center gap-3 border-b border-white/[0.07] px-7"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
            <BriefcaseBusiness size={21} />
          </div>

          <span className="text-xl font-bold">
            Hire<span className="text-[#A99AE2]">Loop</span>
          </span>
        </Link>

        <div className="px-5 pt-8">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77718D]">
            Workspace
          </p>

          <p className="mt-2 px-3 text-sm font-medium text-[#C9C2E3]">
            {workspaceName}
          </p>
        </div>

        <nav className="mt-7 flex-1 space-y-2 px-4">
          {navigation.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !==
                (isEmployer
                  ? "/dashboard/employer"
                  : "/dashboard/job-seeker") &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-[#5A3B8C]/30 font-semibold text-white"
                    : "text-[#A9A3BD] hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/[0.07] p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#A9A3BD] transition hover:bg-white/[0.05] hover:text-white"
          >
            <Settings size={18} />
            Back to website
          </Link>
        </div>
      </aside>

      {/* Main workspace */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/[0.07] bg-[#0E0B1D]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Dashboard navigation"
              className="rounded-lg p-2 text-[#C9C2E3] hover:bg-white/[0.06] lg:hidden"
              onClick={() => {
                window.dispatchEvent(
                  new Event("hireloop-dashboard-menu"),
                );
              }}
            >
              
            </button>

            <div>
              <p className="text-sm font-semibold">
                {isEmployer
                  ? "Employer Dashboard"
                  : "Job Seeker Dashboard"}
              </p>

              <p className="mt-1 hidden text-xs text-[#77718D] sm:block">
                Welcome to your HireLoop workspace
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              disabled
              className="rounded-xl border border-white/[0.08] p-3 text-[#A9A3BD] opacity-60"
            >
              <Bell size={18} />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B7CC7]/30 bg-[#5A3B8C]/25 text-[#C9C2E3]">
              {isEmployer ? (
                <Building2 size={19} />
              ) : (
                <UserRound size={19} />
              )}
            </div>
          </div>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b border-white/[0.07] px-5 py-3 lg:hidden sm:px-8">
            {navigation.map((item) => {
                const Icon = item.icon;

                const isActive =
                pathname === item.href ||
                (item.href !==
                    (isEmployer
                    ? "/dashboard/employer"
                    : "/dashboard/job-seeker") &&
                    pathname.startsWith(`${item.href}/`));

                return (
                <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                    isActive
                        ? "bg-[#5A3B8C]/30 text-white"
                        : "text-[#A9A3BD] hover:bg-white/[0.05]"
                    }`}
                >
                    <Icon size={15} />
                    {item.label}
                </Link>
                );
            })}
            </nav>

        <main className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
