import type { Role } from "@/types/auth";

/**
 * Returns a safe, same-site path for post-login redirects.
 * Anything that is not a plain relative path (full URLs, protocol-relative
 * URLs like //evil.com, backslash tricks) falls back to `fallback`.
 * This prevents open-redirect attacks via the `next` query parameter.
 */
export function getSafeRedirectPath(
  value: string | null | undefined,
  fallback = "/"
): string {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return fallback;
  }

  try {
    const base = "http://localhost";
    const url = new URL(value, base);
    if (url.origin !== base) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

function buildAuthHref(page: "login" | "register", role: Role, next?: string) {
  const params = new URLSearchParams({ role });

  if (next) {
    params.set("next", getSafeRedirectPath(next));
  }

  return `/${page}?${params.toString()}`;
}

export function loginHref(role: Role, next?: string) {
  return buildAuthHref("login", role, next);
}

export function registerHref(role: Role, next?: string) {
  return buildAuthHref("register", role, next);
}