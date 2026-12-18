import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const FEATURES = [
  { title: "Real Exam Interface", desc: "Identical layout, timer, and negative marking to the actual exam day." },
  { title: "Deep Analytics", desc: "Positive score, negative score, and accuracy per subject after every test." },
  { title: "Live Leaderboards", desc: "Compare your percentile with thousands of serious aspirants." },
  { title: "200K+ Questions", desc: "Adaptive question bank that gets harder as your score improves." },
  { title: "Works Everywhere", desc: "Full experience on mobile, tablet and desktop. Resume anytime." },
  { title: "Smart Review", desc: "See the correct answer, explanation, and peer choice distribution." },
];

export default function Features() {
  return (
    <section id="features" className="bg-white px-5 py-16 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Prathamik"
          title="Built for serious aspirants"
          description="A complete preparation system designed around how toppers actually prepare."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-semibold text-black">{f.title}</h3>
              <p className="text-base leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}