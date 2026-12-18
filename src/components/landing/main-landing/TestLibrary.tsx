import Button from "@/components/ui/button/Button";
import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const TESTS = [
  { id: "1", title: "UPSC Prelims Full Mock", subject: "General Studies", tag: "UPSC", questions: 100, duration: 120, attempts: 48200, free: true, img: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?w=400&q=80" },
  { id: "2", title: "SSC CGL Tier I Complete", subject: "Quant + Reasoning", tag: "SSC", questions: 100, duration: 60, attempts: 61300, free: true, img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80" },
  { id: "3", title: "IBPS PO Mains Simulator", subject: "Reasoning Ability", tag: "IBPS", questions: 35, duration: 20, attempts: 29800, free: false, img: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&q=80" },
  { id: "4", title: "Kerala PSC Degree Level", subject: "General Knowledge", tag: "PSC", questions: 100, duration: 75, attempts: 37600, free: true, img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80" },
  { id: "5", title: "RRB NTPC Stage 1 Mock", subject: "General Awareness", tag: "RRB", questions: 40, duration: 45, attempts: 52100, free: false, img: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&q=80" },
  { id: "6", title: "NEET Biology Full Test", subject: "Biology", tag: "NEET", questions: 90, duration: 90, attempts: 44500, free: false, img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80" },
];

function formatAttempts(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`;
}

export default function TestLibrary() {
  return (
    <section id="tests" className="bg-white px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-end justify-between">
          <SectionHeading eyebrow="Test Library" title="Pick your exam, start today" align="left" />
          <a href="/signin" className="hidden shrink-0 text-base font-medium text-black underline underline-offset-2 sm:block">
            View all →
          </a>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4">
          {TESTS.map((test) => (
            <div key={test.id} className="flex w-[300px] shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="relative h-36 overflow-hidden bg-slate-100">
                <img src={test.img} alt={test.title} className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
                  {test.free ? "Free" : "Premium"}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center gap-2">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                    <span className="text-[10px] font-bold leading-none text-black">{test.tag}</span>
                  </div>
                  <p className="text-base font-semibold text-black">{test.title}</p>
                </div>

                <p className="mb-3 text-sm text-slate-500">{test.subject}</p>

                <div className="mb-4 flex gap-4 text-sm text-slate-500">
                  <span>{test.questions} questions</span>
                  <span>{test.duration} min</span>
                  <span className="text-sm text-slate-400">{formatAttempts(test.attempts)} attempts</span>

                </div>

                

                <Button href="/login" className="mt-auto w-full">Start Test →</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}