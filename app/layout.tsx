import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllSOPs } from "@/lib/get-sops";

export const metadata: Metadata = {
  title: "MWC SOPs",
  description: "Men's Wellness Centers — Standard Operating Procedures",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sops = getAllSOPs();
  const categories = [...new Set(sops.map((s) => s.category))];

  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <header className="bg-[#1a1a2e] text-white sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 hover:opacity-90 shrink-0">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-sm">M</div>
              <span className="text-sm font-semibold hidden sm:inline">MWC SOPs</span>
            </Link>
            <nav className="flex items-center gap-1">
              <Link href="/" className="px-3 py-1.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap">
                Home
              </Link>
              {categories.map((cat) => {
                const catSOPs = sops.filter((s) => s.category === cat);
                const firstSOP = catSOPs[0];
                if (catSOPs.length === 1 && firstSOP) {
                  return (
                    <Link key={cat} href={`/${firstSOP.slug}`} className="px-3 py-1.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap">
                      {cat}
                    </Link>
                  );
                }
                return (
                  <div key={cat} className="relative group">
                    <Link href={firstSOP ? `/${firstSOP.slug}` : "/"} className="px-3 py-1.5 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap inline-block">
                      {cat}
                    </Link>
                    <div className="absolute left-0 top-full pt-1 hidden group-hover:block z-20">
                      <div className="bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-48">
                        {catSOPs.map((sop) => (
                          <Link key={sop.slug} href={`/${sop.slug}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            {sop.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}
