"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { milestones } from "@/data/timeline";

gsap.registerPlugin(ScrollTrigger);

function AirplaneIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10 md:w-12 md:h-12 drop-shadow-lg">
      <g transform="rotate(-15 32 32)">
        <path d="M32 4L20 26l12-2 12 2L32 4z" fill="url(#p1)" stroke="#06b6d4" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M20 26l-6 10 10-4 8 6v-12l-12-2z" fill="url(#p2)" stroke="#06b6d4" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M44 26l6 10-10-4-8 6v-12l12-2z" fill="url(#p3)" stroke="#06b6d4" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M32 42v10" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" />
        <circle cx="32" cy="52" r="2" fill="#06b6d4" />
      </g>
      <defs>
        <linearGradient id="p1" x1="32" y1="4" x2="32" y2="26"><stop offset="0%" stopColor="#06b6d4" /><stop offset="100%" stopColor="#3b82f6" /></linearGradient>
        <linearGradient id="p2" x1="14" y1="36" x2="24" y2="26"><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#06b6d4" /></linearGradient>
        <linearGradient id="p3" x1="50" y1="36" x2="40" y2="26"><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#06b6d4" /></linearGradient>
      </defs>
    </svg>
  );
}

export default function Journey() {
  const sectionRef = useRef(null);
  const planeRef = useRef(null);
  const cardRefs = useRef([]);
  const dotRefs = useRef([]);
  const progressBarRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const plane = planeRef.current;
    const progressBar = progressBarRef.current;
    const cards = cardRefs.current;
    const dots = dotRefs.current;
    const track = trackRef.current;
    if (!section || !plane || !progressBar || cards.length === 0) return;

    const lastIndex = milestones.length - 1;

    const ctx = gsap.context(() => {
      const planeFloat = gsap.to(plane, { y: -5, duration: 1.8, yoyo: true, repeat: -1, ease: "sine.inOut" });

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
          trigger: section, start: "top top", end: "+=4000", pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const maxX = Math.max(0, (track?.offsetWidth || 500) - (plane?.offsetWidth || 40));
            const activeIndex = Math.round(progress * lastIndex);
            gsap.set(plane, { x: progress * maxX });
            gsap.set(progressBar, { width: `${progress * 100}%` });
            cards.forEach((el, i) => {
              if (i < activeIndex) gsap.set(el, { opacity: 0.6, scale: 0.95, borderColor: "rgba(6,182,212,0.25)", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" });
              else if (i === activeIndex) gsap.set(el, { opacity: 1, scale: 1.04, borderColor: milestones[i].color, boxShadow: `0 8px 30px ${milestones[i].color}33` });
              else gsap.set(el, { opacity: 0.3, scale: 0.92, borderColor: "rgba(0,0,0,0.08)", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" });
            });
            dots.forEach((dot, i) => {
              if (i <= activeIndex) gsap.set(dot, { backgroundColor: milestones[i].color, scale: i === activeIndex ? 1.6 : 1.2, borderColor: milestones[i].color });
              else gsap.set(dot, { backgroundColor: "#27272a", scale: 1, borderColor: "#18181b" });
            });
          },
        });
      });

      mm.add("(max-width: 767px)", () => {
        ScrollTrigger.create({
          trigger: section, start: "top top", end: "+=4000", pin: true, anticipatePin: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            const activeIndex = Math.round(progress * lastIndex);
            cards.forEach((el, i) => {
              if (i < activeIndex) gsap.set(el, { opacity: 0.6, scale: 0.96, borderColor: "rgba(6,182,212,0.25)" });
              else if (i === activeIndex) gsap.set(el, { opacity: 1, scale: 1.02, borderColor: milestones[i].color });
              else gsap.set(el, { opacity: 0.3, scale: 0.94, borderColor: "rgba(0,0,0,0.08)" });
            });
          },
        });
      });

      return () => { planeFloat.kill(); };
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" ref={sectionRef} className="relative overflow-hidden">
      <div className="relative z-20 pt-16 pb-2 text-center">
        <p className="text-xs font-semibold text-cyan-400 tracking-[0.2em] uppercase mb-3">My Path</p>
        <h2 className="text-3xl sm:text-5xl font-bold text-zinc-100">Developer Journey</h2>
      </div>

      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <div className="hidden md:block">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-zinc-500">Start</span>
            <span className="text-xs font-medium text-cyan-500">Present</span>
          </div>
          <div className="relative h-0.5 bg-zinc-800 rounded-full">
            <div ref={progressBarRef} className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full" style={{ width: "0%" }} />
          </div>
          <div ref={trackRef} className="relative w-full h-10">
            <div ref={planeRef} className="absolute -top-9 left-0 z-30"><AirplaneIcon /></div>
            <div className="absolute -top-[4px] left-0 right-0 flex justify-between">
              {milestones.map((m, i) => (
                <div key={m.id} ref={(el) => (dotRefs.current[i] = el)} className="w-3 h-3 rounded-full border-2 border-zinc-950 z-10" style={{ backgroundColor: "#27272a" }} />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {milestones.map((m, i) => (
            <div key={m.id} ref={(el) => (cardRefs.current[i] = el)} className="p-4 rounded-xl bg-[var(--card)] border border-[var(--card-border)] shadow-sm transition-all duration-200" style={{ opacity: 1 }}>
              <div className="text-xl mb-1.5">{m.icon}</div>
              <div className="w-6 h-[3px] rounded-full mb-2" style={{ backgroundColor: m.color }} />
              <h3 className="text-sm font-bold text-zinc-200 mb-1 leading-tight">{m.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">{m.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:block text-center text-xs text-zinc-600 animate-pulse pb-4">
        Scroll to fly through my journey
      </div>
    </section>
  );
}
