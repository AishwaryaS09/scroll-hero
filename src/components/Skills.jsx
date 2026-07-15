"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "@/data/timeline";

gsap.registerPlugin(ScrollTrigger);

function SkillBadge({ name, index }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.25, delay: index * 0.03 }}
      className="inline-flex px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-cyan-300 dark:hover:border-cyan-700 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 hover:-translate-y-0.5 cursor-default"
    >
      {name}
    </motion.span>
  );
}

function SkillCategoryCard({ category, items, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300"
    >
      <h3 className="text-base font-bold text-zinc-800 dark:text-white mb-3">
        {category}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {items.map((name, i) => (
          <SkillBadge key={name} name={name} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        end: "top 20%",
        onEnter: () => {
          gsap.fromTo(
            sectionRef.current.querySelector(".section-label"),
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
          );
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 bg-white dark:bg-zinc-950"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label text-center mb-16">
          <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 tracking-widest uppercase mb-2">
            Expertise
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-800 dark:text-white mb-4">
            Skills & Technologies
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            Technologies and tools I work with to build modern applications
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => (
            <SkillCategoryCard key={cat.category} {...cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
