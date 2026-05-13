"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const easing = [0.16, 1, 0.3, 1] as const;

const doctors = [
  {
    name: "Dr. Shrinivas Dharaskar",
    title: "MDS Prosthodontist & Implant Specialist",
    bio: "Specializing in prosthodontics and implantology with a refined approach to full-mouth rehabilitation and esthetic restorations.",
    tags: ["Prosthodontics", "Implantology", "Crown & Bridge"],
    image: "/male.png",
  },
  {
    name: "Dr. Smita Dharaskar",
    title: "BDS Dental Surgeon & Smile Designer",
    bio: "Focused on restorative dentistry, endodontics, and contemporary smile design to deliver luminous and confident transformations.",
    tags: ["Endodontics", "Smile Design", "Restorative"],
    image: "/female.png",
  },
];

export default function Doctors() {
  return (
    <section id="doctors" className="bg-[color:var(--bg-section)] py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-12"
        >
          <p className="font-label text-xs text-teal">Doctors</p>
          <h2 className="font-display mt-4 text-4xl text-[color:var(--text-primary)]">
            The Experts Behind Every Smile
          </h2>
        </motion.div>
        <div className="grid gap-8 lg:grid-cols-2">
          {doctors.map((doctor) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easing }}
              viewport={{ once: true, amount: 0.4 }}
              className="group relative overflow-hidden rounded-3xl border border-[color:var(--border)] bg-white shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[color:var(--bg-section)]">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  className="object-cover grayscale transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,23,42,0.85)] via-[rgba(15,23,42,0.35)] to-transparent" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="flex flex-wrap gap-2">
                  {doctor.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[color:var(--teal-light)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--teal)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 font-display text-3xl text-white">
                  {doctor.name}
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  {doctor.title}
                </p>
                <p className="mt-3 text-sm text-white/75">
                  {doctor.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
