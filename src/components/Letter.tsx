"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { birthdayData } from "@/data/birthday";

export default function Letter() {
  const { letter } = birthdayData;
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.8], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <section 
      id="letter" 
      ref={containerRef}
      className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center bg-[#09040f] overflow-hidden"
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 md:px-8">
        <motion.div 
          style={{ opacity, y, scale }}
          className="glass-letter p-8 md:p-16 lg:p-20 relative overflow-hidden group"
        >
          {/* Subtle noise texture specifically for the letter */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" />
          
          {/* Glowing border accents */}
          <div className="absolute top-0 left-0 w-32 h-[1px] bg-gradient-to-r from-amber-200/0 via-amber-200/50 to-amber-200/0" />
          <div className="absolute bottom-0 right-0 w-32 h-[1px] bg-gradient-to-r from-amber-200/0 via-amber-200/50 to-amber-200/0" />

          {/* Letter Content */}
          <div className="relative z-10 flex flex-col gap-6 md:gap-8 text-[#e2d5e7]">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-serif text-3xl md:text-5xl font-medium text-gradient-gold mb-4"
            >
              {letter.title}
            </motion.h3>

            <div className="flex flex-col gap-6">
              {letter.paragraphs.map((text, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.3 + (idx * 0.1) }}
                  className="text-base md:text-lg lg:text-xl font-light leading-relaxed tracking-wide"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 1.5 }}
              className="mt-12 pt-8 border-t border-purple-500/10 text-right"
            >
              <p className="font-serif text-xl md:text-2xl text-amber-200/80 italic">
                {letter.signOff}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
