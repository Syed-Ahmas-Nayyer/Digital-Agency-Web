import Link from "next/link";
import { ArrowRight, Search, Megaphone, Share2, Code2 } from "lucide-react";
import { services } from "@/lib/content";

const icons = [Search, Megaphone, Share2, Code2];

export default function ServicesOverview() {
  return (
    <section className="section-space">
      <div className="container-main">
        <h2 className="heading-lg">Services Built for Scalable Growth</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Strategy-first execution to help you rank, convert, and scale with confidence.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.slice(0, 4).map((service, i) => {
            const Icon = icons[i];
            return (
              <article key={service.slug} className="card p-6">
                <Icon className="text-[var(--color-teal)]" size={24} />
                <h3 className="mt-4 font-display text-2xl">{service.title}</h3>
                <p className="mt-3 text-slate-600">{service.short}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-teal)]"
                >
                  Learn More <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
