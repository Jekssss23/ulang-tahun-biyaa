"use client";

import { motion } from "framer-motion";
import { contentData } from "@/data/content";

export default function Timeline() {
  const { timeline } = contentData;

  return (
    <section className="relative w-full min-h-screen py-24 bg-[#0c0f1d] flex flex-col justify-center items-center px-4 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none select-none" />
      </div>

      <div className="relative z-10 max-w-3xl w-full">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-bold mb-20 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-300 to-rose-300 glow-text-rose"
        >
          {timeline.title}
        </motion.h2>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-pink-500/20 ml-4 md:ml-32 pl-8 space-y-16">
          {timeline.items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-[#0c0f1d] border-2 border-pink-500 flex items-center justify-center transition-colors group-hover:bg-pink-500 duration-300 shadow-md glow-rose">
                <div className="w-2 h-2 rounded-full bg-pink-500 group-hover:bg-[#0c0f1d] transition-colors duration-300" />
              </div>

              {/* Title & Badge */}
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 mb-3">
                <h3 className="text-xl font-bold text-pink-200 group-hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>
              </div>

              {/* Card content */}
              <div className="glass-card p-6 rounded-2xl border border-white/5 transition-all duration-300 group-hover:border-pink-500/10 shadow-lg">
                <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
