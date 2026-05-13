"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Patients", value: 10000, suffix: "+" },
  { label: "Years Experience", value: 15, suffix: "+" },
  { label: "Implants", value: 500, suffix: "+" },
  { label: "Rating", value: 4.9, suffix: "★" },
];

const easing = [0.16, 1, 0.3, 1] as const;

function useCountUp(target: number, start: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const nextValue = target % 1 !== 0 ? Number((progress * target).toFixed(1)) : Math.floor(progress * target);
      setValue(nextValue);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return value;
}

type StatCardProps = {
  label: string;
  value: number;
  suffix: string;
  index: number;
  inView: boolean;
};

function StatCard({ label, value, suffix, index, inView }: StatCardProps) {
  const count = useCountUp(value, inView);
  const display = value % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: easing }}
      viewport={{ once: true, amount: 0.5 }}
      className={`relative px-4 ${
        index === 0 ? "" : "md:border-l md:border-[color:var(--border)]"
      }`}
    >
      <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--teal-light)] text-[color:var(--teal)]">
        <span className="text-2xl">✦</span>
      </div>
      <div className="font-display text-[4.5rem] font-semibold leading-none text-[color:var(--text-primary)] sm:text-[5rem]">
        {display}
        {suffix}
      </div>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--text-secondary)]">
        {label}
      </p>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section className="bg-[color:var(--bg-section)] py-20">
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-6xl gap-8 px-6 text-center md:grid-cols-4"
      >
        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            index={index}
            inView={inView}
          />
        ))}
      </div>
    </section>
  );
}
