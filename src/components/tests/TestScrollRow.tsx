import { useRef } from "react";
import type { MockTest } from "./types";
import TestCard from "./TestCard";

export default function TestScrollRow({
  tests,
  onView,
}: {
  tests: MockTest[];
  onView: (test: MockTest) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: 1 | -1) => scrollRef.current?.scrollBy({ left: dir * 220, behavior: "smooth" });

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
      >
        {tests.map((test) => (
          <TestCard key={test.id} test={test} onView={onView} />
        ))}
        <div className="flex w-[140px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 bg-white p-4 text-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-50 text-lg text-orange-500">→</div>
          <p className="text-[11px] font-semibold text-slate-600">More coming soon</p>
        </div>
      </div>
      <div className="mt-1 hidden justify-end gap-2 sm:flex">
        <button onClick={() => scrollBy(-1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-xs text-slate-500 hover:bg-slate-50">←</button>
        <button onClick={() => scrollBy(1)} className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-xs text-slate-500 hover:bg-slate-50">→</button>
      </div>
    </div>
  );
}