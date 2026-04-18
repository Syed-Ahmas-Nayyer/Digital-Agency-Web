import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-32" id="top">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.05),transparent_50%),radial-gradient(circle_at_left,rgba(15,23,42,0.03),transparent_50%)]" />
      <div className="container-main grid items-center gap-16 lg:grid-cols-2">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-teal/5 px-4 py-2 text-sm font-bold uppercase tracking-widest text-teal">
            <span className="flex h-2 w-2 animate-pulse rounded-full bg-teal" />
            Performance Growth Engines
          </p>
          <h1 className="heading-xl tracking-tight text-navy">
             Scale Your Authority With Strategic <span className="text-teal">Precision.</span>
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-slate-500">
            Supreme Tech Systems engineers high-performance growth through a fusion of predictive strategy, 
            intelligent automation, and technical marketing excellence.
          </p>
          <div className="mt-10 flex flex-wrap gap-5">
            <Link href="/contact" className="btn-primary shadow-xl shadow-navy/10">
              Get Started Now <ArrowRight className="ml-2" size={18} strokeWidth={3} />
            </Link>
            <Link href="/case-studies" className="btn-secondary group">
              View Case Studies <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-[3rem] bg-slate-100/50 lg:-inset-8" />
          <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 p-10 text-white shadow-2xl lg:p-14">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-400">Impact Analysis</p>
            <h3 className="mt-4 font-display text-4xl font-bold leading-tight">143% Avg. MRR Growth</h3>
            <p className="mt-6 text-lg text-slate-400 leading-relaxed">
              We move the metrics that matter. Our clients outpace their competitors by deploying automated 
              lead generation and authority-building systems.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <p className="font-display text-4xl font-bold text-teal">98%</p>
                <p className="mt-1 text-sm font-medium text-slate-300 uppercase tracking-wider">Client Retention</p>
              </div>
              <div>
                <p className="font-display text-4xl font-bold text-teal">5M+</p>
                <p className="mt-1 text-sm font-medium text-slate-300 uppercase tracking-wider">Traffic/Yr</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
}
