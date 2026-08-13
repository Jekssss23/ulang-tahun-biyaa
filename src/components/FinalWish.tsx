"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { birthdayData } from "@/data/birthday";

export default function FinalWish() {
  const { final } = birthdayData;
  const [isWished, setIsWished] = useState(false);
  const [showResponse, setShowResponse] = useState(false);

  const handleMakeWish = () => {
    setIsWished(true);

    // Fire elegant gold/purple confetti
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100, colors: ['#c084fc', '#fcd34d', '#fdfbf7'] };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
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

    // Show response text after 3 seconds
    setTimeout(() => {
      setShowResponse(true);
    }, 3000);
  };

  return (
    <section className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center bg-[#09040f] overflow-hidden transition-colors duration-1000">
      
      {/* Darken background when wished */}
      <AnimatePresence>
        {isWished && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/60 z-0 pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-4xl px-6 flex flex-col items-center text-center">
        
        <AnimatePresence mode="wait">
          {!isWished ? (
            <motion.div
              key="initial"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center"
            >
              <span className="text-xs tracking-[0.2em] text-purple-300/60 uppercase mb-8 block">
                {final.preTitle}
              </span>
              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium text-gradient-gold mb-6">
                {final.title}
              </h2>
              <p className="text-xl md:text-2xl text-purple-200/80 font-light italic mb-16">
                {final.subtitle}
              </p>

              <button
                onClick={handleMakeWish}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-200 to-amber-400 hover:from-amber-300 hover:to-amber-500 text-purple-950 font-medium transition-all duration-300 shadow-[0_0_30px_rgba(251,191,36,0.3)] hover:shadow-[0_0_40px_rgba(251,191,36,0.5)] hover:-translate-y-1 cursor-pointer text-sm md:text-base tracking-widest uppercase"
              >
                {final.buttonText}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="wished"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="flex flex-col items-center"
            >
              {/* Simple CSS candle flame animation */}
              <div className="relative w-4 h-16 bg-gradient-to-b from-white/80 to-white/10 rounded-t-md mb-8 blur-[1px]">
                <motion.div 
                  animate={{ 
                    scale: [1, 1.1, 0.9, 1.05, 1],
                    x: [0, 2, -1, 1, 0],
                    rotate: [0, 5, -3, 2, 0]
                  }}
                  transition={{ 
                    duration: 0.5, 
                    repeat: Infinity,
                    repeatType: "reverse" 
                  }}
                  className="absolute -top-10 left-1/2 -translate-x-1/2 w-6 h-10 bg-amber-400 rounded-full blur-[2px] shadow-[0_0_40px_rgba(251,191,36,1)] origin-bottom"
                >
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-5 bg-white rounded-full blur-[1px]" />
                </motion.div>
              </div>

              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-serif text-3xl md:text-5xl text-purple-50 tracking-wide mb-6 glow-text-gold"
              >
                {final.wishPrompt}
              </motion.h3>

              <AnimatePresence>
                {showResponse && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                    className="text-lg md:text-2xl text-amber-200/90 font-light italic"
                  >
                    {final.wishResponse}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
