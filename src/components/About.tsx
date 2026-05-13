"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const easing = [0.16, 1, 0.3, 1] as const;

const features = [
  {
    title: "Precision Implantology",
    description:
      "Digitally guided planning with meticulous surgical protocols for enduring results.",
  },
  {
    title: "Comfort First",
    description:
      "Gentle chairside experience with transparent guidance and personalized care.",
  },
  {
    title: "Aesthetic Mastery",
    description:
      "Smile design built on facial harmony, proportion, and luminous finishes.",
  },
  {
    title: "Sterile Excellence",
    description:
      "International-grade sterilization and safety standards across every touchpoint.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[color:var(--bg)] py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative grid grid-cols-2 gap-4"
        >
          <div className="relative col-span-1 row-span-2 aspect-[2/3] overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white">
            <Image
              src="/first.png"
              alt="Clinic interior"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 280px, (min-width: 768px) 40vw, 90vw"
              priority
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white">
            <Image
              src="/second.png"
              alt="Dental clinic workspace"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 260px, (min-width: 768px) 40vw, 90vw"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[color:var(--border)] bg-white">
            <Image
              src="/third.png"
              alt="Dental care team"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 260px, (min-width: 768px) 40vw, 90vw"
            />
          </div>
          <div className="absolute -bottom-4 left-4 rounded-full bg-[color:var(--teal)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md">
            15+ Years of Excellence
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col justify-center"
        >
          <p className="font-label text-xs text-teal">About Shri Sai</p>
          <h2 className="font-display mt-4 text-4xl text-[color:var(--text-primary)]">
            Crafted Dentistry, Rooted in Trust
          </h2>
          <p className="mt-6 text-[color:var(--text-secondary)]">
            Shri Sai Dental Clinic & Implant Center blends advanced dentistry with a
            boutique, patient-first approach. Located in Amrutdham, Nashik, the clinic
            is led by Dr. Shrinivas Dharaskar and Dr. Smita Dharaskar with a focus on
            restorative excellence, implantology, and smile design.
          </p>
          <div className="mt-8 grid gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="border-l-[3px] border-[color:var(--teal)] bg-white px-4 py-4 shadow-[var(--shadow-card)]"
              >
                <h3 className="font-display text-xl text-[color:var(--text-primary)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-[color:var(--text-secondary)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 w-fit rounded-full bg-[color:var(--teal)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[color:var(--teal-dark)]"
          >
            Book Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
