export type UserRole = "job-seeker" | "employer";

export type AuthMeResponse = {
  authenticated: true;
  user: {
    id: string;
    role: UserRole;
    profile: Record<string, unknown>;
  };
};

export type AuthErrorResponse = {
  code?: string;
  error?: string;
  message?: string;
};