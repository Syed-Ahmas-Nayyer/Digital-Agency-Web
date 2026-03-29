"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/content";

export default function StatsCounter() {
  return (
    <section className="section-space bg-[var(--color-cream)]">
      <div className="container-main grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="card p-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
          >
            <p className="font-display text-4xl font-bold text-[var(--color-teal)]">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
