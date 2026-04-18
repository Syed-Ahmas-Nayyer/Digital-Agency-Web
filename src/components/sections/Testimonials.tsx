"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const item = testimonials[active];

  return (
    <section className="section-space">
      <div className="container-main">
        <h2 className="heading-lg">What Clients Say About Supreme Tech Systems</h2>
        <article className="card mt-8 rounded-[var(--radius-xl)] p-8 md:p-10">
          <p className="text-xl leading-relaxed text-[var(--color-navy)]">“{item.quote}”</p>
          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-teal)] font-semibold text-white">
              {item.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)}
            </div>
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-slate-600">{item.role}</p>
              <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-teal)]">{item.company}</p>
            </div>
          </div>
          <div className="mt-6 flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActive(index)}
                className={`h-2.5 w-9 rounded-full ${active === index ? "bg-[var(--color-teal)]" : "bg-slate-200"}`}
              />
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
