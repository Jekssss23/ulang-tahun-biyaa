"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { contentData } from "@/data/content";

export default function BirthdayMessage() {
  const { birthday } = contentData;

  return (
    <section
      id="birthday"
      className="relative w-full min-h-screen py-24 flex items-center justify-center px-4 bg-gradient-to-b from-transparent via-[#160d1c] to-transparent overflow-hidden"
    >
      {/* Glow ambient background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-rose-900/10 blur-[150px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-amber-900/10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-3xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card p-8 md:p-14 rounded-[2rem] relative overflow-hidden group"
        >
          {/* Decorative subtle border light that follows hover (using CSS hover effect via group-hover) */}
          <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/0 via-rose-400/0 to-rose-400/0 group-hover:via-rose-400/10 transition-all duration-700 pointer-events-none" />

          {/* Top Decorative Element */}
          <div className="flex justify-center mb-8">
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring" }}
              className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-300 border border-rose-500/20 shadow-[0_0_20px_rgba(225,29,72,0.2)]"
            >
              <Heart size={20} className="fill-rose-400/20" />
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl font-bold mb-10 text-center text-rose-100 drop-shadow-md"
          >
            {birthday.title}
          </motion.h2>

          {/* Body paragraphs */}
          <div className="space-y-7 text-rose-100/80 font-light leading-relaxed text-base md:text-lg">
            {birthday.body.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.4 + index * 0.15 }}
                className="text-center md:text-justify px-4 md:px-8"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          {/* Decorative floating sparkles */}
          <div className="absolute top-8 left-8 text-rose-300/30 animate-pulse">
            <Sparkles size={24} />
          </div>
          <div className="absolute bottom-8 right-8 text-amber-300/30 animate-pulse" style={{ animationDelay: '1s' }}>
            <Sparkles size={20} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
