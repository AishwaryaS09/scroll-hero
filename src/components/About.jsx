"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-cyan-400 tracking-[0.2em] uppercase mb-4">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 mb-6">
              Building software that makes a difference
            </h2>
          </div>

          <div className="space-y-5 text-zinc-400 leading-relaxed max-w-3xl mx-auto">
            <p className="text-base sm:text-lg">
              I am a Computer Science undergraduate at Osmania University with a deep passion for
              full-stack development. My expertise spans the modern web ecosystem — from crafting
              responsive React and Next.js frontends to designing secure Node.js and Express backends
              backed by relational and document databases.
            </p>
            <p className="text-base sm:text-lg">
              I am particularly drawn to education technology and AI-powered applications, where I can
              combine my technical skills with meaningful impact. My projects reflect this interest —
              building platforms that streamline learning, improve engagement, and solve real problems
              for students and educators.
            </p>
            <p className="text-base sm:text-lg">
              Currently, I am deepening my knowledge of cloud infrastructure, system design, and
              machine learning. I am actively seeking software engineering internship opportunities
              where I can contribute to production systems, collaborate with experienced engineers,
              and continue growing as a developer.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
