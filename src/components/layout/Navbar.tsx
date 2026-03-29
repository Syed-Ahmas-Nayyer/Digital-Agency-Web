"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks, services } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "bg-white/95 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="container-main flex h-20 items-center justify-between">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          Nex<span className="text-[var(--color-teal)]">Rank</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) =>
            item.label === "Services" ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-[var(--color-navy)]">
                  Services <ChevronDown size={16} />
                </button>
                {servicesOpen ? (
                  <div className="card absolute left-0 top-8 min-w-64 p-3">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block rounded-md px-3 py-2 text-sm hover:bg-slate-50"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[var(--color-navy)] transition hover:text-[var(--color-teal)]"
              >
                {item.label}
              </Link>
            ),
          )}
          <Link href="/contact" className="btn-primary">
            Get Free Audit
          </Link>
        </div>

        <button
          aria-label="Toggle navigation menu"
          className="md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="container-main py-3">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block py-2 text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary mt-2 w-full" onClick={() => setOpen(false)}>
              Get Free Audit
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
