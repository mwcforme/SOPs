"use client";

import { useState, useCallback, useEffect } from "react";

interface Tab {
  id: string;
  label: string;
  sections: { id: string; title: string; html: string }[];
}

interface TOCItem {
  id: string;
  title: string;
}

export function SOPTabs({ tabs, toc, changedSections, sopBadge }: { tabs: Tab[]; toc: TOCItem[]; changedSections?: Set<string>; sopBadge?: string | null }) {
  const changed = changedSections ?? new Set<string>();
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "all");
  const current = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  const sectionToTab = new Map<string, string>();
  for (const tab of tabs) {
    for (const section of tab.sections) {
      sectionToTab.set(section.id, tab.id);
    }
  }

  const scrollToSection = useCallback((sectionId: string) => {
    const targetTab = sectionToTab.get(sectionId);
    if (targetTab && targetTab !== activeTab) {
      setActiveTab(targetTab);
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const headerHeight = 60;
          const y = el.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
    });
  }, [activeTab, sectionToTab]);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) scrollToSection(hash);
  }, []);

  return (
    <div className="flex gap-6">
      {/* Sidebar TOC — desktop only */}
      <aside className="hidden lg:block w-64 shrink-0">
        <div className="sticky top-16">
          <div className="bg-white rounded-xl border border-[#E2E4E9] p-4">
            <h3 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider mb-3">On this page</h3>
            <nav className="space-y-0.5">
              {toc.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left text-sm py-1.5 px-2 rounded transition-colors text-wrap ${
                    current?.sections.some((s) => s.id === item.id)
                      ? "text-[#C94F00] font-medium bg-[#C94F00]/5"
                      : "text-[#6B7280] hover:text-[#C94F00] hover:bg-[#F5F6F8]"
                  }`}
                >
                  {item.title.replace(/^\d+\.\s*/, "")}
                  {changed.has(item.id) && (
                    <span className={`ml-1.5 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${sopBadge === "new" ? "bg-[#C94F00] text-white" : "bg-[#0B1029] text-white"}`}>
                      {sopBadge === "new" ? "new" : "updated"}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Tab bar — horizontally scrollable on mobile */}
        {tabs.length > 1 && (
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 mb-4 sm:mb-6">
            <div className="inline-flex gap-1 bg-white rounded-xl border border-[#E2E4E9] p-1.5 min-w-max">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-[#0B1029] text-white"
                      : "text-[#6B7280] hover:bg-[#F5F6F8]"
                  }`}
                >
                  {tab.label}
                  <span className={`ml-1 sm:ml-1.5 text-[10px] sm:text-xs ${activeTab === tab.id ? "text-white/50" : "text-[#9CA3AF]"}`}>
                    {tab.sections.length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sections */}
        <div className="space-y-4 sm:space-y-6">
          {current?.sections.map((section) => (
            <div key={section.id} id={section.id} className="bg-white rounded-xl border border-[#E2E4E9] p-4 sm:p-8 sop-article scroll-mt-16">
              <h2 className="text-lg sm:text-xl font-bold text-[#0B0F19] mb-3 sm:mb-4 pb-3 border-b border-[#E2E4E9] flex items-center gap-2 flex-wrap">
                {section.title.replace(/^\d+\.\s*/, "")}
                {changed.has(section.id) && (
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${sopBadge === "new" ? "bg-[#C94F00] text-white" : "bg-[#0B1029] text-white"}`}>
                    {sopBadge === "new" ? "new" : "updated"}
                  </span>
                )}
              </h2>
              <div
                className="prose prose-gray max-w-none overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: section.html }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
