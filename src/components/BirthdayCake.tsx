"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { contentData } from "@/data/content";

export default function BirthdayCake() {
  const { cake } = contentData;
  const [isLit, setIsLit] = useState(true);
  const [isBlown, setIsBlown] = useState(false);

  const handleBlow = () => {
    setIsLit(false);
    setIsBlown(true);

    // Trigger canvas confetti
    // Burst 1: standard confetti
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#f43f5e", "#fbbf24", "#3b82f6", "#ec4899", "#a855f7"],
    });

    // Burst 2: multiple delayed bursts for extra magic
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#f43f5e", "#ec4899"],
      });
    }, 250);

    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#fbbf24", "#a855f7"],
      });
    }, 400);
  };

  return (
    <section
      className={`relative w-full min-h-screen py-24 flex flex-col justify-center items-center px-4 transition-colors duration-1000 ${
        isBlown ? "bg-[#0b0c16] nebula-glow-3" : "bg-[#020512]"
      }`}
    >
      <div className="relative z-10 max-w-lg w-full flex flex-col items-center">
        {/* Wish Prompt Text */}
        <AnimatePresence mode="wait">
          {!isBlown ? (
            <motion.h2
              key="lit-text"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="text-2xl md:text-3xl font-light text-pink-200 mb-12 italic text-center"
            >
              &ldquo;{cake.wishPrompt}&rdquo;
            </motion.h2>
          ) : (
            <motion.div
              key="blown-text"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
              className="text-center mb-12 px-4"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-pink-300 mb-4 glow-text-rose">
                {cake.wishTitle}
              </h2>
              <p className="text-gray-300 font-light text-base md:text-lg italic leading-relaxed">
                &ldquo;{cake.wishSubtitle}&rdquo;
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Cake Vector Illustration */}
        <div className="relative w-64 h-64 mb-16 flex items-end justify-center select-none pointer-events-none">
          {/* Flame element */}
          <AnimatePresence>
            {isLit && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute left-1/2 -translate-x-1/2 bottom-[148px] w-6 h-10 z-20"
              >
                {/* Flame inner & outer glow flicker */}
                <div className="w-full h-full bg-gradient-to-t from-red-500 via-amber-400 to-yellow-100 rounded-full animate-[pulse_0.15s_infinite] shadow-lg shadow-yellow-500/50" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* SVG Birthday Cake */}
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
          >
            {/* Candle Body */}
            <rect x="96" y="90" width="8" height="25" fill="#f472b6" rx="2" />
            <path d="M 96,95 L 104,97 M 96,102 L 104,104 M 96,109 L 104,111" stroke="#fff" strokeWidth="1.5" />
            <line x1="100" y1="90" x2="100" y2="85" stroke="#475569" strokeWidth="2" />

            {/* Cake Top Cream Plate */}
            <ellipse cx="100" cy="115" rx="60" ry="12" fill="#fda4af" />

            {/* Cake Body Layer 1 */}
            <path
              d="M 40,115 L 40,150 C 40,165 160,165 160,150 L 160,115 Z"
              fill="#fb7185"
            />
            {/* Inner Frosting Layer line */}
            <ellipse cx="100" cy="132" rx="59" ry="10" fill="#f43f5e" />

            {/* Cream drips */}
            <path
              d="M 40,115 C 45,125 50,125 55,115 C 60,128 65,128 70,115 C 75,122 80,122 85,115 C 90,126 95,126 100,115 C 105,124 110,124 115,115 C 120,127 125,127 130,115 C 135,123 140,123 145,115 C 150,125 155,125 160,115 C 160,115 160,115 160,115 Z"
              fill="#fda4af"
            />

            {/* Stand base plate */}
            <ellipse cx="100" cy="155" rx="75" ry="10" fill="#cbd5e1" />
            <path d="M 75,155 L 85,175 L 115,175 L 125,155 Z" fill="#94a3b8" />
            <ellipse cx="100" cy="175" rx="20" ry="4" fill="#64748b" />
          </svg>
        </div>

        {/* Action Button */}
        {!isBlown && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBlow}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold tracking-wide shadow-lg shadow-pink-500/25 transition-all glow-rose cursor-pointer"
          >
            {cake.buttonText}
          </motion.button>
        )}
      </div>
    </section>
  );
}
