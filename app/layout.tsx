import "./globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllSOPs } from "@/lib/get-sops";
import { MobileMenu } from "./mobile-menu";

export const metadata: Metadata = {
  title: "MWC SOPs",
  description: "Men's Wellness Centers — Standard Operating Procedures",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const sops = getAllSOPs();
  const categories = [...new Set(sops.map((s) => s.category))];
  const navItems = categories.map((cat) => ({
    category: cat,
    sops: sops.filter((s) => s.category === cat),
  }));

  return (
    <html lang="en">
      <body className="bg-[#F5F6F8] text-[#0B0F19] antialiased min-w-0">
        <header className="bg-[#0B1029] sticky top-0 z-10 w-full overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between w-full">
            <Link href="/" className="shrink-0 hover:opacity-90">
              <Image
                src="/logos/mwc-wordmark-white.svg"
                alt="Men's Wellness Centers"
                width={120}
                height={24}
                className="sm:w-[140px] sm:h-[28px]"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1 ml-10">
              <Link href="/" className="px-3 py-1.5 text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap transition-colors">
                Home
              </Link>
              {navItems.map(({ category, sops: catSOPs }) => {
                const firstSOP = catSOPs[0];
                return (
                  <Link key={category} href={firstSOP ? `/${firstSOP.slug}` : "/"} className="px-3 py-1.5 text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-md whitespace-nowrap transition-colors">
                    {category}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile menu */}
            <MobileMenu navItems={navItems} />
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}
