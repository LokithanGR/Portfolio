import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-ink-950">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-mesh opacity-100" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-[0.10]" />

      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Hero />

        <Section id="about" title="About" eyebrow="Who I am">
          <About />
        </Section>

        <Section id="skills" title="Skills" eyebrow="What I use">
          <Skills />
        </Section>

        <Section id="projects" title="Projects" eyebrow="Selected work">
          <Projects />
        </Section>

        <Section id="experience" title="Experience" eyebrow="Where I’ve worked">
          <Experience />
        </Section>

        <Section id="contact" title="Contact" eyebrow="Let’s connect">
          <Contact />
        </Section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
