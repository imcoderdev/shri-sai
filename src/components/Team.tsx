"use client";

import { motion } from "framer-motion";

const easing = [0.16, 1, 0.3, 1] as const;

const team = [
  {
    name: "Dr. Aishwarya Kulkarni",
    specialty: "Orthodontist",
    role: "Associate Specialist",
  },
  {
    name: "Dr. Rohan Patil",
    specialty: "Periodontist",
    role: "Associate Specialist",
  },
  {
    name: "Dr. Neha Joshi",
    specialty: "Pediatric Dentist",
    role: "Associate Specialist",
  },
  {
    name: "Dr. Mihir Deshmukh",
    specialty: "Endodontist",
    role: "Associate Specialist",
  },
];

export default function Team() {
  return (
    <section id="team" className="bg-[color:var(--bg)] py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easing }}
          viewport={{ once: true, amount: 0.4 }}
          className="mb-12"
        >
          <p className="font-label text-xs text-teal">Associate Team</p>
          <h2 className="font-display mt-4 text-4xl text-[color:var(--text-primary)]">
            Trusted Specialists on Call
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easing }}
              viewport={{ once: true, amount: 0.4 }}
              className="group rounded-2xl border border-[color:var(--border)] bg-white p-5"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-xl border border-dashed border-[color:var(--border)] bg-[color:var(--bg-section)] grayscale transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-label text-xs text-teal">Add Photo Here</span>
                </div>
              </div>
              <h3 className="mt-4 font-display text-2xl text-[color:var(--text-primary)]">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-[color:var(--text-secondary)]">
                {member.specialty}
              </p>
              <span className="mt-3 inline-flex rounded-full bg-[color:var(--teal-light)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--teal)]">
                {member.role}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
