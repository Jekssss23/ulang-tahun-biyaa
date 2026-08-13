"use client";

import { motion, Variants } from "framer-motion";
import { Heart, Sparkles, Moon, Mail, Smile, Infinity as InfinityIcon } from "lucide-react";
import { contentData } from "@/data/content";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Heart,
  Sparkles,
  Moon,
  Mail,
  Smile,
  Infinity: InfinityIcon,
};

export default function Reasons() {
  const { reasons } = contentData;

  // Stagger wrapper for cards reveal
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="relative w-full min-h-screen py-24 bg-gradient-to-b from-[#0b1329] to-[#030712] flex flex-col justify-center items-center px-4 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-rose-500/5 blur-[100px] pointer-events-none select-none" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-pink-500/5 blur-[100px] pointer-events-none select-none" />
      </div>

      <div className="relative z-10 max-w-5xl w-full">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-amber-200 glow-text-rose"
        >
          {reasons.title}
        </motion.h2>

        {/* Reasons Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.cards.map((card) => {
            // Get Lucide icon component from static map
            const IconComponent = iconMap[card.iconName] || Heart;

            return (
              <motion.div
                key={card.id}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  borderColor: "rgba(244, 63, 94, 0.3)",
                  boxShadow: "0 10px 30px rgba(244, 63, 94, 0.15)",
                }}
                className="glass-card p-8 rounded-2xl border border-white/5 transition-all duration-300 flex flex-col items-center text-center group"
              >
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400 mb-6 group-hover:bg-pink-500/20 group-hover:text-pink-300 transition-colors duration-300 glow-rose">
                  <IconComponent size={24} className="stroke-[1.5]" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-pink-100 group-hover:text-white transition-colors duration-300 mb-3">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
