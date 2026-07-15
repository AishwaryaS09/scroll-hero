"use client";

import { motion } from "framer-motion";
import { educationItems } from "@/data/timeline";

const gradPairs = [
  "from-cyan-500 to-blue-600",
  "from-purple-500 to-pink-600",
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-cyan-400 tracking-[0.2em] uppercase mb-4">
            Background
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
            Education
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            My academic journey in computer science and engineering
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-[23px] top-0 bottom-0 w-px bg-zinc-800" />

          <div className="space-y-10">
            {educationItems.map((item, i) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pl-14"
              >
                <div
                  className={`absolute left-0 top-1 w-12 h-12 rounded-xl bg-gradient-to-br ${gradPairs[i]} flex items-center justify-center text-white text-sm font-bold shadow-lg`}
                >
                  {item.type === "B.E." ? "BE" : "XII"}
                </div>

                <div className="p-5 rounded-2xl bg-[var(--card)] border border-[var(--card-border)] hover:border-zinc-700 transition-all duration-300">
                  <span className="inline-block px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-3">
                    {item.period}
                  </span>
                  <h3 className="text-lg font-bold text-zinc-100 mb-1">{item.degree}</h3>
                  <p className="text-sm text-zinc-400">{item.school}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
