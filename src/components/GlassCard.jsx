import React from "react";

export default function GlassCard({ className = "", children }) {
  return (
    <div
      className={[
        "rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-xl shadow-soft",
        "transition hover:bg-white/[0.08]",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
