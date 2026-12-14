import Link from "next/link";
import { getAllSOPs } from "@/lib/get-sops";

const CATEGORY_ICONS: Record<string, string> = {
  "Contact Center": "📞",
  "Pipeline": "📋",
  "General": "📄",
};

const CATEGORY_COLORS: Record<string, string> = {
  "Contact Center": "border-l-blue-500",
  "Pipeline": "border-l-orange-500",
  "General": "border-l-gray-400",
};

export default function Home() {
  const sops = getAllSOPs();
  const categories = [...new Set(sops.map((s) => s.category))];

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Standard Operating Procedures</h2>
        <p className="text-gray-500 max-w-xl">
          The single source of truth for how we work. Every procedure is versioned — when a process changes, the SOP updates here and everyone sees the latest.
        </p>
      </div>

      {/* Category grid */}
      {categories.map((cat) => (
        <div key={cat} className="mb-10">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
            {CATEGORY_ICONS[cat] || "📄"} {cat}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sops.filter((s) => s.category === cat).map((sop) => (
              <Link key={sop.slug} href={`/${sop.slug}`} className="group">
                <div className={`bg-white rounded-lg border border-gray-200 border-l-4 ${CATEGORY_COLORS[cat] || "border-l-gray-400"} p-5 hover:shadow-md transition-shadow`}>
                  <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 mb-1">{sop.title}</h4>
                  {sop.subtitle && <p className="text-sm text-gray-500 mb-3">{sop.subtitle}</p>}
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="bg-gray-100 px-2 py-0.5 rounded">{sop.audience}</span>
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
