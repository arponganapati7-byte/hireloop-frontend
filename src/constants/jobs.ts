import type { Job, JobType, WorkMode } from "@/types/job";

export const JOB_TYPES: readonly JobType[] = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
];

export const WORK_MODES: readonly WorkMode[] = ["Remote", "Hybrid", "On-site"];

/**
 * Sample listings used while the backend does not exist yet.
 * Replace with data from the API in the job management phase.
 */
export const sampleJobs: Job[] = [
  {
    id: "job-01",
    company: "TechNova",
    initials: "TN",
    role: "Senior Frontend Developer",
    summary:
      "Build and maintain a fast, accessible React interface used by thousands of customers every day.",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    salary: "$80k - $110k",
    category: "Development",
    color: "from-violet-500/30 to-indigo-500/10",
    posted: "2 days ago",
    featured: true,
  },
  {
    id: "job-02",
    company: "Creative Studio",
    initials: "CS",
    role: "UI/UX Product Designer",
    summary:
      "Own the design of new product features, from research and wireframes to polished, tested interfaces.",
    location: "New York, USA",
    type: "Full-time",
    workMode: "On-site",
    salary: "$65k - $90k",
    category: "Design",
    color: "from-fuchsia-500/30 to-purple-500/10",
    posted: "1 day ago",
    featured: true,
  },
  {
    id: "job-03",
    company: "DataSphere",
    initials: "DS",
    role: "Data Analyst",
    summary:
      "Turn raw business data into clear dashboards and insights that help teams make better decisions.",
    location: "London, UK",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$55k - $75k",
    category: "Data & Analytics",
    color: "from-blue-500/30 to-violet-500/10",
    posted: "3 days ago",
    featured: true,
  },
  {
    id: "job-04",
    company: "CloudBridge",
    initials: "CB",
    role: "Backend Engineer (Node.js)",
    summary:
      "Design secure, well-tested APIs and services on a modern TypeScript and PostgreSQL stack.",
    location: "Remote",
    type: "Full-time",
    workMode: "Remote",
    salary: "$90k - $125k",
    category: "Development",
    color: "from-cyan-500/30 to-blue-500/10",
    posted: "1 week ago",
  },
  {
    id: "job-05",
    company: "BrightPath Learning",
    initials: "BP",
    role: "Content Designer",
    summary:
      "Create engaging lesson content and learning journeys for an online education platform.",
    location: "Toronto, Canada",
    type: "Part-time",
    workMode: "Hybrid",
    salary: "$30k - $42k",
    category: "Education",
    color: "from-amber-500/30 to-orange-500/10",
    posted: "4 days ago",
  },
  {
    id: "job-06",
    company: "Orbit Finance",
    initials: "OF",
    role: "Financial Analyst",
    summary:
      "Support budgeting, forecasting and reporting for a growing fintech company.",
    location: "Singapore",
    type: "Full-time",
    workMode: "On-site",
    salary: "$60k - $85k",
    category: "Finance",
    color: "from-emerald-500/30 to-teal-500/10",
    posted: "5 days ago",
  },
  {
    id: "job-07",
    company: "GreenLeaf Energy",
    initials: "GE",
    role: "Marketing Intern",
    summary:
      "Learn digital marketing hands-on by helping plan campaigns, write content and track results.",
    location: "Berlin, Germany",
    type: "Internship",
    workMode: "Hybrid",
    salary: "$1.5k - $2k / month",
    category: "Marketing",
    color: "from-lime-500/30 to-green-500/10",
    posted: "4 days ago",
  },
  {
    id: "job-08",
    company: "Pixel Forge",
    initials: "PF",
    role: "QA Automation Engineer",
    summary:
      "Write automated end-to-end tests and help the team ship reliable releases with confidence.",
    location: "Remote",
    type: "Contract",
    workMode: "Remote",
    salary: "$45 - $60 / hr",
    category: "Development",
    color: "from-rose-500/30 to-pink-500/10",
    posted: "5 days ago",
  },
  {
    id: "job-09",
    company: "Harbor Health",
    initials: "HH",
    role: "Customer Success Manager",
    summary:
      "Help healthcare clinics get the most from our software and build long-term customer relationships.",
    location: "Austin, USA",
    type: "Full-time",
    workMode: "Hybrid",
    salary: "$58k - $78k",
    category: "Customer Support",
    color: "from-sky-500/30 to-indigo-500/10",
    posted: "6 days ago",
  },
];