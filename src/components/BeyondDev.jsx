"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const domains = [
  {
    title: "Artificial Intelligence & Intelligent Systems",
    description:
      "Exploring machine learning, neural networks, and intelligent systems to build smarter applications that adapt and learn from data.",
    gradient: "from-violet-500 to-fuchsia-500",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a4 4 0 014 4c0 2-1.5 3.5-4 5-2.5-1.5-4-3-4-5a4 4 0 014-4z" />
        <path d="M8 12c-2.5 1-4 3-4 5a4 4 0 008 0c0-2-1.5-4-4-5z" />
        <path d="M16 12c-2.5 1-4 3-4 5a4 4 0 008 0c0-2-1.5-4-4-5z" />
        <circle cx="12" cy="6" r="1" />
        <circle cx="8" cy="17" r="1" />
        <circle cx="16" cy="17" r="1" />
      </svg>
    ),
  },
  {
    title: "Cybersecurity & Secure Systems",
    description:
      "Studying security best practices, encryption, and secure architecture patterns to build resilient systems that protect user data and privacy.",
    gradient: "from-emerald-500 to-teal-500",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L3 7v6c0 5.25 3.83 10.15 9 11 5.17-.85 9-5.75 9-11V7l-9-5z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Cloud Computing & DevOps",
    description:
      "Learning cloud infrastructure, containerization, and CI/CD pipelines to deploy, scale, and maintain applications with modern DevOps practices.",
    gradient: "from-sky-500 to-indigo-500",
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" />
        <path d="M12 7v6" />
        <path d="M9 10h6" />
      </svg>
    ),
  },
];

const explorationItems = [
  { name: "Generative AI", icon: "✨" },
  { name: "Prompt Engineering", icon: "💬" },
  { name: "AWS Cloud Services", icon: "☁️" },
  { name: "Docker & CI/CD", icon: "🐳" },
  { name: "Secure API Design", icon: "🔒" },
  { name: "System Design", icon: "🏗️" },
];

const learningPaths = [
  { name: "Frontend Engineering", level: 90 },
  { name: "Backend Development", level: 85 },
  { name: "Cloud Computing", level: 60 },
  { name: "Artificial Intelligence", level: 55 },
  { name: "Cybersecurity", level: 50 },
];

function DomainCard({ domain, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500" />
      <div className="p-6 sm:p-8">
        <div
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${domain.gradient} flex items-center justify-center text-white mb-5 shadow-lg`}
        >
          {domain.icon}
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-zinc-800 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
          {domain.title}
        </h3>
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {domain.description}
        </p>
      </div>
    </motion.div>
  );
}

function ExplorationBadge({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-cyan-300 dark:hover:border-cyan-700 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1 transition-all duration-300 cursor-default group"
    >
      <span className="text-lg">{item.icon}</span>
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
        {item.name}
      </span>
    </motion.div>
  );
}

function LearningBar({ path, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {path.name}
        </span>
        <span className="text-xs font-mono text-zinc-400">{path.level}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${path.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.08, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500"
        />
      </div>
    </motion.div>
  );
}

export default function BeyondDev() {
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
      id="beyond-dev"
      ref={sectionRef}
      className="relative py-24 bg-zinc-50 dark:bg-zinc-900"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label text-center mb-16">
          <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 tracking-widest uppercase mb-2">
            Continuous Learning
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-800 dark:text-white mb-4">
            Beyond Development
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            Exploring emerging technologies to build a well-rounded engineering skill set
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {domains.map((domain, i) => (
            <DomainCard key={domain.title} domain={domain} index={i} />
          ))}
        </div>

        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-zinc-800 dark:text-white mb-2">
              Currently Exploring
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400">
              Technologies I am actively learning and experimenting with
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            {explorationItems.map((item, i) => (
              <ExplorationBadge key={item.name} item={item} index={i} />
            ))}
          </div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-zinc-800 dark:text-white mb-2">
              Learning Journey
            </h3>
            <p className="text-zinc-500 dark:text-zinc-400">
              Self-assessed proficiency across key engineering domains
            </p>
          </motion.div>
          <div className="max-w-2xl mx-auto space-y-5">
            {learningPaths.map((path, i) => (
              <LearningBar key={path.name} path={path} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
