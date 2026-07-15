"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { leadershipItems } from "@/data/timeline";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const itemsRef = useRef([]);
  const lead = leadershipItems[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          end: "top 45%",
          scrub: 1,
          onUpdate: (self) => {
            gsap.set(el, { opacity: self.progress, y: (1 - self.progress) * 20 });
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-cyan-400 tracking-[0.2em] uppercase mb-4">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
            Leadership & Impact
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Making an impact through technical leadership and community building
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-6 sm:p-8 rounded-2xl bg-[var(--card)] border border-[var(--card-border)] hover:border-zinc-700 transition-all duration-300"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-zinc-100">{lead.title}</h3>
              <p className="text-cyan-400 font-medium">{lead.organization}</p>
            </div>
            <span className="shrink-0 px-3 py-1 text-xs font-medium rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700">
              {lead.period}
            </span>
          </div>

          <div className="space-y-3">
            {lead.items.map((item, i) => (
              <div
                key={i}
                ref={(el) => (itemsRef.current[i] = el)}
                className="flex items-start gap-3 p-3 rounded-xl bg-zinc-800/20 border border-zinc-800/50"
                style={{ opacity: 0 }}
              >
                <div className="w-1.5 h-1.5 mt-2 rounded-full bg-cyan-500 shrink-0" />
                <p className="text-sm text-zinc-400 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
