import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllSOPs, getSOPBySlug } from "@/lib/get-sops";
import { renderMarkdown } from "@/lib/markdown";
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

  // Group sections by type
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

  // Build tabs in a consistent order
  const tabs = TYPE_ORDER
    .filter((type) => grouped.has(type))
    .map((type) => ({
      id: type,
      label: TYPE_LABELS[type] || type,
      sections: grouped.get(type)!,
    }));

  // If only one tab type, show everything flat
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

  // Table of contents from all sections
  const toc = sop.sections.map((s) => ({ id: s.id, title: s.title }));

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Breadcrumb */}
      <Link href="/" className="text-sm text-blue-600 hover:underline mb-4 inline-block">
        ← All SOPs
      </Link>

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{sop.title}</h1>
            {sop.subtitle && <p className="text-gray-500 mb-4">{sop.subtitle}</p>}
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <span className="bg-gray-100 px-2.5 py-1 rounded text-gray-600 font-medium">{sop.audience}</span>
              <span>Updated {sop.lastUpdated}</span>
              <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded font-medium">{sop.category}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar TOC */}
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-16 bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">On this page</h3>
            <nav className="space-y-1">
              {toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block text-sm text-gray-600 hover:text-blue-600 py-1 truncate"
                >
                  {item.title.replace(/^\d+\.\s*/, "")}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content with tabs */}
        <div className="flex-1 min-w-0">
          <SOPTabs tabs={tabs} />
        </div>
      </div>
    </div>
  );
}
