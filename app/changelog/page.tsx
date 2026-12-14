import Link from "next/link";
import { getVersionHistory } from "@/lib/version";

export default function ChangelogPage() {
  const history = getVersionHistory(50);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <Link href="/" className="text-sm text-[#C94F00] hover:text-[#A84200] hover:underline mb-4 inline-block">
        ← All SOPs
      </Link>

      <div className="bg-white rounded-xl border border-[#E2E4E9] p-4 sm:p-8">
        <h1 className="text-xl sm:text-2xl font-bold text-[#0B0F19] mb-1">Version History</h1>
        <p className="text-sm text-[#6B7280] mb-6">Every change to the SOPs is tracked here. The version number increments automatically with each update to the content.</p>

        {history.length === 0 ? (
          <p className="text-[#6B7280]">No changes recorded yet.</p>
        ) : (
          <div className="space-y-0">
            {history.map((entry, i) => (
              <div key={entry.hash} className={`flex gap-4 py-3 ${i < history.length - 1 ? "border-b border-[#E2E4E9]" : ""}`}>
                <div className="shrink-0 w-16 sm:w-20">
                  <span className="inline-block bg-[#0B1029] text-white text-xs font-bold px-2 py-0.5 rounded">
                    v{entry.version}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0B0F19] truncate">{entry.message}</p>
                  <p className="text-xs text-[#9CA3AF] mt-0.5">{entry.date} · {entry.author} · {entry.hash}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
