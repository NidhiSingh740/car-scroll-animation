"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const carRef = useRef(null);
  const titleRef = useRef(null);
  const statsRef = useRef(null);
  const progressRef = useRef(null);

  const headline = "WELCOME ITZ FIZZ";
  const scrollDistance = 3500;

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      const introTl = gsap.timeline();
      
      introTl.from(".char", {
        y: 50,
        opacity: 0,
        stagger: 0.05,
        duration: 0.8,
        ease: "power4.out",
      })
      .from(carRef.current, {
        x: isMobile ? 300 : 1000,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out"
      }, "-=0.5")
      .from(".stat-item", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=1");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${scrollDistance}`, 
          scrub: 2,
          pin: true,    
        }
      });

      scrollTl
        .to(carRef.current, {
          x: isMobile ? -30 : -450,
          scale: isMobile ? 1.2 : 1.5,
          rotationY: isMobile ? 15 : 40, 
          filter: "drop-shadow(0 0 60px #00f2ff)",
        }, 0)
        .to(titleRef.current, {
          y: -100,
          opacity: 0, 
          filter: "blur(10px)",
        }, 0)
        .to(progressRef.current, {
          scaleX: 1,
          ease: "none",
        }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="bg-black relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      <div 
        ref={progressRef}
        className="fixed top-0 left-0 w-full h-1 bg-white z-[100] origin-left scale-x-0"
      />

      <h1 
        ref={titleRef} 
        className="z-10 text-[9vw] font-black text-white tracking-[0.1em] flex will-change-transform select-none uppercase drop-shadow-2xl"
      >
        {headline.split("").map((char, i) => (
          <span key={i} className="char inline-block text-white opacity-100">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>

     
      <div className="absolute w-full max-w-[320px] md:max-w-[950px] z-40 pointer-events-none">
        <img 
          ref={carRef}
          src="/car.png" 
          alt="Car"
          className="w-full h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,1)]"
        />
      </div>

      <div 
        ref={statsRef}
        className="stats-container absolute bottom-10 w-[90%] max-w-5xl flex justify-between items-center z-30"
      >
        <div className="stat-item flex flex-col items-start">
          <span className="text-white text-3xl md:text-5xl font-black">99%</span>
          <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-widest font-bold">Efficiency</span>
        </div>

        <div className="stat-item flex flex-col items-center">
          <span className="text-white text-3xl md:text-5xl font-black">2.1s</span>
          <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-widest font-bold">Speed</span>
        </div>

        <div className="stat-item flex flex-col items-end">
          <span className="text-white text-3xl md:text-5xl font-black">#01</span>
          <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-widest font-bold">Global</span>
        </div>
      </div>
    </section>
  );
}