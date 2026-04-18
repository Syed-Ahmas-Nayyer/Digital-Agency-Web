import type { Metadata } from "next";
import { Zap, Target, Cpu, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Our USP",
  description: "Unique service strengths of Supreme Tech Systems.",
};

export default function OurUSPPage() {
  const usps = [
    { title: "AI-Native Operations", desc: "We don't just use AI; we build custom automation ecosystems that lower your overhead while scaling output.", icon: Cpu },
    { title: "Performance First", desc: "Our compensation models can be aligned with your growth, ensuring we win only when you win.", icon: Target },
    { title: "Agile Execution", desc: "We use 2-week execution sprints to ensure strategy evolves as fast as the digital market.", icon: Zap },
    { title: "Enterprise Security", desc: "All client data and AI models are protected with industry-leading security and privacy protocols.", icon: ShieldCheck },
  ];

  return (
    <main>
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-navy">The STS <span className="text-teal">Advantage</span></h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-500">
              Why Supreme Tech Systems is the preferred transformation partner for modern enterprises.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="container-main">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {usps.map((usp) => (
              <div key={usp.title} className="card group p-10 bg-white border-none shadow-sm transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/5 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <usp.icon size={28} />
                </div>
                <h3 className="font-display text-xl font-bold text-navy mb-3">{usp.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{usp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

