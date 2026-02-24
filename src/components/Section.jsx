import React from "react";
import { motion } from "framer-motion";

export default function Section({ id, title, eyebrow, children }) {
  return (
    <section id={id} className="py-14 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="space-y-6"
      >
        <header className="space-y-2">
          <p className="text-xs tracking-[0.25em] uppercase text-white/60">{eyebrow}</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h2>
        </header>
        {children}
      </motion.div>
    </section>
  );
}
