export type JobType = "Full-time" | "Part-time" | "Contract" | "Internship";

export type WorkMode = "Remote" | "Hybrid" | "On-site";

export type Job = {
  id: string;
  company: string;
  initials: string;
  role: string;
  summary: string;
  location: string;
  type: JobType;
  workMode: WorkMode;
  salary: string;
  category: string;
  /** Tailwind gradient classes for the company logo tile */
  color: string;
  posted: string;
  featured?: boolean;
};