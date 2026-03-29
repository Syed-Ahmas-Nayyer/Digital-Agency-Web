import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the team behind NexRank and our mission.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section-space bg-[var(--color-cream)]">
        <div className="container-main">
          <h1 className="heading-xl">About NexRank</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            We are a strategy-led digital growth agency built for businesses that care about outcomes, not vanity
            metrics.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main grid gap-8 lg:grid-cols-2">
          <div className="card p-6">
            <h2 className="font-display text-3xl">Our Story</h2>
            <p className="mt-3 text-slate-600">
              NexRank was founded to bridge the gap between agency creativity and business impact. We bring
              editorial quality, technical depth, and growth rigor in one team.
            </p>
          </div>
          <div className="card p-6">
            <h2 className="font-display text-3xl">Our Mission</h2>
            <p className="mt-3 text-slate-600">
              Build predictable, sustainable digital growth systems that compound over time.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space bg-[var(--color-cream)]">
        <div className="container-main">
          <h2 className="heading-lg">Team</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {["Strategy Lead", "SEO Lead", "Paid Media Lead"].map((role) => (
              <div key={role} className="card p-6">
                <div className="h-32 rounded-lg bg-slate-200" />
                <h3 className="mt-4 font-display text-2xl">{role}</h3>
                <p className="text-sm text-slate-600">Experienced operators with multi-industry execution.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
