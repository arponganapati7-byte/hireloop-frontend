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

  // Close the menu when the Escape key is pressed.
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-[#C9C2E3] transition hover:text-white"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-20 mt-2 rounded-2xl border border-white/[0.09] bg-[#17112B] p-3 shadow-2xl shadow-purple-950/40"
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

            {/* The Log in link is hidden in the navbar on very small screens */}
            <li className="sm:hidden">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-[#C9C2E3] transition hover:bg-white/[0.06] hover:text-white"
              >
                Log in
              </Link>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}