"use client";

import { useState } from "react";
import Link from "next/link";

interface NavItem {
  category: string;
  sops: { slug: string; title: string }[];
}

export function MobileMenu({ navItems }: { navItems: NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 text-white/70 hover:text-white rounded-md"
        aria-label="Menu"
      >
        {open ? (
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="6" y1="18" x2="18" y2="6" />
          </svg>
        ) : (
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        )}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-14 bg-[#0B1029] border-t border-white/10 z-20">
          <nav className="max-w-7xl mx-auto px-4 py-3 space-y-1">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-md"
            >
              Home
            </Link>
            {navItems.map(({ category, sops }) => (
              <div key={category}>
                <span className="block px-4 pt-3 pb-1 text-[11px] font-semibold text-white/40 uppercase tracking-wider">
                  {category}
                </span>
                {sops.map((sop) => (
                  <Link
                    key={sop.slug}
                    href={`/${sop.slug}`}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-md"
                  >
                    {sop.title}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
