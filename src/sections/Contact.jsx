import React from "react";
import GlassCard from "../components/GlassCard.jsx";
import { Mail, Github, Linkedin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <GlassCard className="p-6 lg:col-span-2">
        <h3 className="text-xl font-semibold tracking-tight">Want to work together?</h3>
        <p className="mt-3 text-white/70 leading-relaxed">
          I’m available for internships / fresher roles and project-based work. If you have an opportunity, 
          ping me — I’ll reply quickly.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="mailto:lokithan121@gmail.com"
            className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
            title="Change to your email"
          >
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Mail size={18} /> Email
            </div>
            <div className="mt-2 text-sm text-white/60">lokithan121@gmail.com</div>
          </a>

          <a
            href="tel:+919944316027"
            className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
            title="Change to your phone"
          >
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Phone size={18} /> Phone
            </div>
            <div className="mt-2 text-sm text-white/60">+91 9944316027</div>
          </a>

          <a
            href="https://github.com/LokithanGR"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
            title="Add your GitHub profile"
          >
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Github size={18} /> GitHub
            </div>
            <div className="mt-2 text-sm text-white/60">https://github.com/LokithanGR</div>
          </a>

          <a
            href="https://www.linkedin.com/in/lokithan/"
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition"
            title="Add your LinkedIn"
          >
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Linkedin size={18} /> LinkedIn
            </div>
            <div className="mt-2 text-sm text-white/60">https://www.linkedin.com/in/lokithan/</div>
          </a>
        </div>
      </GlassCard>

      
    </div>
  );
}
