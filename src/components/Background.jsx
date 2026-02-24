import React from "react";
import { motion } from "framer-motion";

/**
 * Premium background: animated aurora blobs + spotlight + noise.
 * Purely decorative; pointer-events disabled.
 */
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base gradient */}
      <div className="absolute inset-0 bg-ink-950" />

      {/* soft grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.10]" />

      {/* spotlight */}
      <div className="absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl" />

      {/* aurora blobs */}
      <motion.div
        className="absolute -left-40 top-24 h-[520px] w-[520px] rounded-full bg-indigo-500/30 blur-3xl mix-blend-screen"
        animate={{ x: [0, 90, 0], y: [0, 40, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-220px] top-10 h-[560px] w-[560px] rounded-full bg-pink-500/25 blur-3xl mix-blend-screen"
        animate={{ x: [0, -110, 0], y: [0, 60, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-1/3 bottom-[-260px] h-[620px] w-[620px] rounded-full bg-emerald-400/18 blur-3xl mix-blend-screen"
        animate={{ x: [0, -70, 0], y: [0, -80, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* film grain / noise */}
      <div className="absolute inset-0 opacity-[0.08] bg-noise" />
    </div>
  );
}
