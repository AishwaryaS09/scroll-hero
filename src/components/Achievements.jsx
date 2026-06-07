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

    const formatVal = value > 0 && value < 10 ? value * 10 : value;

    const observer = new IntersectionObserver(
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

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-cyan-200 dark:hover:border-cyan-800 transition-all duration-300 hover:shadow-xl group"
    >
      <div className="text-3xl mb-4">{icon}</div>
      <div className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent mb-2 tabular-nums">
        {count}
        {suffix}
      </div>
      <h3 className="text-xl font-bold text-zinc-800 dark:text-white mb-1">{label}</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 tracking-widest uppercase mb-2">
            Milestones
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-800 dark:text-white mb-4">
            Achievements
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            Numbers that reflect my journey so far
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item) => (
            <AnimatedCounter key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
