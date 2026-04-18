import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment Policies",
  description: "Payment policies for Supreme Tech Systems engagements.",
};

export default function PaymentPoliciesPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-navy">Payment <span className="text-teal">Policies</span></h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-500">
              Clear and transparent financial guidelines for all Supreme Tech Systems engagements.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main">
          <div className="card p-8 md:p-12 shadow-xl border-none">
            <div className="grid gap-12 md:grid-cols-2">
               <div>
                  <h2 className="font-display text-2xl font-bold text-navy mb-4">Retainer Engagements</h2>
                  <p className="text-slate-600 mb-6">For ongoing services like SEO, Paid Ads, and Social Media:</p>
                  <ul className="space-y-4 text-slate-700">
                    <li className="flex gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal mt-2 shrink-0" />
                      <span>Retainers are billed monthly in advance via auto-invoice.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal mt-2 shrink-0" />
                      <span>Invoices are issued on the 1st of each month.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal mt-2 shrink-0" />
                      <span>Net-7 payment terms strictly apply.</span>
                    </li>
                  </ul>
               </div>
               <div className="bg-slate-50 p-6 rounded-2xl">
                  <h2 className="font-display text-2xl font-bold text-navy mb-4">Project-Based Work</h2>
                  <p className="text-slate-600 mb-6">For one-time development or audit projects:</p>
                  <ul className="space-y-4 text-slate-700">
                    <li className="flex gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal mt-2 shrink-0" />
                      <span>50% upfront commitment fee to initiate work.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal mt-2 shrink-0" />
                      <span>50% balance due upon milestone completion or delivery.</span>
                    </li>
                    <li className="flex gap-3">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal mt-2 shrink-0" />
                      <span>All hardware or 3rd party costs billed separately.</span>
                    </li>
                  </ul>
               </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

