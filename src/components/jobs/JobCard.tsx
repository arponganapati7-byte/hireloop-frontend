import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  Lock,
  MapPin,
} from "lucide-react";
import type { Job } from "@/types/job";
import { loginHref } from "@/lib/auth-redirect";

type JobCardProps = {
  job: Job;
  /**
   * "featured": compact homepage card linking to /jobs.
   * "listing": full card for /jobs with an Apply action that requires login.
   */
  variant?: "featured" | "listing";
};

export default function JobCard({ job, variant = "listing" }: JobCardProps) {
  const isFeaturedVariant = variant === "featured";

  return (
    <article className="group flex flex-col rounded-3xl border border-white/[0.08] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/40 hover:bg-white/[0.06]">
      {/* Company information */}
      <div className="flex items-start justify-between">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${job.color}`}
        >
          <span className="text-lg font-bold text-white">{job.initials}</span>
        </div>

        {(isFeaturedVariant || job.featured) && (
          <span className="rounded-full border border-[#8B7CC7]/20 bg-[#5A3B8C]/15 px-3 py-1.5 text-xs font-medium text-[#C9C2E3]">
            Featured
          </span>
        )}
      </div>

      <div className="mt-7">
        <p className="text-sm font-medium text-[#A99AE2]">{job.company}</p>

        <h3 className="mt-2 min-h-[56px] text-xl font-semibold leading-7 text-white transition group-hover:text-[#C9C2E3]">
          {job.role}
        </h3>

        {!isFeaturedVariant && (
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#A9A3BD]">
            {job.summary}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
            {job.category}
          </span>

          <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
            {job.type}
          </span>

          {!isFeaturedVariant && (
            <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
              {job.workMode}
            </span>
          )}
        </div>
      </div>

      {/* Job details */}
      <div className="mt-7 space-y-3 border-t border-white/[0.08] pt-5">
        <div className="flex items-center gap-2 text-sm text-[#A9A3BD]">
          <MapPin size={16} className="text-[#A99AE2]" />
          {job.location}
        </div>

        <div className="flex items-center gap-2 text-sm text-[#A9A3BD]">
          <BriefcaseBusiness size={16} className="text-[#A99AE2]" />
          {job.salary}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#77718D]">
          <Clock3 size={14} />
          Posted {job.posted}
        </div>
      </div>

      {/* Action */}
      {isFeaturedVariant ? (
        <Link
          href="/jobs"
          className="mt-7 flex items-center justify-between rounded-xl border border-[#8B7CC7]/25 bg-[#5A3B8C]/15 px-4 py-3 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/50 hover:bg-[#5A3B8C]/30 hover:text-white"
        >
          View opportunity
          <ArrowUpRight size={17} />
        </Link>
      ) : (
        <div className="mt-auto pt-7">
          <Link
            href={loginHref("job-seeker", `/jobs/${job.id}`)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] py-3.5 text-sm font-semibold shadow-lg shadow-[#5A3B8C]/20 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Apply now
            <ArrowUpRight size={17} />
          </Link>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#77718D]">
            <Lock size={12} />
            Log in as a job seeker to apply
          </p>
        </div>
      )}
    </article>
  );
}