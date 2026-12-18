import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const STATS = [
  { label: "Questions in bank", value: "200K+" },
  { label: "Exams covered", value: "50+" },
  { label: "Tests attempted today", value: "12,400" },
  { label: "Avg accuracy improvement", value: "+23%" },
];

const EXAM_TAGS = ["UPSC", "SSC", "IBPS", "RRB", "NEET", "Kerala PSC", "TNPSC", "MPPSC", "BPSC", "UPPSC"];

export default function About() {
  return (
    <section id="about" className="bg-white px-5 py-16 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About"
              title="We built the platform we wished existed"
              description="Every test mirrors the real exam — negative marking, subject scoring, and live leaderboards — across every major exam in India."
              align="left"
            />
            <div className="flex flex-wrap gap-2">
              {EXAM_TAGS.map((tag) => (
                <span key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-sm font-medium text-slate-600">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((item) => (
              <div key={item.label} className="rounded-2xl border border-slate-200 p-5 text-center">
                <p className="text-2xl font-bold text-black">{item.value}</p>
                <p className="mt-1 text-sm text-slate-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}