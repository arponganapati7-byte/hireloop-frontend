
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getAuthJWT } from "@/lib/auth/client";

type DashboardRole = "job-seeker" | "employer";

type DashboardGuardProps = {
  expectedRole: DashboardRole;
  children: ReactNode;
};

type GuardStatus =
  | "checking"
  | "ready"
  | "incomplete"
  | "error";

type AuthMeResponse = {
  code?: string;
  role?: string;
};

export default function DashboardGuard({
  expectedRole,
  children,
}: DashboardGuardProps) {
  const router = useRouter();

  const [status, setStatus] = useState<GuardStatus>("checking");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function verifyAccess() {
      try {
        // Wait for Neon Auth before updating React state.
        const token = await getAuthJWT();

        if (controller.signal.aborted) {
          return;
        }

        // No authenticated session: return to login.
        if (!token) {
          const currentPath =
            window.location.pathname + window.location.search;

          router.replace(
            `/login?role=${expectedRole}&next=${encodeURIComponent(currentPath)}`,
          );

          return;
        }

        const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(
          /\/+$/,
          "",
        );

        if (!apiUrl) {
          setStatus("error");
          return;
        }

        // Verify the authenticated user and their HireLoop profile.
        const response = await fetch(
          `${apiUrl}/api/v1/auth/me`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
            signal: controller.signal,
          },
        );

        if (controller.signal.aborted) {
          return;
        }

        const result =
          (await response.json().catch(() => null)) as
            | AuthMeResponse
            | null;

        // Authenticated account exists, but onboarding is incomplete.
        if (
          response.status === 409 &&
          result?.code === "PROFILE_INCOMPLETE"
        ) {
          setStatus("incomplete");
          return;
        }

        // Session is invalid or expired.
        if (response.status === 401) {
          const currentPath =
            window.location.pathname + window.location.search;

          router.replace(
            `/login?role=${expectedRole}&next=${encodeURIComponent(currentPath)}`,
          );

          return;
        }

        // Backend or unexpected API error.
        if (!response.ok) {
          setStatus("error");
          return;
        }

        // Validate the role returned by the backend.
        if (
          result?.role !== "job-seeker" &&
          result?.role !== "employer"
        ) {
          setStatus("error");
          return;
        }

        // Redirect users to their correct dashboard.
        if (result.role !== expectedRole) {
          router.replace(
            result.role === "employer"
              ? "/dashboard/employer"
              : "/dashboard/job-seeker",
          );

          return;
        }

        // Authentication and role verification succeeded.
        setStatus("ready");
      } catch {
        if (!controller.signal.aborted) {
          setStatus("error");
        }
      }
    }

    void verifyAccess();

    return () => {
      controller.abort();
    };
  }, [expectedRole, router, retryCount]);

  // Loading state.
  if (status === "checking") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#5A3B8C] border-t-[#C9C2E3]" />

          <p className="mt-5 text-sm text-[#C9C2E3]">
            Verifying your HireLoop account...
          </p>
        </div>
      </main>
    );
  }

  // Profile onboarding is incomplete.
  if (status === "incomplete") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 text-white">
        <div className="w-full max-w-md rounded-2xl border border-[#8B7CC7]/25 bg-[#2A1E4D]/40 p-8 text-center">
          <h1 className="text-2xl font-semibold">
            Complete your profile
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#A9A3BD]">
            Your Neon Auth account exists, but your HireLoop
            profile has not been completed. Dashboard access
            is unavailable until profile setup is finished.
          </p>

          <p className="mt-3 text-xs text-[#8B7CC7]">
            You do not need to register another account.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Return to homepage
          </Link>
        </div>
      </main>
    );
  }

  // Verification failed.
  if (status === "error") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 text-white">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#2A1E4D]/30 p-8 text-center">
          <h1 className="text-xl font-semibold">
            Unable to verify your account
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#A9A3BD]">
            We could not verify your account with the HireLoop
            backend. Check your connection and try again.
          </p>

          <button
            type="button"
            onClick={() => {
              setStatus("checking");
              setRetryCount((count) => count + 1);
            }}
            className="mt-6 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  // Only render protected dashboard content after verification.
  return <>{children}</>;
}
