"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { authClient, getAuthJWT } from "@/lib/auth/client";
import { DashboardAuthProvider } from "@/components/dashboard/DashboardAuthContext";
import type {
  AuthErrorResponse,
  AuthMeResponse,
  AuthMeUser,
  UserRole,
} from "@/types/api/auth";

type DashboardGuardProps = {
  expectedRole: UserRole;
  children: ReactNode;
};

type GuardStatus =
  | "checking"
  | "ready"
  | "incomplete"
  | "conflict"
  | "error";

const DEFAULT_ERROR_MESSAGE =
  "We could not verify your account with the HireLoop backend. Please check your connection and try again.";

export default function DashboardGuard({
  expectedRole,
  children,
}: DashboardGuardProps) {
  const router = useRouter();

  const [status, setStatus] = useState<GuardStatus>("checking");
  const [user, setUser] = useState<AuthMeUser | null>(null);
  const [errorMessage, setErrorMessage] = useState(DEFAULT_ERROR_MESSAGE);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    function redirectToLogin() {
      const currentPath =
        window.location.pathname + window.location.search;

      router.replace(
        `/login?role=${expectedRole}&next=${encodeURIComponent(currentPath)}`,
      );
    }

    async function verifyAccess() {
      try {
        const token = await getAuthJWT();

        if (controller.signal.aborted) {
          return;
        }

        if (!token) {
          redirectToLogin();
          return;
        }

        const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(
          /\/+$/,
          "",
        );

        if (!apiUrl) {
          setErrorMessage(
            "The HireLoop backend API URL is not configured. Please try again later or contact support.",
          );
          setStatus("error");
          return;
        }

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

        if (response.status === 401) {
          redirectToLogin();
          return;
        }

        const result = (await response.json().catch(() => null)) as
          | (Partial<AuthMeResponse> & AuthErrorResponse)
          | null;

        if (controller.signal.aborted) {
          return;
        }

        if (
          response.status === 409 &&
          result?.code === "PROFILE_INCOMPLETE"
        ) {
          setStatus("incomplete");
          return;
        }

        if (result?.code === "PROFILE_ROLE_CONFLICT") {
          setStatus("conflict");
          return;
        }

        if (!response.ok || result?.authenticated !== true) {
          setErrorMessage(
            response.status >= 500
              ? "The HireLoop backend encountered an unexpected error while verifying your account. Please try again in a moment."
              : "Your account could not be verified with the HireLoop backend. Please try again or sign in again.",
          );
          setStatus("error");
          return;
        }

        const verifiedUser = result.user;

        if (
          !verifiedUser?.id ||
          !verifiedUser.profile ||
          (verifiedUser.role !== "job-seeker" &&
            verifiedUser.role !== "employer")
        ) {
          setErrorMessage(
            "The backend returned an unexpected account profile format. Please try again later or contact support.",
          );
          setStatus("error");
          return;
        }

        if (verifiedUser.role !== expectedRole) {
          router.replace(
            verifiedUser.role === "employer"
              ? "/dashboard/employer"
              : "/dashboard/job-seeker",
          );
          return;
        }

        setUser(verifiedUser);
        setStatus("ready");
      } catch {
        if (!controller.signal.aborted) {
          setErrorMessage(DEFAULT_ERROR_MESSAGE);
          setStatus("error");
        }
      }
    }

    void verifyAccess();

    return () => {
      controller.abort();
    };
  }, [expectedRole, router, retryCount]);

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

      router.replace(`/login?role=${expectedRole}`);
      router.refresh();
    } catch {
      setSignOutError(
        "Unable to sign out right now. Please try again.",
      );
    } finally {
      setIsSigningOut(false);
    }
  }

  if (status === "checking") {
    return (
      <main
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 text-white"
      >
        <div className="text-center">
          <div
            aria-hidden="true"
            className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#5A3B8C] border-t-[#C9C2E3]"
          />

          <p className="mt-5 text-sm font-medium text-[#C9C2E3]">
            Verifying your HireLoop account...
          </p>

          <p className="mt-2 text-xs text-[#77718D]">
            Checking your session before loading your workspace.
          </p>
        </div>
      </main>
    );
  }

  if (status === "incomplete") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 text-white">
        <div className="w-full max-w-md rounded-2xl border border-[#8B7CC7]/25 bg-[#2A1E4D]/40 p-8 text-center">
          <h1 className="text-2xl font-semibold">
            Complete your profile
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#A9A3BD]">
            Your Neon Auth account is signed in, but your HireLoop
            profile has not been completed yet. Dashboard access is
            unavailable until profile setup is finished.
          </p>

          <p className="mt-3 text-xs text-[#8B7CC7]">
            You do not need to register another account.
          </p>

          {signOutError && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300"
            >
              {signOutError}
            </p>
          )}

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Return to homepage
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.08] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut size={16} />
              {isSigningOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (status === "conflict") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 text-white">
        <div
          role="alert"
          className="w-full max-w-md rounded-2xl border border-red-400/20 bg-[#2A1E4D]/35 p-8 text-center"
        >
          <h1 className="text-xl font-semibold">
            Account profile conflict
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#A9A3BD]">
            Your account has conflicting HireLoop profile data.
            Please contact support so we can resolve your account
            before you continue.
          </p>

          {signOutError && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300"
            >
              {signOutError}
            </p>
          )}

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.08] hover:text-white"
            >
              Return to homepage
            </Link>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut size={16} />
              {isSigningOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (status === "error" || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 text-white">
        <div
          role="alert"
          className="w-full max-w-md rounded-2xl border border-white/10 bg-[#2A1E4D]/30 p-8 text-center"
        >
          <h1 className="text-xl font-semibold">
            Unable to verify your account
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#A9A3BD]">
            {errorMessage}
          </p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setErrorMessage(DEFAULT_ERROR_MESSAGE);
                setStatus("checking");
                setRetryCount((count) => count + 1);
              }}
              className="rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Try again
            </button>

            <Link
              href={`/login?role=${expectedRole}`}
              className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.08] hover:text-white"
            >
              Go to sign in
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <DashboardAuthProvider user={user}>
      {children}
    </DashboardAuthProvider>
  );
}
