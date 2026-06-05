import Link from "next/link";

const panels = [
  {
    tier: "Essential",
    markerCount: 12,
    color: "border-[var(--color-border)]",
    accent: "text-[var(--color-muted)]",
    groups: [
      {
        name: "Advanced Lipids",
        markers: [
          { name: "ApoB", rationale: "Most accurate single marker for atherogenic particle burden" },
          { name: "LDL-C (calculated)", rationale: "Standard LDL cholesterol" },
          { name: "HDL-C", rationale: "Protective lipoprotein fraction" },
          { name: "Triglycerides", rationale: "Metabolic health signal" },
          { name: "Non-HDL cholesterol", rationale: "Sum of all atherogenic lipoprotein fractions" },
        ],
      },
      {
        name: "Metabolic",
        markers: [
          { name: "Fasting Glucose", rationale: "Baseline blood sugar regulation" },
          { name: "HbA1c", rationale: "3-month average blood sugar; pre-diabetes screen" },
          { name: "Fasting Insulin", rationale: "Early insulin resistance signal before glucose rises" },
        ],
      },
      {
        name: "Inflammation",
        markers: [
          { name: "hs-CRP", rationale: "High-sensitivity cardiovascular inflammation marker" },
        ],
      },
      {
        name: "Composite Scores",
        markers: [
          { name: "10-Year ASCVD Risk (PREVENT)", rationale: "ACC/AHA 2023 cardiovascular risk calculator" },
          { name: "HOMA-IR", rationale: "Insulin resistance index derived from glucose + insulin" },
        ],
      },
    ],
  },
  {
    tier: "Comprehensive",
    markerCount: 22,
    color: "border-[var(--color-teal)]/50",
    accent: "text-[var(--color-teal)]",
    badge: "Most Popular",
    groups: [
      {
        name: "NMR Lipoprofile (advanced)",
        markers: [
          { name: "LDL-P (particle number)", rationale: "Counts LDL particles — more predictive than LDL-C concentration" },
          { name: "Small LDL-P", rationale: "Small, dense LDL — highest atherogenic risk" },
          { name: "HDL-P", rationale: "HDL particle number; better predictor than HDL-C" },
          { name: "LP-IR Score", rationale: "Insulin resistance score from NMR; identifies metabolic syndrome earlier than glucose" },
          { name: "ApoB", rationale: "Most accurate single marker for atherogenic particle burden" },
          { name: "Lp(a)", rationale: "Genetically elevated in 20% of population; independent, non-modifiable cardiac risk factor" },
        ],
      },
      {
        name: "Inflammation & Endothelial",
        markers: [
          { name: "hs-CRP", rationale: "High-sensitivity cardiovascular inflammation" },
          { name: "GlycA", rationale: "NMR-based glycoprotein inflammation; more stable than CRP" },
          { name: "Homocysteine", rationale: "Endothelial damage marker; elevated by MTHFR variants and B-vitamin deficiency" },
          { name: "Fibrinogen", rationale: "Clotting protein; elevated levels increase thrombotic risk" },
        ],
      },
      {
        name: "Full Metabolic",
        markers: [
          { name: "Fasting Glucose", rationale: "Blood sugar regulation" },
          { name: "HbA1c", rationale: "3-month glycemic average" },
          { name: "Fasting Insulin", rationale: "Early insulin resistance" },
          { name: "HOMA-IR", rationale: "Insulin resistance index" },
          { name: "Uric Acid", rationale: "Metabolic syndrome marker; independently associated with cardiovascular events" },
        ],
      },
      {
        name: "Organ Function",
        markers: [
          { name: "eGFR (kidney)", rationale: "Kidney function; CKD is a major independent cardiovascular risk enhancer" },
          { name: "ALT & AST (liver)", rationale: "Liver enzymes; NAFLD is tightly coupled with cardio-metabolic risk" },
          { name: "TSH (thyroid)", rationale: "Thyroid dysfunction alters lipid metabolism and cardiac risk" },
        ],
      },
      {
        name: "Composite Scores",
        markers: [
          { name: "10-Year ASCVD (PREVENT)", rationale: "ACC/AHA 2023 risk model" },
          { name: "Metabolic Severity Score", rationale: "Composite of insulin, lipid, and inflammatory markers" },
        ],
      },
    ],
  },
  {
    tier: "Advanced",
    markerCount: 30,
    color: "border-[var(--color-border)]",
    accent: "text-[var(--color-muted)]",
    groups: [
      {
        name: "Everything in Comprehensive, plus:",
        markers: [
          { name: "ApoE Genotype", rationale: "Genetic variant that determines LDL clearance efficiency and statin response; ApoE4 carriers have fundamentally different dietary fat responses" },
          { name: "MTHFR Status (C677T & A1298C)", rationale: "Genetic polymorphisms affecting folate metabolism and homocysteine regulation; informs supplement strategy" },
          { name: "Oxidized LDL", rationale: "Measures the LDL actually driving plaque formation; more specific than total LDL-P" },
          { name: "Myeloperoxidase (MPO)", rationale: "Neutrophil-derived enzyme; elevated levels indicate vulnerable plaque formation" },
          { name: "PLAC Test (Lp-PLA2)", rationale: "Arterial-specific inflammation; elevated when plaque is actively destabilizing" },
          { name: "NT-proBNP", rationale: "Cardiac stress biomarker; elevated levels indicate ventricular strain even without symptoms" },
          { name: "Adiponectin", rationale: "Insulin-sensitizing adipokine; low levels predict metabolic syndrome and T2D risk" },
          { name: "25-OH Vitamin D", rationale: "Vitamin D deficiency is independently associated with elevated cardiovascular risk" },
        ],
      },
    ],
  },
];

export default function Assessment() {
  return (
    <>
      <section className="pt-20 pb-16 px-6 border-b border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">What&apos;s Tested</p>
          <h1 className="text-5xl text-white mb-5">Every biomarker, explained</h1>
          <p className="text-[var(--color-muted)] text-lg leading-relaxed">
            No black-box algorithms. Every marker we measure has a published clinical rationale and a direct link to cardiovascular or metabolic disease risk.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          {panels.map((panel) => (
            <div key={panel.tier} className={`border ${panel.color} rounded-2xl overflow-hidden`}>
              <div className="bg-[var(--color-surface)] px-7 py-5 flex items-center justify-between border-b border-[var(--color-border)]">
                <div className="flex items-center gap-3">
                  <h2 className={`text-xl font-bold ${panel.accent}`}>{panel.tier}</h2>
                  {panel.badge && (
                    <span className="text-[11px] font-semibold bg-[var(--color-teal)]/15 text-[var(--color-teal)] border border-[var(--color-teal)]/30 px-2 py-0.5 rounded-full">
                      {panel.badge}
                    </span>
                  )}
                </div>
                <span className="text-sm text-[var(--color-muted)]">{panel.markerCount} markers</span>
              </div>

              <div className="divide-y divide-[var(--color-border)]">
                {panel.groups.map((group) => (
                  <div key={group.name} className="px-7 py-5">
                    <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">{group.name}</p>
                    <div className="space-y-3">
                      {group.markers.map((m) => (
                        <div key={m.name} className="grid md:grid-cols-[180px_1fr] gap-2 md:gap-6 items-start">
                          <span className="text-sm font-semibold text-[var(--color-off-white)] font-mono">{m.name}</span>
                          <span className="text-sm text-[var(--color-muted)] leading-relaxed">{m.rationale}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guidelines Section */}
      <section id="sample-report" className="py-20 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-3">Clinical Foundations</p>
            <h2 className="text-3xl text-white">Built on the strongest evidence base</h2>
            <p className="text-[var(--color-muted)] text-sm mt-4 max-w-xl mx-auto">
              Every risk threshold, action item, and recommendation in your report is drawn from one of three major international clinical guidelines.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                org: "ACC/AHA",
                full: "American College of Cardiology / American Heart Association",
                scope: "Primary and secondary cardiovascular prevention, ASCVD risk calculation, lipid-lowering thresholds",
              },
              {
                org: "NLA",
                full: "National Lipid Association",
                scope: "Advanced lipid testing recommendations, ApoB and LDL-P targets, statin and non-statin therapy guidance",
              },
              {
                org: "ESC/EAS",
                full: "European Society of Cardiology / European Atherosclerosis Society",
                scope: "Dyslipidaemia guidelines, Lp(a) risk stratification, residual risk management",
              },
            ].map((g) => (
              <div key={g.org} className="bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl p-5">
                <p className="text-2xl font-bold text-[var(--color-teal)] mb-1">{g.org}</p>
                <p className="text-xs text-[var(--color-muted)] mb-3">{g.full}</p>
                <p className="text-xs text-[var(--color-subtle)] leading-relaxed">{g.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl text-white mb-4">Choose your assessment tier</h2>
        <p className="text-[var(--color-muted)] text-sm mb-7 max-w-md mx-auto">All tiers include a clinician-reviewed report and prioritized action steps.</p>
        <Link
          href="/pricing"
          className="px-8 py-3.5 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-teal-dark)] transition-colors"
        >
          View Pricing
        </Link>
      </section>
    </>
  );
}
