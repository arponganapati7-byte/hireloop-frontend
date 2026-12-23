"use client";

import { useState, type SyntheticEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient, getAuthJWT } from "@/lib/auth/client";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import type { Role } from "@/types/auth";
import type {
  AuthMeResponse,
  AuthErrorResponse,
} from "@/types/api/auth";

type LoginFormProps = {
  role?: Role;
};

function getSafeNextPath(): string | null {
  const params = new URLSearchParams(window.location.search);
  const candidate = params.get("next");

  if (
    !candidate ||
    !candidate.startsWith("/") ||
    candidate.startsWith("//") ||
    candidate.includes("\\")
  ) {
    return null;
  }

  try {
    const destination = new URL(
      candidate,
      window.location.origin,
    );

    if (destination.origin !== window.location.origin) {
      return null;
    }

    return (
      destination.pathname +
      destination.search +
      destination.hash
    );
  } catch {
    return null;
  }
}

export default function LoginForm({
  role = "job-seeker",
}: LoginFormProps) {
  const isEmployer = role === "employer";
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(
    event: SyntheticEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");
    setNotice("");

    const formData = new FormData(event.currentTarget);
    const email = String(
      formData.get("email") ?? "",
    ).trim();
    const password = String(
      formData.get("password") ?? "",
    );

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

    if (!apiUrl) {
      setError("The backend API URL is not configured.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Sign in using Neon Auth.
      const { error: signInError } =
        await authClient.signIn.email({
          email,
          password,
        });

      if (signInError) {
        setError(
          signInError.message || "Invalid email or password.",
        );
        return;
      }

      // 2. Retrieve the JWT.
      const token = await getAuthJWT();

      if (!token) {
        setError(
          "Your session could not be established. Please sign in again.",
        );
        return;
      }

      // 3. Retrieve the HireLoop account profile.
      const response = await fetch(
        `${apiUrl}/api/v1/auth/me`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        },
      );

      const result = (await response
        .json()
        .catch(() => null)) as
        | (Partial<AuthMeResponse> & AuthErrorResponse)
        | null;

      // 4. Handle incomplete profiles.
      if (
        response.status === 409 &&
        result?.code === "PROFILE_INCOMPLETE"
      ) {
        setNotice(
          "Your account is authenticated, but your HireLoop profile setup is incomplete. Please complete your profile setup before continuing. You do not need to register again.",
        );
        return;
      }

      if (result?.code === "PROFILE_ROLE_CONFLICT") {
        setError(
          "Your account has conflicting profile information. Please contact support.",
        );
        return;
      }

      if (!response.ok) {
        setError(
          response.status === 401
            ? "Your session could not be verified. Please sign in again."
            : "Unable to verify your HireLoop profile. Please try again.",
        );
        return;
      }

      // 5. Read the nested user object.
      if (
        result?.authenticated !== true ||
        !result.user?.id ||
        (result.user.role !== "job-seeker" &&
          result.user.role !== "employer")
      ) {
        setError(
          "Invalid account profile returned by the backend.",
        );
        return;
      }

      const accountRole = result.user.role;

      // 6. Check the selected login role.
      if (accountRole !== role) {
        setError(
          `This account is registered as a ${
            accountRole === "employer"
              ? "Employer"
              : "Job Seeker"
          }. Please use the matching login option.`,
        );
        return;
      }

      // 7. Redirect to the requested page or dashboard.
      const dashboard =
        accountRole === "employer"
          ? "/dashboard/employer"
          : "/dashboard/job-seeker";

      const destination = getSafeNextPath() ?? dashboard;

      router.replace(destination);
      router.refresh();
    } catch {
      setError(
        "Something went wrong while signing in. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen overflow-hidden bg-[#0E0B1D] text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#8B7CC7]/15 blur-[150px]" />
      </div>

      {/* Left panel */}
      <section className="relative hidden w-[45%] flex-col justify-between overflow-hidden border-r border-white/[0.07] bg-gradient-to-br from-[#21183C] via-[#17112B] to-[#0E0B1D] p-12 lg:flex xl:p-16">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
            <BriefcaseBusiness size={22} />
          </div>

          <span className="text-2xl font-bold">
            Hire<span className="text-[#A99AE2]">Loop</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#5A3B8C]/15 px-4 py-2 text-sm text-[#C9C2E3]">
            <Sparkles size={15} />
            Welcome back to HireLoop
          </span>

          <h1 className="mt-8 text-5xl font-semibold leading-tight xl:text-6xl">
            {isEmployer
              ? "Find the people"
              : "Your next opportunity"}

            <span className="block bg-gradient-to-r from-[#C9C2E3] to-[#8B7CC7] bg-clip-text text-transparent">
              {isEmployer
                ? "who move you forward."
                : "starts here."}
            </span>
          </h1>

          <p className="mt-7 max-w-md leading-8 text-[#A9A3BD]">
            {isEmployer
              ? "Sign in to manage your company, publish opportunities, and connect with talented candidates."
              : "Sign in to explore opportunities, manage your applications, and continue building your career."}
          </p>

          <div className="mt-12 space-y-5">
            {[
              "Your dedicated personal workspace",
              "A simpler way to manage your journey",
              "Everything organized in one place",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-sm text-[#C9C2E3]"
              >
                <ShieldCheck
                  size={19}
                  className="shrink-0 text-[#A99AE2]"
                />
                {item}
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-[#77718D]">
          &copy; {new Date().getFullYear()} HireLoop. All
          rights reserved.
        </p>
      </section>

      {/* Login form */}
      <section className="relative z-10 flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-[460px]">
          <Link
            href="/"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[#A9A3BD] transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>

          {/* Heading */}
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C] lg:hidden">
              <BriefcaseBusiness size={23} />
            </div>

            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#A99AE2]">
              {isEmployer
                ? "Employer workspace"
                : "Job seeker workspace"}
            </span>

            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Welcome back.
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#A9A3BD]">
              {isEmployer
                ? "Sign in to continue managing your hiring journey."
                : "Sign in to continue your career journey."}
            </p>
          </div>

          {/* Role indicator */}
          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-[#8B7CC7]/25 bg-[#5A3B8C]/15 p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B7CC7]/20 text-[#C9C2E3]">
              {isEmployer ? (
                <Building2 size={22} />
              ) : (
                <UserRound size={22} />
              )}
            </div>

            <div>
              <p className="text-sm font-semibold">
                {isEmployer
                  ? "Employer Account"
                  : "Job Seeker Account"}
              </p>

              <p className="mt-1 text-xs text-[#A9A3BD]">
                Sign in with your registered account
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-6"
          >
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm text-[#C9C2E3]"
              >
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-4 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm text-[#C9C2E3]"
                >
                  Password
                </label>

                <Link
                  href={`/forgot-password?role=${role}`}
                  className="text-xs text-[#B6A7F0] transition hover:text-white"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-4 pl-11 pr-12 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  aria-pressed={showPassword}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8E88A4] transition hover:text-[#C9C2E3]"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            {/* Error and notice */}
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300"
              >
                {error}
              </p>
            )}

            {notice && (
              <p
                role="status"
                className="rounded-xl border border-[#8B7CC7]/30 bg-[#5A3B8C]/20 p-3 text-sm leading-6 text-[#D7CEFA]"
              >
                {notice}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] py-4 text-sm font-semibold shadow-lg shadow-[#5A3B8C]/20 transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Signing in..."
                : `Sign in to ${
                    isEmployer ? "Employer" : "Job Seeker"
                  } Account`}

              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          </form>

          {/* Registration link */}
          <p className="mt-9 text-center text-sm text-[#A9A3BD]">
            Don&apos;t have an account?{" "}
            <Link
              href={`/register?role=${role}`}
              className="font-semibold text-[#C9C2E3] transition hover:text-white"
            >
              Create account
            </Link>
          </p>

          {/* Switch account */}
          <div className="mt-7 border-t border-white/[0.08] pt-6 text-center">
            <p className="text-xs text-[#77718D]">
              Looking for the other account type?
            </p>

            <Link
              href={`/login?role=${
                isEmployer ? "job-seeker" : "employer"
              }`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#B6A7F0] transition hover:text-white"
            >
              {isEmployer
                ? "Job Seeker Login"
                : "Employer Login"}

              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}