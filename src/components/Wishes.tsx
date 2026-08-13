"use client";

import { motion } from "framer-motion";
import { Star, Sparkles, Heart, Sun } from "lucide-react";
import { birthdayData } from "@/data/birthday";

const ICONS = [
  <Star key="star" size={24} className="text-amber-200" />,
  <Sun key="sun" size={24} className="text-amber-200" />,
  <Sparkles key="sparkles" size={24} className="text-amber-200" />,
  <Heart key="heart" size={24} className="text-amber-200" />
];

export default function Wishes() {
  const { wishes } = birthdayData;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="wishes" className="relative w-full py-32 bg-[#09040f] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-purple-100 mb-4 tracking-wide">
            Wishes for the <span className="text-gradient-gold italic pr-2">year ahead</span>
          </h2>
          <p className="text-purple-300/60 font-light italic tracking-widest text-sm md:text-base">
            {wishes.subtitle}
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {wishes.items.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-8 md:p-10 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden"
            >
              {/* Background hover effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col gap-6">
                <div className="w-12 h-12 rounded-full bg-purple-900/50 flex items-center justify-center border border-purple-400/20 group-hover:border-amber-400/40 transition-colors shadow-inner shadow-purple-500/20">
                  {ICONS[index % ICONS.length]}
                </div>
                <p className="text-purple-100/90 font-light text-base md:text-lg leading-relaxed">
                  {item}
                </p>
              </div>
              
              {/* Subtle glowing border on hover */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-amber-400/20 rounded-2xl transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
