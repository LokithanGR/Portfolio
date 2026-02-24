import React, { useEffect, useMemo, useState } from "react";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const socials = useMemo(
    () => [
      { label: "GitHub", icon: Github, href: "https://github.com/", hint: "Add your link" },
      { label: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/", hint: "Add your link" },
      { label: "Email", icon: Mail, href: "mailto:lokithan121@gmail.com", hint: "Change email" },
    ],
    []
  );

  return (
    <div className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/60 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="group inline-flex items-center gap-2">
            
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">Lokithan G.R.</div>
              <div className="text-[11px] text-white/60">Full Stack Developer</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-white/75 hover:text-white transition"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white hover:bg-white/10 transition"
                  aria-label={s.label}
                  title={s.hint}
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          <button
            className="md:hidden rounded-xl border border-white/10 bg-white/5 p-2 text-white/80 hover:bg-white/10 transition"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-ink-950/90 backdrop-blur-xl">
          <div className="mx-auto max-w-6xl px-4 py-4 space-y-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2 text-white/80 hover:bg-white/5 hover:text-white transition"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-2 flex items-center gap-2">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    className="rounded-xl border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white hover:bg-white/10 transition"
                    aria-label={s.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
