import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
      <body className="bg-[#F5F6F8] text-[#0B0F19] antialiased">
        <header className="bg-[#0B1029] sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 h-14 flex items-center gap-10">
            <Link href="/" className="shrink-0 hover:opacity-90">
              <Image
                src="/logos/mwc-wordmark-white.svg"
                alt="Men's Wellness Centers"
                width={140}
                height={28}
                priority
              />
            </Link>
            <div className="h-5 w-px bg-white/20" />
            <nav className="flex items-center gap-1">
              <Link href="/" className="px-3 py-1.5 text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap transition-colors">
                Home
              </Link>
              {categories.map((cat) => {
                const catSOPs = sops.filter((s) => s.category === cat);
                const firstSOP = catSOPs[0];
                if (catSOPs.length === 1 && firstSOP) {
                  return (
                    <Link key={cat} href={`/${firstSOP.slug}`} className="px-3 py-1.5 text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap transition-colors">
                      {cat}
                    </Link>
                  );
                }
                return (
                  <div key={cat} className="relative group">
                    <Link href={firstSOP ? `/${firstSOP.slug}` : "/"} className="px-3 py-1.5 text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap inline-block transition-colors">
                      {cat}
                    </Link>
                    <div className="absolute left-0 top-full pt-1 hidden group-hover:block z-20">
                      <div className="bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-48">
                        {catSOPs.map((sop) => (
                          <Link key={sop.slug} href={`/${sop.slug}`} className="block px-4 py-2 text-sm text-[#0B0F19] hover:bg-[#F5F6F8]">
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
