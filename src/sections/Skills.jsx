import React from "react";
import GlassCard from "../components/GlassCard.jsx";
import { Braces, Server, Database, Wrench } from "lucide-react";

const groups = [
  {
    title: "Frontend",
    icon: Braces,
    items: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "REST APIs", "Auth (JWT)", "File upload flows", "Validation & Error handling"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["MongoDB", "MySQL", "PostgreSQL basics", "Schema design", "Relationships & indexing"],
  },
  {
    title: "Tools",
    icon: Wrench,
    items: ["Git & GitHub", "Vercel", "Postman", "VS Code", "Cloudinary", "Basic CI mindset"],
  },
];

export default function Skills() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {groups.map((g) => {
        const Icon = g.icon;
        return (
          <GlassCard key={g.title} className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold tracking-tight">{g.title}</div>
              <div className="h-11 w-11 rounded-2xl bg-white/10 ring-1 ring-white/10 grid place-items-center">
                <Icon size={20} className="text-white/80" />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                >
                  {it}
                </span>
              ))}
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
