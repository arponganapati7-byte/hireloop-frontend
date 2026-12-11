
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, type NavKey } from "@/constants/navigation";

type MobileMenuProps = {
  active?: NavKey;
};

export default function MobileMenu({ active }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#C9C2E3] transition hover:border-[#8B7CC7]/50 hover:bg-white/10 hover:text-white"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute right-0 top-full z-50 mt-3 w-[min(88vw,320px)] rounded-2xl border border-white/10 bg-[#17112B] p-3 shadow-2xl shadow-purple-950/50"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = link.key === active;

              return (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#5A3B8C]/30 text-white"
                        : "text-[#C9C2E3] hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            <li className="border-t border-white/10 pt-2">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.06] hover:text-white"
              >
                Log in
              </Link>
            </li>

            <li>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="block rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
