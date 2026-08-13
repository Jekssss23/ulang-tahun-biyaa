"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { contentData } from "@/data/content";

export default function FinalMessage() {
  const { final } = contentData;

  const handleRestart = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative w-full min-h-screen py-24 bg-[#010208] star-field flex flex-col justify-center items-center px-4 overflow-hidden select-none">
      {/* Background radial glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/5 blur-[140px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">
        {/* Title prefix */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-pink-400 font-light text-xl md:text-2xl tracking-wide mb-2 italic"
        >
          {final.title}
        </motion.p>

        {/* Name */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 py-1 mb-8 drop-shadow-md glow-text-rose select-text"
        >
          {final.subtitle}
        </motion.h2>

        {/* Wish subtitle text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-gray-300 font-light text-base md:text-lg italic leading-relaxed max-w-lg mb-10 px-2"
        >
          &ldquo;Semoga tahun ini menjadi salah satu bab paling indah dalam hidupmu.&rdquo;
        </motion.p>

        {/* Thank you note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="text-pink-300/80 font-medium tracking-wider text-xs md:text-sm uppercase mb-16 glow-text-rose"
        >
          {final.thankYou}
        </motion.p>

        {/* Restart/Scroll to top Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleRestart}
          className="px-8 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-medium border border-white/10 flex items-center gap-2 transition-all cursor-pointer shadow-lg active:scale-95"
        >
          {final.buttonText}
          <ArrowUp size={16} className="animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}
