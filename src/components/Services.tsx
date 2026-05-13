"use client";

import { motion } from "framer-motion";

const easing = [0.16, 1, 0.3, 1] as const;

const services = [
  {
    title: "Dental Implants",
    description: "Precision implant placement for durable, natural-looking smiles.",
  },
  {
    title: "Crowns & Bridges",
    description: "Custom restorations crafted for strength and aesthetic harmony.",
  },
  {
    title: "Root Canal Treatment",
    description: "Pain-free endodontics using rotary systems and magnification.",
  },
  {
    title: "Smile Designing",
    description: "Facial-driven smile artistry with digital mockups and veneers.",
  },
  {
    title: "Braces & Aligners",
    description: "Orthodontic solutions for balanced alignment and bite health.",
  },
  {
    title: "Full Mouth Rehabilitation",
    description: "Comprehensive reconstruction for total oral rejuvenation.",
  },
  {
    title: "Teeth Whitening",
    description: "In-chair brightening for radiant, confident smiles.",
  },
  {
    title: "Pediatric Dentistry",
    description: "Gentle, preventive care tailored for young patients.",
  },
  {
    title: "Dental Veneers",
    description: "Ultra-thin ceramic shells for refined shape and shade.",
  },
];

export default function Services() {
  return (
    <section id="treatments" className="bg-[color:var(--bg)] py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-12"
        >
          <p className="font-label text-xs text-teal">Treatments</p>
          <h2 className="font-display mt-4 text-4xl text-[color:var(--text-primary)]">
            Signature Dental Services
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easing }}
              viewport={{ once: true, amount: 0.3 }}
              className="group relative overflow-hidden rounded-lg border border-[color:var(--border)] bg-white p-6 transition-shadow duration-300 hover:shadow-[var(--shadow-card)]"
            >
              <span className="absolute right-6 top-6 text-5xl font-display text-[color:var(--teal)]/10">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <h3 className="font-display text-2xl text-[color:var(--text-primary)]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-[color:var(--text-secondary)]">
                {service.description}
              </p>
              <div className="mt-6 h-[2px] w-0 bg-[color:var(--teal)] transition-all duration-300 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
