import { useEffect, useState } from "react";
import type { MockTest } from "./types";
import { stripeFor, initialsFor } from "./utils";

export default function ExamSpotlight({
  items,
  onView,
}: {
  items: { category: string; test: MockTest }[];
  onView: (test: MockTest) => void;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), 4000);
    return () => clearInterval(id);
  }, [items.length]);

  if (items.length === 0) return null;

  const { category, test } = items[index];
  const stripe = stripeFor(test.id);

  return (
    <div className="w-full max-w-xs overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-100 sm:w-72">
      <div className="flex items-center justify-between px-4 pt-3">
        <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-orange-500">
          Upcoming · {category}
        </span>
        <div className="flex gap-1">
          {items.map((_, i) => (
            <span key={i} className={`h-1.5 w-1.5 rounded-full transition-colors ${i === index ? "bg-orange-500" : "bg-slate-200"}`} />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 pt-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl text-sm font-black text-white" style={{ background: stripe }}>
          {test.thumbnailUrl ? <img src={test.thumbnailUrl} alt={test.title} className="h-full w-full object-cover" /> : initialsFor(test.title)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-800">{test.title}</p>
          <p className="text-[11px] font-light text-slate-400">
            {test.durationMinutes}m · {test.questions.length} Qs · {test.totalMarks} marks
          </p>
        </div>
      </div>

      <div className="p-3">
        <button onClick={() => onView(test)} className="w-full rounded-xl bg-[#1E2E4F] py-2 text-xs font-light text-white transition-all hover:opacity-90">
          {test.accessMode === "FREE" ? "Start now →" : "🔒 Unlock & Start →"}
        </button>
      </div>
    </div>
  );
}