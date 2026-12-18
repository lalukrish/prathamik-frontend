import type { MockTest } from "./types";
import { stripeFor, initialsFor } from "./utils";

export default function TestCard({
  test,
  onView,
}: {
  test: MockTest;
  onView: (test: MockTest) => void;
}) {
  const qCount = test.questions.length;
  const stripe = stripeFor(test.id);
  const isFree = test.accessMode === "FREE";

  return (
    <div
      className="group flex w-[42vw] shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[190px]"
      style={{ scrollSnapAlign: "start" }}
      onClick={() => onView(test)}
    >
      <div className="relative h-24 w-full overflow-hidden">
        {test.thumbnailUrl ? (
          <img
            src={test.thumbnailUrl}
            alt={test.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-2xl font-black text-white/30"
            style={{ background: `linear-gradient(135deg, ${stripe}99, ${stripe})` }}
          >
            {initialsFor(test.title)}
          </div>
        )}

        <div className="absolute right-2 top-2">
          {isFree ? (
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[9px] font-bold text-white shadow-sm">FREE</span>
          ) : (
            <span className="rounded-full bg-orange-500 px-2 py-0.5 text-[9px] font-bold text-white shadow-sm">🔒 PASS</span>
          )}
        </div>

        <div className="absolute left-2 top-2">
          {test.isPublished ? (
            <span className="rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold text-emerald-600 shadow-sm backdrop-blur-sm">LIVE</span>
          ) : (
            <span className="rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold text-slate-400 shadow-sm backdrop-blur-sm">DRAFT</span>
          )}
        </div>
      </div>

      <div className="px-3 pt-2.5">
        <h3 className="truncate text-xs font-semibold leading-snug text-slate-800">{test.title}</h3>
        {test.description && <p className="truncate text-[10px] text-slate-400">{test.description}</p>}
      </div>

      <div className="mt-2 grid grid-cols-3 divide-x divide-slate-100 border-y border-slate-100 bg-slate-50/60 py-1.5">
        <div className="flex flex-col items-center gap-0.5 px-1">
          <span className="text-xs font-bold text-orange-500">{qCount > 0 ? qCount : "—"}</span>
          <span className="text-[9px] text-slate-400">Qs</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 px-1">
          <span className="text-xs font-bold text-slate-700">{test.durationMinutes}m</span>
          <span className="text-[9px] text-slate-400">Time</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 px-1">
          <span className="text-xs font-bold text-violet-600">{test.totalMarks}</span>
          <span className="text-[9px] text-slate-400">Marks</span>
        </div>
      </div>

      <div className="p-2.5">
        <button
          disabled={qCount === 0}
          onClick={(e) => { e.stopPropagation(); onView(test); }}
          className="w-full rounded-xl bg-[#1E2E4F] py-2 text-[11px] font-light text-white transition-all hover:opacity-90 disabled:opacity-50"
        >
          {qCount === 0 ? "No questions yet" : isFree ? "Start →" : "🔒 Unlock →"}
        </button>
      </div>
    </div>
  );
}