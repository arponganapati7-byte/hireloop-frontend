
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Eye,
  Heart,
  Users,
  Building2,
  Sparkles,
  ShieldCheck,
  Globe2,
  Lightbulb,
} from "lucide-react";

const values = [
  {
    icon: Users,
    title: "People First",
    description:
      "We believe meaningful careers begin when people and opportunities connect.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We aim to make hiring and job discovery more transparent and accessible.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Growth",
    description:
      "We encourage learning, professional development, and better opportunities.",
  },
  {
    icon: Globe2,
    title: "Equal Opportunity",
    description:
      "We want talent and ambition to have the chance to reach their full potential.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0E0B1D] text-white">

      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 right-1/4 h-[550px] w-[550px] rounded-full bg-[#5A3B8C]/20 blur-[150px]" />
        <div className="absolute top-[600px] -left-40 h-[450px] w-[450px] rounded-full bg-[#8B7CC7]/10 blur-[150px]" />
      </div>

      {/* Navigation */}
      <header className="relative z-10 px-5 pt-5 sm:px-8 lg:px-16">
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
            <Link href="/" className="transition hover:text-white">Home</Link>
            <Link href="/jobs" className="transition hover:text-white">Find Jobs</Link>
            <Link href="/about" className="text-white">About Us</Link>
            <Link href="/how-it-works" className="transition hover:text-white">How It Works</Link>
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
      <section className="relative z-10 px-5 pb-24 pt-28 text-center sm:px-8 lg:px-16 lg:pt-36">
        <div className="mx-auto max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B7CC7]/30 bg-[#5A3B8C]/15 px-4 py-2 text-sm text-[#C9C2E3]">
            <Sparkles size={15} />
            Get to know HireLoop
          </span>

          <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
            Connecting ambition
            <span className="block bg-gradient-to-r from-[#C9C2E3] via-[#A99AE2] to-[#8B7CC7] bg-clip-text text-transparent">
              with opportunity.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#A9A3BD] sm:text-lg">
            HireLoop is built to bring job seekers and employers together
            through a simpler, smarter, and more connected hiring experience.
          </p>

          <Link
            href="/how-it-works"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:brightness-110"
          >
            Discover how it works
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="relative z-10 border-t border-white/[0.07] bg-gradient-to-b from-[#17112B] to-[#0E0B1D] px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2">

          <div className="rounded-3xl border border-white/[0.09] bg-white/[0.04] p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
              <Target size={27} />
            </div>

            <h2 className="mt-8 text-3xl font-semibold">Our Mission</h2>

            <p className="mt-5 leading-8 text-[#A9A3BD]">
              To simplify the journey between talent and opportunity by
              creating a platform where job seekers can discover meaningful
              careers and employers can find the people who help them grow.
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.09] bg-white/[0.04] p-8 sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
              <Eye size={27} />
            </div>

            <h2 className="mt-8 text-3xl font-semibold">Our Vision</h2>

            <p className="mt-5 leading-8 text-[#A9A3BD]">
              To create a more connected professional world where finding
              the right opportunity or the right talent feels accessible,
              efficient, and rewarding.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative z-10 px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1200px]">

          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#A99AE2]">
              What drives us
            </span>

            <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">
              Our core values.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-[#A9A3BD]">
              The principles behind every experience we aim to create.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="group rounded-3xl border border-white/[0.08] bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#8B7CC7]/40 hover:bg-white/[0.06]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#5A3B8C]/30 text-[#C9C2E3]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#A9A3BD]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audience CTA */}
      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[1200px] rounded-[32px] border border-[#8B7CC7]/20 bg-gradient-to-br from-[#2A1E4D] via-[#21183C] to-[#120E23] px-8 py-16 text-center sm:px-16">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <Heart size={27} className="text-[#C9C2E3]" />
          </div>

          <h2 className="mt-7 text-3xl font-semibold sm:text-5xl">
            Your next chapter starts here.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#C9C2E3]/75">
            Take the next step in your career or discover the talent
            that will help your company grow.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/register?role=job-seeker"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-4 text-sm font-semibold"
            >
              Find Opportunities <ArrowRight size={17} />
            </Link>

            <Link
              href="/register?role=employer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-4 text-sm font-semibold transition hover:bg-white/10"
            >
              Start Hiring <ArrowUpRight size={17} />
            </Link>
          </div>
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
