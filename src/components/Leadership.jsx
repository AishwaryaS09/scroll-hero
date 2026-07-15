"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { leadershipItems, educationItems } from "@/data/timeline";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 60%",
          end: "bottom 40%",
          scrub: 1,
          onUpdate: (self) => {
            gsap.set(lineRef.current, {
              scaleY: self.progress,
              transformOrigin: "top center",
            });
          },
        });
      }

      itemsRef.current.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          end: "top 40%",
          scrub: 1,
          onUpdate: (self) => {
            gsap.set(el, { opacity: self.progress, x: (1 - self.progress) * 30 });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const lead = leadershipItems[0];
  const edu = educationItems[0];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 bg-zinc-50 dark:bg-zinc-900 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 tracking-widest uppercase mb-2">
            Background
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-zinc-800 dark:text-white mb-4">
            Experience & Education
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">
            My academic foundation and leadership journey
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-zinc-800">
            <div
              ref={lineRef}
              className="w-full h-full bg-gradient-to-b from-cyan-500 to-purple-500 origin-top"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative pl-20 mb-12"
          >
            <div className="absolute left-3 top-1 w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-lg font-bold shadow-lg">
              E
            </div>
            <h3 className="text-2xl font-bold text-zinc-800 dark:text-white">
              {edu.degree}
            </h3>
            <p className="text-cyan-600 dark:text-cyan-400 font-medium">
              {edu.school}
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">{edu.period}</p>
            <div className="flex flex-wrap gap-2">
              {edu.details.map((d, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                >
                  {d}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative pl-20 mb-12"
          >
            <div className="absolute left-3 top-1 w-11 h-11 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white text-lg font-bold shadow-lg">
              T
            </div>
            <h3 className="text-2xl font-bold text-zinc-800 dark:text-white">
              {lead.title}
            </h3>
            <p className="text-cyan-600 dark:text-cyan-400 font-medium">
              {lead.organization}
            </p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{lead.period}</p>
          </motion.div>

          <div className="space-y-4 pl-20">
            {lead.items.map((item, i) => (
              <div
                key={i}
                ref={(el) => (itemsRef.current[i] = el)}
                className="opacity-0 flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-cyan-200 dark:hover:border-cyan-800 transition-all duration-300"
                style={{ transform: "translateX(30px)" }}
              >
                <div className="w-2 h-2 mt-2 rounded-full bg-cyan-500 shrink-0" />
                <p className="text-zinc-600 dark:text-zinc-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
