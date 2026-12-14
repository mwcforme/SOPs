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

export function SOPTabs({ tabs, toc }: { tabs: Tab[]; toc: TOCItem[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "all");
  const current = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  // Map section ID → tab ID for quick lookup.
  const sectionToTab = new Map<string, string>();
  for (const tab of tabs) {
    for (const section of tab.sections) {
      sectionToTab.set(section.id, tab.id);
    }
  }

  const scrollToSection = useCallback((sectionId: string) => {
    // Switch tab if needed.
    const targetTab = sectionToTab.get(sectionId);
    if (targetTab && targetTab !== activeTab) {
      setActiveTab(targetTab);
    }
    // Wait for render, then scroll.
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

  // Handle hash on load.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) scrollToSection(hash);
  }, []);

  return (
    <div className="flex gap-6">
      {/* Sidebar TOC */}
      <aside className="hidden lg:block w-56 shrink-0">
        <div className="sticky top-16">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">On this page</h3>
            <nav className="space-y-0.5">
              {toc.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left text-sm py-1.5 px-2 rounded truncate transition-colors ${
                    current?.sections.some((s) => s.id === item.id)
                      ? "text-blue-600 font-medium bg-blue-50"
                      : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  {item.title.replace(/^\d+\.\s*/, "")}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Tab bar */}
        {tabs.length > 1 && (
          <div className="flex gap-1 bg-white rounded-xl border border-gray-200 p-1.5 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? "bg-[#1a1a2e] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.label}
                <span className={`ml-1.5 text-xs ${activeTab === tab.id ? "text-gray-300" : "text-gray-400"}`}>
                  {tab.sections.length}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Sections */}
        <div className="space-y-6">
          {current?.sections.map((section) => (
            <div key={section.id} id={section.id} className="bg-white rounded-xl border border-gray-200 p-8 sop-article scroll-mt-16">
              <h2 className="text-xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                {section.title.replace(/^\d+\.\s*/, "")}
              </h2>
              <div
                className="prose prose-gray max-w-none"
                dangerouslySetInnerHTML={{ __html: section.html }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
