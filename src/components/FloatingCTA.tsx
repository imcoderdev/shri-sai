"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const easing = [0.16, 1, 0.3, 1] as const;

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: easing }}
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
        >
          <a
            href="https://wa.me/919000000000"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center rounded-full bg-[#1fa855] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg"
          >
            WhatsApp
          </a>
          <a
            href="tel:+919000000000"
            className="flex items-center justify-center rounded-full bg-[color:var(--teal)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-lg"
          >
            Call Now
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
