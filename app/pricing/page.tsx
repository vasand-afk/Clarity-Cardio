import Link from "next/link";

const plans = [
  {
    name: "Essential",
    price: 149,
    description: "A first-time baseline for anyone who wants to know where they stand.",
    highlight: false,
    features: [
      "12 biomarkers",
      "ApoB + LDL particle quality",
      "Fasting insulin + HbA1c",
      "hs-CRP inflammation",
      "10-Year ASCVD risk score",
      "Clinician-reviewed report",
      "Prioritized action steps",
      "HSA / FSA eligible",
    ],
    cta: "Order Essential",
  },
  {
    name: "Comprehensive",
    price: 299,
    description: "The full cardio-metabolic picture. The tier most people choose.",
    highlight: true,
    badge: "Most Popular",
    features: [
      "22 biomarkers",
      "Full NMR lipoprofile (LDL-P, sdLDL, HDL-P)",
      "Lp(a) — the hidden cardiac risk",
      "LP-IR insulin resistance score",
      "GlycA + Fibrinogen inflammation",
      "Organ function (kidney, liver, thyroid)",
      "Metabolic Severity Score",
      "Clinician-reviewed report",
      "Physician discussion guide (PDF)",
      "HSA / FSA eligible",
    ],
    cta: "Order Comprehensive",
  },
  {
    name: "Advanced",
    price: 499,
    description: "For those who want the deepest genetic and metabolic analysis available.",
    highlight: false,
    features: [
      "30 biomarkers",
      "Everything in Comprehensive",
      "ApoE genotype (statin & diet response)",
      "MTHFR status",
      "Oxidized LDL + MPO",
      "PLAC Test (Lp-PLA2)",
      "NT-proBNP cardiac stress marker",
      "Adiponectin",
      "25-OH Vitamin D",
      "Clinician-reviewed report",
      "Physician discussion guide (PDF)",
      "Priority clinical team messaging",
      "HSA / FSA eligible",
    ],
    cta: "Order Advanced",
  },
];

const addons = [
  { name: "Annual Retest Bundle", price: "$199 / year", note: "Save 25% on repeat Essential testing, 12-month cadence reminder included" },
  { name: "Physician Consult (30 min)", price: "$89", note: "Video call with a ClarityCardio clinical advisor to walk through your results" },
  { name: "Partner Assessment", price: "+$100 off 2nd order", note: "Order together and save — results kept separate and private" },
];

export default function Pricing() {
  return (
    <>
      <section className="pt-20 pb-16 px-6 border-b border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">Pricing</p>
          <h1 className="text-5xl text-white mb-5">Simple, transparent pricing</h1>
          <p className="text-[var(--color-muted)] text-lg leading-relaxed">
            All tiers include a clinician-reviewed report and actionable steps. No subscriptions. No hidden fees. Pay once, get your results.
          </p>
          <p className="text-xs text-[var(--color-subtle)] mt-4">HSA / FSA eligible · No insurance required · LabCorp network</p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border flex flex-col ${
                plan.highlight
                  ? "border-[var(--color-teal)]/60 bg-[var(--color-surface)] shadow-[0_0_40px_var(--color-teal-muted)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)]"
              }`}
            >
              <div className="p-7 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className={`text-lg font-bold ${plan.highlight ? "text-[var(--color-teal)]" : "text-white"}`}>
                    {plan.name}
                  </h2>
                  {plan.badge && (
                    <span className="text-[10px] font-semibold bg-[var(--color-teal)]/15 text-[var(--color-teal)] border border-[var(--color-teal)]/30 px-2 py-0.5 rounded-full">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold text-white">${plan.price}</span>
                  <span className="text-sm text-[var(--color-muted)]">one-time</span>
                </div>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{plan.description}</p>
              </div>

              <div className="p-7 flex-1">
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[var(--color-muted)]">
                      <span className="text-[var(--color-teal)] flex-shrink-0 mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-7 pt-0">
                <Link
                  href="#"
                  className={`block text-center py-3 rounded-full text-sm font-semibold transition-colors ${
                    plan.highlight
                      ? "bg-[var(--color-teal)] text-[var(--color-ink)] hover:bg-[var(--color-teal-dark)]"
                      : "border border-[var(--color-border)] text-[var(--color-muted)] hover:text-white hover:border-[var(--color-muted)]"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons */}
      <section className="py-16 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl text-white mb-8 text-center">Add-ons</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {addons.map((a) => (
              <div key={a.name} className="bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl p-5">
                <p className="text-sm font-semibold text-white mb-1">{a.name}</p>
                <p className="text-lg font-bold text-[var(--color-teal)] mb-2">{a.price}</p>
                <p className="text-xs text-[var(--color-muted)] leading-relaxed">{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl text-white mb-8 text-center">Pricing questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "Is there a subscription?",
                a: "No. Each assessment is a one-time purchase. You only pay when you order. We offer optional annual retest bundles at a discount, but those are also one-time purchases — not auto-renewing subscriptions.",
              },
              {
                q: "Can I pay with my HSA or FSA card?",
                a: "Yes. All ClarityCardio assessments qualify as eligible medical expenses under IRS guidelines for both Health Savings Accounts (HSA) and Flexible Spending Accounts (FSA).",
              },
              {
                q: "What is the lab draw fee?",
                a: "There is no separate lab draw fee. The LabCorp blood draw cost is included in your assessment price.",
              },
              {
                q: "Do you offer refunds?",
                a: "If you have not yet completed your blood draw, we offer a full refund within 30 days. Once lab processing begins, refunds are not available — but we will work with you to resolve any concerns.",
              },
            ].map((faq) => (
              <div key={faq.q} className="border-b border-[var(--color-border)] pb-6 last:border-0">
                <h3 className="text-base font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
