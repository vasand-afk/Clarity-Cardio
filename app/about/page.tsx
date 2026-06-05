import Link from "next/link";

const principles = [
  {
    title: "Evidence-first",
    body: "Every biomarker in our panels has a published, peer-reviewed rationale. We do not add markers because they sound impressive. We add them when they independently predict disease outcomes in large prospective studies.",
  },
  {
    title: "Clinical transparency",
    body: "Your report links every action item to its source guideline. We want you to be able to walk into your doctor's office and have an informed conversation — not just hand over a number.",
  },
  {
    title: "No false urgency",
    body: "We will not alarm you unnecessarily. Mild elevations are presented as exactly that — areas to monitor and discuss with your physician. Genuine urgent findings receive a direct call from our clinical team within hours.",
  },
  {
    title: "Not a replacement for care",
    body: "ClarityCardio is a risk intelligence tool. It is not a diagnosis, a treatment, or a substitute for a physician-patient relationship. We exist to make that relationship more productive.",
  },
];

const guidelines = [
  {
    acronym: "ACC/AHA",
    name: "2019 ACC/AHA Guideline on the Primary Prevention of Cardiovascular Disease",
    note: "Foundation for ASCVD risk calculation, lipid targets, and lifestyle intervention thresholds",
  },
  {
    acronym: "ACC/AHA",
    name: "2023 ACC/AHA PREVENT Cardiovascular Risk Calculator",
    note: "Updated 10-year CVD risk model incorporating kidney function and metabolic factors",
  },
  {
    acronym: "NLA",
    name: "NLA Scientific Statement on ApoB",
    note: "Supports ApoB as preferred measure of atherogenic particle burden over LDL-C",
  },
  {
    acronym: "NLA",
    name: "NLA Expert Panel Recommendations on Lipoprotein(a)",
    note: "Basis for Lp(a) testing thresholds and cardiovascular risk stratification",
  },
  {
    acronym: "ESC/EAS",
    name: "2019 ESC/EAS Guidelines for the Management of Dyslipidaemias",
    note: "European framework for residual risk management and LDL-lowering intensity targets",
  },
  {
    acronym: "ADA",
    name: "American Diabetes Association Standards of Care",
    note: "Insulin resistance screening criteria and HbA1c interpretation thresholds",
  },
];

export default function About() {
  return (
    <>
      <section className="pt-20 pb-16 px-6 border-b border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">About</p>
          <h1 className="text-5xl text-white mb-5">Built by clinicians.<br />Designed for patients.</h1>
          <p className="text-[var(--color-muted)] text-lg leading-relaxed">
            Most people learn they have high cardiovascular risk after a cardiac event. We are trying to change that.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">Our Mission</p>
            <h2 className="text-3xl text-white mb-5">Close the gap between what science knows and what patients are told</h2>
            <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-4">
              Cardiovascular disease is the leading cause of death globally — and it is largely preventable. The science of early risk detection has advanced dramatically in the past two decades: NMR lipoprofiles, ApoB quantification, Lp(a) testing, insulin resistance scoring. These tools are available.
            </p>
            <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-4">
              The problem is access. Advanced biomarker panels are ordered in academic cardiology practices, not primary care. Patients who see a cardiologist at Stanford or Cleveland Clinic get a very different workup than those who see a GP in a typical community clinic.
            </p>
            <p className="text-[var(--color-muted)] text-sm leading-relaxed">
              ClarityCardio exists to close that gap. We give every patient direct access to the same advanced assessment, interpreted by the same clinical guidelines, regardless of where they live or who their doctor is.
            </p>
          </div>
          <div className="space-y-5">
            {principles.map((p) => (
              <div key={p.title} className="border-l-2 border-[var(--color-teal)]/40 pl-5">
                <h3 className="text-base font-semibold text-white mb-1">{p.title}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Science / Guidelines */}
      <section id="science" className="py-20 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-3">The Science</p>
            <h2 className="text-3xl text-white">Guideline sources</h2>
            <p className="text-[var(--color-muted)] text-sm mt-4 max-w-xl mx-auto">
              ClarityCardio reports cite specific guideline documents for every threshold and action item. These are the primary sources.
            </p>
          </div>
          <div className="space-y-4">
            {guidelines.map((g) => (
              <div key={g.name} className="grid md:grid-cols-[80px_1fr_1fr] gap-4 items-start py-4 border-b border-[var(--color-border)] last:border-0">
                <span className="text-sm font-bold text-[var(--color-teal)] font-mono">{g.acronym}</span>
                <span className="text-sm text-[var(--color-off-white)] leading-relaxed">{g.name}</span>
                <span className="text-xs text-[var(--color-muted)] leading-relaxed">{g.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 px-6 border-t border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs text-[var(--color-subtle)] leading-relaxed">
            ClarityCardio is a health information service. Reports are for educational and informational purposes only and do not constitute medical advice, diagnosis, or treatment recommendations. Always consult a qualified healthcare provider before making any changes to your health regimen. ClarityCardio is not a licensed medical practice and does not establish a physician-patient relationship.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border)] text-center">
        <h2 className="text-3xl text-white mb-4">See what your numbers actually mean</h2>
        <p className="text-[var(--color-muted)] text-sm mb-7 max-w-md mx-auto">Start with an Essential assessment — 12 biomarkers, clinician-reviewed, actionable steps.</p>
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
