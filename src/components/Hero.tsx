"use client";

import { motion } from "framer-motion";

const easing = [0.16, 1, 0.3, 1] as const;

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easing },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[color:var(--bg-dark)] pt-24 text-white"
    >
      <div className="absolute inset-0 bg-[url('/hero.jpg')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(15,23,42,0.88),rgba(15,23,42,0.55))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,180,204,0.25),transparent_55%)]" />
      <div className="absolute inset-0 opacity-25 grid-overlay" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="ring h-[240px] w-[240px] rounded-full opacity-20 sm:h-[320px] sm:w-[320px]" />
        <div className="ring absolute h-[420px] w-[420px] rounded-full opacity-15 sm:h-[560px] sm:w-[560px]" />
        <div className="ring absolute h-[640px] w-[640px] rounded-full opacity-10 sm:h-[820px] sm:w-[820px]" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          className="max-w-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-label text-xs text-[color:var(--teal)]"
          >
            Implant Center · Advanced Dentistry · Nashik
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 text-5xl font-light leading-tight text-white sm:text-7xl"
          >
            <span className="font-display">Shri Sai</span>
            <br />
            <span className="font-display italic text-[color:var(--teal)]">
              Dental Clinic
            </span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg text-white/70"
          >
            A refined dental experience in Amrutdham, Nashik. Advanced implantology,
            smile artistry, and meticulous care delivered with uncompromising
            precision.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="rounded-full bg-[color:var(--teal)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[color:var(--teal-dark)]"
            >
              Book Consultation
            </a>
            <a
              href="#treatments"
              className="rounded-full border border-white/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-[color:var(--teal)] hover:text-[color:var(--teal)]"
            >
              Our Treatments
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute right-8 top-28 hidden md:flex">
        <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[color:var(--teal)] text-center shadow-lg">
          <span className="font-display text-2xl text-white">4.9★</span>
          <span className="font-label text-[10px] text-white/70">
            Rating
          </span>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10">
        <div className="ticker bg-[color:var(--bg-dark)] py-3">
          <span className="font-label text-xs text-white/70">
            Shri Sai Dental Clinic & Implant Center · Crafted smiles · Advanced
            implantology · Luxury care in Nashik ·
          </span>
        </div>
      </div>
    </section>
  );
}
