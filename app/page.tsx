import Link from "next/link";

const steps = [
  {
    num: "01",
    title: "Order Online",
    body: "Complete a 5-minute clinical health survey. No doctor referral needed. Choose the assessment tier that fits your goals.",
  },
  {
    num: "02",
    title: "Blood Draw at LabCorp",
    body: "Visit any LabCorp location near you — over 2,000 nationwide. Takes under 10 minutes. No fasting required for most panels.",
  },
  {
    num: "03",
    title: "Receive Your Report",
    body: "Within 3–5 business days, your personalized risk report is ready. A clinician reviews every result before it reaches you.",
  },
];

const biomarkerGroups = [
  {
    icon: "🫀",
    title: "Lipid Particles",
    markers: ["ApoB", "LDL-P (NMR)", "sdLDL", "HDL-P", "Lp(a)"],
    insight: "Standard cholesterol panels miss up to 40% of high-risk patients. Particle number tells the full story.",
  },
  {
    icon: "🔥",
    title: "Inflammation",
    markers: ["hs-CRP", "GlycA", "Fibrinogen", "IL-6", "Homocysteine"],
    insight: "Chronic low-grade inflammation is a primary driver of plaque rupture — independent of LDL.",
  },
  {
    icon: "⚡",
    title: "Metabolic Health",
    markers: ["Fasting Insulin", "HOMA-IR", "HbA1c", "LP-IR Score", "Fasting Glucose"],
    insight: "Insulin resistance precedes type 2 diabetes by a decade. Early detection changes outcomes.",
  },
  {
    icon: "🧬",
    title: "Genetic Risk",
    markers: ["Lp(a) — genetically fixed", "ApoE genotype", "MTHFR status"],
    insight: "1 in 5 people carry elevated Lp(a) — a risk factor unaffected by diet or statins.",
  },
  {
    icon: "🫁",
    title: "Organ Function",
    markers: ["eGFR (kidney)", "ALT/AST (liver)", "TSH (thyroid)", "Uric acid"],
    insight: "Cardio-metabolic risk does not exist in isolation — organ crosstalk matters.",
  },
  {
    icon: "📊",
    title: "Composite Scores",
    markers: ["ASCVD 10-year risk", "PREVENT score", "Metabolic severity", "Diabetic risk score"],
    insight: "Every score mapped against ACC/AHA, NLA, and ESC guidelines for your age and sex.",
  },
];

const trustSignals = [
  { value: "25+", label: "Biomarkers analyzed" },
  { value: "3", label: "Major clinical guidelines" },
  { value: "100%", label: "Clinician-reviewed reports" },
  { value: "<5 days", label: "Results turnaround" },
];

const comparisonRows = [
  { marker: "ApoB / LDL Particle Number", standard: false, clarity: true },
  { marker: "Lipoprotein(a) — Lp(a)", standard: false, clarity: true },
  { marker: "NMR Lipoprofile", standard: false, clarity: true },
  { marker: "Insulin Resistance (LP-IR)", standard: false, clarity: true },
  { marker: "hs-CRP & GlycA Inflammation", standard: false, clarity: true },
  { marker: "10-Year ASCVD Score (PREVENT)", standard: "basic", clarity: true },
  { marker: "Total Cholesterol / LDL-C", standard: true, clarity: true },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-28 px-6">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-[var(--color-teal)] opacity-[0.04] blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-6 border border-[var(--color-teal)]/30 bg-[var(--color-teal)]/5 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)] animate-pulse" />
              ACC/AHA · NLA · ESC Guidelines
            </span>
            <h1 className="text-5xl md:text-6xl leading-[1.1] text-white mb-6">
              Know your<br />
              <span className="text-[var(--color-teal)]">cardiovascular</span><br />
              risk. Act on it.
            </h1>
            <p className="text-lg text-[var(--color-muted)] leading-relaxed mb-8 max-w-md">
              Standard checkups miss the biomarkers that predict heart attacks and strokes years in advance. ClarityCardio delivers a clinician-reviewed, 25+ biomarker report with clear, personalized action steps.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/pricing"
                className="px-6 py-3 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-teal-dark)] transition-colors"
              >
                Get Your Risk Report
              </Link>
              <Link
                href="/assessment"
                className="px-6 py-3 rounded-full border border-[var(--color-border)] text-[var(--color-muted)] text-sm hover:text-white hover:border-[var(--color-muted)] transition-colors"
              >
                See What&apos;s Tested →
              </Link>
            </div>
          </div>

          {/* Sample risk card */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-1">
              <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest">Your Risk Profile</p>
              <span className="text-xs text-[var(--color-muted)]">Sample Report</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-5">10-Year ASCVD Risk</h3>

            <div className="bg-[var(--color-surface-2)] rounded-xl p-4 mb-5">
              <div className="flex items-end gap-2 mb-1">
                <span className="text-5xl font-bold text-[var(--color-moderate)]">14.2</span>
                <span className="text-xl text-[var(--color-muted)] mb-1">%</span>
              </div>
              <p className="text-xs text-[var(--color-muted)]">Borderline-to-Intermediate — actionable now</p>
              <div className="mt-3 h-2 rounded-full bg-[var(--color-surface-3)] overflow-hidden flex">
                <div className="bg-[var(--color-optimal)] w-[28%] h-full" />
                <div className="bg-[var(--color-moderate)] w-[45%] h-full" />
                <div className="bg-[var(--color-elevated)] w-[27%] h-full" />
              </div>
              <div className="flex justify-between text-[10px] text-[var(--color-subtle)] mt-1">
                <span>Low &lt;7.5%</span>
                <span>Intermediate</span>
                <span>High &gt;20%</span>
              </div>
            </div>

            <div className="space-y-0">
              {[
                { label: "ApoB", value: "112 mg/dL", dot: "bg-[var(--color-moderate)]" },
                { label: "Lp(a)", value: "38 nmol/L", dot: "bg-[var(--color-optimal)]" },
                { label: "hs-CRP", value: "2.8 mg/L", dot: "bg-[var(--color-moderate)]" },
                { label: "LP-IR Score", value: "61", dot: "bg-[var(--color-elevated)]" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2.5 border-b border-[var(--color-border)] last:border-0">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${row.dot}`} />
                    <span className="text-sm text-[var(--color-off-white)]">{row.label}</span>
                  </div>
                  <span className="text-sm font-mono text-[var(--color-muted)]">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 p-3 bg-[var(--color-teal)]/10 border border-[var(--color-teal)]/20 rounded-lg">
              <p className="text-xs text-[var(--color-teal)] font-semibold mb-1">Top Action: Discuss statin therapy with your physician</p>
              <p className="text-[11px] text-[var(--color-muted)]">Your ApoB + LP-IR pattern meets NLA threshold for lipid-lowering consideration. Report includes guideline citation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-[var(--color-surface)] border-y border-[var(--color-border)] py-8 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {trustSignals.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-[var(--color-teal)]">{s.value}</p>
              <p className="text-xs text-[var(--color-muted)] mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-3">Simple Process</p>
            <h2 className="text-4xl text-white">From order to insight<br />in under a week</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-7 hover:border-[var(--color-teal)]/40 transition-colors"
              >
                <span className="text-xs font-mono font-bold text-[var(--color-teal)] mb-4 block">{step.num}</span>
                <h3 className="text-xl text-white mb-3">{step.title}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/how-it-works" className="text-sm text-[var(--color-teal)] hover:underline">
              Full process walkthrough →
            </Link>
          </div>
        </div>
      </section>

      {/* Biomarker Groups */}
      <section className="py-24 px-6 bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-3">25+ Biomarkers</p>
            <h2 className="text-4xl text-white">What your report covers</h2>
            <p className="text-[var(--color-muted)] mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              Six clinically validated domains. Every marker chosen because it independently predicts cardiovascular or metabolic disease events.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {biomarkerGroups.map((group) => (
              <div
                key={group.title}
                className="bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-2xl p-6 hover:border-[var(--color-teal)]/40 transition-colors"
              >
                <span className="text-3xl mb-4 block">{group.icon}</span>
                <h3 className="text-lg text-white mb-2">{group.title}</h3>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {group.markers.map((m) => (
                    <span key={m} className="text-[11px] font-mono bg-[var(--color-surface-3)] text-[var(--color-muted)] px-2 py-0.5 rounded">
                      {m}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[var(--color-subtle)] leading-relaxed border-t border-[var(--color-border)] pt-3">{group.insight}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/assessment" className="text-sm text-[var(--color-teal)] hover:underline">
              Full biomarker list + clinical rationale →
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">Why It Matters</p>
            <h2 className="text-4xl text-white mb-6">Standard labs leave<br />most risk invisible</h2>
            <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-6">
              A basic lipid panel measures total cholesterol and LDL concentration — but not the number or size of particles actually causing damage. Insulin resistance and Lp(a) — two of the strongest predictors of cardiac events — are never tested in routine checkups.
            </p>
            <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-8">
              ClarityCardio fills that gap. We use the same advanced biomarker panels recommended by cardiologists at leading academic centers, delivered directly to you with a clinician-written interpretation.
            </p>
            <Link
              href="/assessment"
              className="px-6 py-3 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-teal-dark)] transition-colors"
            >
              See All Biomarkers
            </Link>
          </div>
          <div>
            <div className="grid grid-cols-[1fr_90px_110px] mb-2 px-1">
              <span />
              <span className="text-[10px] text-center text-[var(--color-subtle)]">Standard checkup</span>
              <span className="text-[10px] text-center text-[var(--color-teal)]">ClarityCardio</span>
            </div>
            {comparisonRows.map((row) => (
              <div key={row.marker} className="grid grid-cols-[1fr_90px_110px] items-center py-2.5 border-b border-[var(--color-border)] last:border-0">
                <span className="text-sm text-[var(--color-off-white)] pr-4">{row.marker}</span>
                <div className="text-center">
                  {row.standard === true ? (
                    <span className="text-sm text-[var(--color-optimal)]">✓</span>
                  ) : row.standard ? (
                    <span className="text-[11px] text-[var(--color-moderate)]">partial</span>
                  ) : (
                    <span className="text-sm text-[var(--color-elevated)]">✗</span>
                  )}
                </div>
                <div className="text-center">
                  <span className="text-sm text-[var(--color-optimal)]">✓</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Imaging & Scans Teaser */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-3">Advanced Imaging</p>
            <h2 className="text-4xl text-white">Blood tells you the risk.<br />Imaging shows you the damage.</h2>
            <p className="text-[var(--color-muted)] mt-4 max-w-xl mx-auto text-sm leading-relaxed">
              ClarityCardio coordinates four category-leading screening tests with referrals to credentialed centers near you. No physician order needed.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              { icon: "🫀", name: "CAC Heart Scan", desc: "Detect calcified coronary plaque. The fastest cardiac risk reclassifier available.", price: "From $75", href: "/screening#cac" },
              { icon: "🔬", name: "Cleerly CCTA", desc: "AI-analyzed CT angiography. Sees dangerous soft plaque a CAC scan misses.", price: "From $400", href: "/screening#ccta" },
              { icon: "🩻", name: "CIMT Ultrasound", desc: "Radiation-free carotid ultrasound. Measures vascular age and stroke risk.", price: "From $150", href: "/screening#cimt" },
              { icon: "🧬", name: "Whole Body MRI + Liquid Biopsy", desc: "Cancer detection across 50+ types — imaging and blood combined.", price: "From $2,500", href: "/screening#mri-biopsy" },
            ].map((scan) => (
              <Link
                key={scan.name}
                href={scan.href}
                className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 hover:border-[var(--color-teal)]/40 transition-colors group flex flex-col"
              >
                <span className="text-3xl mb-4 block">{scan.icon}</span>
                <h3 className="text-base font-semibold text-white mb-2 group-hover:text-[var(--color-teal)] transition-colors">{scan.name}</h3>
                <p className="text-xs text-[var(--color-muted)] leading-relaxed flex-1">{scan.desc}</p>
                <p className="text-sm font-bold text-[var(--color-teal)] mt-4">{scan.price}</p>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/screening" className="text-sm text-[var(--color-teal)] hover:underline">
              Compare all four scans + find a location near you →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-[var(--color-surface)] border-y border-[var(--color-border)]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl text-white mb-4">Ready to see the full picture?</h2>
          <p className="text-[var(--color-muted)] text-sm mb-8 leading-relaxed">
            Most cardiac events happen to people who did not know they were at risk. Your ClarityCardio report changes that — with actionable steps you can take today.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/pricing"
              className="px-8 py-3.5 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-teal-dark)] transition-colors"
            >
              Get Your Report — Starting at $149
            </Link>
            <Link
              href="/how-it-works"
              className="px-8 py-3.5 rounded-full border border-[var(--color-border)] text-[var(--color-muted)] text-sm hover:text-white hover:border-[var(--color-muted)] transition-colors"
            >
              Learn How It Works
            </Link>
          </div>
          <p className="text-xs text-[var(--color-subtle)] mt-6">
            No doctor referral required · LabCorp network · Clinician-reviewed · HSA/FSA eligible
          </p>
        </div>
      </section>
    </>
  );
}
