"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const About = dynamic(() => import("@/components/About"), { ssr: false });
const Journey = dynamic(() => import("@/components/Journey"), { ssr: false });
const Achievements = dynamic(() => import("@/components/Achievements"), { ssr: false });
const Skills = dynamic(() => import("@/components/Skills"), { ssr: false });
const BeyondDev = dynamic(() => import("@/components/BeyondDev"), { ssr: false });
const Projects = dynamic(() => import("@/components/Projects"), { ssr: false });
const Education = dynamic(() => import("@/components/Education"), { ssr: false });
const Experience = dynamic(() => import("@/components/Experience"), { ssr: false });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

export default function Home() {
  useEffect(() => {
    if (window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
    }
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Journey />
          <Achievements />
          <Skills />
          <BeyondDev />
          <Projects />
          <Education />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
