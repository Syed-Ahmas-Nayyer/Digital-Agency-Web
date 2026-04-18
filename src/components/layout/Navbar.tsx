"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { companyMenu, navLinks, policyMenu, serviceGroups } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all border-b ${
        scrolled ? "bg-white/80 border-slate-100 shadow-sm backdrop-blur-xl" : "bg-white/50 border-transparent"
      }`}
    >
      <nav className="container-main flex h-20 items-center justify-between">
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight whitespace-nowrap text-navy">
          Supreme <span className="text-teal">Tech Systems</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {/* Mega Menu Services */}
          <div
            className="group relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 transition hover:text-teal">
              Services <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
            </button>
            {servicesOpen && (
              <div className="card absolute -left-48 top-full z-50 mt-2 w-[840px] border-none bg-white p-10 shadow-2xl transition-all">
                <div className="grid grid-cols-3 gap-x-12 gap-y-10">
                  {serviceGroups.map((group) => (
                    <div key={group.slug}>
                      <Link
                        href={`/services/${group.slug}`}
                        className="mb-4 block font-display text-base font-bold text-navy hover:text-teal transition-colors"
                        onClick={() => setServicesOpen(false)}
                      >
                        {group.title}
                      </Link>
                      <ul className="space-y-3">
                        {group.children.map((child) => (
                          <li key={child.slug}>
                            <Link
                              href={`/services/${group.slug}/${child.slug}`}
                              className="text-sm text-slate-500 transition-all hover:text-teal hover:translate-x-1 inline-block"
                              onClick={() => setServicesOpen(false)}
                            >
                              {child.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className="flex flex-col justify-end border-l border-slate-100 pl-10">
                    <div className="rounded-2xl bg-slate-50 p-6">
                      <p className="text-sm font-bold text-navy">Strategy Audit</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-500">Book a session with our growth engineers to audit your current stack.</p>
                      <Link href="/contact" className="btn-primary btn-sm mt-5" onClick={() => setServicesOpen(false)}>
                        Book Free Audit
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* About Dropdown */}
          <div
            className="group relative"
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 transition hover:text-teal">
              About Us <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
            </button>
            {companyOpen && (
              <div className="card absolute left-0 top-full z-50 mt-2 min-w-[220px] border-none bg-white p-3 shadow-2xl">
                {companyMenu.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-teal"
                    onClick={() => setCompanyOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Policies Dropdown */}
          <div
            className="group relative"
            onMouseEnter={() => setPolicyOpen(true)}
            onMouseLeave={() => setPolicyOpen(false)}
          >
            <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 transition hover:text-teal">
              Policies <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
            </button>
            {policyOpen && (
              <div className="card absolute left-0 top-full z-50 mt-2 min-w-[260px] border-none bg-white p-3 shadow-2xl">
                {policyMenu.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-teal"
                    onClick={() => setPolicyOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-teal whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary btn-sm whitespace-nowrap">
            Get Free Audit
          </Link>
        </div>

        <button
          aria-label="Toggle navigation menu"
          className="md:hidden text-navy"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>


      {open ? (
        <div className="border-t border-slate-100 bg-white md:hidden">
          <div className="container-main py-3">
            <p className="py-1 text-xs font-semibold uppercase text-slate-500">Services</p>
            {serviceGroups.map((group) => (
              <div key={group.slug} className="pb-2">
                <Link href={`/services/${group.slug}`} className="block py-1 text-sm font-semibold" onClick={() => setOpen(false)}>
                  {group.title}
                </Link>
                {group.children.map((child) => (
                  <Link
                    key={child.slug}
                    href={`/services/${group.slug}/${child.slug}`}
                    className="block py-1 pl-3 text-sm text-slate-600"
                    onClick={() => setOpen(false)}
                  >
                    {child.title}
                  </Link>
                ))}
              </div>
            ))}
            <p className="py-1 text-xs font-semibold uppercase text-slate-500">About Us</p>
            {companyMenu.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block py-1 text-sm"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <p className="pt-2 text-xs font-semibold uppercase text-slate-500">Policies</p>
            {policyMenu.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block py-1 text-sm"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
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
