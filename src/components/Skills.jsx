"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/timeline";

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-cyan-400 tracking-[0.2em] uppercase mb-4">
            Expertise
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Technologies I work with daily and those I am actively exploring
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {skillCategories.map((cat) => (
            <motion.div
              key={cat.category}
              variants={itemAnim}
              className="group p-5 rounded-2xl bg-[var(--card)] border border-[var(--card-border)] hover:border-zinc-700 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{cat.icon}</span>
                <h3 className="text-sm font-semibold text-zinc-200">{cat.category}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((name) => (
                  <span
                    key={name}
                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-zinc-800/50 text-zinc-400 border border-zinc-800 group-hover:border-zinc-700 transition-colors"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
