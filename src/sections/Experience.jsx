import React from "react";
import GlassCard from "../components/GlassCard.jsx";
import { Briefcase, Plane, CheckCircle2 } from "lucide-react";

const items = [
  {
    role: "Project Trainee (Intern)",
    org: "Ramco Systems • BAVN (Aviation)",
    time: "Feb 2026 • Apr 2026", 
    bullets: [
      "Worked on React-based modules with a focus on clean UI and maintainable code.",
      "Understood enterprise workflow patterns and product requirements in an aviation context.",
      "Improved delivery by structuring components, handling API flows, and maintaining Git discipline.",
    ],
    icon: Plane,
  },
  {
    role: "Full Stack Projects",
    org: "Personal / Academic",
    time: "2025 • 2026",
    bullets: [
      "Built MERN apps with dashboards, authentication, uploads, and deployments.",
      "Designed database schemas and handled relationships for real workflows.",
      "Created responsive, modern UIs with reusable components and animations.",
    ],
    icon: Briefcase,
  },
];

export default function Experience() {
  return (
    <div className="grid gap-4">
      {items.map((it) => {
        const Icon = it.icon;
        return (
          <GlassCard key={it.role} className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 rounded-2xl bg-white/10 ring-1 ring-white/10 grid place-items-center">
                  <Icon size={20} className="text-white/80" />
                </div>
                <div>
                  <div className="text-lg font-semibold tracking-tight">{it.role}</div>
                  <div className="mt-1 text-sm text-white/60">{it.org}</div>
                </div>
              </div>
              <div className="text-sm text-white/60">{it.time}</div>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-white/70">
              {it.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <CheckCircle2 size={16} className="mt-[2px] text-white/70" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        );
      })}
    </div>
  );
}
