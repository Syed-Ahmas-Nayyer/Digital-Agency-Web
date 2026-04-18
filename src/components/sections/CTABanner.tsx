import Link from "next/link";

export default function CTABanner() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-main">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-950 px-8 py-16 text-center text-white lg:py-20 shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal/10 blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal/5 blur-[100px] translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold md:text-5xl leading-tight">
              Ready to Turn Traffic <br className="hidden md:block" /> Into <span className="text-teal">Measurable ROI?</span>
            </h2>
            <p className="mt-8 text-xl text-slate-400 leading-relaxed">
              Book a growth strategy audit and get a data-backed roadmap for your business. 
              No fluff, just raw performance engineering.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 md:flex-row md:justify-center">
              <Link
                href="/contact"
                className="btn-primary bg-white text-navy hover:bg-slate-100 transition-colors px-10 py-4 shadow-2xl"
              >
                Book Free Audit Now
              </Link>
              <p className="text-sm font-semibold text-slate-500 md:ml-4">
                *Limited slots available for Q3
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

