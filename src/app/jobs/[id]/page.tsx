import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Clock3,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JobApplyAction from "@/components/jobs/JobApplyAction";
import { sampleJobs } from "@/constants/jobs";

type JobDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({
  params,
}: JobDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const job = sampleJobs.find((item) => item.id === id);

  if (!job) {
    return {
      title: "Job Not Found",
    };
  }

  return {
    title: `${job.role} at ${job.company}`,
    description: job.summary,
  };
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params;
  const job = sampleJobs.find((item) => item.id === id);

  if (!job) {
    notFound();
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#0E0B1D] text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/4 h-[550px] w-[550px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute top-[450px] -right-40 h-[450px] w-[450px] rounded-full bg-[#8B7CC7]/10 blur-[150px]" />
      </div>

      <Navbar active="jobs" />

      <section className="relative z-10 px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:px-16">
        <div className="mx-auto max-w-[900px]">
          <Link
            href="/jobs"
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#A9A3BD] transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to all jobs
          </Link>

          <article className="rounded-3xl border border-white/[0.09] bg-white/[0.035] p-6 backdrop-blur-xl sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${job.color}`}
                >
                  <span className="text-xl font-bold text-white">
                    {job.initials}
                  </span>
                </div>

                <div>
                  <p className="text-sm font-medium text-[#A99AE2]">
                    {job.company}
                  </p>

                  <h1 className="mt-1 text-2xl font-semibold leading-tight sm:text-4xl">
                    {job.role}
                  </h1>
                </div>
              </div>

              <span className="rounded-full border border-[#8B7CC7]/30 bg-[#5A3B8C]/15 px-4 py-1.5 text-xs text-[#C9C2E3]">
                Sample listing
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
                {job.category}
              </span>
              <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
                {job.type}
              </span>
              <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
                {job.workMode}
              </span>
            </div>

            <div className="mt-7 grid gap-4 border-y border-white/[0.08] py-5 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-sm text-[#A9A3BD]">
                <MapPin size={16} className="shrink-0 text-[#A99AE2]" />
                {job.location}
              </div>

              <div className="flex items-center gap-2 text-sm text-[#A9A3BD]">
                <BriefcaseBusiness
                  size={16}
                  className="shrink-0 text-[#A99AE2]"
                />
                {job.salary}
              </div>

              <div className="flex items-center gap-2 text-sm text-[#77718D]">
                <Clock3 size={15} className="shrink-0" />
                Posted {job.posted}
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-semibold text-white">
                About this role
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#A9A3BD] sm:text-base">
                {job.summary}
              </p>

              <p className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-xs leading-6 text-[#8E88A4]">
                This is a demonstration listing loaded from local sample data.
                Full job descriptions, requirements, and live application
                submissions will appear here once the jobs API is connected.
              </p>
            </div>

            <div className="mt-8">
              <JobApplyAction jobId={job.id} />
            </div>
          </article>
        </div>
      </section>

      <Footer />
    </main>
  );
}
