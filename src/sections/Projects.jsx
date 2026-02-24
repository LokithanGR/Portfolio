import React, { useMemo, useState } from "react";
import GlassCard from "../components/GlassCard.jsx";
import { ExternalLink, Github, Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const allProjects = [
  {
    title: "ServeSpot",
    subtitle: "Local service discovery web app",
    tags: ["React", "Node", "MongoDB", "Cloudinary"],
    description:
      "A platform to discover and browse nearby service providers with clean UI, admin management, and scalable data flows.",
    highlights: [
      "Role-Based Multi-User Platform (User + Provider + Admin)",
      "Smart Nearby Service Discovery",
      "Advanced UI/UX with Modern Animations",
      "Secure Authentication + Smart Access Flow",
    ],
    code: "https://github.com/LokithanGR/ServeSpot",
  },
  {
    title: "Skill Connect",
    subtitle: "Skill-based matching + project workflow",
    tags: ["MERN", "Chat", "Dashboards"],
    description:
      "Students showcase skills, apply to gigs, chat with clients, submit work, and receive ratings with trackable history.",
    highlights: ["Role-based login", "Project allocation workflow", "Ratings & history"],
    code: "https://github.com/yourusername/freelancer-match",
  },
  {
    title: "Sky Tech Services Website",
    subtitle: "Service Business Website with Live Offers & Gallery Management",
    tags: ["Next.js", "React", "Cloudinary", "Google Sheets API", "Apps Script", "Admin Panel", "Vercel Deployment"],
    description:
      "A service business website with admin-managed live offers and gallery system, built using Next.js, Cloudinary, and Google Sheets to enable real-time updates without a traditional database.",
    highlights: ["Live offers management using Google Sheets backend", 
      "Admin panel for uploading gallery photos", 
      "Cloudinary-based image storage and optimization",
      "Dynamic gallery display for users",
      "Fully responsive UI design",
      "Real-time updates without traditional database",
      "Deployed using Vercel with environment configuration"
    ],
    code: "https://github.com/yourusername/true-presence",
  },
];

const filters = ["All", "React", "Node", "MongoDB", "MERN", "Security", "Cloudinary", "Chat"];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const list = useMemo(() => {
    if (active === "All") return allProjects;
    return allProjects.filter((p) => p.tags.some((t) => t.toLowerCase() === active.toLowerCase()));
  }, [active]);

  return (
    <div className="space-y-4">
      <GlassCard className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <Filter size={18} />
            <span>Filter</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={[
                  "rounded-full px-3 py-1 text-xs border transition",
                  active === f
                    ? "border-white/20 bg-white/15 text-white"
                    : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-4 md:grid-cols-2">
        {list.map((p) => (
          <motion.button
            key={p.title}
            onClick={() => setSelected(p)}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="text-left"
          >
            <GlassCard className="p-6 h-full">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-lg font-semibold tracking-tight">{p.title}</div>
                  <div className="mt-1 text-sm text-white/60">{p.subtitle}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                  View
                </div>
              </div>

              <p className="mt-4 text-sm text-white/70 leading-relaxed">{p.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 text-sm text-white/70">
                
                <span className="inline-flex items-center gap-1">
                  <Github size={16} /> Code
                </span>
              </div>
            </GlassCard>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm px-4 py-8 overflow-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mx-auto max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <GlassCard className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xl font-semibold tracking-tight">{selected.title}</div>
                    <div className="mt-1 text-sm text-white/60">{selected.subtitle}</div>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-white/80 hover:bg-white/10 transition"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>

                <p className="mt-4 text-white/70 leading-relaxed">{selected.description}</p>

                <div className="mt-5">
                  <div className="text-sm font-semibold">Highlights</div>
                  <ul className="mt-3 space-y-2 text-sm text-white/70">
                    {selected.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-white/60" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  
                  <a
                    href={selected.code}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
                    title="Replace with your GitHub repo"
                  >
                    Source Code <Github size={18} />
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
