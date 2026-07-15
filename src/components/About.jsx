"use client";

import { motion } from "framer-motion";

const highlights = [
  { label: "Computer Science Undergrad", icon: "🎓" },
  { label: "Full-Stack Developer", icon: "⚡" },
  { label: "Tech Lead at GFG x Microsoft Club", icon: "👥" },
  { label: "Building Scalable Web Apps", icon: "🚀" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 tracking-widest uppercase mb-2">
            About Me
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-800 dark:text-white mb-4">
            Passionate About Building Digital Solutions
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            I am a Computer Science undergraduate with a strong foundation in full-stack
            development. I enjoy building responsive, scalable web applications that solve
            real-world problems. My interests span across frontend and backend engineering,
            cloud computing, and AI-powered systems. I am actively seeking software
            engineering internship opportunities where I can contribute, learn, and grow.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-cyan-200 dark:hover:border-cyan-800 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
