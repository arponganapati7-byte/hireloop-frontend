import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";
import { loginHref, registerHref } from "@/lib/auth-redirect";

export default function PostJobBanner() {
  return (
    <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-16 lg:pb-28">
      <div className="mx-auto max-w-[1200px] rounded-3xl border border-[#8B7CC7]/25 bg-gradient-to-br from-[#2A1E4D]/80 to-[#17112B] p-8 sm:p-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B7CC7] to-[#5A3B8C]">
              <Building2 size={26} />
            </div>

            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Hiring? Post your opportunity.
              </h2>

              <p className="mt-3 max-w-xl leading-7 text-[#A9A3BD]">
                Create an employer account to publish jobs, review applicants
                and manage your hiring in one place.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
            <Link
              href={registerHref("employer")}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B7CC7] to-[#5A3B8C] px-6 py-3.5 text-sm font-semibold shadow-lg shadow-[#5A3B8C]/20 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Create employer account
              <ArrowRight size={17} />
            </Link>

            <Link
              href={loginHref("employer", "/employer/jobs/new")}
              className="flex items-center justify-center rounded-xl border border-[#8B7CC7]/30 px-6 py-3.5 text-sm font-semibold text-[#C9C2E3] transition hover:border-[#8B7CC7]/60 hover:text-white"
            >
              Log in to post a job
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}