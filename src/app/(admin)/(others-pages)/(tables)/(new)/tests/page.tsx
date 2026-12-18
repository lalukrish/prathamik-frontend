
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getAvailableTests } from "@/shared/test";
import { usePageHeader } from "@/hooks/usePageHeader";
import { groupByCategory, newestPerCategory, categoryLabel } from "@/components/tests/utils";
import type { MockTest } from "@/components/tests/types";
import CardSkeleton from "@/components/tests/CardSkeleton";
import CategorySection from "@/components/tests/CategorySection";
import ExamSpotlight from "@/components/tests/ExamSpotlight";

const SPOTLIGHT_MAX = 4;

export default function TestsPage() {
  const router = useRouter();
  const [tests, setTests] = useState<MockTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  usePageHeader({
    title: "Available mock tests",
    description: "Timed sessions, instant scoring, detailed review — pick a test and start now.",
    breadcrumbs: [{ label: "Dashboard", href: "/dashboard" }, { label: "Tests" }],
    showBack: true,
  });

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getAvailableTests();
      setTests(res.data ?? []);
    } catch {
      setError("Couldn't load tests. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleView = (test: MockTest) => router.push(`/tests/${test.id}`);

  const spotlightItems = useMemo(
    () => newestPerCategory(tests).slice(0, SPOTLIGHT_MAX),
    [tests]
  );

const grouped = useMemo(() => {
  const spotlightIds = new Set(spotlightItems.map((item) => item.test.id));
  return groupByCategory(tests.filter((t) => !spotlightIds.has(t.id)));
}, [tests, spotlightItems]);

  const content = loading ? (
    <div className="flex gap-4 overflow-x-hidden">
      {[1, 2, 3, 4].map((i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  ) : error ? (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-red-100 bg-red-50 px-6 py-10 text-center">
      <p className="text-sm font-semibold text-red-600">{error}</p>
      <button
        onClick={fetchTests}
        className="rounded-xl px-5 py-2 text-xs font-bold text-white"
        style={{ background: "#F97316" }}
      >
        Retry
      </button>
    </div>
  ) : tests.length === 0 ? (
    <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-14 text-center">
      <span className="text-3xl">📭</span>
      <p className="text-sm font-semibold text-slate-700">No tests available yet</p>
      <p className="text-xs text-slate-400">Check back soon.</p>
    </div>
  ) : (
    grouped.map(([category, groupTests]) => (
      <CategorySection
        key={category}
        name={categoryLabel(category)}
        tests={groupTests}
        onView={handleView}
      />
    ))
  );

  const showSpotlight = !loading && !error && spotlightItems.length > 0;

  return (
    <div>
      <style>{`.scrollbar-hide::-webkit-scrollbar{display:none}.scrollbar-hide{-ms-overflow-style:none;scrollbar-width:none}`}</style>

      <div
        className={
          showSpotlight
            ? "grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]"
            : "grid grid-cols-1 gap-6"
        }
      >
        <div className="min-w-0">{content}</div>

        {showSpotlight && (
          <aside className="lg:sticky lg:top-4">
            <ExamSpotlight items={spotlightItems} onView={handleView} />
          </aside>
        )}
      </div>
    </div>
  );
}