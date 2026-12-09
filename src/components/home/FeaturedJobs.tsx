import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JobCard from "@/components/jobs/JobCard";
import { sampleJobs } from "@/constants/jobs";

const featuredJobs = sampleJobs.filter((job) => job.featured);

export default function FeaturedJobs() {
  return (
    <section className="relative border-t border-white/[0.07] bg-[#100D20] px-5 py-24 sm:px-8 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1200px]">

        {/* Section heading */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A99AE2]">
              Explore opportunities
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Featured <span className="text-[#A99AE2]">jobs.</span>
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#A9A3BD]">
              Discover exciting opportunities from companies looking
              for their next great team members.
            </p>
          </div>

          <Link
            href="/jobs"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#C9C2E3] transition hover:text-white"
          >
            Explore all jobs
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Job cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} variant="featured" />
          ))}
        </div>
      </div>
    </section>
  );
}