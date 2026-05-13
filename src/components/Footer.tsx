"use client";

import { motion } from "framer-motion";

const easing = [0.16, 1, 0.3, 1] as const;

const treatments = [
  "Dental Implants",
  "Root Canal",
  "Crowns & Bridges",
  "Smile Designing",
  "Orthodontics",
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: easing }}
      viewport={{ once: true, amount: 0.4 }}
      className="border-t border-[color:var(--teal)]/15 bg-[color:var(--bg-dark)] text-white"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-label text-sm text-teal">Shri Sai</div>
          <div className="font-label text-lg text-white">
            Dental Clinic
          </div>
          <p className="mt-4 text-sm text-white/60">
            A luxury dental experience in Amrutdham, Nashik. Precision implantology
            and refined smile design.
          </p>
          <div className="mt-6 flex gap-3 text-xs text-white/60">
            {["Instagram", "Facebook", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="rounded-full border border-white/10 px-3 py-1 transition-colors hover:border-[color:var(--teal)] hover:text-[color:var(--teal)]"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="font-label text-xs text-teal">Directory</p>
          <div className="mt-4 space-y-2 text-sm text-white/60">
            <a href="#about" className="block hover:text-white">
              About
            </a>
            <a href="#treatments" className="block hover:text-white">
              Treatments
            </a>
            <a href="#doctors" className="block hover:text-white">
              Doctors
            </a>
            <a href="#contact" className="block hover:text-white">
              Contact
            </a>
          </div>
        </div>
        <div>
          <p className="font-label text-xs text-teal">Treatments</p>
          <div className="mt-4 space-y-2 text-sm text-white/60">
            {treatments.map((item) => (
              <span key={item} className="block">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="font-label text-xs text-teal">Contact</p>
          <div className="mt-4 space-y-2 text-sm text-white/60">
            <p>Amrutdham, Nashik, Maharashtra</p>
            <p>+91 90000 00000</p>
            <p>care@shrisai-dental.com</p>
            <p>Mon-Sat 10am-9pm</p>
          </div>
        </div>
      </div>
      <div className="border-t border-[color:var(--teal)]/15 py-6 text-center text-xs text-white/40">
        © 2026 Shri Sai Dental Clinic & Implant Center · Crafted for brighter smiles
      </div>
    </motion.footer>
  );
}
