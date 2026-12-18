import Button from "@/components/ui/button/Button";

export default function Cta() {
  return (
    <section className="bg-white px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl md:max-w-7xl overflow-hidden rounded-2xl bg-black">
        <div className="grid grid-cols-1 items-center gap-8 px-8 py-14 sm:py-16 lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-14">
          <div className="text-center lg:text-left">
            <h2 className="mb-3 text-3xl font-bold text-white sm:text-4xl">
              Your exam date is closer than you think
            </h2>
            <p className="mb-8 text-base text-slate-300">
              Start with a free test today. No credit card, no commitment.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button href="/register" className="w-full bg-white text-black hover:bg-slate-100 sm:w-auto">
                Create Free Account →
              </Button>
              <Button
                href="/signin"
                variant="secondary"
                className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 sm:w-auto"
              >
                Already have an account?
              </Button>
            </div>
          </div>

          {/* Vector illustration: student at desk with a checklist/progress chart */}
          <svg viewBox="0 0 200 160" fill="none" className="mx-auto hidden h-40 w-48 shrink-0 lg:block">
            <rect x="20" y="120" width="160" height="4" rx="2" fill="white" fillOpacity="0.15" />
            <rect x="40" y="60" width="100" height="60" rx="6" stroke="white" strokeOpacity="0.5" strokeWidth="2" />
            <path d="M50 90h30M50 100h50M50 110h20" stroke="white" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
            <circle cx="150" cy="45" r="22" stroke="white" strokeOpacity="0.6" strokeWidth="2" />
            <path d="M141 45l6 6 12-12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M25 60c0-16 13-29 29-29" stroke="white" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}