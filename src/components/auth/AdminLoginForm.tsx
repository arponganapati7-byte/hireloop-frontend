"use client";

import { useState, type SyntheticEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function AdminLoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setNotice("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    // UI only: real administrator authentication is verified by the backend.
    setNotice(
      "The admin sign-in form is ready. Authentication will be enabled when we connect the backend."
    );
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0E0B1D] px-5 py-12 text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#8B7CC7]/15 blur-[150px]" />
      </div>

      <div className="relative z-10 w-full max-w-[440px]">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#A9A3BD] transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to home
        </Link>

        <div className="rounded-3xl border border-[#8B7CC7]/25 bg-white/[0.04] p-8 shadow-2xl shadow-purple-950/30 backdrop-blur-xl sm:p-10">

          {/* Heading */}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
            <ShieldCheck size={26} />
          </div>

          <span className="mt-7 block text-sm font-semibold uppercase tracking-[0.18em] text-[#A99AE2]">
            Administrator access
          </span>

          <h1 className="mt-3 text-3xl font-semibold">Admin sign in</h1>

          <p className="mt-3 text-sm leading-7 text-[#A9A3BD]">
            Authorized personnel only. Sign-in attempts are monitored and
            recorded.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">

            {/* Email */}
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-sm text-[#C9C2E3]"
              >
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]"
                />

                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  placeholder="admin@example.com"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-4 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-sm text-[#C9C2E3]"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8E88A4]"
                />

                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-4 pl-11 pr-12 text-sm outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8E88A4] transition hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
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
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] py-4 text-sm font-semibold shadow-lg shadow-[#5A3B8C]/20 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Sign in as administrator
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-[#77718D]">
          Administrator accounts are created by the system owner. There is no
          public sign up.
        </p>
      </div>
    </main>
  );
}