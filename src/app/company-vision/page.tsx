import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company Vision",
  description: "Vision statement of Supreme Tech Systems.",
};

import { Eye, Rocket } from "lucide-react";

export default function CompanyVisionPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -left-20 -bottom-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-navy">Defining the <span className="text-teal">Future</span></h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-500">
              To be the world's most trusted partner for digital transformation, setting the standard 
              for how AI and marketing technology fuse to create exponential business value.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="container-main">
          <div className="grid gap-16 lg:grid-cols-2">
            <div className="space-y-12">
               <div className="flex gap-8 group">
                  <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm border border-slate-100 transition-colors group-hover:bg-teal group-hover:text-white">
                     <Eye size={28} className="text-teal group-hover:text-white" />
                  </div>
                  <div>
                     <h2 className="font-display text-2xl font-bold text-navy">Global Innovation Hub</h2>
                     <p className="mt-4 text-lg text-slate-500 leading-relaxed">
                        We aim to build a global network of innovation hubs that bridge the gap between 
                        Silicon Valley technology and established industries worldwide.
                     </p>
                  </div>
               </div>
               <div className="flex gap-8 group">
                  <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm border border-slate-100 transition-colors group-hover:bg-teal group-hover:text-white">
                     <Rocket size={28} className="text-teal group-hover:text-white" />
                  </div>
                  <div>
                     <h2 className="font-display text-2xl font-bold text-navy">Exponential Growth</h2>
                     <p className="mt-4 text-lg text-slate-500 leading-relaxed">
                        Our vision is to empower 10,000+ businesses with automated growth engines that 
                        operate independently of traditional human constraints.
                     </p>
                  </div>
               </div>
            </div>
            <div className="flex items-center">
              <div className="rounded-[2.5rem] bg-navy p-12 text-white shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-teal/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
                 <h2 className="font-display text-3xl font-bold mb-8 italic leading-snug">
                   "The best way to predict the future is to create it."
                 </h2>
                 <p className="text-slate-400 font-medium tracking-wider uppercase text-xs">
                   — STS Core Philosophy
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


