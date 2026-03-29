import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="section-space">
      <div className="container-main">
        <div className="rounded-[var(--radius-xl)] bg-gradient-to-r from-[var(--color-teal)] to-[var(--color-navy)] px-6 py-12 text-center text-white md:px-12">
          <h2 className="font-display text-3xl md:text-4xl">Ready to Turn Traffic Into Revenue?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-200">
            Book a free growth strategy call and get a custom roadmap for your business.
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-[var(--color-navy)]"
          >
            Book Free Strategy Call
          </Link>
        </div>
      </div>
    </section>
  );
}
