"use client";

import { useState, useEffect } from "react";
import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const TESTIMONIALS = [
  { name: "Arjun Sharma", exam: "Cleared UPSC CSE 2024 · AIR 47", avatar: "AS",
    text: "I attempted over 200 mock tests here. The detailed analytics showed me exactly where I was losing marks." },
  { name: "Priya Nair", exam: "Selected – IBPS PO 2024 · Score 89.4", avatar: "PN",
    text: "Subject-wise breakdown after every test helped me identify weak areas fast." },
  { name: "Rahul Menon", exam: "SSC CGL Cleared · Score 178/200", avatar: "RM",
    text: "The real exam interface removed my anxiety completely. Exam day felt like just another mock test." },
];

export default function Testimonials() {
  const [idx, setIdx] = useState(0);

  // useEffect(() => {
  //   const t = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 5000);
  //   return () => clearInterval(t);
  // }, []);

  const current = TESTIMONIALS[idx];

  return (
    <section className="bg-white px-5 py-16 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Results" title="From students who cleared" />
        <div className="rounded-2xl border border-slate-200 p-6 sm:p-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 text-sm font-semibold text-black">
              {current.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base font-semibold text-black">{current.name}</p>
              <p className="truncate text-sm text-slate-500">{current.exam}</p>
            </div>
          </div>
          <p className="text-base leading-relaxed text-slate-700">"{current.text}"</p>
          <div className="mt-5 flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-black" : "w-1.5 bg-slate-300"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}