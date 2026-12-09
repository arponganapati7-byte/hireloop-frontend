import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JobsBrowser from "@/components/jobs/JobsBrowser";
import PostJobBanner from "@/components/jobs/AudienceCards";
import { sampleJobs } from "@/constants/jobs";
import AudienceCards from "@/components/jobs/AudienceCards";

export const metadata: Metadata = {
  title: "Find Jobs",
  description:
    "Browse open opportunities from companies on HireLoop. Log in as a job seeker to apply.",
};

export default function JobsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0E0B1D] text-white">

      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/4 h-[550px] w-[550px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute top-[450px] -right-40 h-[450px] w-[450px] rounded-full bg-[#8B7CC7]/10 blur-[150px]" />
      </div>

      <Navbar active="jobs" />

      {/* Page heading */}
      <section className="relative z-10 px-5 pb-12 pt-20 sm:px-8 sm:pt-24 lg:px-16">
        <div className="mx-auto max-w-[1200px]">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A99AE2]">
            Find jobs
          </span>

          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Explore open
            <span className="block bg-gradient-to-r from-[#C9C2E3] via-[#A99AE2] to-[#8B7CC7] bg-clip-text text-transparent">
              opportunities.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl leading-8 text-[#A9A3BD]">
            Browse roles from different companies. You can look around freely;
            you&apos;ll be asked to log in as a job seeker when you are ready
            to apply.
          </p>

          <p className="mt-4 inline-flex rounded-full border border-[#8B7CC7]/30 bg-[#5A3B8C]/15 px-4 py-1.5 text-xs text-[#C9C2E3]">
            Sample listings for demonstration
          </p>
        </div>
      </section>

      {/* Search, filters and results */}
      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16 lg:pb-28">
        <div className="mx-auto max-w-[1200px]">
          <JobsBrowser jobs={sampleJobs} />
        </div>
      </section>

      <AudienceCards />

      <Footer />
    </main>
  );
}