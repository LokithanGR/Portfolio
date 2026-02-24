import React from "react";
import GlassCard from "../components/GlassCard.jsx";
import Badge from "../components/Badge.jsx";
import { GraduationCap, Plane, Code2 } from "lucide-react";

export default function About() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <GlassCard className="p-6 lg:col-span-2">
        <div className="flex items-center gap-2 text-sm text-white/70">
          <Code2 size={18} />
          <span>Developer profile</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight">I build fast, clean, and reliable web products.</h3>
        <p className="mt-3 text-white/70 leading-relaxed">
          I’m an MCA student and a project trainee intern with aviation-domain exposure. I enjoy turning real requirements
          into polished UI and stable backend flows—auth, dashboards, file uploads, data modeling, and deployment.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Badge>Frontend-first mindset</Badge>
          <Badge>API design & integration</Badge>
          <Badge>Deployment-ready</Badge>
          <Badge>Clean UI + clean code</Badge>
        </div>
      </GlassCard>

      <div className="grid gap-4">
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <GraduationCap size={18} />
            <span>Education</span>
          </div>
          <div className="mt-3 text-white/90 font-semibold">MCA</div>
          <div className="mt-1 text-sm text-white/60">Adhiyamaan College of Engineering, 2024 - 2026</div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <Plane size={18} />
            <span>Internship</span>
          </div>
          <div className="mt-3 text-white/90 font-semibold">Ramco Systems • BAVN</div>
          <div className="mt-1 text-sm text-white/60">Project Trainee (Aviation Domain)</div>
        </GlassCard>
      </div>
    </div>
  );
}
