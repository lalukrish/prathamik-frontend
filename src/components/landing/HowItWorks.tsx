import Button from "@/components/ui/button/Button";
import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const STEPS = [
  {
    number: "01",
    title: "Pick your exam",
    desc: "Choose from UPSC, SSC, IBPS, RRB, NEET and 45+ other competitive exams.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-16 w-16">
        <rect x="10" y="8" width="44" height="48" rx="4" stroke="black" strokeWidth="2" />
        <path d="M20 20h24M20 30h24M20 40h16" stroke="black" strokeWidth="2" strokeLinecap="round" />
        <circle cx="46" cy="46" r="10" fill="white" stroke="black" strokeWidth="2" />
        <path d="M42 46l3 3 6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Take a full-length mock",
    desc: "Real exam interface, live timer, and accurate negative marking — just like the actual day.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-16 w-16">
        <circle cx="32" cy="32" r="24" stroke="black" strokeWidth="2" />
        <path d="M32 18v14l10 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="2.5" fill="black" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Review your analytics",
    desc: "See subject-wise accuracy, percentile rank, and exactly which topics cost you marks.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-16 w-16">
        <path d="M10 50h44" stroke="black" strokeWidth="2" strokeLinecap="round" />
        <rect x="16" y="34" width="8" height="16" rx="1" stroke="black" strokeWidth="2" />
        <rect x="28" y="24" width="8" height="26" rx="1" stroke="black" strokeWidth="2" />
        <rect x="40" y="14" width="8" height="36" rx="1" stroke="black" strokeWidth="2" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Improve and repeat",
    desc: "Follow guided recommendations, close your gaps, and climb the leaderboard.",
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="h-16 w-16">
        <path d="M12 44l12-14 8 8 16-18" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 18h10v10" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 50h40" stroke="black" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white px-5 py-16 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How It Works"
          title="Four steps to exam-day confidence"
          description="A simple, focused loop that turns practice into a measurable score improvement."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.number} className="relative flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-6">
              <span className="mb-4 text-sm font-semibold text-slate-400">{step.number}</span>
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-xl border border-slate-200">
                {step.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-black">{step.title}</h3>
              <p className="text-base leading-relaxed text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* ── CTA ─────────────────────────────────────────────── */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="text-2xl font-bold text-black">Ready to see where you stand?</h3>
            <p className="mt-2 text-base text-slate-600">Take your first mock test free — no card required.</p>
          </div>
          <Button href="/register" className="w-full shrink-0 sm:w-auto">
            Start Preparing Free →
          </Button>
        </div>
      </div>
    </section>
  );
}