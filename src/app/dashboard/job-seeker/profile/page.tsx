import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";

export const metadata: Metadata = {
  title: "My Profile",
};

export default function JobSeekerProfilePage() {
  return (
    <div>
      <p className="text-sm font-medium text-[#A99AE2]">
        JOB SEEKER WORKSPACE
      </p>

      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
        My Profile
      </h1>

      <p className="mt-3 max-w-xl text-sm leading-7 text-[#A9A3BD]">
        Manage your professional details, skills, experience, and resume.
      </p>

      <section className="mt-10 rounded-2xl border border-white/[0.08] bg-[#21183C]/60 p-8 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#8B7CC7]/15 text-[#C9C2E3]">
          <UserRound size={23} />
        </div>

        <h2 className="mt-5 text-xl font-semibold">
          Profile management is coming soon
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-7 text-[#A9A3BD]">
          Editing your job seeker profile and uploading a resume are not
          connected to the backend yet. Your account identity is already active
          and shown in the dashboard header.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard/job-seeker"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Back to overview
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/jobs"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.08] hover:text-white"
          >
            Browse Jobs
          </Link>
        </div>
      </section>
    </div>
  );
}
