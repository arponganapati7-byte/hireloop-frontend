
import { createInternalNeonAuth } from "@neon/auth";

const authUrl = process.env.NEXT_PUBLIC_NEON_AUTH_URL;

if (!authUrl) {
  throw new Error("NEXT_PUBLIC_NEON_AUTH_URL is not configured.");
}

const neonAuth = createInternalNeonAuth(authUrl);

export const authClient = neonAuth.adapter;

export const getAuthJWT = neonAuth.getJWTToken;
