import Link from "next/link";

const plans = [
  {
    name: "Tier 1",
    label: "Essential Screen",
    price: 149,
    description: "A fast, fingertip snapshot of your four highest-signal cardiac risk markers — with a clinician-reviewed report.",
    highlight: false,
    collection: "DBS finger prick",
    chipNote: null,
    features: [
      "ApoB",
      "HbA1c",
      "hs-CRP",
      "Lp(a)",
      "Clinician-reviewed report",
      "Personalized risk narrative",
      "HSA / FSA eligible",
    ],
    cta: "Order Tier 1",
  },
  {
    name: "Tier 2",
    label: "NMR Lipid Panel",
    price: 449,
    description: "Venous-draw precision for particle count, size, and insulin resistance scoring.",
    highlight: false,
    collection: "Venous draw",
    chipNote: null,
    features: [
      "Everything in Tier 1",
      "NMR LDL-P (total particle count)",
      "Small LDL-P (atherogenic particles)",
      "LP-IR score (insulin resistance)",
      "Clinician-reviewed report",
      "HSA / FSA eligible",
    ],
    cta: "Order Tier 2",
  },
  {
    name: "Tier 3",
    label: "Advanced Genomics",
    price: 999,
    description: "Venous blood plus polygenic risk scoring and advanced inflammation markers — the genomic bridge between screening and full NGS.",
    highlight: false,
    collection: "Venous draw + saliva",
    chipNote: null,
    features: [
      "Everything in Tier 2",
      "Polygenic Risk Score — CAD",
      "Polygenic Risk Score — T2D",
      "ApoE genotype (statin & diet response)",
      "OxPL (Oxidized Phospholipids)",
      "Lp-PLA2 (PLAC Test)",
      "Physician discussion guide (PDF)",
      "HSA / FSA eligible",
    ],
    cta: "Order Tier 3",
  },
  {
    name: "Tier 4",
    label: "VIP Package",
    price: 2799,
    description: "The only DTC panel to include NGS for Clonal Hematopoiesis — your deepest genomic and metabolic risk profile.",
    highlight: true,
    badge: "Most Comprehensive",
    collection: "Venous draw + saliva",
    chipNote: "1 in 10 people over 50 carry CHIP mutations — most have no idea. This is the only DTC test that finds them.",
    features: [
      "Everything in Tier 3",
      "CHIP NGS (Clonal Hematopoiesis Risk Score)",
      "Priority clinical team messaging",
      "Priority physician consult (30 min)",
      "Physician discussion guide (PDF)",
      "HSA / FSA eligible — save up to $1,000+ in taxes",
    ],
    cta: "Order Tier 4",
  },
  {
    name: "Tier 5",
    label: "Ultimate VIP",
    price: 4499,
    description: "The most complete cardiovascular risk picture available anywhere — all panels, all genomics, plus NGS liquid biopsy.",
    highlight: false,
    collection: "Venous draw + saliva",
    chipNote: null,
    features: [
      "Everything in Tier 4",
      "NGS liquid biopsy",
      "White-glove clinical concierge",
      "Priority physician consult (60 min)",
      "HSA / FSA eligible — save up to $1,600+ in taxes",
    ],
    cta: "Order Tier 5",
  },
];

const addons = [
  {
    name: "Annual Retest Bundle",
    price: "$299 / year",
    note: "Re-screen your Tier 1 biomarkers every 12 months at 25% off — with a cadence reminder and year-over-year trend report. Cardio risk changes; track it.",
  },
  {
    name: "Physician Consult (30 min)",
    price: "$89",
    note: "Video call with a ClarityCardio clinical advisor to walk through your results and build an action plan.",
  },
  {
    name: "Partner Assessment",
    price: "+$100 off 2nd order",
    note: "Order together and save — results kept entirely separate and private.",
  },
  {
    name: "Teams & Employers",
    price: "Custom pricing",
    note: "Bulk screening for teams of 10 or more. Ideal for workplace wellness programs. Contact us for per-employee rates on Tier 1 & 2.",
  },
];

export default function Pricing() {
  return (
    <>
      {/* Distinction banner */}
      <div className="bg-gradient-to-r from-[var(--color-teal)]/10 via-[var(--color-teal)]/20 to-[var(--color-teal)]/10 border-y border-[var(--color-teal)]/30 px-6 py-4 text-center">
        <p className="text-sm text-white font-medium tracking-wide">
          🏅 The <span className="text-[var(--color-teal)] font-semibold">only direct-to-consumer</span> cardio-metabolic risk assessment company to offer comprehensive risk profiling including{" "}
          <span className="text-[var(--color-teal)] font-semibold">Next-Generation Sequencing (NGS)</span> for Clonal Hematopoiesis Risk Score (CHRS)
        </p>
      </div>

      <section className="pt-20 pb-16 px-6 border-b border-[var(--color-border)]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">Pricing</p>
          <h1 className="text-5xl text-white mb-5">Simple, transparent pricing</h1>
          <p className="text-[var(--color-muted)] text-lg leading-relaxed">
            All tiers include a clinician-reviewed report and actionable steps. No subscriptions. No hidden fees. Pay once, get your results.
          </p>
          <div className="mt-6 inline-flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-[var(--color-teal)]/10 border border-[var(--color-teal)]/30 text-[var(--color-teal)] px-4 py-1.5 rounded-full font-medium">
              HSA / FSA eligible — use pre-tax dollars
            </span>
            <span className="text-[var(--color-subtle)] px-4 py-1.5">No insurance required · LabCorp network</span>
          </div>
          <p className="text-xs text-[var(--color-subtle)] mt-3">
            At a 32% tax bracket, Tier 4 at $2,799 effectively costs ~$1,903 after HSA/FSA savings.
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 xl:grid-cols-5 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border flex flex-col ${
                plan.highlight
                  ? "border-[var(--color-teal)]/60 bg-[var(--color-surface)] shadow-[0_0_40px_var(--color-teal-muted)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)]"
              }`}
            >
              <div className="p-6 border-b border-[var(--color-border)]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-semibold text-[var(--color-subtle)] uppercase tracking-widest">{plan.name}</span>
                  {plan.badge && (
                    <span className="text-[10px] font-semibold bg-[var(--color-teal)]/15 text-[var(--color-teal)] border border-[var(--color-teal)]/30 px-2 py-0.5 rounded-full">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="mb-2">
                  <h2 className={`text-lg font-bold ${plan.highlight ? "text-[var(--color-teal)]" : "text-white"}`}>
                    {plan.label}
                  </h2>
                  <span className="text-[11px] text-[var(--color-subtle)]">{plan.collection}</span>
                </div>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold text-white">${plan.price.toLocaleString()}</span>
                  <span className="text-sm text-[var(--color-muted)]">one-time</span>
                </div>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{plan.description}</p>
                {plan.chipNote && (
                  <p className="mt-3 text-xs text-[var(--color-teal)] bg-[var(--color-teal)]/10 border border-[var(--color-teal)]/20 rounded-lg px-3 py-2 leading-relaxed">
                    {plan.chipNote}
                  </p>
                )}
              </div>

              <div className="p-6 flex-1">
                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-[var(--color-muted)]">
                      <span className="text-[var(--color-teal)] flex-shrink-0 mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 pt-0">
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
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl text-white mb-2 text-center">Add-ons</h2>
          <p className="text-sm text-[var(--color-muted)] text-center mb-8">Enhance any tier with these optional extras.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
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
                a: "Yes. All ClarityCardio assessments qualify as eligible medical expenses under IRS guidelines for both Health Savings Accounts (HSA) and Flexible Spending Accounts (FSA). At a 32% tax bracket, this means Tier 4 at $2,799 effectively costs around $1,903 after tax savings.",
              },
              {
                q: "What is the lab draw fee?",
                a: "There is no separate lab draw fee. The LabCorp blood draw cost is included in your assessment price.",
              },
              {
                q: "Do you offer refunds?",
                a: "If you have not yet completed your blood draw, we offer a full refund within 30 days. Once lab processing begins, refunds are not available — but we will work with you to resolve any concerns.",
              },
              {
                q: "Do you offer corporate or employer pricing?",
                a: "Yes. We offer custom bulk pricing for teams of 10 or more. Tier 1 and Tier 2 are particularly well-suited for workplace wellness programs. Contact us for per-employee rates.",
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
