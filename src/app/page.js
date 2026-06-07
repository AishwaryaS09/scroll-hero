"use client";

import dynamic from "next/dynamic";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";

const Hero = dynamic(() => import("@/components/Hero"), { ssr: false });
const Journey = dynamic(() => import("@/components/Journey"), { ssr: false });
const Skills = dynamic(() => import("@/components/Skills"), { ssr: false });
const Projects = dynamic(() => import("@/components/Projects"), { ssr: false });
const Achievements = dynamic(() => import("@/components/Achievements"), { ssr: false });
const BeyondDev = dynamic(() => import("@/components/BeyondDev"), { ssr: false });
const Leadership = dynamic(() => import("@/components/Leadership"), { ssr: false });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <Journey />
          <Achievements />
          <Skills />
          <BeyondDev />
          <Projects />
          <Leadership />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
