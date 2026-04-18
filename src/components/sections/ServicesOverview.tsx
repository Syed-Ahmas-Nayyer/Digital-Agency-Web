import Link from "next/link";
import { ArrowRight, Search, Megaphone, Share2, Code2, Bot } from "lucide-react";
import { serviceGroups } from "@/lib/content";

const icons = [Search, Megaphone, Share2, Code2, Bot];

export default function ServicesOverview() {
  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="container-main">
        <div className="mb-16 max-w-2xl">
          <h2 className="heading-lg text-navy">Services for Scalable Growth</h2>
          <p className="mt-4 text-xl text-slate-500 leading-relaxed">
            Technical strategy combined with relentless execution to move the metrics that matter most.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {serviceGroups.map((service, i) => {
            const Icon = icons[i] || Bot;
            return (
              <article key={service.slug} className="card group p-10 bg-white border-none shadow-sm transition-all hover:shadow-2xl hover:-translate-y-2">
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/5 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <Icon size={28} />
                </div>
                <h3 className="font-display text-2xl font-bold text-navy mb-4">{service.title}</h3>
                <p className="text-base text-slate-500 leading-relaxed mb-8">{service.short}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 font-bold text-teal group-hover:text-navy transition-colors"
                >
                  Explore Service <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

