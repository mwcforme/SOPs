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
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/"><h1>MWC Standard Operating Procedures</h1></Link>
        </header>
        <nav className="site-nav">
          <Link href="/">Home</Link>
          {sops.map((sop) => (
            <Link key={sop.slug} href={`/${sop.slug}`}>{sop.title}</Link>
          ))}
        </nav>
        {children}
      </body>
    </html>
  );
}
