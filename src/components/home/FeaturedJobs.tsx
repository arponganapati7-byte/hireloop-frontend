import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  Clock3,
} from "lucide-react";

type Job = {
  id: string;
  company: string;
  initials: string;
  role: string;
  location: string;
  type: string;
  salary: string;
  category: string;
  color: string;
  posted: string;
};

const featuredJobs: Job[] = [
  {
    id: "job-01",
    company: "TechNova",
    initials: "TN",
    role: "Senior Frontend Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$80k - $110k",
    category: "Development",
    color: "from-violet-500/30 to-indigo-500/10",
    posted: "2 days ago",
  },
  {
    id: "job-02",
    company: "Creative Studio",
    initials: "CS",
    role: "UI/UX Product Designer",
    location: "New York, USA",
    type: "Full-time",
    salary: "$65k - $90k",
    category: "Design",
    color: "from-fuchsia-500/30 to-purple-500/10",
    posted: "1 day ago",
  },
  {
    id: "job-03",
    company: "DataSphere",
    initials: "DS",
    role: "Data Analyst",
    location: "London, UK",
    type: "Hybrid",
    salary: "$55k - $75k",
    category: "Data & Analytics",
    color: "from-blue-500/30 to-violet-500/10",
    posted: "3 days ago",
  },
];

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
            <article
              key={job.id}
              className="group flex flex-col rounded-3xl border border-white/[0.08] bg-white/[0.035] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/40 hover:bg-white/[0.06]"
            >
              {/* Company information */}
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${job.color}`}
                >
                  <span className="text-lg font-bold text-white">
                    {job.initials}
                  </span>
                </div>

                <span className="rounded-full border border-[#8B7CC7]/20 bg-[#5A3B8C]/15 px-3 py-1.5 text-xs font-medium text-[#C9C2E3]">
                  Featured
                </span>
              </div>

              <div className="mt-7">
                <p className="text-sm font-medium text-[#A99AE2]">
                  {job.company}
                </p>

                <h3 className="mt-2 min-h-[56px] text-xl font-semibold leading-7 text-white transition group-hover:text-[#C9C2E3]">
                  {job.role}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
                    {job.category}
                  </span>

                  <span className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs text-[#C9C2E3]">
                    {job.type}
                  </span>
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
              <Link
                href="/jobs"
                className="mt-7 flex items-center justify-between rounded-xl border border-[#8B7CC7]/25 bg-[#5A3B8C]/15 px-4 py-3 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/50 hover:bg-[#5A3B8C]/30 hover:text-white"
              >
                View opportunity
                <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}