import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllSOPs, getSOPBySlug } from "@/lib/get-sops";
import { renderMarkdown } from "@/lib/markdown";
import { getBadge, getChangedSections } from "@/lib/badges";
import { SOPTabs } from "./sop-tabs";

export function generateStaticParams() {
  return getAllSOPs().map((sop) => ({ slug: sop.slug }));
}

const TYPE_LABELS: Record<string, string> = {
  "overview": "Overview",
  "how-to": "How To",
  "reference": "Reference",
  "edge-cases": "Edge Cases",
  "glossary": "Glossary",
  "dos-and-donts": "Do's & Don'ts",
};

const TYPE_ORDER = ["overview", "how-to", "reference", "edge-cases", "dos-and-donts", "glossary"];

export default async function SOPPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sop = getSOPBySlug(slug);
  if (!sop) notFound();
  const badge = getBadge(slug);
  const changedSections = getChangedSections(slug);

  const grouped = new Map<string, { id: string; title: string; html: string }[]>();
  for (const section of sop.sections) {
    const type = section.type;
    if (!grouped.has(type)) grouped.set(type, []);
    grouped.get(type)!.push({
      id: section.id,
      title: section.title,
      html: renderMarkdown(section.content),
    });
  }

  const tabs = TYPE_ORDER
    .filter((type) => grouped.has(type))
    .map((type) => ({
      id: type,
      label: TYPE_LABELS[type] || type,
      sections: grouped.get(type)!,
    }));

  if (tabs.length <= 1) {
    tabs.length = 0;
    tabs.push({
      id: "all",
      label: "Full Guide",
      sections: sop.sections.map((s) => ({
        id: s.id,
        title: s.title,
        html: renderMarkdown(s.content),
      })),
    });
  }

  const toc = sop.sections.map((s) => ({ id: s.id, title: s.title }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
      <Link href="/" className="text-sm text-[#C94F00] hover:text-[#A84200] hover:underline mb-3 sm:mb-4 inline-block">
        ← All SOPs
      </Link>

      <div className="bg-white rounded-xl border border-[#E2E4E9] p-4 sm:p-8 mb-4 sm:mb-6 relative">
        {badge && (
          <span className={`absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${badge === "new" ? "bg-[#C94F00] text-white" : "bg-[#0B1029] text-white"}`}>
            {badge}
          </span>
        )}
        <h1 className="text-xl sm:text-2xl font-bold text-[#0B0F19] mb-1">{sop.title}</h1>
        {sop.subtitle && <p className="text-sm sm:text-base text-[#6B7280] mb-3 sm:mb-4">{sop.subtitle}</p>}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-[#9CA3AF]">
          <span className="bg-[#F5F6F8] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded text-[#0B0F19] font-medium">{sop.audience}</span>
          <span>Updated {sop.lastUpdated}</span>
          <span className="bg-[#0B1029]/5 text-[#0B1029] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded font-medium">{sop.category}</span>
        </div>
      </div>

      <SOPTabs tabs={tabs} toc={toc} changedSections={changedSections} sopBadge={badge} />
    </div>
  );
}
