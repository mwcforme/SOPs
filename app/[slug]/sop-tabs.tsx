"use client";

import { useState } from "react";

interface Tab {
  id: string;
  label: string;
  sections: { id: string; title: string; html: string }[];
}

export function SOPTabs({ tabs }: { tabs: Tab[] }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "all");
  const current = tabs.find((t) => t.id === activeTab) ?? tabs[0];

  return (
    <>
      {/* Tab bar */}
      {tabs.length > 1 && (
        <div className="flex gap-1 bg-white rounded-xl border border-gray-200 p-1.5 mb-6 overflow-x-auto">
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

      {/* Content */}
      <div className="space-y-6">
        {current?.sections.map((section) => (
          <div key={section.id} id={section.id} className="bg-white rounded-xl border border-gray-200 p-8 sop-article">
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
    </>
  );
}
