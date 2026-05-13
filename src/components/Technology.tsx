"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const technologies = [
  {
    title: "Intraoral Scanner",
    description:
      "High-resolution digital impressions for precise restorations and patient comfort.",
    image: "/a.intraoral.png",
  },
  {
    title: "Digital Radiography",
    description:
      "Low-radiation diagnostics with immediate imaging and enhanced clarity.",
    image: "/a.digitalradiography.png",
  },
  {
    title: "CBCT 3D Scan",
    description:
      "Comprehensive three-dimensional planning for implants and complex cases.",
    image: "/a.cbct.png",
  },
  {
    title: "Surgical Loupes",
    description:
      "Magnification-driven precision for restorative and surgical excellence.",
    image: "/a.Surgical%20Loupes.png",
  },
  {
    title: "Rotary Endodontics",
    description:
      "Advanced root canal systems delivering cleaner, faster, and smoother outcomes.",
    image: "/a.Rotary%20Endodontics.png",
  },
];

const easing = [0.16, 1, 0.3, 1] as const;

export default function Technology() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = technologies[activeIndex];

  return (
    <section id="technology" className="bg-[color:var(--bg)] py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-12"
        >
          <p className="font-label text-xs text-teal">Technology</p>
          <h2 className="font-display mt-4 text-4xl text-[color:var(--text-primary)]">
            Advanced Tools, Elevated Precision
          </h2>
        </motion.div>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1.4fr]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: easing }}
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            {technologies.map((tech, index) => (
              <button
                key={tech.title}
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={`flex w-full items-start gap-4 border-b border-[color:var(--border)] pb-4 text-left transition-colors ${
                  index === activeIndex
                    ? "border-l-4 border-[color:var(--teal)] pl-3 text-[color:var(--text-primary)]"
                    : "text-[color:var(--text-secondary)]"
                }`}
              >
                <span className="font-display text-lg italic text-[color:var(--teal)]">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-[color:var(--text-primary)]">
                    {tech.title}
                  </h3>
                  <p className="mt-2 text-sm text-[color:var(--text-secondary)]">
                    {tech.description}
                  </p>
                  {index === activeIndex && (
                    <div className="mt-3 h-[2px] w-16 bg-[color:var(--teal)]" />
                  )}
                </div>
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: easing }}
            viewport={{ once: true, amount: 0.3 }}
            className="lg:sticky lg:top-28"
          >
            <div className="rounded-3xl border border-[color:var(--border)] bg-[color:var(--bg-section)] p-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-dashed border-[color:var(--border)] bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.image}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.image}
                      alt={active.title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 520px, (min-width: 768px) 70vw, 90vw"
                    />
                    <motion.div
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 bg-black"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <h3 className="mt-6 font-display text-2xl text-[color:var(--text-primary)]">
                {active.title}
              </h3>
              <p className="mt-3 text-sm text-[color:var(--text-secondary)]">
                {active.description}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
