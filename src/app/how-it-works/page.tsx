
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  UserPlus,
  UserRound,
  Search,
  FileText,
  Send,
  ClipboardList,
  Building2,
  BriefcaseBusiness,
  Users,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  Target,
  BarChart3,
} from "lucide-react";

type JourneyStep = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
};

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type JourneySectionProps = {
  label: string;
  title: string;
  description: string;
  steps: JourneyStep[];
  type: "seeker" | "employer";
};

const seekerSteps: JourneyStep[] = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create your account",
    description:
      "Sign up as a job seeker and start building your professional presence on HireLoop.",
    tag: "Get started",
  },
  {
    number: "02",
    icon: UserRound,
    title: "Build your profile",
    description:
      "Add your experience, education, skills, and career interests to help employers understand your potential.",
    tag: "Showcase yourself",
  },
  {
    number: "03",
    icon: Search,
    title: "Discover opportunities",
    description:
      "Explore job listings and find opportunities that match your skills, interests, and career goals.",
    tag: "Explore jobs",
  },
  {
    number: "04",
    icon: Send,
    title: "Apply for jobs",
    description:
      "Submit applications for positions that interest you and put your profile in front of employers.",
    tag: "Take action",
  },
  {
    number: "05",
    icon: ClipboardList,
    title: "Track your progress",
    description:
      "Keep track of your applications and follow their progress from your personal dashboard.",
    tag: "Stay updated",
  },
];

const employerSteps: JourneyStep[] = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create an employer account",
    description:
      "Register as an employer to access the tools you need to manage your hiring journey.",
    tag: "Join HireLoop",
  },
  {
    number: "02",
    icon: Building2,
    title: "Set up your company",
    description:
      "Create your company profile and introduce your organization to potential candidates.",
    tag: "Build your presence",
  },
  {
    number: "03",
    icon: BriefcaseBusiness,
    title: "Publish job openings",
    description:
      "Create job listings with responsibilities, requirements, location, and employment details.",
    tag: "Start hiring",
  },
  {
    number: "04",
    icon: Users,
    title: "Review applicants",
    description:
      "Explore candidate applications and review their profiles to find suitable talent.",
    tag: "Find talent",
  },
  {
    number: "05",
    icon: CheckCircle2,
    title: "Manage your hiring",
    description:
      "Manage applications, update job listings, and keep your recruitment process organized.",
    tag: "Move forward",
  },
];

const benefits: Benefit[] = [
  {
    icon: Zap,
    title: "A simpler experience",
    description:
      "Keep your important job-search or hiring activities organized in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based workspaces",
    description:
      "Dedicated experiences for job seekers and employers, built around their needs.",
  },
  {
    icon: BarChart3,
    title: "Stay organized",
    description:
      "Follow application progress and manage recruitment activities more clearly.",
  },
];

function JourneySection({
  label,
  title,
  description,
  steps,
  type,
}: JourneySectionProps) {
  const isSeeker = type === "seeker";

  return (
    <section className="relative z-10 px-5 py-24 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span
              className={`text-sm font-semibold uppercase tracking-[0.2em] ${
                isSeeker ? "text-[#B6A7F0]" : "text-[#A99AE2]"
              }`}
            >
              {label}
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              {title}
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-[#A9A3BD]">
              {description}
            </p>
          </div>

          <div className="hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] md:flex">
            {isSeeker ? (
              <UserRound size={30} className="text-[#C9C2E3]" />
            ) : (
              <Building2 size={30} className="text-[#C9C2E3]" />
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/40 hover:bg-white/[0.06]"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#5A3B8C]/10 blur-2xl transition group-hover:bg-[#8B7CC7]/20" />

                <div className="relative flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7]/30 to-[#5A3B8C]/30 text-[#C9C2E3]">
                    <Icon size={23} />
                  </div>

                  <span className="text-3xl font-semibold text-white/15">
                    {step.number}
                  </span>
                </div>

                <h3 className="relative mt-7 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="relative mt-4 min-h-[84px] text-sm leading-7 text-[#A9A3BD]">
                  {step.description}
                </p>

                <div className="relative mt-7 border-t border-white/[0.08] pt-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B6A7F0]">
                    {step.tag}
                  </span>
                </div>

                {index !== steps.length - 1 && (
                  <div className="absolute bottom-7 right-7 hidden text-white/20 lg:block">
                    <ArrowUpRight size={18} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href={
              isSeeker
                ? "/register?role=job-seeker"
                : "/register?role=employer"
            }
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:brightness-110"
          >
            {isSeeker ? "Start your job search" : "Start hiring"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HowItWorksPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0E0B1D] text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/3 h-[550px] w-[550px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute top-[900px] -right-40 h-[500px] w-[500px] rounded-full bg-[#8B7CC7]/10 blur-[150px]" />
      </div>

      {/* Navigation */}
      <header className="relative z-20 px-5 pt-5 sm:px-8 lg:px-16">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.045] px-5 py-4 backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
              <Users size={21} />
            </div>

            <span className="text-xl font-bold">
              Hire<span className="text-[#A99AE2]">Loop</span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 text-sm text-[#C9C2E3] md:flex">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/jobs" className="transition hover:text-white">
              Find Jobs
            </Link>
            <Link href="/about" className="transition hover:text-white">
              About Us
            </Link>
            <Link href="/how-it-works" className="text-white">
              How It Works
            </Link>
          </div>

          <Link
            href="/register"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-4 py-2.5 text-sm font-semibold"
          >
            Get Started <ArrowUpRight size={16} />
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-5 pb-28 pt-28 text-center sm:px-8 lg:px-16 lg:pt-36">
        <div className="mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#5A3B8C]/15 px-4 py-2 text-sm text-[#C9C2E3]">
            <Sparkles size={15} />
            Your journey starts here
          </span>

          <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
            A simpler way to
            <span className="block bg-gradient-to-r from-[#C9C2E3] via-[#A99AE2] to-[#8B7CC7] bg-clip-text text-transparent">
              connect and grow.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#A9A3BD] sm:text-lg">
            Whether you&apos;re searching for your next opportunity or building
            a stronger team, HireLoop gives you a clear path forward.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="#job-seekers"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-4 text-sm font-semibold transition hover:-translate-y-1"
            >
              I&apos;m looking for a job <ArrowRight size={17} />
            </Link>

            <Link
              href="#employers"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-4 text-sm font-semibold transition hover:bg-white/10"
            >
              I&apos;m hiring <Building2 size={17} />
            </Link>
          </div>

          <div className="mx-auto mt-20 grid max-w-2xl grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5">
              <UserRound size={23} className="mx-auto text-[#C9C2E3]" />
              <p className="mt-3 text-sm font-medium">For Job Seekers</p>
              <p className="mt-1 text-xs text-[#8E88A4]">
                Discover your next step
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5">
              <Building2 size={23} className="mx-auto text-[#C9C2E3]" />
              <p className="mt-3 text-sm font-medium">For Employers</p>
              <p className="mt-1 text-xs text-[#8E88A4]">
                Find your next great hire
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Job seeker journey */}
      <div
        id="job-seekers"
        className="scroll-mt-10 border-t border-white/[0.07] bg-gradient-to-b from-[#17112B] to-[#0E0B1D]"
      >
        <JourneySection
          type="seeker"
          label="For job seekers"
          title="Your career journey, simplified."
          description="From creating your profile to tracking applications, take control of your next career move with a clear, organized experience."
          steps={seekerSteps}
        />
      </div>

      {/* Employer journey */}
      <div
        id="employers"
        className="scroll-mt-10 border-t border-white/[0.07]"
      >
        <JourneySection
          type="employer"
          label="For employers"
          title="Build your team with confidence."
          description="Create your company presence, publish opportunities, and manage candidates through one organized hiring experience."
          steps={employerSteps}
        />
      </div>

      {/* Benefits */}
      <section className="relative z-10 border-t border-white/[0.07] bg-gradient-to-b from-[#17112B] to-[#0E0B1D] px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A99AE2]">
              The HireLoop experience
            </span>

            <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">
              Everything starts with a better connection.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-white/[0.08] bg-white/[0.035] p-8 transition hover:border-[#8B7CC7]/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5A3B8C]/30 text-[#C9C2E3]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#A9A3BD]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1200px] rounded-[32px] border border-[#8B7CC7]/20 bg-gradient-to-br from-[#2A1E4D] via-[#21183C] to-[#120E23] px-8 py-16 text-center sm:px-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <Target size={27} className="text-[#C9C2E3]" />
          </div>

          <h2 className="mt-7 text-3xl font-semibold sm:text-5xl">
            Ready to take the next step?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#C9C2E3]/75">
            Your next opportunity or great team member could be just around
            the corner. Start your journey with HireLoop.
          </p>

          <Link
            href="/register"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-7 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:brightness-110"
          >
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] px-5 py-8 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 text-sm text-[#77718D] sm:flex-row">
          <p>© {new Date().getFullYear()} HireLoop. All rights reserved.</p>
          <p>Connecting people with opportunities.</p>
        </div>
      </footer>
    </main>
  );
}
