import Link from "next/link";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";

type ServicePageTemplateProps = {
  title: string;
  description: string;
  bullets: string[];
  process: string[];
  faqs: { q: string; a: string }[];
};

export default function ServicePageTemplate({ title, description, bullets, process, faqs }: ServicePageTemplateProps) {
  return (
    <main>
      <section className="section-space bg-[var(--color-cream)]">
        <div className="container-main">
          <h1 className="heading-xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">{description}</p>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="heading-lg">Our Process</h2>
            <ol className="mt-5 space-y-3 text-slate-700">
              {process.map((item, index) => (
                <li key={item}>
                  {index + 1}. {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="card p-6">
            <h3 className="font-display text-2xl">What You Get</h3>
            <ul className="mt-4 space-y-3">
              {bullets.map((item) => (
                <li key={item} className="rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--color-cream)]">
        <div className="container-main">
          <h2 className="heading-lg">Pricing Tiers</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {["Starter", "Growth", "Enterprise"].map((tier) => (
              <div key={tier} className="card p-6">
                <h3 className="font-display text-2xl">{tier}</h3>
                <p className="mt-3 text-sm text-slate-600">
                  {tier === "Starter"
                    ? "Best for focused channel improvements and foundational execution."
                    : tier === "Growth"
                      ? "Built for teams that need multi-channel acceleration and optimization."
                      : "Custom strategic support for advanced, high-volume growth programs."}
                </p>
                <Link href="/contact" className="btn-primary mt-6 w-full">
                  Request Proposal
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main grid gap-8 lg:grid-cols-2">
          <div className="card p-6">
            <p className="text-sm uppercase tracking-[0.14em] text-[var(--color-teal)]">Related Case Study</p>
            <h3 className="mt-3 font-display text-3xl">How this service delivered pipeline growth</h3>
            <p className="mt-3 text-slate-600">
              A focused strategy and weekly optimization generated measurable impact in less than one quarter.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="heading-lg">FAQs</h2>
            {faqs.map((faq) => (
              <details key={faq.q} className="card p-4">
                <summary className="cursor-pointer font-semibold">{faq.q}</summary>
                <p className="mt-2 text-sm text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--color-cream)]">
        <div className="container-main">
          <ServiceInquiryForm serviceName={title} />
        </div>
      </section>
    </main>
  );
}
