"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef(null);
  const carRef = useRef(null);
  const headingRef = useRef(null);
  const blocksRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=2000",
        scrub: 1.5,
        pin: true,
      },
    });

    // 1️⃣ CAR PERFECT STRAIGHT LINE (X only)
    tl.fromTo(
      carRef.current,
      { x: "-45vw" },
      { x: "53vw", ease: "none" },
      0
    );

    // 2️⃣ HEADING REVEAL (FULL DURATION)
    tl.fromTo(
      headingRef.current,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", ease: "none" },
      0
    );

    // 3️⃣ ALL 4 BLOCKS REVEAL SAME RATE
    tl.fromTo(
      blocksRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        ease: "none",
        stagger: 0.1,
      },
      0
    );

    tl.fromTo(
  "#roadReveal",
  { clipPath: "inset(0 100% 0 0)" },
  { clipPath: "inset(0 0% 0 0)", ease: "none" },
  0
);

}, []);

  return (
    <main className="overflow-hidden">
<section
  ref={heroRef}
  className="h-screen w-screen relative flex items-center justify-center bg-gray-200 overflow-hidden"
>

  {/* ROAD STRIP CONTAINER */}
  <div className="absolute w-full h-[220px] flex items-center justify-center">

    {/* BLACK BASE ROAD */}
    <div className="absolute w-full h-full bg-black"></div>

    {/* GREEN REVEAL ROAD */}
    <div
      id="roadReveal"
      className="absolute w-full h-full bg-[#46c36f]"
      style={{ clipPath: "inset(0 100% 0 0)" }}
    ></div>

    {/* HEADING */}
    <h1
      ref={headingRef}
      className="relative text-7xl md:text-8xl font-extrabold tracking-[0.25em] text-black whitespace-nowrap z-20"
    >
      WELCOME ITZFIZZ
    </h1>
  </div>

  {/* TOP BLOCKS */}
  <div className="absolute top-5 flex gap-10 z-30">
    {[
      { text: "58%", label: "Increase in pick up point use", color: "bg-lime-400 text-black" },
      { text: "27%", label: "Increase in pick up point use", color: "bg-black text-white" },
    ].map((item, index) => (
      <div
        key={index}
        ref={(el) => (blocksRef.current[index] = el)}
        className={`opacity-0 p-6 rounded-xl w-72 ${item.color}`}
      >
        <h2 className="text-4xl font-bold">{item.text}</h2>
        <p className="mt-2 text-sm">{item.label}</p>
      </div>
    ))}
  </div>

  {/* CAR */}
  <img
    ref={carRef}
    src="/car.png"
    alt="Car"
    className="absolute bottom-[220px] w-[300px] z-30"
  />

  {/* BOTTOM BLOCKS */}
  <div className="absolute bottom-10 flex gap-10 z-30">
    {[
      { text: "23%", label: "Decreased in customer phone calls", color: "bg-sky-400 text-black" },
      { text: "40%", label: "Decreased in customer phone calls", color: "bg-orange-500 text-black" },
    ].map((item, index) => (
      <div
        key={index}
        ref={(el) => (blocksRef.current[index + 2] = el)}
        className={`opacity-0 p-6 rounded-xl w-72 ${item.color}`}
      >
        <h2 className="text-4xl font-bold">{item.text}</h2>
        <p className="mt-2 text-sm">{item.label}</p>
      </div>
    ))}
  </div>

</section>
    </main>
  );
}