"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import ServiceInquiryForm from "@/components/forms/ServiceInquiryForm";
import PricingPopup from "@/components/modals/PricingPopup";
import { ChevronRight } from "lucide-react";

type ServicePageTemplateProps = {
  serviceSlug: string;
  title: string;
  description: string;
  bullets: string[];
  process: string[];
  faqs: { q: string; a: string }[];
  imageUrl: string;
};

const tierPackages: Record<string, string[]> = {
  Starter: ["Onboarding + baseline audit", "Monthly reporting", "2 execution sprints/month", "Email support"],
  Growth: ["Advanced strategy", "Weekly optimization", "Dedicated account manager", "Cross-channel testing"],
  Enterprise: ["Custom execution pod", "KPI dashboard", "Leadership consulting", "Priority support"],
};

export default function ServicePageTemplate({
  serviceSlug,
  title,
  description,
  bullets,
  process,
  faqs,
  imageUrl,
}: ServicePageTemplateProps) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);

  return (
    <main>
      <section className="border-b bg-white py-4">
        <div className="container-main flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="transition hover:text-teal">Home</Link>
          <ChevronRight size={14} />
          <Link href="/services" className="transition hover:text-teal">Services</Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-navy">{title}</span>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10 grid items-center gap-16 lg:grid-cols-2">
          <div>
            <h1 className="heading-xl text-navy">{title}</h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-slate-500">{description}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              {bullets.slice(0, 4).map((b) => (
                <span key={b} className="rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-teal">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-slate-100/50" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src={imageUrl}
                alt={`${title} service illustration`}
                width={900}
                height={600}
                className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-main">
          <div className="flex flex-col gap-16 lg:flex-row">
            <div className="lg:w-1/2">
              <h2 className="heading-lg text-navy">Strategic Process</h2>
              <div className="mt-12 space-y-10">
                {process.map((item, index) => (
                  <div key={item} className="flex gap-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-lg font-bold text-teal shadow-sm">
                      {index + 1}
                    </div>
                    <div>
                        <p className="text-lg font-bold text-navy">{item.split(":")[0]}</p>
                        <p className="mt-2 leading-relaxed text-slate-500">{item.split(":")[1] || item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 lg:pl-10">
              <div className="rounded-[2.5rem] bg-navy p-12 text-white shadow-2xl">
                <h3 className="font-display text-3xl font-bold">Key Deliverables</h3>
                <p className="mt-4 text-slate-400">Target outcomes meticulously engineered for every engagement.</p>
                <ul className="mt-10 space-y-6">
                  {bullets.map((item) => (
                    <li key={item} className="flex items-center gap-4 text-slate-100">
                      <div className="h-2 w-2 rounded-full bg-teal" />
                      <span className="text-lg font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="section-space">
        <div className="container-main">
          <div className="mb-16 text-center">
            <h2 className="heading-lg text-navy">Growth Packages</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">
              Flexible engagement models designed for enterprise scale.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {["Starter", "Growth", "Enterprise"].map((tier) => (
              <div key={tier} className={`card group relative flex flex-col p-10 ${tier === "Growth" ? "border-teal/20 ring-1 ring-teal/5" : ""}`}>
                {tier === "Growth" && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-teal px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white shadow-xl">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-3xl font-bold text-navy">{tier}</h3>
                <p className="mt-6 flex-grow text-base leading-relaxed text-slate-500">
                  {tier === "Starter"
                    ? "Ideal for focused channel health, baseline execution, and proof of concept."
                    : tier === "Growth"
                      ? "Designed for scaling brands requiring multi-channel optimization and acceleration."
                      : "Strategic partnership with full-funnel execution and dedicated expert resources."}
                </p>
                <button
                  onClick={() => setSelectedTier(tier)}
                  className={`mt-10 w-full btn-sm font-bold ${
                    tier === "Growth" ? "btn-primary" : "btn-secondary"
                  }`}
                >
                  Request Proposal
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main grid gap-16 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-slate-100 blur-xl" />
            <div className="card relative border-none p-10 shadow-lg">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Success Story</p>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-navy">How we drive measurable ROI</h3>
              <p className="mt-4 leading-relaxed text-slate-600">
                Our approach combines data-driven strategy with relentless execution to move the metrics that matter most to your business.
              </p>
              <Link href="/case-studies" className="mt-6 inline-block text-sm font-bold text-teal transition hover:text-navy hover:translate-x-1">
                View more case studies →
              </Link>
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-navy">Common Questions</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.q} className="group card border-none bg-slate-50 p-6 shadow-sm transition hover:bg-white">
                  <summary className="cursor-pointer list-none font-bold text-navy group-open:text-teal">
                    {faq.q}
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-32 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-teal/5 blur-3xl rounded-full translate-x-1/2" />
        <div className="container-main relative z-10 text-center">
            <h2 className="heading-lg text-white">Scale Your Authority</h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">
              Join the brands outpacing their competition with our performance systems.
            </p>
          <div className="mx-auto mt-16 max-w-2xl text-left">
            <div className="card border-none p-10 text-navy shadow-2xl lg:p-12">
                <ServiceInquiryForm serviceName={title} />
            </div>
          </div>
        </div>
      </section>

      <PricingPopup
        isOpen={!!selectedTier}
        onClose={() => setSelectedTier(null)}
        tier={selectedTier || ""}
        serviceTitle={title}
        benefits={selectedTier ? tierPackages[selectedTier] : []}
      />
    </main>
  );
}

