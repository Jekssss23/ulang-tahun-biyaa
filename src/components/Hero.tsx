"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { birthdayData } from "@/data/birthday";
import FloatingParticles from "./FloatingParticles";

export default function Hero() {
  const { hero } = birthdayData;

  const scrollTo = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero" 
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#09040f]"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] nebula-glow-1 rounded-full blur-[120px] opacity-60 mix-blend-screen animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] nebula-glow-2 rounded-full blur-[150px] opacity-40 mix-blend-screen" />
        <div className="star-field absolute inset-0 opacity-40" />
      </div>

      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full px-6 flex flex-col items-center text-center mt-20">
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xs md:text-sm tracking-[0.3em] text-purple-300/60 uppercase mb-8"
        >
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium tracking-wide text-purple-50 mb-2"
        >
          {hero.title}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium tracking-wide text-purple-100 mb-10"
        >
          My <span className="text-gradient-gold italic pr-2">Favorite</span> Person
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          className="text-sm md:text-base lg:text-lg text-purple-200/70 font-light max-w-2xl leading-relaxed mb-16"
        >
          {hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.8 }}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <button
            onClick={() => scrollTo("#memories")}
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-purple-900/30 hover:bg-purple-800/40 border border-purple-500/30 text-purple-100 transition-all duration-300 backdrop-blur-md cursor-pointer hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] text-sm tracking-wider uppercase"
          >
            {hero.button1}
          </button>
          
          <button
            onClick={() => scrollTo("#letter")}
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-transparent hover:bg-white/5 border border-transparent text-purple-200/80 hover:text-amber-200 transition-all duration-300 cursor-pointer text-sm tracking-wider uppercase"
          >
            {hero.button2}
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.2em] text-purple-400/50 uppercase">
          SCROLL TO DIVE IN
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-purple-400/50"
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
