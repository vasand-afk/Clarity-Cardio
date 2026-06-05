import Link from "next/link";

const steps = [
  {
    num: "01",
    title: "Choose Your Assessment",
    duration: "5 minutes online",
    body: "Select the tier that matches your goals — Essential for a first-time baseline, Comprehensive for a full cardio-metabolic picture, or Advanced for the deepest genetic and metabolic analysis. No doctor referral required.",
    details: [
      "Complete a brief clinical health survey (age, sex, medical history, current medications)",
      "Select your LabCorp draw site from 2,000+ locations nationwide",
      "Receive a lab requisition order by email within minutes",
    ],
  },
  {
    num: "02",
    title: "Blood Draw at LabCorp",
    duration: "Under 10 minutes",
    body: "Walk in to any LabCorp Patient Service Center with your requisition. No appointment needed for most locations. Fasting is not required for the Essential tier; a 10-hour overnight fast is recommended for the Comprehensive and Advanced tiers for the most accurate metabolic markers.",
    details: [
      "Standard venipuncture blood draw — same as any routine lab",
      "2,000+ LabCorp locations across all 50 states",
      "Results sent directly to your secure ClarityCardio account",
    ],
  },
  {
    num: "03",
    title: "Clinician Review",
    duration: "24–48 hours after results",
    body: "Every report is reviewed by a licensed clinician before delivery. This is not automated software output — a real clinical expert checks your results for anomalies, flags anything that warrants urgent follow-up, and ensures your action items are appropriate for your specific history.",
    details: [
      "Review by a licensed physician or nurse practitioner",
      "Urgent abnormalities flagged within hours",
      "Report annotated with your specific clinical context",
    ],
  },
  {
    num: "04",
    title: "Receive Your Report",
    duration: "3–5 business days total",
    body: "Your personalized risk report arrives in your secure dashboard. It includes your individual biomarker results, composite risk scores, color-coded risk tiers, and a prioritized list of action steps — each one linked to the specific guideline it is based on.",
    details: [
      "Color-coded results: Optimal / Borderline / Moderate / Elevated",
      "10-year ASCVD score with PREVENT model",
      "Metabolic severity and diabetic risk composite scores",
      "Numbered action items with guideline citations",
    ],
  },
  {
    num: "05",
    title: "Act with Confidence",
    duration: "Ongoing",
    body: "Your report is designed to be brought to your primary care physician or cardiologist. It translates complex biomarker patterns into the language clinicians use, making your next appointment more productive. You can also message our clinical team with follow-up questions.",
    details: [
      "Shareable PDF formatted for clinical review",
      "Physician discussion guide included",
      "Retest reminders at 3, 6, or 12-month intervals",
      "Optional follow-up messaging with the ClarityCardio clinical team",
    ],
  },
];

const faqs = [
  {
    q: "Do I need a doctor's order?",
    a: "No. ClarityCardio operates as a direct-access laboratory service in all supported states. You order directly and receive results directly. We do recommend sharing results with your physician.",
  },
  {
    q: "Does insurance cover this?",
    a: "ClarityCardio is a cash-pay service. It is not billed to insurance. However, all tiers are HSA and FSA eligible — meaning you can pay with pre-tax health savings dollars.",
  },
  {
    q: "How is this different from getting labs at my doctor's office?",
    a: "Most physicians order a standard metabolic panel and basic lipid panel. These panels do not include ApoB, LDL particle number, Lp(a), NMR lipoprofile, insulin resistance scoring, or advanced inflammatory markers — all of which are included in ClarityCardio assessments.",
  },
  {
    q: "What if my results are concerning?",
    a: "If any result suggests an urgent condition, the reviewing clinician will contact you directly by phone before the report is delivered. For non-urgent elevated results, the report includes specific guidance on next steps and who to consult.",
  },
  {
    q: "How often should I retest?",
    a: "For most people, an annual cardio-metabolic assessment is appropriate. If you are actively making lifestyle changes, starting a new medication, or following a treatment plan, 3–6 month retesting gives you meaningful feedback on progress.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <section className="pt-20 pb-16 px-6 border-b border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">The Process</p>
          <h1 className="text-5xl text-white mb-5">How ClarityCardio works</h1>
          <p className="text-[var(--color-muted)] text-lg leading-relaxed">
            From order to actionable report in under a week — with no doctor visit required.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {steps.map((step, i) => (
            <div key={step.num} className="relative flex gap-8">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-[var(--color-surface-2)] border border-[var(--color-teal)]/50 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold font-mono text-[var(--color-teal)]">{step.num}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 bg-[var(--color-border)] mt-2" />
                )}
              </div>
              <div className="pb-12">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl text-white">{step.title}</h2>
                  <span className="text-xs bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-muted)] px-2 py-0.5 rounded-full">{step.duration}</span>
                </div>
                <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-5">{step.body}</p>
                <ul className="space-y-2">
                  {step.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-[var(--color-muted)]">
                      <span className="text-[var(--color-teal)] mt-0.5 flex-shrink-0">✓</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl text-white mb-10 text-center">Common questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-[var(--color-border)] pb-6 last:border-0">
                <h3 className="text-base font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl text-white mb-4">Ready to get started?</h2>
        <p className="text-[var(--color-muted)] text-sm mb-7 max-w-md mx-auto">Choose your assessment tier and get your lab order within minutes.</p>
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
