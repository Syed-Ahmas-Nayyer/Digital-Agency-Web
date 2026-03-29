const steps = [
  {
    title: "Audit & Opportunity Mapping",
    desc: "We benchmark your current funnel, traffic quality, and conversion performance.",
  },
  {
    title: "Strategic Roadmap",
    desc: "You get a 90-day action plan with channel priorities, effort estimate, and expected impact.",
  },
  {
    title: "Execution Sprints",
    desc: "Our team ships weekly deliverables across SEO, paid media, content, and site optimization.",
  },
  {
    title: "Reporting & Scale",
    desc: "Transparent reporting and optimization loops help us scale what works and cut what does not.",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="section-space">
      <div className="container-main">
        <h2 className="heading-lg">Our 4-Step Growth Framework</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="card p-6">
              <p className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-teal)] text-sm font-bold text-white">
                {index + 1}
              </p>
              <h3 className="mt-4 font-display text-xl">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
