"use client";

import { motion } from "framer-motion";

const easing = [0.16, 1, 0.3, 1] as const;

const awards = [
  {
    title: "Best Dental Clinic Nashik",
    year: "2024",
    description: "Recognized for outstanding patient outcomes and service quality.",
  },
  {
    title: "Patient Safety Excellence",
    year: "2023",
    description: "Celebrating rigorous sterilization and safety protocols.",
  },
  {
    title: "Top Rated Implant Center",
    year: "2022",
    description: "Honored for consistent implant success and patient trust.",
  },
];

export default function Awards() {
  return (
    <section id="awards" className="bg-[color:var(--bg-section)] py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-12"
        >
          <p className="font-label text-xs text-teal">Awards</p>
          <h2 className="font-display mt-4 text-4xl text-[color:var(--text-primary)]">
            Celebrated for Excellence
          </h2>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-3">
          {awards.map((award) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easing }}
              viewport={{ once: true, amount: 0.4 }}
              className="group relative rounded-2xl border border-[color:var(--border)] bg-white p-6 transition-all hover:border-[color:var(--teal)] hover:shadow-[var(--shadow)]"
            >
              <span className="absolute right-5 top-5 text-[color:var(--teal)]/40">✦</span>
              <span className="inline-flex rounded-full bg-[color:var(--teal-light)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--teal)]">
                {award.year}
              </span>
              <h3 className="mt-4 font-display text-2xl text-[color:var(--text-primary)]">
                {award.title}
              </h3>
              <p className="mt-3 text-sm text-[color:var(--text-secondary)]">
                {award.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
