import Button from "@/components/ui/button/Button";
import SectionHeading from "@/components/landing/main-landing/SectionHeading";

const WHY_US = [
  { title: "Built for Real Results", desc: "Every test mirrors the actual exam pattern, marking scheme, and difficulty curve." },
  { title: "Instant Feedback", desc: "See your score, rank, and weak topics the moment you submit." },
  { title: "Guided Preparation", desc: "Personalized recommendations on what to practice next." },
  { title: "Learn Your Way", desc: "Available in 8 Indian languages, on any device, whenever you have time." },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-white px-5 py-16 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why Us"
          title="Preparation that actually moves your score"
          description="1.8 crore+ students trust the platform for a straightforward reason: it works."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {WHY_US.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-semibold text-black">{item.title}</h3>
              <p className="text-base leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/register">Get Started Free →</Button>
        </div>
      </div>
    </section>
  );
}