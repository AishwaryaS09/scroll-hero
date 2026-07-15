"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { achievements } from "@/data/timeline";

function AnimatedCounter({ value, suffix, label, description, icon }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="text-center p-6 rounded-2xl bg-[var(--card)] border border-[var(--card-border)] hover:border-zinc-700 transition-all duration-300"
    >
      <div className="text-2xl mb-3">{icon}</div>
      <div className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-1 tabular-nums">
        {count}{suffix}
      </div>
      <h3 className="text-base font-bold text-zinc-200 mb-0.5">{label}</h3>
      <p className="text-xs text-zinc-500">{description}</p>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-cyan-400 tracking-[0.2em] uppercase mb-4">Milestones</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 mb-4">Achievements</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">Numbers that reflect my journey so far</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((item) => (
            <AnimatedCounter key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
