import Button from "@/components/ui/button/Button";
import ExamQuestionCard from "@/components/landing/ExamQuestionCard";
import CurrentAffairsCard from "@/components/landing/main-landing/CurrentAffairsCard";

export default function Hero() {
  return (
    <section className="bg-white px-5 pb-10 pt-12 sm:pb-16 sm:pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[60%_40%] lg:items-center lg:gap-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-black">
              <span className="h-1.5 w-1.5 rounded-full bg-black" />
              180,000+ students preparing right now
            </div>

            <h1 className="mb-4 text-4xl font-normal leading-tight tracking-tight text-black sm:text-5xl">
              Crack any <span className="text-violet-950">competitive exam </span><br/>with real mock tests
            </h1>

            <p className="mb-7 max-w-lg text-[15px] leading-relaxed text-slate-600">
              UPSC, SSC, IBPS, RRB, PSC, NEET and more — full-length tests with instant analytics.
            </p>

            <div className="mb-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/register">Start Preparing Free →</Button>
              <Button href="#tests" variant="secondary">Browse Tests</Button>
            </div>

            <CurrentAffairsCard />
          </div>

          <div className="relative flex justify-center lg:justify-end pr-20">
            <ExamQuestionCard />
          </div>
        </div>
      </div>
    </section>
  );
}