// import type { MockTest } from "./types";
// import TestScrollRow from "./TestScrollRow";

// export default function CategorySection({
//   name,
//   tests,
//   onView,
// }: {
//   name: string;
//   tests: MockTest[];
//   onView: (test: MockTest) => void;
// }) {
//   return (
//     <div className="mb-8">
//       <div className="mb-3 flex items-baseline justify-between">
//         <h2 className="text-lg font-semibold text-slate-800 ">{name}</h2>
//         <span className="text-xs font-light text-slate-400">
//           {tests.length} test{tests.length !== 1 ? "s" : ""}
//         </span>
//       </div>
//       <TestScrollRow tests={tests} onView={onView} />
//     </div>
//   );
// }"use client";

import { useState } from "react";
import type { MockTest } from "./types";
import TestScrollRow from "./TestScrollRow";

const PREVIEW_COUNT = 6;

export default function CategorySection({
  name,
  tests,
  onView,
}: {
  name: string;
  tests: MockTest[];
  onView: (test: MockTest) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = tests.length > PREVIEW_COUNT;
  const visible = expanded ? tests : tests.slice(0, PREVIEW_COUNT);

  return (
    <div className="mb-8">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold text-slate-800">{name}</h2>
        <div className="flex items-baseline gap-3">
          <span className="text-xs font-light text-slate-400">
            {tests.length} test{tests.length !== 1 ? "s" : ""}
          </span>
          {hasMore && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="text-xs font-semibold"
              style={{ color: "#F97316" }}
            >
              {expanded ? "Show less" : "View all"}
            </button>
          )}
        </div>
      </div>
      <TestScrollRow tests={visible} onView={onView} />
    </div>
  );
}