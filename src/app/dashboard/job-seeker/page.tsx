
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  BriefcaseBusiness,
  FileText,
  Search,
  UserRound,
} from "lucide-react";

const quickActions = [
  {
    title: "Find opportunities",
    description: "Explore available jobs and discover your next opportunity.",
    href: "/jobs",
    icon: Search,
  },
  {
    title: "Saved jobs",
    description: "Keep interesting opportunities organized.",
    href: "/dashboard/job-seeker/saved-jobs",
    icon: Bookmark,
  },
  {
    title: "My applications",
    description: "Keep track of your submitted applications.",
    href: "/dashboard/job-seeker/applications",
    icon: FileText,
  },
  {
    title: "My profile",
    description: "Manage your professional information.",
    href: "/dashboard/job-seeker/profile",
    icon: UserRound,
  },
];

export default function JobSeekerDashboard() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#A99AE2]">
            JOB SEEKER WORKSPACE
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Your career journey.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#A9A3BD]">
            Discover opportunities, manage your applications,
            and keep your professional journey moving forward.
          </p>
        </div>

        <Link
          href="/jobs"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-5 py-3 text-sm font-semibold transition hover:brightness-110"
        >
          Explore Jobs
          <ArrowRight size={17} />
        </Link>
      </div>

      <section className="mt-10">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-2xl border border-white/[0.08] bg-[#21183C]/60 p-5 transition hover:-translate-y-1 hover:border-[#8B7CC7]/40 hover:bg-[#2A1E4D]/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B7CC7]/15 text-[#C9C2E3]">
                  <Icon size={21} />
                </div>

                <h2 className="mt-5 font-semibold">
                  {action.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#A9A3BD]">
                  {action.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#B6A7F0]">
                  Open section
                  <ArrowRight
                    size={14}
                    className="transition group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#2A1E4D]/70 to-[#17112B]/70 p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8B7CC7]/15 text-[#C9C2E3]">
            <BriefcaseBusiness size={21} />
          </div>

          <div>
            <h2 className="font-semibold">
              Your next opportunity starts here
            </h2>
            <p className="mt-1 text-xs text-[#A9A3BD]">
              Make the most of your HireLoop workspace.
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A9A3BD]">
          Start by exploring available opportunities. As you
          apply for jobs and build your profile, your activity
          will become available in your dashboard.
        </p>

        <Link
          href="/jobs"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C9C2E3] hover:text-white"
        >
          Browse available jobs
          <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
