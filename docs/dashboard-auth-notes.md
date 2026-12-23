# Dashboard Authentication Behavior & Notes

## Observed Behavior (Confirmed)

1. **Opening `/dashboard/job-seeker` directly entered the dashboard without showing a login form first.**
2. **Opening `GET /api/v1/auth/me` directly returned:**
   `{"error":"Unauthorized","message":"Authentication token is required."}` (HTTP `401`).
3. **`GET /health` returned `status: "ok"`.**
4. **Opening `/api/v1/auth/onboarding` via browser `GET` returned `404`.**

## Confirmed Code Behavior vs. Unverified Assumptions

### Confirmed from source code
- **No server-side Next.js route guard:** Neither `src/app/dashboard/job-seeker/layout.tsx` nor `src/app/dashboard/employer/layout.tsx` checks authentication on the server; there is no `proxy.ts` or `middleware.ts`.
- **Client-side verification exists:** `DashboardGuard` (`src/components/dashboard/DashboardGuard.tsx`) blocks rendering `{children}` until `getAuthJWT()` returns a token and `GET /api/v1/auth/me` returns HTTP `200` with `authenticated: true` and a matching `user.role`. If no token exists or the API responds with `401`, it redirects to `/login?role=<role>&next=<currentPath>`.
- **Backend contract matches observed API responses:**
  - `GET /health` is an unauthenticated liveness route (`backend/src/app.ts`).
  - `GET /api/v1/auth/me` requires an `Authorization: Bearer <jwt>` header (`backend/src/plugins/auth.ts`). Calling it directly in a browser address bar sends no Bearer header, so `401 Unauthorized` is expected.
  - `/api/v1/auth/onboarding` only registers `POST` (`backend/src/app.ts`), so a browser `GET` returning `404` is expected.
- **Prior missing UI clarity:** Previously, `DashboardShell` had no visible account name/role indicator and no sign-out control, making it difficult to tell when a session was already active.

### Unverified assumptions (require browser DevTools verification)
- **Why `/dashboard/job-seeker` bypassed the login prompt in the reported session:** Most likely, the browser already held an active Neon Auth session from a prior login/registration, so `getAuthJWT()` succeeded silently. This has **not** been confirmed against the live browser's Network tab or Incognito session.
- **Alternative unverified possibility:** A stale cached build or browser state from before the current `DashboardGuard` code was running.
- **Environment origin/runtime matching:** Whether the running frontend origin matches the backend CORS allowlist (`http://localhost:3000`) at runtime is unverified here.

## UI Improvements Applied

- Typed `AuthMeUser`, `SeekerProfileSummary`, `EmployerProfileSummary`, and `EmployerCompanySummary` in `src/types/api/auth.ts` to match the existing `GET /api/v1/auth/me` contract (no API/backend changes).
- Added `DashboardAuthContext` (`src/components/dashboard/DashboardAuthContext.tsx`) so `DashboardGuard` shares the already-verified user object with `DashboardShell` without making duplicate `/api/v1/auth/me` calls.
- Added a **visible account indicator** (name/company, role/job title, online indicator dot, and initials/icon badge) in the `DashboardShell` header.
- Added a working **Sign out** button (powered by `authClient.signOut()`) in the desktop sidebar footer and compact mobile/tablet header, with disabled loading state and inline error feedback.
- Improved `DashboardGuard` loading and error states with clearer copy, accessible `role="status"` / `role="alert"` semantics, dedicated `PROFILE_ROLE_CONFLICT` messaging, sign-out actions on `incomplete`/`conflict` screens, and a fallback **Go to sign in** link on error screens.
- Removed the empty non-functional mobile menu button in `DashboardShell` (the horizontal scrollable mobile `<nav>` already handles mobile navigation).

## Verification Checklist for Developers

1. Open `/dashboard/job-seeker` in a fresh **Incognito / Private** window with DevTools → Network open.
   - Expected: redirects to `/login?role=job-seeker&next=%2Fdashboard%2Fjob-seeker`.
   - If it still opens the dashboard while signed out, inspect the status codes for Neon Auth session/token calls and `GET /api/v1/auth/me` (never share raw tokens or headers).
2. Sign in as a job seeker and confirm the header displays the user's name and `Job Seeker` indicator, then click **Sign out** and confirm redirect to `/login?role=job-seeker` and that revisiting `/dashboard/job-seeker` redirects back to login.

## Flagged for Dedicated Security / Architecture Review

These items are intentionally **not** changed here because they involve authentication/security architecture:

1. **Server-side route protection:** Moving or adding server-side session checks (`proxy.ts` / RSC) so unauthenticated requests redirect before client hydration.
2. **Public Neon Auth API usage:** `src/lib/auth/client.ts` currently imports `createInternalNeonAuth` (marked `@internal` in `@neon/auth` types).
3. **JWT audience (`aud`) verification:** `backend/src/plugins/auth.ts` checks `issuer` and `algorithms: ["EdDSA"]`, but does not verify `aud`. Confirm the claim emitted by Neon Auth before enforcing it.
4. **CORS configuration:** `backend/src/app.ts` hardcodes `origin: "http://localhost:3000"`.
5. **Profile onboarding recovery UI:** Accounts receiving `409 PROFILE_INCOMPLETE` still have no `/onboarding` page to complete setup after signing in.
