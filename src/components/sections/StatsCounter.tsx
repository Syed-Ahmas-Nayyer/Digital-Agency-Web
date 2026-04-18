"use client";

import { useInView, animate, motion } from "framer-motion";

import { useEffect, useState, useRef } from "react";
import { stats } from "@/lib/content";

export default function StatsCounter() {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      stats.forEach((stat, i) => {
        animate(0, stat.value, {
          duration: 2,
          ease: "easeOut",
          onUpdate: (latest) => {
            setCounts((prev) => {
              const next = [...prev];
              next[i] = Math.round(latest);
              return next;
            });
          },
        });
      });
    }
  }, [isInView]);


  return (
    <section ref={ref} className="bg-white py-20 lg:py-28">

      <div className="container-main grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="card p-10 border-none shadow-sm transition-all hover:shadow-2xl hover:-translate-y-2 bg-white"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
          >
            <p className="font-display text-4xl font-bold text-[var(--color-teal)]">
              {counts[i]}
              {stat.suffix}
            </p>
            <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
