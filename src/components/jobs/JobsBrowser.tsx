"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import JobCard from "@/components/jobs/JobCard";
import { JOB_TYPES, WORK_MODES } from "@/constants/jobs";
import type { Job } from "@/types/job";

type JobsBrowserProps = {
  jobs: Job[];
};

const ALL = "all";

const fieldLabel = "mb-2 block text-xs text-[#A9A3BD]";

const selectClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.045] px-4 py-3 text-sm text-white outline-none transition focus:border-[#8B7CC7] [color-scheme:dark]";

export default function JobsBrowser({ jobs }: JobsBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);
  const [type, setType] = useState(ALL);
  const [mode, setMode] = useState(ALL);

  const categories = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.category))).sort(),
    [jobs]
  );

  const filteredJobs = useMemo(() => {
    const term = query.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesQuery =
        term === "" ||
        [job.role, job.company, job.category, job.location].some((value) =>
          value.toLowerCase().includes(term)
        );

      return (
        matchesQuery &&
        (category === ALL || job.category === category) &&
        (type === ALL || job.type === type) &&
        (mode === ALL || job.workMode === mode)
      );
    });
  }, [jobs, query, category, type, mode]);

  const hasActiveFilters =
    query.trim() !== "" || category !== ALL || type !== ALL || mode !== ALL;

  function resetFilters() {
    setQuery("");
    setCategory(ALL);
    setType(ALL);
    setMode(ALL);
  }

  return (
    <div>
      {/* Search and filters */}
      <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4 shadow-2xl shadow-purple-950/30 backdrop-blur-xl md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div>
          <label htmlFor="jobs-search" className={fieldLabel}>
            Search
          </label>

          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A99AE2]"
            />

            <input
              id="jobs-search"
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Job title, company or city"
              autoComplete="off"
              className="w-full rounded-xl border border-white/10 bg-white/[0.045] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-[#77718D] focus:border-[#8B7CC7]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="jobs-category" className={fieldLabel}>
            Category
          </label>

          <select
            id="jobs-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={selectClass}
          >
            <option value={ALL}>All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="jobs-type" className={fieldLabel}>
            Job type
          </label>

          <select
            id="jobs-type"
            value={type}
            onChange={(event) => setType(event.target.value)}
            className={selectClass}
          >
            <option value={ALL}>All types</option>
            {JOB_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="jobs-mode" className={fieldLabel}>
            Work mode
          </label>

          <select
            id="jobs-mode"
            value={mode}
            onChange={(event) => setMode(event.target.value)}
            className={selectClass}
          >
            <option value={ALL}>All modes</option>
            {WORK_MODES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result summary */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-[#A9A3BD]">
          Showing{" "}
          <span className="font-semibold text-white">{filteredJobs.length}</span>{" "}
          of {jobs.length} jobs
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-medium text-[#B6A7F0] transition hover:text-white"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      {filteredJobs.length > 0 ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} variant="listing" />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-white/[0.08] bg-white/[0.035] px-6 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5A3B8C]/25 text-[#C9C2E3]">
            <SearchX size={26} />
          </div>

          <h3 className="mt-6 text-xl font-semibold">No jobs match your search</h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-[#A9A3BD]">
            Try a different keyword or remove some filters to see more
            opportunities.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-xl border border-[#8B7CC7]/25 bg-[#5A3B8C]/15 px-5 py-3 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/50 hover:bg-[#5A3B8C]/30 hover:text-white"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}