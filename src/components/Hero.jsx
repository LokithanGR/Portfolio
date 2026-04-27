import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import Badge from "./Badge.jsx";
import GlassCard from "./GlassCard.jsx";

function useTypewriter(words, speed = 45, pauseMs = 1200) {
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];

    if (!deleting) {
      if (sub.length < word.length) {
        const t = setTimeout(() => setSub(word.slice(0, sub.length + 1)), speed);
        return () => clearTimeout(t);
      }
      const p = setTimeout(() => setDeleting(true), pauseMs);
      return () => clearTimeout(p);
    } else {
      if (sub.length > 0) {
        const t = setTimeout(() => setSub(word.slice(0, sub.length - 1)), speed * 0.6);
        return () => clearTimeout(t);
      }
      setDeleting(false);
      setIndex((v) => v + 1);
    }
  }, [sub, deleting, index, words, speed, pauseMs]);

  return sub;
}

export default function Hero() {
  const phrases = useMemo(
    () => ["Full Stack Developer", "MERN Stack Builder", "React + Node Engineer", "Product-minded Developer"],
    []
  );
  const typed = useTypewriter(phrases);

  return (
    <section className="pt-12 sm:pt-16 pb-10">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge><Sparkles size={14} className="mr-2" /> Loki's Portfolio</Badge>
            <Badge><MapPin size={14} className="mr-2" /> Bengaluru, India</Badge>
            <Badge>Open to Opportunities</Badge>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05]">
            Lokithan G.R.
          </h1>

          <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
            {typed}
            <span className="ml-1 inline-block h-5 w-[2px] bg-white/70 align-middle animate-pulse" />
          </p>

          <p className="text-white/70 leading-relaxed max-w-2xl">
            I build clean, modern web apps with strong backend logic and a user-focused UI. 
            Currently a project trainee intern with aviation-domain exposure, shipping real features and learning fast.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-2xl bg-white text-ink-950 px-5 py-3 text-sm font-semibold hover:opacity-90 transition"
            >
              View Projects <ArrowRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10 transition"
              title="Replace public/resume.pdf with your resume"
            >
              Download Resume <Download size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/12 bg-transparent px-5 py-3 text-sm font-semibold text-white/80 hover:text-white hover:bg-white/5 transition"
            >
              Contact <ArrowRight size={18} />
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 text-xs text-white/60">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">React</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Node.js</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">JavaScript</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">MongoDB</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">SQL</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Java</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Python</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Git</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">GitHub</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Vercel</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Netlify</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Cloudinary</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
          className="space-y-4"
        >
          <GlassCard className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-white/70">Current focus</div>
                <div className="mt-1 text-lg font-semibold tracking-tight">Building production-ready MERN apps</div>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-white/10 ring-1 ring-white/10 grid place-items-center">
                <Sparkles size={20} className="text-white/80" />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs text-white/60">Projects shipped</div>
                <div className="mt-1 text-2xl font-semibold">6+</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs text-white/60">Primary stack</div>
                <div className="mt-1 text-sm font-semibold">React • Node • Mongo</div>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-xs text-white/60">Highlight</div>
                <div className="mt-1 text-sm text-white/80">
                  Aviation domain exposure (BAVN) + strong frontend focus + clean API design.
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="text-sm font-semibold">Quick links</div>
            <div className="mt-3 grid gap-2">
              <a className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 hover:bg-white/10 transition" href="#projects">
                Latest projects
              </a>
              <a className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 hover:bg-white/10 transition" href="#skills">
                Skills overview
              </a>
              <a className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80 hover:bg-white/10 transition" href="#contact">
                Contact details
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
