import Link from "next/link";
import { ArrowUp } from "lucide-react";



import { serviceGroups, companyMenu, policyMenu } from "@/lib/content";


export default function Footer() {
  return (
    <footer className="mt-24 bg-slate-950 pt-24 text-white">
      <div className="container-main">
        <div className="grid gap-16 pb-20 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="font-display text-3xl font-bold tracking-tight transition hover:text-teal">
              Supreme Tech Systems
            </Link>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-slate-400">
              Transforming brands through technical strategy, intelligent automation, and performance-led design for the AI era.
            </p>
            <div className="mt-10 flex items-center gap-5">
              {[
                { name: "facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
                { name: "instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", extra: <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line> },
                { name: "twitter", path: "M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M13.232 10.768L20 4" },
                { name: "linkedin", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }
              ].map((social) => (
                <a key={social.name} href={`https://${social.name}.com`} className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-teal hover:bg-teal hover:text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={social.path} />
                    {social.extra}
                    {social.name === "linkedin" && <rect x="2" y="9" width="4" height="12"></rect>}
                    {social.name === "linkedin" && <circle cx="4" cy="4" r="2"></circle>}
                    {social.name === "instagram" && <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-teal-500">Services</h4>
            <div className="mt-8 space-y-4">
              {serviceGroups.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="block text-base text-slate-400 decoration-teal underline-offset-4 transition hover:text-white hover:underline">
                  {s.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-teal-500">Company</h4>
            <div className="mt-8 space-y-4">
              {companyMenu.map((m) => (
                <Link key={m.label} href={m.href} className="block text-base text-slate-400 decoration-teal underline-offset-4 transition hover:text-white hover:underline">
                  {m.label}
                </Link>
              ))}
               <Link href="/blog" className="block text-base text-slate-400 decoration-teal underline-offset-4 transition hover:text-white hover:underline">Blog</Link>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-teal-500">Compliance</h4>
            <div className="mt-8 space-y-4">
              {policyMenu.map((p) => (
                <Link key={p.label} href={p.href} className="block text-base text-slate-400 decoration-teal underline-offset-4 transition hover:text-white hover:underline">
                  {p.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-white/5 py-12 md:flex-row">
          <p className="text-sm font-medium text-slate-500">
            © {new Date().getFullYear()} Supreme Tech Systems. All Rights Reserved.
          </p>
          <div className="mt-6 flex items-center gap-8 md:mt-0">
             <Link href="/contact" className="text-sm font-bold uppercase tracking-wider text-teal hover:text-white transition-colors">Start a Project</Link>
             <a href="#top" className="group flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-slate-400 transition-all hover:bg-teal hover:text-white">
               <ArrowUp size={20} />
             </a>
          </div>
        </div>
      </div>
    </footer>

  );
}

