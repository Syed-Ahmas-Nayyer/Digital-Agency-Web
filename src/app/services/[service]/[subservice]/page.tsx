import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceGroups } from "@/lib/content";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";

type Params = { service: string; subservice: string };

export function generateMetadata({ params }: { params: Params }): Metadata {
  const group = serviceGroups.find((item) => item.slug === params.service);
  const child = group?.children.find((item) => item.slug === params.subservice);
  if (!group || !child) return {};
  return {
    title: `${child.title}`,
    description: `${child.title} service page by Supreme Tech Systems.`,
  };
}

export default function SubServicePage({ params }: { params: Params }) {
  const group = serviceGroups.find((item) => item.slug === params.service);
  const child = group?.children.find((item) => item.slug === params.subservice);
  if (!group || !child) notFound();

  return (
    <main>
      <section className="border-b bg-white py-4">
        <div className="container-main text-sm text-slate-600">
          <Link href="/">Home</Link> / <Link href={`/services/${group.slug}`}>{group.title}</Link> /{" "}
          <span className="font-medium text-[var(--color-navy)]">{child.title}</span>
        </div>
      </section>
      <section className="section-space bg-[var(--color-cream)]">
        <div className="container-main">
          <h1 className="heading-xl">{child.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            {child.title} is delivered by our dedicated specialists with strategy, implementation, and continuous
            optimization to support measurable business growth.
          </p>
        </div>
      </section>
      <section className="section-space">
        <div className="container-main grid gap-6 lg:grid-cols-2">
          <article className="card p-6">
            <h2 className="font-display text-3xl">What We Cover</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
              <li>Audit and recommendations specific to {child.title}</li>
              <li>Implementation roadmap and execution sprint planning</li>
              <li>KPI tracking and performance reporting</li>
              <li>Ongoing refinement based on results</li>
            </ul>
          </article>
          <ServiceInquiryForm serviceName={`${group.title} - ${child.title}`} />
        </div>
      </section>
    </main>
  );
}
