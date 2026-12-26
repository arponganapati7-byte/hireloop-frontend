import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, KeyRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Password reset information for HireLoop accounts.",
};

type ForgotPasswordPageProps = {
  searchParams: Promise<{
    role?: string | string[];
  }>;
};

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const params = await searchParams;
  const role = params.role === "employer" ? "employer" : "job-seeker";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0E0B1D] px-5 py-12 text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#8B7CC7]/15 blur-[150px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <Link
          href={`/login?role=${role}`}
          className="mb-8 inline-flex items-center gap-2 text-sm text-[#A9A3BD] transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to sign in
        </Link>

        <div className="rounded-3xl border border-[#8B7CC7]/25 bg-white/[0.04] p-8 backdrop-blur-xl sm:p-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
            <KeyRound size={22} />
          </div>

          <h1 className="mt-6 text-2xl font-semibold">Reset your password</h1>

          <p className="mt-3 text-sm leading-7 text-[#A9A3BD]">
            Self-service password reset is not enabled yet. Please return to
            sign in, or contact the HireLoop administrator if you need help
            recovering access to your account.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/login?role=${role}`}
              className="inline-flex flex-1 items-center justify-center rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Return to sign in
            </Link>

            <Link
              href="/"
              className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.08] hover:text-white"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
