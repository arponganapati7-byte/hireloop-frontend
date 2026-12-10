export type NavKey = "home" | "jobs" | "about" | "how-it-works";

export type NavLink = {
  key: NavKey;
  href: string;
  label: string;
};

export const NAV_LINKS: readonly NavLink[] = [
  { key: "home", href: "/", label: "Home" },
  { key: "jobs", href: "/jobs", label: "Find Jobs" },
  { key: "about", href: "/about", label: "About Us" },
  { key: "how-it-works", href: "/how-it-works", label: "How It Works" },
];