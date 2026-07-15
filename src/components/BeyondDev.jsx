"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const domains = [
  {
    title: "Artificial Intelligence & Intelligent Systems",
    description: "Exploring machine learning, neural networks, and intelligent systems to build smarter applications that adapt and learn from data.",
    gradient: "from-violet-500 to-fuchsia-500",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a4 4 0 014 4c0 2-1.5 3.5-4 5-2.5-1.5-4-3-4-5a4 4 0 014-4z" /><path d="M8 12c-2.5 1-4 3-4 5a4 4 0 008 0c0-2-1.5-4-4-5z" /><path d="M16 12c-2.5 1-4 3-4 5a4 4 0 008 0c0-2-1.5-4-4-5z" /><circle cx="12" cy="6" r="1" /><circle cx="8" cy="17" r="1" /><circle cx="16" cy="17" r="1" />
      </svg>
    ),
  },
  {
    title: "Cybersecurity & Secure Systems",
    description: "Studying security best practices, encryption, and secure architecture patterns to build resilient systems that protect user data and privacy.",
    gradient: "from-emerald-500 to-teal-500",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L3 7v6c0 5.25 3.83 10.15 9 11 5.17-.85 9-5.75 9-11V7l-9-5z" /><path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Cloud Computing & DevOps",
    description: "Learning cloud infrastructure, containerization, and CI/CD pipelines to deploy, scale, and maintain applications with modern DevOps practices.",
    gradient: "from-sky-500 to-indigo-500",
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" /><path d="M12 7v6" /><path d="M9 10h6" />
      </svg>
    ),
  },
];

const explorationItems = [
  { name: "Generative AI", icon: "✨" }, { name: "Prompt Engineering", icon: "💬" }, { name: "AWS Cloud Services", icon: "☁️" },
  { name: "Docker & CI/CD", icon: "🐳" }, { name: "Secure API Design", icon: "🔒" }, { name: "System Design", icon: "🏗️" },
];

const learningPaths = [
  { name: "Frontend Engineering", level: 90 }, { name: "Backend Development", level: 85 },
  { name: "Cloud Computing", level: 60 }, { name: "Artificial Intelligence", level: 55 }, { name: "Cybersecurity", level: 50 },
];

function DomainCard({ domain, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group p-6 rounded-2xl bg-[var(--card)] border border-[var(--card-border)] hover:border-zinc-700 transition-all duration-300"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${domain.gradient} flex items-center justify-center text-white mb-4`}>
        {domain.icon}
      </div>
      <h3 className="text-base font-bold text-zinc-200 mb-2 group-hover:text-cyan-400 transition-colors">{domain.title}</h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{domain.description}</p>
    </motion.div>
  );
}

function ExplorationBadge({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-800/50 border border-zinc-700 text-zinc-300 text-xs font-medium hover:border-cyan-600 hover:text-cyan-400 transition-all duration-300 cursor-default"
    >
      <span className="text-sm">{item.icon}</span>
      <span>{item.name}</span>
    </motion.div>
  );
}

function LearningBar({ path, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -15 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-300">{path.name}</span>
        <span className="text-xs font-mono text-zinc-500">{path.level}%</span>
      </div>
      <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${path.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.06, ease: "easeOut" }}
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
        trigger: sectionRef.current, start: "top 60%", end: "top 20%",
        onEnter: () => {
          gsap.fromTo(
            sectionRef.current.querySelector(".section-label"),
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
          );
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="beyond-dev" ref={sectionRef} className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-grid-subtle opacity-50 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-label text-center mb-16">
          <p className="text-xs font-semibold text-cyan-400 tracking-[0.2em] uppercase mb-4">Continuous Learning</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 mb-4">Beyond Development</h2>
          <p className="text-zinc-400 max-w-xl mx-auto">Exploring emerging technologies to build a well-rounded engineering skill set</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mb-20">
          {domains.map((domain, i) => <DomainCard key={domain.title} domain={domain} index={i} />)}
        </div>

        <div className="mb-16">
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-2">Currently Exploring</h3>
            <p className="text-sm text-zinc-500">Technologies I am actively learning and experimenting with</p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-2.5">
            {explorationItems.map((item, i) => <ExplorationBadge key={item.name} item={item} index={i} />)}
          </div>
        </div>

        <div>
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-2">Learning Journey</h3>
            <p className="text-sm text-zinc-500">Self-assessed proficiency across key engineering domains</p>
          </motion.div>
          <div className="max-w-xl mx-auto space-y-4">
            {learningPaths.map((path, i) => <LearningBar key={path.name} path={path} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
