import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company Mission",
  description: "Mission statement of Supreme Tech Systems.",
};

import { Target, CheckCircle2 } from "lucide-react";

export default function CompanyMissionPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-navy">Engineered for <span className="text-teal">Scale</span></h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-500">
              Our mission is to empower global enterprises with a seamless blend of strategic marketing, 
              advanced development, and intelligent AI implementations that drive sustainable growth.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="container-main">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="card border-none bg-white p-12 shadow-2xl lg:p-14">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-teal/10 text-teal">
                <Target size={32} />
              </div>
              <h2 className="font-display text-3xl font-bold text-navy">The STS Objective</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-500">
                We believe that technology should be an enabler, not a barrier. Our mission is to strip away 
                complexity and deliver turnkey systems that allow businesses to focus on their core 
                vision while we handle the digital infrastructure.
              </p>
            </div>
            <div className="flex flex-col justify-center lg:pl-10">
              <h2 className="font-display text-2xl font-bold text-navy mb-8">Guided Pillars of Action:</h2>
              <div className="space-y-6">
                {[
                  "Continuous innovation in AI & Automation",
                  "Data-backed performance marketing strategies",
                  "High-availability, scalable web architecture",
                  "Transparent, measurable reporting and ROI",
                ].map((item) => (
                  <div key={item} className="flex gap-4 items-start group">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                       <CheckCircle2 size={14} strokeWidth={3} />
                    </div>
                    <p className="font-semibold text-slate-600 transition-colors group-hover:text-navy">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


