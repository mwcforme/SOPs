import Link from "next/link";
import { getAllSOPs } from "@/lib/get-sops";

const CATEGORY_COLORS: Record<string, string> = {
  "Contact Center": "border-l-[#C94F00]",
  "Pipeline": "border-l-[#E87A2E]",
  "Sales Operations": "border-l-[#0B1029]",
  "Onboarding": "border-l-[#C94F00]",
  "General": "border-l-[#0B1029]",
};

export default function Home() {
  const sops = getAllSOPs();
  const categories = [...new Set(sops.map((s) => s.category))];

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-[#0B0F19] mb-2">Standard Operating Procedures</h2>
        <p className="text-[#6B7280] max-w-xl">
          The single source of truth for how we work. Every procedure is versioned — when a process changes, the SOP updates here and everyone sees the latest.
        </p>
      </div>

      {categories.map((cat) => (
        <div key={cat} className="mb-10">
          <h3 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-4">
            {cat}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sops.filter((s) => s.category === cat).map((sop) => (
              <Link key={sop.slug} href={`/${sop.slug}`} className="group">
                <div className={`bg-white rounded-lg border border-[#E2E4E9] border-l-4 ${CATEGORY_COLORS[cat] || "border-l-[#0B1029]"} p-5 hover:shadow-md transition-shadow`}>
                  <h4 className="font-semibold text-[#0B0F19] group-hover:text-[#C94F00] mb-1">{sop.title}</h4>
                  {sop.subtitle && <p className="text-sm text-[#6B7280] mb-3">{sop.subtitle}</p>}
                  <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                    <span className="bg-[#F5F6F8] text-[#0B0F19] px-2 py-0.5 rounded font-medium">{sop.audience}</span>
                    <span>{sop.lastUpdated}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}
