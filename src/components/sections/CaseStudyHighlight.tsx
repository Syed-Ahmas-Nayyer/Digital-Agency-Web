import Link from "next/link";

export default function CaseStudyHighlight() {
  return (
    <section className="section-space bg-[var(--color-navy)] text-white">
      <div className="container-main grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.14em] text-teal-300">Featured Case Study</p>
          <h2 className="heading-lg mt-3">How We Drove 219% Organic Growth for an Ecommerce Brand</h2>
          <p className="mt-5 text-slate-300">
            Through technical SEO fixes, topical authority content clusters, and conversion optimization,
            we transformed underperforming pages into a high-intent acquisition channel.
          </p>
          <Link href="/case-studies" className="btn-primary mt-8">
            View Full Breakdown
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">Traffic</p>
            <p className="mt-2 font-display text-4xl">+219%</p>
          </div>
          <div className="rounded-xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">Revenue</p>
            <p className="mt-2 font-display text-4xl">3.2x</p>
          </div>
          <div className="rounded-xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">Conversion Rate</p>
            <p className="mt-2 font-display text-4xl">+38%</p>
          </div>
          <div className="rounded-xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">CAC</p>
            <p className="mt-2 font-display text-4xl">-24%</p>
          </div>
        </div>
      </div>
    </section>
  );
}
