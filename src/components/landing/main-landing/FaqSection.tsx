"use client";

import { useState } from "react";
import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const FAQS = [
  { q: "Is Prathamik really free to start?", a: "Yes. You can take several full-length mock tests for free with no credit card required." },
  { q: "Which exams does Prathamik cover?", a: "UPSC, SSC CGL, IBPS PO/Clerk, RRB NTPC, State PSCs, NEET, and 45+ other exams." },
  { q: "How closely do mock tests match the real exam?", a: "Every test replicates the actual interface, timer, and negative marking scheme." },
  { q: "Can I track my improvement over time?", a: "Yes. Your dashboard shows subject-wise accuracy trends and percentile history." },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-5 py-16 sm:py-16">
      <div className="mx-auto max-w-3xl md:max-w-6xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => {
            const open = openIdx === i;
            return (
              <div key={faq.q} className="overflow-hidden rounded-2xl border border-slate-200">
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-base font-semibold text-black">{faq.q}</span>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 text-sm font-semibold transition-transform ${open ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
                {open && <p className="px-5 pb-4 text-base leading-relaxed text-slate-600">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}