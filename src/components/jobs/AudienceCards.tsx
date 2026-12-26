import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, UserRound } from "lucide-react";
import { loginHref, registerHref } from "@/lib/auth-redirect";

type CardLink = {
  href: string;
  label: string;
};

type RoleCardProps = {
  icon: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  primary: CardLink;
  secondary: CardLink;
  note: string;
};

function RoleCard({
  icon,
  eyebrow,
  title,
  description,
  features,
  primary,
  secondary,
  note,
}: RoleCardProps) {
  return (
    <article className="flex flex-col rounded-3xl border border-[#8B7CC7]/25 bg-gradient-to-br from-[#2A1E4D]/80 to-[#17112B] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/50 sm:p-10">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
        {icon}
      </div>

      <span className="mt-7 text-sm font-semibold uppercase tracking-[0.18em] text-[#A99AE2]">
        {eyebrow}
      </span>

      <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{title}</h3>

      <p className="mt-4 max-w-md leading-7 text-[#A9A3BD]">{description}</p>

      <ul className="mt-7 space-y-3">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-sm text-[#C9C2E3]"
          >
            <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-[#A99AE2]" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-9">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={primary.href}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3.5 text-sm font-semibold shadow-lg shadow-[#5A3B8C]/20 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            {primary.label}
            <ArrowRight size={17} />
          </Link>

          <Link
            href={secondary.href}
            className="flex flex-1 items-center justify-center rounded-xl border border-[#8B7CC7]/30 px-6 py-3.5 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/60 hover:text-white"
          >
            {secondary.label}
          </Link>
        </div>

        <p className="mt-4 text-xs leading-5 text-[#77718D]">{note}</p>
      </div>
    </article>
  );
}

export default function AudienceCards() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16 lg:pb-28"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A99AE2]">
            Get started
          </span>

          <h2
            id="audience-heading"
            className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Choose your account type.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <RoleCard
            icon={<UserRound size={26} />}
            eyebrow="For job seekers"
            title="Find and apply for jobs."
            description="Search open roles, apply in a few clicks and keep track of every application from your own workspace."
            features={[
              "Browse and filter all open jobs",
              "Apply to jobs and track their status",
              "Save interesting opportunities for later",
            ]}
            primary={{
              href: registerHref("job-seeker", "/jobs"),
              label: "Create job seeker account",
            }}
            secondary={{
              href: loginHref("job-seeker", "/jobs"),
              label: "Log in",
            }}
            note="Job seeker accounts can find and apply for jobs. They can't publish job posts."
          />

          <RoleCard
            icon={<Building2 size={26} />}
            eyebrow="For employers"
            title="Manage your own job posts."
            description="Publish openings for your company, review the people who apply and manage your hiring in one place."
            features={[
              "Publish, edit and close your own job posts",
              "Review applicants for your jobs only",
              "Manage your company profile and logo",
            ]}
            primary={{
              href: registerHref("employer"),
              label: "Create employer account",
            }}
            secondary={{
              href: loginHref("employer", "/dashboard/employer/jobs/new"),
              label: "Log in to post a job",
            }}
            note="Employers can only see and manage their own listings and applicants."
          />
        </div>
      </div>
    </section>
  );
}