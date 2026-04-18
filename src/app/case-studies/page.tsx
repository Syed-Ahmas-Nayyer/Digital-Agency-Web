import type { Metadata } from "next";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Explore measurable client growth stories by Supreme Tech Systems.",
};

export default function CaseStudiesPage() {
  return (
    <section className="section-space">
      <div className="container-main">
        <h1 className="heading-xl">Case Studies</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Real campaigns, real strategy, real outcomes across SEO, paid media, and web optimization.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article key={study.title} className="card p-6">
              <div className="h-40 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200" />
              <p className="mt-4 text-xs uppercase tracking-[0.12em] text-slate-500">{study.category}</p>
              <h2 className="mt-4 font-display text-2xl">{study.title}</h2>
              <p className="mt-2 text-sm text-[var(--color-teal)]">{study.metric}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
