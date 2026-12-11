
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Eye, EyeOff, Lock, Mail } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error("Backend API URL is not configured.");
      }

      const response = await fetch(
        `${apiUrl}/api/v1/admin/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid admin credentials.");
      }

      router.replace("/admin/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0E0B1D] px-5 py-12 text-white">
      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B7CC7]/30 bg-[#5A3B8C]/20">
            <ShieldCheck size={32} className="text-[#C9C2E3]" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Admin Portal
          </h1>

          <p className="mt-2 text-sm text-[#C9C2E3]/70">
            Sign in to manage the HireLoop platform.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#2A1E4D]/50 p-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9">

          <div className="mb-7">
            <h2 className="text-xl font-semibold">
              Administrator Sign In
            </h2>
            <p className="mt-1 text-sm text-[#C9C2E3]/60">
              Authorized administrators only.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#C9C2E3]"
              >
                Admin Email
              </label>

              <div className="flex items-center rounded-xl border border-white/10 bg-[#0E0B1D]/70 px-4 focus-within:border-[#8B7CC7]">
                <Mail size={18} className="text-[#8B7CC7]" />

                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="username"
                  placeholder="Enter admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent px-3 py-4 text-sm outline-none placeholder:text-white/30"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#C9C2E3]"
              >
                Password
              </label>

              <div className="flex items-center rounded-xl border border-white/10 bg-[#0E0B1D]/70 px-4 focus-within:border-[#8B7CC7]">
                <Lock size={18} className="text-[#8B7CC7]" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent px-3 py-4 text-sm outline-none placeholder:text-white/30"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#C9C2E3]/60 transition hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#5A3B8C] to-[#8B7CC7] py-4 font-semibold text-white shadow-lg shadow-purple-950/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Access Admin Dashboard"}
            </button>

          </form>

          <div className="mt-7 border-t border-white/10 pt-5 text-center">
            <p className="text-xs text-[#C9C2E3]/50">
              Protected administrator access · HireLoop
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-white/30">
          © {new Date().getFullYear()} HireLoop. All rights reserved.
        </p>
      </div>
    </main>
  );
}
