"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, Heart, Sparkles, X } from "lucide-react";
import { contentData } from "@/data/content";

export default function Surprise() {
  const { surprise } = contentData;
  const [isRevealed, setIsRevealed] = useState(false);

  const handleSurpriseClick = () => {
    setIsRevealed(true);

    // Continuous firework-like confetti bursts
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, animate a bit higher than random
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  return (
    <section className="relative w-full min-h-screen py-24 bg-gradient-to-b from-[#020512] to-[#010208] flex flex-col justify-center items-center px-4 overflow-hidden">
      {/* Background nebulas */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-rose-600/5 blur-[120px] rounded-full pointer-events-none select-none" />
      </div>

      <div className="relative z-10 max-w-lg w-full flex flex-col items-center">
        {!isRevealed ? (
          /* Locked State Trigger Button */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            {/* Warning pulse circles around Gift icon */}
            <div className="relative w-24 h-24 mb-10 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-rose-500/10 animate-ping" />
              <div className="absolute inset-2 rounded-full bg-rose-500/20 animate-pulse" />
              <div className="relative w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <Gift size={28} className="animate-bounce" />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSurpriseClick}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-semibold tracking-wider shadow-lg shadow-red-600/30 active:scale-95 glow-rose cursor-pointer border border-red-500/30"
            >
              {surprise.buttonText}
            </motion.button>
          </motion.div>
        ) : (
          /* Opened Surprise Overlay card */
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 15 }}
              className="glass-card w-full rounded-3xl p-8 md:p-12 border border-rose-500/20 shadow-2xl relative text-center overflow-hidden"
            >
              {/* Back button */}
              <button
                onClick={() => setIsRevealed(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-rose-300 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close surprise"
              >
                <X size={16} />
              </button>

              {/* Top Sparkle Deco */}
              <div className="flex justify-center gap-1.5 text-amber-400 mb-6 animate-pulse">
                <Sparkles size={20} />
                <Heart size={20} fill="currentColor" className="text-rose-500" />
                <Sparkles size={20} />
              </div>

              {/* Surprise Title */}
              <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-rose-300 to-amber-300 glow-text-rose uppercase">
                {surprise.surpriseTitle}
              </h2>

              {/* Message */}
              <p className="text-pink-100 font-semibold text-lg md:text-xl mb-8 leading-snug">
                {surprise.surpriseMessage}
              </p>

              {/* Quote */}
              <p className="text-gray-300 font-light italic leading-relaxed text-sm md:text-base px-2">
                &ldquo;{surprise.surpriseQuote}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
