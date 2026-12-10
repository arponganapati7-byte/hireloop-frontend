
import FeaturedJobs from "@/components/home/FeaturedJobs";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  BriefcaseBusiness,
  Sparkles,
  Users,
  Building2,
} from "lucide-react";

const opportunities = [
  {
    icon: Users,
    title: "For Job Seekers",
    description:
      "Discover opportunities, build your career, and keep track of every application.",
    link: "/register?role=job-seeker",
    action: "Find opportunities",
  },
  {
    icon: Building2,
    title: "For Employers",
    description:
      "Find exceptional talent and manage your hiring process in one place.",
    link: "/register?role=employer",
    action: "Start hiring",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0E0B1D] text-white">

      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/4 h-[550px] w-[550px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute top-[450px] -right-40 h-[450px] w-[450px] rounded-full bg-[#8B7CC7]/10 blur-[150px]" />
      </div>

      {/* Navigation */}
      <header className="relative z-10 px-5 pt-5 sm:px-8 lg:px-16">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.045] px-5 py-4 backdrop-blur-xl">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C] shadow-lg shadow-purple-900/30">
              <BriefcaseBusiness size={21} />
            </div>

            <span className="text-xl font-bold tracking-tight">
              Hire<span className="text-[#A99AE2]">Loop</span>
            </span>
          </Link>

          <div className="hidden items-center gap-9 text-sm text-[#C9C2E3] md:flex">
            <Link href="/" className="text-white">
              Home
            </Link>

            <Link
              href="/jobs"
              className="transition hover:text-white"
            >
              Find Jobs
            </Link>

            <Link
              href="/about"
              className="transition hover:text-white"
            >
              About Us
            </Link>

            <Link
              href="/how-it-works"
              className="transition hover:text-white"
            >
              How It Works
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden px-4 py-2.5 text-sm font-medium text-[#C9C2E3] transition hover:text-white sm:block"
            >
              Log in
            </Link>

            <Link
              href="/register"
              className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-4 py-2.5 text-sm font-semibold shadow-lg shadow-purple-950/30 transition hover:-translate-y-0.5 hover:shadow-purple-500/20"
            >
              Get Started
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-5 pb-24 pt-24 sm:px-8 sm:pt-32 lg:px-16 lg:pb-32">
        <div className="mx-auto max-w-[1200px] text-center">

          <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#5A3B8C]/15 px-4 py-2 text-xs font-medium tracking-wide text-[#C9C2E3] sm:text-sm">
            <Sparkles size={15} className="text-[#B9A9FF]" />
            A smarter way to build your career
          </div>

          <h1 className="mx-auto max-w-5xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-8xl">
            Find your next
            <span className="block bg-gradient-to-r from-[#C9C2E3] via-[#A99AE2] to-[#8B7CC7] bg-clip-text text-transparent">
              great opportunity.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#A9A3BD] sm:text-lg">
            Your next chapter starts here. Discover meaningful opportunities,
            connect with great companies, and take the next step in your career.
          </p>

          {/* Search interface */}
          <div className="mx-auto mt-12 grid max-w-4xl gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-3 shadow-2xl shadow-purple-950/30 backdrop-blur-xl md:grid-cols-[1fr_1fr_auto]">

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-left">
              <Search size={20} className="shrink-0 text-[#A99AE2]" />

              <div className="min-w-0 flex-1">
                <label
                  htmlFor="job-search"
                  className="mb-1 block text-xs text-[#A9A3BD]"
                >
                  What are you looking for?
                </label>

                <input
                  id="job-search"
                  type="text"
                  placeholder="Job title or keyword"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#77718D]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-left">
              <MapPin size={20} className="shrink-0 text-[#A99AE2]" />

              <div className="min-w-0 flex-1">
                <label
                  htmlFor="job-location"
                  className="mb-1 block text-xs text-[#A9A3BD]"
                >
                  Location
                </label>

                <input
                  id="job-location"
                  type="text"
                  placeholder="City or remote"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#77718D]"
                />
              </div>
            </div>

            <Link
              href="/jobs"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-7 py-4 text-sm font-semibold transition hover:brightness-110"
            >
              Search Jobs
              <ArrowRight size={17} />
            </Link>
          </div>

          <p className="mt-6 text-sm text-[#77718D]">
            Explore opportunities. Connect with employers. Grow with confidence.
          </p>
        </div>
      </section>

      {/* Featured Jobs */}
      <FeaturedJobs />

      {/* Audience section */}
      <section className="relative z-10 border-t border-white/[0.07] bg-gradient-to-b from-[#17112B] to-[#0E0B1D] px-5 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1200px]">

          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A99AE2]">
              One platform, two journeys
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Built for your next move.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#A9A3BD]">
              Whether you&apos;re looking for your next role or searching for your
              next great hire, HireLoop brings everything together.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {opportunities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-white/[0.09] bg-white/[0.035] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/40 hover:bg-white/[0.06] sm:p-10"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5A3B8C] to-[#2A1E4D] text-[#DCD5FF]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-7 text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-md leading-7 text-[#A9A3BD]">
                    {item.description}
                  </p>

                  <Link
                    href={item.link}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#C9C2E3] transition group-hover:text-white"
                  >
                    {item.action}
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.07] px-5 py-8 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 text-sm text-[#77718D] sm:flex-row">
          <p>
            © {new Date().getFullYear()} HireLoop. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
    

          <Link
            href="/admin/login"
            rel="nofollow"
            className="transition hover:text-[#C9C2E3]"
          >
            Admin
          </Link>
        </div>
        </div>
      </footer>

    </main>
  );
}