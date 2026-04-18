import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Performance Disclaimer",
  description: "Performance disclaimer for marketing and technology engagements.",
};

import { Info, AlertTriangle } from "lucide-react";

export default function PerformanceDisclaimerPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-navy">Performance <span className="text-teal">Disclaimer</span></h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-500">Our commitment to data accuracy and realistic growth expectations.</p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main">
          <div className="card p-8 md:p-12 border-none bg-white shadow-xl relative overflow-hidden">
             <div className="absolute right-0 top-0 p-8 text-slate-50">
                <Info size={120} />
             </div>
             <div className="relative z-10 max-w-2xl">
                <div className="flex items-center gap-3 mb-6 text-amber-600">
                   <AlertTriangle size={24} />
                   <h2 className="font-display text-2xl font-bold">Important Notice</h2>
                </div>
                <div className="space-y-6 text-slate-600 leading-relaxed">
                   <p>
                      Digital marketing performance is subject to search engine algorithm updates, market competition, 
                      and platform policy changes. While we use industry-leading strategies, Supreme Tech Systems does 
                      not guarantee specific rankings or conversion volumes within fixed timeframes.
                   </p>
                   <p>
                      All case studies and testimonials represent historical results for specific clients and should 
                      not be viewed as a guarantee for your specific business. ROI calculations are based on data 
                      provided by clients and third-party tracking tools.
                   </p>
                   <p>
                      AI-generated content and optimizations are reviewed by human experts, but Supreme Tech Systems 
                      is not liable for platform-side penalties resulting from changes in AI content policies on 
                      external platforms like Google or Meta.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </section>
    </main>
  );
}
