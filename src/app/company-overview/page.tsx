
import type { Metadata } from "next";
import { Building2, Users2, ShieldCheck, MapPin, Phone, Mail, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Company Overview | Supreme Tech Systems",
  description: "Business profile, mission, and team of Supreme Tech Systems.",
};

const teamMembers = [
  { name: "James Carter", role: "Co-Founder & CEO", origin: "USA" },
  { name: "Ahsan Mahmood", role: "Co-Founder & CTO", origin: "Pakistan" },
  { name: "Sarah Mitchell", role: "Operations Director", origin: "USA" },
  { name: "Usman Ali", role: "SEO & Content Lead", origin: "Pakistan" },
  { name: "Amna Tariq", role: "Paid Media Specialist", origin: "Pakistan" },
  { name: "Nathan Cole", role: "Web Solutions Architect", origin: "USA" },
];

const values = [
  { title: "Client First", desc: "We prioritize measurable outcomes that directly impact your bottom line.", icon: Users2 },
  { title: "AI-Driven", desc: "We leverage cutting-edge AI to automate and optimize every growth process.", icon: ShieldCheck },
  { title: "Global Reach", desc: "With offices in USA and Pakistan, we provide 24/7 strategic support.", icon: MapPin },
];

export default function CompanyOverviewPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-teal/5 blur-[120px]" />
        <div className="container-main relative z-10">
          <div className="max-w-3xl">
            <h1 className="heading-xl text-navy">Scale Your Authority with <span className="text-teal">Supreme Tech</span></h1>
            <p className="mt-8 text-xl leading-relaxed text-slate-500">
              Supreme Tech Systems is a performance-first digital agency engineering scalable marketing systems, 
              custom commerce solutions, and intelligent AI operations for modern enterprises.
            </p>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-main grid gap-12 lg:grid-cols-2">
          <article className="card p-10 shadow-2xl lg:p-12">
            <h2 className="font-display text-3xl font-bold text-navy">Business Registry</h2>
            <div className="mt-10 space-y-8">
              <div className="flex gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                   <Building2 size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Legal Entity</p>
                  <p className="mt-1 text-lg font-bold text-navy">Supreme Tech Systems LLC</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                   <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Registry Number</p>
                  <p className="mt-1 text-lg font-bold text-navy">STS-2026-45891</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                   <Award size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Ownership</p>
                  <p className="mt-1 text-lg font-bold text-navy">James Carter & Ahsan Mahmood</p>
                </div>
              </div>
            </div>
          </article>

          <article className="card p-10 shadow-xl">
            <h2 className="font-display text-3xl font-bold text-navy">Office Network</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <p className="font-bold text-teal">USA Division</p>
                <address className="mt-2 not-italic text-slate-600 text-sm leading-relaxed">
                  1401 Lavaca St<br />
                  Austin, TX 78701<br />
                  United States
                </address>
              </div>
              <div>
                <p className="font-bold text-teal">Pakistan Division</p>
                <address className="mt-2 not-italic text-slate-600 text-sm leading-relaxed">
                  M.M. Alam Road, Gulberg III<br />
                  Lahore, Punjab<br />
                  Pakistan
                </address>
              </div>
            </div>
            <div className="mt-8 border-t pt-8 space-y-4">
               <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Mail size={16} className="text-teal" />
                  <span>info@supremetechsystems.com</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Phone size={16} className="text-teal" />
                  <span>+1 555 203 8891 / +92 300 0000000</span>
               </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section-space bg-slate-50">
        <div className="container-main">
          <div className="text-center mb-16">
            <h2 className="heading-lg">Our Core Team</h2>
            <p className="mt-4 text-slate-600">The strategists and engineers behind your digital success.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {teamMembers.map((member) => (
              <div key={member.name} className="card p-8 text-center transition-transform hover:-translate-y-1">
                <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-navy font-bold text-xl">
                  {member.name[0]}
                </div>
                <h3 className="font-display text-xl font-bold text-navy">{member.name}</h3>
                <p className="text-sm text-teal font-semibold">{member.role}</p>
                <p className="mt-1 text-xs text-slate-400">{member.origin} Office</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-32 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-teal/5 blur-3xl rounded-full -translate-x-1/2" />
        <div className="container-main relative z-10">
           <div className="text-center">
             <h2 className="heading-lg text-white mb-10">What Clients Say</h2>
             <blockquote className="max-w-4xl mx-auto text-2xl font-medium italic leading-relaxed text-slate-300">
                "Supreme Tech Systems is more than an agency; they are a strategic partner. 
                Their ability to integrate AI into our existing workflows while scaling our organic traffic 
                has been a game-changer for our North American operations."
             </blockquote>
             <p className="mt-10 font-bold text-teal tracking-widest uppercase text-sm">— Marketing Director, Fortune 500 Retailer</p>
           </div>
        </div>
      </section>
    </main>
  );
}

