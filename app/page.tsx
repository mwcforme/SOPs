import Link from "next/link";
import { getAllSOPs } from "@/lib/get-sops";
import { getLatestVersion } from "@/lib/version";
import { getAllBadges } from "@/lib/badges";

const CATEGORY_COLORS: Record<string, string> = {
  "Contact Center": "border-l-[#C94F00]",
  "Pipeline": "border-l-[#E87A2E]",
  "Sales Operations": "border-l-[#0B1029]",
  "Onboarding": "border-l-[#C94F00]",
  "General": "border-l-[#0B1029]",
  "Technical": "border-l-[#6B7280]",
};

const BADGE_STYLES: Record<string, string> = {
  new: "bg-[#C94F00] text-white",
  updated: "bg-[#0B1029] text-white",
};

export default function Home() {
  const sops = getAllSOPs();
  const latest = getLatestVersion();
  const badges = getAllBadges(sops.map((s) => s.slug));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {latest && (
        <div className="bg-[#0B1029] text-white rounded-lg px-4 py-2.5 mb-6 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span>
            <strong>Version {latest.version}</strong> — Last updated {latest.date} by {latest.author}
          </span>
          <Link href="/changelog" className="text-white/60 hover:text-white text-xs underline underline-offset-2">
            View changelog
          </Link>
        </div>
      )}

      <div className="mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-2xl font-bold text-[#0B0F19] mb-2">Standard Operating Procedures</h2>
        <p className="text-sm sm:text-base text-[#6B7280] max-w-xl">
          The single source of truth for how we work. Every procedure is versioned — when a process changes, the SOP updates here and everyone sees the latest.
        </p>
      </div>

      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {sops.map((sop) => {
          const badge = badges[sop.slug];
          return (
            <Link key={sop.slug} href={`/${sop.slug}`} className="group">
              <div className={`bg-white rounded-lg border border-[#E2E4E9] border-l-4 ${CATEGORY_COLORS[sop.category] || "border-l-[#0B1029]"} p-4 sm:p-5 hover:shadow-md transition-shadow h-full flex flex-col relative`}>
                {badge && (
                  <span className={`absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${BADGE_STYLES[badge]}`}>
                    {badge}
                  </span>
                )}
                <div className="mb-2 sm:mb-3">
                  <span className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider">{sop.category}</span>
                </div>
                <h4 className="font-semibold text-[15px] sm:text-base text-[#0B0F19] group-hover:text-[#C94F00] mb-1">{sop.title}</h4>
                {sop.subtitle && <p className="text-xs sm:text-sm text-[#6B7280] mb-2 sm:mb-3">{sop.subtitle}</p>}
                <div className="mt-auto flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] sm:text-xs text-[#9CA3AF]">
                  <span className="bg-[#F5F6F8] text-[#0B0F19] px-2 py-0.5 rounded font-medium">{sop.audience}</span>
                  <span>{sop.lastUpdated}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
