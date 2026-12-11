
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import MobileMenu from "@/components/layout/MobileMenu";
import { NAV_LINKS, type NavKey } from "@/constants/navigation";

type NavbarProps = {
  active?: NavKey;
};

export default function Navbar({ active }: NavbarProps) {
  return (
    <header className="relative z-50 px-4 pt-4 sm:px-8 sm:pt-5 lg:px-16">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-3 rounded-2xl border border-white/[0.09] bg-white/[0.045] px-4 py-3 backdrop-blur-xl sm:px-5 sm:py-4"
      >
        <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C] shadow-lg shadow-purple-900/30">
            <BriefcaseBusiness size={21} />
          </div>

          <span className="text-lg font-bold tracking-tight sm:text-xl">
            Hire<span className="text-[#A99AE2]">Loop</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 text-sm text-[#C9C2E3] md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.key === active;

            return (
              <Link
                key={link.key}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "text-white"
                    : "transition hover:text-white"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="hidden px-4 py-2.5 text-sm font-medium text-[#C9C2E3] transition hover:text-white sm:block"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="group hidden items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-3 py-2.5 text-xs font-semibold shadow-lg shadow-purple-950/30 transition hover:-translate-y-0.5 hover:shadow-purple-500/20 sm:flex sm:px-4 sm:text-sm"
          >
            Get Started
            <ArrowUpRight size={16} />
          </Link>

          <MobileMenu active={active} />
        </div>
      </nav>
    </header>
  );
}
