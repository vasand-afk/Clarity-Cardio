import Link from "next/link";

const scans = [
  {
    id: "cac",
    icon: "🫀",
    badge: "Most Accessible",
    name: "CAC Heart Scan",
    subtitle: "Coronary Artery Calcium Score",
    price: "From $75",
    duration: "10 minutes · No contrast · No prep",
    tagline: "The single fastest way to know if plaque is building in your coronary arteries.",
    what: "A low-dose, non-contrast CT scan that counts and scores calcium deposits in the walls of your coronary arteries. A score of zero is powerfully reassuring. Any score above zero changes your risk category and treatment decisions — often dramatically.",
    detects: [
      "Calcified atherosclerotic plaque in coronary arteries",
      "Reclassifies 30–40% of 'intermediate risk' patients to high risk",
      "Zero score: associated with <1% 10-year event rate even with elevated LDL",
      "Score >300: equivalent to having had a prior heart attack for risk purposes",
    ],
    whoFor: "Anyone aged 40–75 in the borderline-to-intermediate ASCVD risk range. Particularly valuable for patients and clinicians who are uncertain about starting statin therapy.",
    guidelines: "ACC/AHA 2019 guidelines explicitly recommend CAC scoring as a tie-breaker in statin decision-making for intermediate-risk patients.",
    inspiration: "Modeled on the Hale Prevention direct-access CAC program — self-pay, no referral, results within 24 hours.",
    accentColor: "border-[var(--color-teal)]/50",
    badgeColor: "bg-[var(--color-teal)]/10 text-[var(--color-teal)] border-[var(--color-teal)]/30",
  },
  {
    id: "ccta",
    icon: "🔬",
    badge: "Most Comprehensive",
    name: "Cleerly CCTA",
    subtitle: "AI-Powered CT Coronary Angiography",
    price: "From $400",
    duration: "30–45 minutes · Contrast required · Beta-blocker prep",
    tagline: "Sees the dangerous soft plaque that a CAC scan — and even a stress test — completely misses.",
    what: "A CT angiogram of the coronary arteries analyzed by Cleerly's FDA-cleared AI platform. Unlike a CAC scan, CCTA images the lumen of the arteries and quantifies both calcified and non-calcified (soft) plaque. Soft plaque is the kind most likely to rupture and cause a heart attack.",
    detects: [
      "Total plaque volume — calcified and non-calcified",
      "Low-attenuation plaque (LAP): the highest-risk vulnerable lesions",
      "Stenosis percentage in each coronary artery segment",
      "Pericoronary fat inflammation score",
      "HeartFlow FFR-CT (functional significance of any stenosis found)",
    ],
    whoFor: "Patients with a CAC score between 1–400 who want to understand their plaque burden more precisely. Those with atypical chest symptoms. High-risk individuals (strong family history, diabetes, prior events) seeking the most detailed non-invasive coronary assessment available.",
    guidelines: "The 2021 ACC/AHA Chest Pain guidelines now recommend CCTA as the preferred first test for stable chest pain — above stress testing.",
    inspiration: "ClarityCardio partners with Cleerly-certified imaging centers to provide direct access and AI-analyzed reports.",
    accentColor: "border-[var(--color-border)]",
    badgeColor: "bg-[var(--color-surface-3)] text-[var(--color-muted)] border-[var(--color-border)]",
  },
  {
    id: "cimt",
    icon: "🩻",
    badge: "Heart & Stroke",
    name: "CIMT Ultrasound",
    subtitle: "Carotid Intima-Media Thickness",
    price: "From $150",
    duration: "20 minutes · Non-invasive · No radiation",
    tagline: "A radiation-free window into arterial aging — and your stroke risk — using sound waves alone.",
    what: "An ultrasound of the carotid arteries (the main arteries supplying blood to the brain) that precisely measures the thickness of the arterial wall. Thickening is a direct marker of subclinical atherosclerosis. The test also looks for carotid plaque, which is an independent predictor of both stroke and cardiac events.",
    detects: [
      "Carotid IMT — your 'vascular age' vs. chronological age",
      "Carotid plaque presence and characterization",
      "Subclinical atherosclerosis before symptoms develop",
      "Stroke risk stratification independent of blood pressure",
      "Treatment response tracking over time (repeat every 12–18 months)",
    ],
    whoFor: "Adults with hypertension, diabetes, family history of stroke, or those who want a radiation-free alternative or complement to CAC scoring. Particularly useful in younger patients (35–55) where CAC may still read zero despite ongoing vascular damage.",
    guidelines: "ASE (American Society of Echocardiography) and AHA guidelines support CIMT for cardiovascular risk stratification in intermediate-risk adults.",
    inspiration: "Direct-access ultrasound with same-day preliminary results. No physician order required in most states.",
    accentColor: "border-[var(--color-border)]",
    badgeColor: "bg-[var(--color-surface-3)] text-[var(--color-muted)] border-[var(--color-border)]",
  },
  {
    id: "mri-biopsy",
    icon: "🧬",
    badge: "Cancer Screening",
    name: "Whole Body MRI + Liquid Biopsy",
    subtitle: "Comprehensive Cancer Early Detection",
    price: "From $2,500",
    duration: "60–90 min MRI + blood draw · No radiation",
    tagline: "Two complementary technologies that together detect cancers years before symptoms — when treatment works best.",
    what: "A combination of two independent cancer detection methods. The whole-body MRI (similar to Prenuvo and Ezra) scans major organ systems for structural abnormalities without radiation. The liquid biopsy (multi-cancer early detection blood test, such as Galleri by GRAIL) analyzes cell-free DNA shed by tumors into the bloodstream, detecting cancer signals across 50+ cancer types with tissue-of-origin prediction.",
    detects: [
      "WB-MRI: brain, spine, liver, kidneys, pancreas, lymph nodes, bone marrow",
      "Soft tissue tumors, cysts, and organ abnormalities",
      "Galleri / MCED: 50+ cancer types from a single blood draw",
      "Cancers with no standard screening (pancreatic, ovarian, head & neck)",
      "Combined sensitivity significantly higher than either test alone",
    ],
    whoFor: "Adults 40+ with family history of cancer, BRCA1/2 or other high-risk genetic variants, prior cancer survivors, or those who want the most comprehensive cancer screening available outside of a hospital system. The combo approach is endorsed by longevity-focused clinicians as the highest-yield cancer screen currently available.",
    guidelines: "GRAIL Galleri has CE Mark in Europe and is available in the US as an LDT. WB-MRI protocols follow ACR (American College of Radiology) guidance. This category is evolving rapidly — ClarityCardio reviews partner protocols annually.",
    inspiration: "ClarityCardio coordinates both tests through a single order, matches you to credentialed imaging centers and CLIA-certified labs, and delivers a unified findings report.",
    accentColor: "border-[var(--color-border)]",
    badgeColor: "bg-[var(--color-surface-3)] text-[var(--color-muted)] border-[var(--color-border)]",
  },
];

const howReferral = [
  {
    num: "01",
    title: "Choose your scan",
    body: "Select one or more screening services below. You can bundle a CAC + CIMT for a combined cardiac picture, or add a liquid biopsy to any order.",
  },
  {
    num: "02",
    title: "We find your nearest location",
    body: "Enter your zip code and we match you to credentialed imaging partners within your area — prioritizing same-week availability.",
  },
  {
    num: "03",
    title: "Book & pay in one step",
    body: "You pay ClarityCardio directly. We handle the referral, the imaging center paperwork, and any required prep instructions.",
  },
  {
    num: "04",
    title: "Unified report delivered",
    body: "Imaging results are reviewed alongside your biomarker data (if you have a ClarityCardio blood report) and delivered as a single integrated risk picture.",
  },
];

export default function Screening() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 px-6 border-b border-[var(--color-border)]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[var(--color-teal)] opacity-[0.04] blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-6 border border-[var(--color-teal)]/30 bg-[var(--color-teal)]/5 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-teal)] animate-pulse" />
            Advanced Imaging & Early Detection
          </span>
          <h1 className="text-5xl md:text-6xl text-white mb-5 leading-[1.1]">
            Beyond bloodwork.<br />
            <span className="text-[var(--color-teal)]">See inside.</span>
          </h1>
          <p className="text-[var(--color-muted)] text-lg leading-relaxed max-w-2xl mx-auto mb-6">
            Blood biomarkers tell you about risk. Imaging tells you what is already happening. ClarityCardio coordinates four category-leading screening tests — with referrals to credentialed centers near you.
          </p>
          <p className="text-xs text-[var(--color-subtle)]">
            No physician order required for most tests · HSA/FSA eligible · Same-week availability in most metros
          </p>
        </div>
      </section>

      {/* How referral works */}
      <section className="py-16 px-6 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-8 text-center">How It Works</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {howReferral.map((step) => (
              <div key={step.num} className="bg-[var(--color-surface-2)] border border-[var(--color-border)] rounded-xl p-5">
                <span className="text-xs font-mono font-bold text-[var(--color-teal)] block mb-3">{step.num}</span>
                <h3 className="text-sm font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-xs text-[var(--color-muted)] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scan cards */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          {scans.map((scan) => (
            <div
              key={scan.id}
              id={scan.id}
              className={`border ${scan.accentColor} bg-[var(--color-surface)] rounded-2xl overflow-hidden`}
            >
              {/* Card header */}
              <div className="px-8 py-6 border-b border-[var(--color-border)] flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{scan.icon}</span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-2xl text-white">{scan.name}</h2>
                      <span className={`text-[10px] font-semibold border px-2 py-0.5 rounded-full ${scan.badgeColor}`}>
                        {scan.badge}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--color-muted)]">{scan.subtitle}</p>
                    <p className="text-xs text-[var(--color-subtle)] mt-1">{scan.duration}</p>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-2xl font-bold text-[var(--color-teal)]">{scan.price}</p>
                  <p className="text-xs text-[var(--color-subtle)] mt-0.5">self-pay · HSA/FSA eligible</p>
                </div>
              </div>

              {/* Card body */}
              <div className="px-8 py-7 grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-base font-semibold text-white mb-3 italic">&ldquo;{scan.tagline}&rdquo;</p>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-5">{scan.what}</p>

                  <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-2">Guideline basis</p>
                  <p className="text-xs text-[var(--color-muted)] leading-relaxed mb-5">{scan.guidelines}</p>

                  <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-2">Our approach</p>
                  <p className="text-xs text-[var(--color-muted)] leading-relaxed">{scan.inspiration}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-3">What it detects</p>
                  <ul className="space-y-2 mb-6">
                    {scan.detects.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-[var(--color-muted)]">
                        <span className="text-[var(--color-teal)] flex-shrink-0 mt-0.5">✓</span>
                        {d}
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-2">Who should consider this</p>
                  <p className="text-xs text-[var(--color-muted)] leading-relaxed mb-6">{scan.whoFor}</p>

                  <Link
                    href="#location-finder"
                    className="block text-center py-3 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-teal-dark)] transition-colors"
                  >
                    Find a Location Near Me
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location finder placeholder */}
      <section id="location-finder" className="py-20 px-6 bg-[var(--color-surface)] border-t border-[var(--color-border)]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-4">Location Finder</p>
          <h2 className="text-3xl text-white mb-4">Find a center near you</h2>
          <p className="text-[var(--color-muted)] text-sm mb-8 leading-relaxed">
            Enter your zip code and we will match you to the nearest credentialed imaging partner for your chosen scan — with same-week availability in most major metro areas.
          </p>
          <div className="flex gap-3 max-w-sm mx-auto">
            <input
              type="text"
              placeholder="Enter zip code"
              className="flex-1 px-4 py-3 rounded-full bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-off-white)] placeholder-[var(--color-subtle)] text-sm focus:outline-none focus:border-[var(--color-teal)] transition-colors"
            />
            <button className="px-5 py-3 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-teal-dark)] transition-colors whitespace-nowrap">
              Search
            </button>
          </div>
          <p className="text-xs text-[var(--color-subtle)] mt-4">
            Currently active in 40+ metro areas · Expanding monthly
          </p>
        </div>
      </section>

      {/* Bundle callout */}
      <section className="py-16 px-6 border-t border-[var(--color-border)]">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[var(--color-surface)] border border-[var(--color-teal)]/30 rounded-2xl p-8 text-center shadow-[0_0_40px_var(--color-teal-muted)]">
            <p className="text-xs font-semibold text-[var(--color-teal)] uppercase tracking-widest mb-3">Best Value</p>
            <h2 className="text-3xl text-white mb-3">Full Cardiac Bundle</h2>
            <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-5 max-w-xl mx-auto">
              CAC Score + CIMT Ultrasound + ClarityCardio Comprehensive Blood Panel — the three most complementary cardiac risk tests, coordinated through a single order with a unified integrated report.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-7">
              {["CAC Score", "CIMT Ultrasound", "25-Biomarker Blood Panel", "Unified Risk Report", "Clinician Review"].map((item) => (
                <span key={item} className="text-xs bg-[var(--color-surface-2)] border border-[var(--color-border)] text-[var(--color-muted)] px-3 py-1 rounded-full">
                  {item}
                </span>
              ))}
            </div>
            <Link
              href="/pricing"
              className="inline-block px-8 py-3.5 rounded-full bg-[var(--color-teal)] text-[var(--color-ink)] font-semibold text-sm hover:bg-[var(--color-teal-dark)] transition-colors"
            >
              View Bundle Pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
