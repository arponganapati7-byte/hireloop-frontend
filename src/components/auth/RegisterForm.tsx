
"use client";

import { authClient, getAuthJWT } from "@/lib/auth/client";
import { useState, type SyntheticEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  UserRound,
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BriefcaseBusiness,
  Sparkles,
  CheckCircle2,
  Globe,
} from "lucide-react";
import type { Role } from "@/types/auth";

type RegisterFormProps = {
  initialRole?: Role;
};

export default function RegisterForm({
  initialRole = "job-seeker",
}: RegisterFormProps) {
  const [role, setRole] = useState<Role>(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEmployer = role === "employer";

  function handleRoleChange(newRole: Role) {
    setRole(newRole);
    setError("");
    setNotice("");
  }

  
  async function handleSubmit(
    event: SyntheticEvent<HTMLFormElement>,
  ) {
    event.preventDefault();
    setError("");
    setNotice("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const confirmPassword = String(
      formData.get("confirmPassword") ?? "",
    );

    const submittedRole = role;
    const isEmployerAccount = submittedRole === "employer";

    const companyName = String(
      formData.get("companyName") ?? "",
    ).trim();

    const companyWebsite = String(
      formData.get("companyWebsite") ?? "",
    ).trim();

    if (!firstName || !lastName) {
      setError("Please enter your first and last name.");
      return;
    }

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (isEmployerAccount && !companyName) {
      setError("Please enter your company name.");
      return;
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

    if (!apiUrl) {
      setError("The backend API URL is not configured.");
      return;
    }

    let identityCreated = false;

    setIsSubmitting(true);

    try {
      // Step 1: Create the Neon Auth identity.
      const { error: signUpError } = await authClient.signUp.email({
        name: `${firstName} ${lastName}`,
        email,
        password,
      });

      if (signUpError) {
        setError(
          signUpError.message || "Unable to create your account.",
        );
        return;
      }

      identityCreated = true;

      // Step 2: Retrieve the authenticated Neon JWT.
      const token = await getAuthJWT();

      if (!token) {
        setNotice(
          "Your account was created, but an authenticated session is not available yet. Complete any required email verification, then sign in to continue profile setup.",
        );
        return;
      }

      // Step 3: Prepare the role-specific profile.
      const onboardingData = isEmployerAccount
        ? {
            role: "employer",
            companyName,
            companyWebsite,
          }
        : {
            role: "job-seeker",
            firstName,
            lastName,
          };

      // Step 4: Create the HireLoop profile through the backend.
      const response = await fetch(
        `${apiUrl}/api/v1/auth/onboarding`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(onboardingData),
        },
      );

      const result = (await response.json().catch(() => null)) as {
        code?: string;
        message?: string;
      } | null;

      if (!response.ok) {
        if (result?.code === "PROFILE_ALREADY_EXISTS") {
          setError(
            "Your account already has a profile. Please sign in instead.",
          );
          return;
        }

        if (result?.code === "PROFILE_ROLE_CONFLICT") {
          setError(
            "Your account has conflicting profile information. Please contact support.",
          );
          return;
        }

        if (result?.code === "VALIDATION_ERROR") {
          setError(
            "Some profile information is invalid. Please review your details.",
          );
          return;
        }

        throw new Error("PROFILE_CREATION_FAILED");
      }

      // Step 5: Registration and profile creation both succeeded.
      setNotice(
        "Your HireLoop account and profile were created successfully! You can now sign in.",
      );
      form.reset();
    } catch {
      if (identityCreated) {
        setError(
          "Your Neon Auth account was created, but HireLoop profile setup could not be completed. Do not register again. The profile setup needs to be completed after signing in.",
        );
      } else {
        setError(
          "Something went wrong while creating your account. Please try again.",
        );
      }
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
            Your next chapter starts here
          </span>

          <h1 className="mt-8 text-5xl font-semibold leading-tight xl:text-6xl">
            Make your next move
            <span className="block bg-gradient-to-r from-[#C9C2E3] to-[#8B7CC7] bg-clip-text text-transparent">
              with confidence.
            </span>
          </h1>

          <p className="mt-7 max-w-md leading-8 text-[#A9A3BD]">
            Discover meaningful opportunities, connect with talented
            professionals, and make every career move count.
          </p>

          <div className="mt-12 space-y-5">
            {[
              "A dedicated workspace for your journey",
              "A simpler way to connect and grow",
              "Tools designed around your goals",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-[#C9C2E3]">
                <CheckCircle2 size={19} className="shrink-0 text-[#A99AE2]" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-[#77718D]">
          &copy; {new Date().getFullYear()} HireLoop. All rights reserved.
        </p>
      </section>

      {/* Registration form */}
      <section className="relative z-10 flex flex-1 items-center justify-center px-5 py-12 sm:px-8">

        <div className="w-full max-w-[500px]">

          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[#A9A3BD] transition hover:text-white"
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
              Join HireLoop
            </span>

            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#A9A3BD]">
              Get started by choosing the account that fits your journey.
            </p>
          </div>

          {/* Role selector */}
          <div className="mt-8 grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() => handleRoleChange("job-seeker")}
              className={`rounded-2xl border p-4 text-left transition duration-200 ${
                !isEmployer
                  ? "border-[#A99AE2]/60 bg-[#5A3B8C]/25 shadow-[0_0_25px_rgba(139,124,199,0.12)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/20"
              }`}
            >
              <UserRound
                size={23}
                className={!isEmployer ? "text-[#C9C2E3]" : "text-[#8E88A4]"}
              />

              <p className="mt-4 text-sm font-semibold">Job Seeker</p>
              <p className="mt-1 text-xs text-[#A9A3BD]">
                Find opportunities
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange("employer")}
              className={`rounded-2xl border p-4 text-left transition duration-200 ${
                isEmployer
                  ? "border-[#A99AE2]/60 bg-[#5A3B8C]/25 shadow-[0_0_25px_rgba(139,124,199,0.12)]"
                  : "border-white/10 bg-white/[0.03] hover:border-white/20"
              }`}
            >
              <Building2
                size={23}
                className={isEmployer ? "text-[#C9C2E3]" : "text-[#8E88A4]"}
              />

              <p className="mt-4 text-sm font-semibold">Employer</p>
              <p className="mt-1 text-xs text-[#A9A3BD]">
                Find great talent
              </p>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="mb-2 block text-sm text-[#C9C2E3]">
                  First name
                </label>
                <input
                  name="firstName"
                  type="text"
                  placeholder="First name"
                  required
                  autoComplete="given-name"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-[#C9C2E3]">
                  Last name
                </label>
                <input
                  name="lastName"
                  type="text"
                  placeholder="Last name"
                  required
                  autoComplete="family-name"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />
              </div>

            </div>

            {/* Employer fields */}
            {isEmployer && (
              <div className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm text-[#C9C2E3]">
                    Company name
                  </label>
                  <div className="relative">
                    <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]" />
                    <input
                      name="companyName"
                      type="text"
                      placeholder="Your company name"
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-[#C9C2E3]">
                    Company website <span className="text-[#77718D]">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]" />
                    <input
                      name="companyWebsite"
                      type="url"
                      placeholder="https://example.com"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm text-[#C9C2E3]">
                {isEmployer ? "Work email address" : "Email address"}
              </label>

              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]" />

                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm text-[#C9C2E3]">
                Password
              </label>

              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]" />

                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  minLength={8}
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-3.5 pl-11 pr-12 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8E88A4] hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm password */}
            <div>
              <label className="mb-2 block text-sm text-[#C9C2E3]">
                Confirm password
              </label>

              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]" />

                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-3.5 pl-11 pr-12 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8E88A4] hover:text-white"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-6 text-[#A9A3BD]">
              <input
                name="terms"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 shrink-0 accent-[#8B7CC7]"
              />

              <span>
                I agree to HireLoop&apos;s{" "}
                <Link href="/terms" className="text-[#C9C2E3] underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-[#C9C2E3] underline">
                  Privacy Policy
                </Link>.
              </span>
            </label>

            {/* Messages */}
            {error && (
              <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
                {error}
              </p>
            )}

            {notice && (
              <p role="status" className="rounded-xl border border-[#8B7CC7]/30 bg-[#5A3B8C]/20 p-3 text-sm leading-6 text-[#D7CEFA]">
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
                ? "Creating account..."
                : `Create ${isEmployer ? "Employer" : "Job Seeker"} Account`}
              <ArrowRight size={18} />
            </button>

          </form>

          {/* Login */}
          <p className="mt-8 text-center text-sm text-[#A9A3BD]">
            Already have an account?{" "}
            <Link
              href={`/login?role=${role}`}
              className="font-semibold text-[#C9C2E3] transition hover:text-white"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-8 text-center text-xs text-[#77718D]">
            Secure account creation powered by Neon Auth.
          </p>

        </div>
      </section>
    </main>
  );
}