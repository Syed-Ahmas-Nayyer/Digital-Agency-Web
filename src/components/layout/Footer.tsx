import Link from "next/link";
import { ArrowUp, Globe, AtSign, MessageCircle } from "lucide-react";
import { services } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-16 bg-[var(--color-navy)] text-white">
      <div className="container-main grid gap-10 py-14 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl font-bold">NexRank</h3>
          <p className="mt-3 text-sm text-slate-300">
            Premium digital growth partner for brands that want measurable results.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Services</h4>
          <div className="mt-3 space-y-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block text-sm text-slate-300 transition hover:text-white"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <div className="mt-3 space-y-2 text-sm text-slate-300">
            <Link href="/about" className="block transition hover:text-white">
              About
            </Link>
            <Link href="/case-studies" className="block transition hover:text-white">
              Case Studies
            </Link>
            <Link href="/blog" className="block transition hover:text-white">
              Blog
            </Link>
            <Link href="/contact" className="block transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="mt-3 text-sm text-slate-300">hello@nexrankagency.com</p>
          <p className="text-sm text-slate-300">+92 300 0000000</p>
          <p className="text-sm text-slate-300">Lahore, Pakistan</p>
          <div className="mt-4 flex items-center gap-3">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Globe size={18} />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <AtSign size={18} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-700">
        <div className="container-main flex items-center justify-between py-5 text-sm text-slate-300">
          <p>© {new Date().getFullYear()} NexRank. All rights reserved.</p>
          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-600 transition hover:bg-slate-800"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
