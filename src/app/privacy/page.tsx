import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy placeholder for HireLoop.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0E0B1D] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/4 h-[550px] w-[550px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
      </div>

      <Navbar />

      <section className="relative z-10 px-5 pb-24 pt-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/register"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#A9A3BD] transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to registration
          </Link>

          <div className="rounded-3xl border border-white/[0.09] bg-white/[0.035] p-8 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A99AE2]">
              Draft notice
            </span>

            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Privacy Policy
            </h1>

            <p className="mt-5 text-sm leading-7 text-[#A9A3BD]">
              HireLoop is currently under active development. The final Privacy
              Policy detailing data handling and retention practices will be
              published here before production launch.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
