import Button from "@/components/ui/button/Button";
import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const TOPPERS = [
  { rank: 1, name: "Arjun Sharma", score: 98.4, tests: 312, exam: "UPSC CSE", avatar: "AS" },
  { rank: 2, name: "Meera Krishnan", score: 97.1, tests: 289, exam: "IBPS PO", avatar: "MK" },
  { rank: 3, name: "Ravi Teja", score: 96.8, tests: 341, exam: "SSC CGL", avatar: "RT" },
  { rank: 4, name: "Deepa Nair", score: 95.3, tests: 198, exam: "Kerala PSC", avatar: "DN" },
  { rank: 5, name: "Kiran Patel", score: 94.7, tests: 267, exam: "RRB NTPC", avatar: "KP" },
];

export default function Leaderboard() {
  return (
    <section id="toppers" className="bg-white px-5 py-16 sm:py-16">
      <div className="mx-auto max-w-3xl md:max-w-6xl">
        <SectionHeading eyebrow="Leaderboard" title="This month's top performers" description="Updated daily. Your name could be here." />

        <div className="overflow-hidden rounded-2xl border border-slate-200">
          {TOPPERS.map((t, i) => (
            <div key={t.rank} className={`flex items-center gap-4 px-5 py-4 ${i < TOPPERS.length - 1 ? "border-b border-slate-100" : ""}`}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                {t.rank}
              </span>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-sm font-semibold text-black">
                {t.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-semibold text-black">{t.name}</p>
                <p className="text-sm text-slate-500">{t.exam}</p>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold text-black">{t.score}%</p>
                <p className="text-sm text-slate-500">{t.tests} tests</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Button href="/signin" variant="secondary">Join the leaderboard →</Button>
        </div>
      </div>
    </section>
  );
}