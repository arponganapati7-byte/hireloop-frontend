"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  FileText,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Search,
  Settings,
  UserRound,
  Users,
} from "lucide-react";
import { authClient } from "@/lib/auth/client";
import { useDashboardUser } from "@/components/dashboard/DashboardAuthContext";
import type { AuthMeUser, UserRole } from "@/types/api/auth";

type DashboardShellProps = {
  role: UserRole;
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

function getInitials(label: string): string {
  const parts = label.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getAccountDisplay(user: AuthMeUser | null, role: UserRole) {
  if (user?.role === "job-seeker") {
    const fullName = [
      user.profile.firstName,
      user.profile.lastName,
    ]
      .filter(Boolean)
      .join(" ")
      .trim();

    const displayName = fullName || "Job Seeker";

    return {
      displayName,
      subtitle: "Job Seeker",
      initials: getInitials(fullName),
    };
  }

  if (user?.role === "employer") {
    const companyName = user.profile.company.name.trim();
    const displayName = companyName || "Employer";

    return {
      displayName,
      subtitle: user.profile.jobTitle?.trim() || "Employer",
      initials: getInitials(companyName),
    };
  }

  return {
    displayName: role === "employer" ? "Employer" : "Job Seeker",
    subtitle: "Signed in",
    initials: "",
  };
}

function isNavItemActive(
  pathname: string,
  href: string,
  dashboardHome: string,
): boolean {
  return (
    pathname === href ||
    (href !== dashboardHome && pathname.startsWith(`${href}/`))
  );
}

export default function DashboardShell({
  role,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useDashboardUser();

  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  const isEmployer = role === "employer";
  const dashboardHome = isEmployer
    ? "/dashboard/employer"
    : "/dashboard/job-seeker";

  const navigation = isEmployer
    ? employerNavigation
    : seekerNavigation;

  const workspaceName = isEmployer
    ? "Employer Workspace"
    : "Job Seeker Workspace";

  const account = getAccountDisplay(user, role);

  async function handleSignOut() {
    if (isSigningOut) return;

    setSignOutError("");
    setIsSigningOut(true);

    try {
      const result = await authClient.signOut();

      if (result?.error) {
        setSignOutError(
          result.error.message ||
            "Unable to sign out right now. Please try again.",
        );
        return;
      }

      router.replace(`/login?role=${role}`);
      router.refresh();
    } catch {
      setSignOutError(
        "Unable to sign out right now. Please try again.",
      );
    } finally {
      setIsSigningOut(false);
    }
  }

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

        <nav
          aria-label="Dashboard navigation"
          className="mt-7 flex-1 space-y-2 px-4"
        >
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = isNavItemActive(
              pathname,
              item.href,
              dashboardHome,
            );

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

        <div className="space-y-1 border-t border-white/[0.07] p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#A9A3BD] transition hover:bg-white/[0.05] hover:text-white"
          >
            <Settings size={18} />
            Back to website
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-[#C9C2E3] transition hover:bg-red-500/10 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={18} />
            {isSigningOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </aside>

      {/* Main workspace */}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-white/[0.07] bg-[#0E0B1D]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {isEmployer
                ? "Employer Dashboard"
                : "Job Seeker Dashboard"}
            </p>

            <p className="mt-1 hidden text-xs text-[#77718D] sm:block">
              Welcome to your HireLoop workspace
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              aria-label="Notifications (coming soon)"
              title="Notifications are coming soon"
              disabled
              className="rounded-xl border border-white/[0.08] p-2.5 text-[#A9A3BD] opacity-60 sm:p-3"
            >
              <Bell size={18} />
            </button>

            {/* Visible account indicator */}
            <div
              aria-label={`Signed in as ${account.displayName} (${account.subtitle})`}
              className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 sm:px-3"
            >
              <div className="hidden min-w-0 text-right sm:block">
                <p className="max-w-[160px] truncate text-xs font-semibold text-white">
                  {account.displayName}
                </p>

                <p className="mt-0.5 flex items-center justify-end gap-1.5 text-[11px] text-[#A99AE2]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                  />
                  <span className="max-w-[130px] truncate">
                    {account.subtitle}
                  </span>
                </p>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#8B7CC7]/30 bg-[#5A3B8C]/25 text-xs font-semibold text-[#C9C2E3]">
                {account.initials ? (
                  account.initials
                ) : isEmployer ? (
                  <Building2 size={18} />
                ) : (
                  <UserRound size={18} />
                )}
              </div>
            </div>

            {/* Mobile/tablet sign out button (desktop button lives in sidebar footer) */}
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              aria-label={isSigningOut ? "Signing out" : "Sign out"}
              title={isSigningOut ? "Signing out..." : "Sign out"}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-xs font-medium text-[#C9C2E3] transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-60 lg:hidden"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">
                {isSigningOut ? "Signing out..." : "Sign out"}
              </span>
            </button>
          </div>
        </header>

        <nav
          aria-label="Dashboard mobile navigation"
          className="flex gap-2 overflow-x-auto border-b border-white/[0.07] px-5 py-3 sm:px-8 lg:hidden"
        >
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = isNavItemActive(
              pathname,
              item.href,
              dashboardHome,
            );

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

        {signOutError && (
          <div className="mx-auto w-full max-w-[1600px] px-5 pt-6 sm:px-8 lg:px-10">
            <p
              role="alert"
              className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300"
            >
              {signOutError}
            </p>
          </div>
        )}

        <main className="mx-auto w-full max-w-[1600px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
