import Link from "next/link";

const links = {
  Services: [
    { label: "How It Works", href: "/how-it-works" },
    { label: "What's Tested", href: "/assessment" },
    { label: "Imaging & Scans", href: "/screening" },
    { label: "CAC Heart Scan", href: "/screening#cac" },
    { label: "Cleerly CCTA", href: "/screening#ccta" },
    { label: "CIMT Ultrasound", href: "/screening#cimt" },
    { label: "Whole Body MRI + Liquid Biopsy", href: "/screening#mri-biopsy" },
    { label: "Pricing", href: "/pricing" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "The Science", href: "/about#science" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Not Medical Advice", href: "/disclaimer" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <span className="w-7 h-7 rounded-full bg-[var(--color-teal)] flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[var(--color-ink)]" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-bold text-base text-white">
              Clarity<span className="text-[var(--color-teal)]">Cardio</span>
            </span>
          </Link>
          <p className="text-xs text-[var(--color-muted)] leading-relaxed max-w-xs">
            Clinician-reviewed cardio-metabolic risk reports built on ACC/AHA, NLA, and ESC guidelines.
          </p>
          <p className="text-xs text-[var(--color-subtle)] mt-4">
            For informational purposes only. Not a substitute for professional medical advice.
          </p>
        </div>

        {Object.entries(links).map(([section, items]) => (
          <div key={section}>
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">{section}</p>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-[var(--color-muted)] hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--color-border)] max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-2">
        <p className="text-xs text-[var(--color-subtle)]">© {new Date().getFullYear()} ClarityCardio. All rights reserved.</p>
        <p className="text-xs text-[var(--color-subtle)]">Based on ACC/AHA · NLA · ESC Clinical Guidelines</p>
      </div>
    </footer>
  );
}
