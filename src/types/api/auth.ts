export type UserRole = "job-seeker" | "employer";

export type SeekerProfileSummary = {
  id: string;
  firstName: string;
  lastName: string | null;
};

export type EmployerCompanySummary = {
  id: string;
  name: string;
  slug: string;
  website: string | null;
};

export type EmployerProfileSummary = {
  id: string;
  jobTitle: string | null;
  company: EmployerCompanySummary;
};

export type AuthMeUser =
  | {
      id: string;
      role: "job-seeker";
      profile: SeekerProfileSummary;
    }
  | {
      id: string;
      role: "employer";
      profile: EmployerProfileSummary;
    };

export type AuthMeResponse = {
  authenticated: true;
  user: AuthMeUser;
};

export type AuthErrorResponse = {
  code?: string;
  error?: string;
  message?: string;
};