
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  PlusCircle,
  Users,
} from "lucide-react";

const quickActions = [
  {
    title: "Manage job posts",
    description: "Review and manage your company's job listings.",
    href: "/dashboard/employer/jobs",
    icon: BriefcaseBusiness,
  },
  {
    title: "Post a new job",
    description: "Create a new opportunity for potential candidates.",
    href: "/dashboard/employer/jobs/new",
    icon: PlusCircle,
  },
  {
    title: "View applicants",
    description: "Review candidates who applied to your positions.",
    href: "/dashboard/employer/applicants",
    icon: Users,
  },
  {
    title: "Company profile",
    description: "Manage your company's public information.",
    href: "/dashboard/employer/company",
    icon: Building2,
  },
];

export default function EmployerDashboard() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#A99AE2]">
            EMPLOYER WORKSPACE
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Your hiring workspace.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#A9A3BD]">
            Manage your hiring activities, publish opportunities,
            and connect with potential candidates.
          </p>
        </div>

        <Link
          href="/dashboard/employer/jobs/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-5 py-3 text-sm font-semibold transition hover:brightness-110"
        >
          <PlusCircle size={17} />
          Post a Job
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
            <Building2 size={21} />
          </div>

          <div>
            <h2 className="font-semibold">
              Build your hiring presence
            </h2>

            <p className="mt-1 text-xs text-[#A9A3BD]">
              Everything starts with your company profile.
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#A9A3BD]">
          Complete your company information and start publishing
          opportunities. Your job listings and applicant activity
          will appear here as the hiring features are connected.
        </p>

        <Link
          href="/dashboard/employer/company"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C9C2E3] hover:text-white"
        >
          Manage company profile
          <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
