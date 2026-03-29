import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden section-space" id="top">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,#1ebf9720,transparent_45%),radial-gradient(circle_at_left,#0a162810,transparent_40%)]" />
      <div className="container-main grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-teal)]">
            Revenue-Driven Digital Growth
          </p>
          <h1 className="heading-xl">
            We Scale Your Brand With Strategy, Performance Marketing, and Editorial Excellence.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--color-slate)]">
            NexRank helps ambitious businesses unlock compounding growth across SEO, paid media, content,
            and conversion-focused web experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Book Free Strategy Call <ArrowRight className="ml-2" size={18} />
            </Link>
            <Link href="/case-studies" className="btn-secondary">
              View Success Stories <PlayCircle className="ml-2" size={18} />
            </Link>
          </div>
        </div>
        <div className="card rounded-[var(--radius-xl)] bg-gradient-to-br from-[var(--color-navy)] to-[#102744] p-8 text-white">
          <p className="text-sm uppercase tracking-[0.16em] text-teal-200">Growth Snapshot</p>
          <h3 className="mt-3 font-display text-3xl">+143% average traffic growth in 6 months</h3>
          <p className="mt-4 text-slate-200">
            We combine executive-level strategy with tactical execution so your pipeline grows sustainably.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-white/10 p-4">
              <p className="font-display text-3xl">98%</p>
              <p className="text-sm text-slate-200">Client retention</p>
            </div>
            <div className="rounded-xl bg-white/10 p-4">
              <p className="font-display text-3xl">5M+</p>
              <p className="text-sm text-slate-200">Visits generated</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
