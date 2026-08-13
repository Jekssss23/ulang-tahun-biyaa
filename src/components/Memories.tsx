"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { birthdayData } from "@/data/birthday";

export default function Memories() {
  const { memories } = birthdayData;
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section 
      id="memories" 
      ref={containerRef}
      className="relative w-full min-h-screen py-32 flex flex-col items-center bg-[#09040f] overflow-hidden"
    >
      <div className="max-w-4xl w-full px-6 flex flex-col items-center relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-purple-100 mb-4 tracking-wide">
            {memories.title}
          </h2>
          <p className="text-purple-300/60 font-light italic tracking-widest text-sm md:text-base">
            {memories.subtitle}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative w-full max-w-2xl mx-auto">
          {/* Static Background Line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-purple-900/30" />
          
          {/* Animated Line */}
          <motion.div 
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 w-[2px] bg-gradient-to-b from-purple-400 via-amber-300 to-transparent glow-purple"
            style={{ height: lineHeight }}
          />

          {/* Chapters */}
          <div className="flex flex-col gap-16 md:gap-24 relative z-10">
            {memories.chapters.map((chapter, index) => {
              const isEven = index % 2 === 0;
              
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className={`flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row-reverse" : ""
                  } relative w-full`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-[#09040f] border-2 border-purple-400 z-10 mt-6 md:mt-8 shadow-[0_0_10px_rgba(192,132,252,0.8)]" />

                  {/* Content Container */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                    isEven ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"
                  }`}>
                    <div className="glass-card p-6 md:p-8 hover:-translate-y-1 transition-transform duration-500 group">
                      <span className="text-xs tracking-[0.2em] text-amber-200/70 uppercase block mb-3 font-semibold">
                        {chapter.chapter}
                      </span>
                      <h3 className="font-serif text-2xl md:text-3xl text-purple-100 mb-4 group-hover:text-purple-50 transition-colors">
                        {chapter.title}
                      </h3>
                      <p className="text-sm md:text-base text-purple-200/70 font-light leading-relaxed">
                        {chapter.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
