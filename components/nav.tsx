"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/scan", label: "Authenticity Scan" },
  { href: "/agent", label: "Artisan Agent" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/dashboard", label: "Impact" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-cream-50/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          onClick={() => setOpen(false)}
        >
          <LogoMark className="h-9 w-9" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold text-maroon-800">
              KaarigarKavach
            </span>
            <span className="font-deva text-[11px] text-gold-700">
              कारीगर कवच
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => {
            const active =
              l.href === "/"
                ? pathname === "/"
                : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-maroon-50 text-maroon-800"
                    : "text-ink-600 hover:bg-ink-50 hover:text-maroon-800",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md border border-ink-200 p-2 text-ink-700 md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink-100 bg-cream-50 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {LINKS.map((l) => {
              const active =
                l.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm font-medium",
                    active
                      ? "bg-maroon-50 text-maroon-800"
                      : "text-ink-700 hover:bg-ink-50",
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kk-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a1530" />
          <stop offset="1" stopColor="#5e1422" />
        </linearGradient>
      </defs>
      <path
        d="M24 3 L42 9 V24 C42 34 34 41 24 45 C14 41 6 34 6 24 V9 Z"
        fill="url(#kk-shield)"
        stroke="#c9a227"
        strokeWidth="1.5"
      />
      {/* paisley / mango motif in gold */}
      <path
        d="M24 13 C30 13 32 18 29 23 C26.5 27 22 28 19.5 25.5 C17.5 23.5 18.5 20 21 19 C23 18.2 24 17 24 15 C24 14 24 13.5 24 13 Z"
        fill="#edc75a"
      />
      <circle cx="23.5" cy="16" r="1.3" fill="#7c1d2e" />
      <path
        d="M20 30 Q24 32 28 30"
        stroke="#edc75a"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
