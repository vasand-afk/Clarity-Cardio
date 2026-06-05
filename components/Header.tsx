"use client";
import Link from "next/link";
import { useState } from "react";

const nav = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "What's Tested", href: "/assessment" },
  { label: "Imaging & Scans", href: "/screening" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-ink)]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-7 h-7 rounded-full bg-[var(--color-teal)] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[var(--color-ink)]" stroke="currentColor" strokeWidth="2.5">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-bold text-lg tracking-tight text-white">
            Clarity<span className="text-[var(--color-teal)]">Cardio</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[var(--color-muted)] hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/pricing"
            className="text-sm px-4 py-2 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold hover:bg-[var(--color-teal-dark)] transition-colors"
          >
            Get Your Report
          </Link>
        </div>

        <button
          className="md:hidden text-[var(--color-muted)] hover:text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {open
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-4 flex flex-col gap-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm text-[var(--color-muted)] hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/pricing"
            onClick={() => setOpen(false)}
            className="text-sm px-4 py-2 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-center hover:bg-[var(--color-teal-dark)] transition-colors"
          >
            Get Your Report
          </Link>
        </div>
      )}
    </header>
  );
}
