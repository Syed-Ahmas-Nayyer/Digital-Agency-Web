import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contract Terms & Conditions",
  description: "Contract terms and conditions for Supreme Tech Systems.",
};

export default function ContractTermsPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-navy">Contract <span className="text-teal">Terms</span></h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-500">Standard operating agreements for Supreme Tech Systems engagements.</p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card p-8 border-none bg-slate-50">
              <h2 className="font-display text-2xl font-bold text-navy mb-4">Duration & Renewal</h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>Monthly retainers require a 3-month minimum commitment for strategy stabilizing.</li>
                <li>Agreements renew automatically unless cancelled 30 days prior.</li>
                <li>Early termination may incur a phase-out fee.</li>
              </ul>
            </div>
            <div className="card p-8 border-none bg-slate-50">
              <h2 className="font-display text-2xl font-bold text-navy mb-4">Confidentiality</h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>Strict mutual NDAs protect all sensitive business data.</li>
                <li>Supreme Tech Systems retains rights to general methodologies.</li>
                <li>Clients retain full ownership of all provided brand assets.</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 group">
             <div className="card border-none bg-slate-900 p-10 text-white shadow-2xl relative overflow-hidden lg:p-14">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
                <h2 className="font-display text-3xl font-bold mb-6">Service Level Agreements (SLAs)</h2>
                <p className="text-lg text-slate-400 max-w-3xl leading-relaxed">
                   We guarantee a 24-hour response time for all critical support tickets during business days. 
                   Project timelines are estimates based on client feedback speed and scope stability.
                </p>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}
