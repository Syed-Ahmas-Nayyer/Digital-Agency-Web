import { Zap, Lightbulb, BarChart3, Handshake } from "lucide-react";

const points = [
  { icon: Zap, title: "Fast Execution", desc: "Tight sprint cycles with full campaign visibility." },
  { icon: Lightbulb, title: "Strategic Thinking", desc: "Senior-level strategy built for your market realities." },
  { icon: BarChart3, title: "Data-Led Decisions", desc: "Every recommendation tied to measurable impact." },
  { icon: Handshake, title: "True Partnership", desc: "We align with your team, goals, and pace of growth." },
];

export default function WhyChooseUs() {
  return (
    <section className="section-space bg-[var(--color-cream)]">
      <div className="container-main">
        <h2 className="heading-lg">Why Brands Choose Supreme Tech Systems</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <div key={point.title} className="card p-6">
              <point.icon size={24} className="text-[var(--color-teal)]" />
              <h3 className="mt-3 font-display text-xl">{point.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
