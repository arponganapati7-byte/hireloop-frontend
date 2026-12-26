"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { getAuthJWT } from "@/lib/auth/client";
import { loginHref, registerHref } from "@/lib/auth-redirect";
import type { AuthErrorResponse, AuthMeResponse } from "@/types/api/auth";

type JobApplyActionProps = {
  jobId: string;
};

type ViewerState =
  | "checking"
  | "guest"
  | "job-seeker"
  | "employer"
  | "incomplete"
  | "unavailable";

export default function JobApplyAction({ jobId }: JobApplyActionProps) {
  const [viewer, setViewer] = useState<ViewerState>("checking");

  useEffect(() => {
    const controller = new AbortController();

    async function checkViewerSession() {
      try {
        const token = await getAuthJWT();

        if (controller.signal.aborted) {
          return;
        }

        if (!token) {
          setViewer("guest");
          return;
        }

        const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

        if (!apiUrl) {
          setViewer("unavailable");
          return;
        }

        const response = await fetch(`${apiUrl}/api/v1/auth/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
          signal: controller.signal,
        });

        if (controller.signal.aborted) {
          return;
        }

        if (response.status === 401) {
          setViewer("guest");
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
          setViewer("incomplete");
          return;
        }

        if (!response.ok || result?.authenticated !== true) {
          setViewer("unavailable");
          return;
        }

        if (result.user?.role === "job-seeker") {
          setViewer("job-seeker");
          return;
        }

        if (result.user?.role === "employer") {
          setViewer("employer");
          return;
        }

        setViewer("unavailable");
      } catch {
        if (!controller.signal.aborted) {
          setViewer("unavailable");
        }
      }
    }

    void checkViewerSession();

    return () => {
      controller.abort();
    };
  }, []);

  if (viewer === "checking") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6"
      >
        <p className="text-sm text-[#A9A3BD]">Checking your account status...</p>
      </div>
    );
  }

  if (viewer === "job-seeker") {
    return (
      <div className="rounded-2xl border border-[#8B7CC7]/30 bg-[#5A3B8C]/15 p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2
            size={20}
            className="mt-0.5 shrink-0 text-[#B6A7F0]"
          />

          <div>
            <p className="text-sm font-semibold text-white">
              You are signed in as a job seeker
            </p>

            <p className="mt-2 text-sm leading-6 text-[#C9C2E3]/80">
              Online applications are not connected to the backend yet, and this
              is a sample listing for demonstration. You can continue browsing
              open roles or return to your workspace.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/job-seeker/applications"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            My Applications
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/jobs"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.08] hover:text-white"
          >
            Browse more jobs
          </Link>
        </div>
      </div>
    );
  }

  if (viewer === "employer") {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
        <div className="flex items-start gap-3">
          <Building2
            size={20}
            className="mt-0.5 shrink-0 text-[#A99AE2]"
          />

          <div>
            <p className="text-sm font-semibold text-white">
              Signed in as an employer
            </p>

            <p className="mt-2 text-sm leading-6 text-[#A9A3BD]">
              Employer accounts can manage company listings and applicants, but
              cannot apply to jobs.
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/employer"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#8B7CC7]/30 px-5 py-3 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/60 hover:text-white"
        >
          Go to Employer Dashboard
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  if (viewer === "incomplete") {
    return (
      <div className="rounded-2xl border border-[#8B7CC7]/25 bg-[#2A1E4D]/35 p-6">
        <p className="text-sm font-semibold text-white">
          Profile setup incomplete
        </p>

        <p className="mt-2 text-sm leading-6 text-[#A9A3BD]">
          Your account is signed in, but your HireLoop profile setup is not
          finished yet. Please complete onboarding before applying.
        </p>

        <Link
          href="/dashboard/job-seeker"
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.08] hover:text-white"
        >
          Check account status
          <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  if (viewer === "unavailable") {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
        <p className="text-sm font-semibold text-white">
          Unable to check application eligibility
        </p>

        <p className="mt-2 text-sm leading-6 text-[#A9A3BD]">
          We could not verify your session with the HireLoop backend right now.
          You can keep browsing jobs or try logging in again when ready.
        </p>

        <Link
          href={loginHref("job-seeker", `/jobs/${jobId}`)}
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#8B7CC7]/30 px-5 py-3 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/60 hover:text-white"
        >
          Log in as job seeker
          <ArrowUpRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#8B7CC7]/25 bg-white/[0.035] p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href={loginHref("job-seeker", `/jobs/${jobId}`)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#5A3B8C]/20 transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Log in to apply
          <ArrowUpRight size={17} />
        </Link>

        <Link
          href={registerHref("job-seeker", `/jobs/${jobId}`)}
          className="flex flex-1 items-center justify-center rounded-xl border border-[#8B7CC7]/30 px-6 py-3.5 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/60 hover:text-white"
        >
          Create job seeker account
        </Link>
      </div>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#77718D] sm:justify-start">
        <Lock size={12} />
        Sign in as a job seeker to continue. This sample listing does not accept
        real applications yet.
      </p>
    </div>
  );
}
