import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

type NavKey = "home" | "jobs" | "about" | "how-it-works";

type NavbarProps = {
  active?: NavKey;
};

const navLinks: { key: NavKey; href: string; label: string }[] = [
  { key: "home", href: "/", label: "Home" },
  { key: "jobs", href: "/jobs", label: "Find Jobs" },
  { key: "about", href: "/about", label: "About Us" },
  { key: "how-it-works", href: "/how-it-works", label: "How It Works" },
];

export default function Navbar({ active }: NavbarProps) {
  return (
    <header className="relative z-10 px-5 pt-5 sm:px-8 lg:px-16">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between rounded-2xl border border-white/[0.09] bg-white/[0.045] px-5 py-4 backdrop-blur-xl"
      >
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C] shadow-lg shadow-purple-900/30">
            <BriefcaseBusiness size={21} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Hire<span className="text-[#A99AE2]">Loop</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm text-[#C9C2E3] md:flex">
          {navLinks.map((link) => {
            const isActive = link.key === active;

            return (
              <Link
                key={link.key}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={isActive ? "text-white" : "transition hover:text-white"}
              >
                {link.label}
              </Link>
            );
          })}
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
  );
}