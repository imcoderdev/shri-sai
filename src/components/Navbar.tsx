"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#treatments", label: "Treatments" },
  { href: "#doctors", label: "Doctors" },
  { href: "#team", label: "Team" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[color:var(--bg)] shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
          : "bg-[color:var(--bg)]"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
        <a href="#" className="flex flex-col leading-tight">
          <span className="font-label text-xs text-teal">Shri Sai</span>
          <span className="font-label text-lg text-[color:var(--text-primary)]">
            Dental Clinic
          </span>
        </a>
        <div className="hidden items-center gap-8 text-sm lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group font-label relative text-[color:var(--text-secondary)] transition-colors hover:text-teal"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[color:var(--teal)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="rounded-full bg-[color:var(--teal)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[color:var(--teal-dark)]"
        >
          Book Appointment
        </a>
      </nav>
    </motion.header>
  );
}
