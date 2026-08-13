"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { birthdayData } from "@/data/birthday";

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage(1), 1500);
    const timer2 = setTimeout(() => setStage(2), 3500);
    
    // We do NOT automatically close anymore, waiting for user tap to enable audio autoplay
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleOpen = () => {
    setIsVisible(false);
    setTimeout(onComplete, 800);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          onClick={handleOpen}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09040f] text-[#fcfafc] cursor-pointer"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
            <div className="w-[300px] h-[300px] bg-purple-900/20 rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center h-40 justify-center">
            <AnimatePresence mode="wait">
              {stage === 0 && (
                <motion.p
                  key="special"
                  initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
                  transition={{ duration: 0.8 }}
                  className="text-sm md:text-base tracking-[0.3em] text-purple-200/70 font-light uppercase"
                >
                  FOR SOMEONE SPECIAL
                </motion.p>
              )}

              {stage >= 1 && (
                <motion.h1
                  key="name"
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="font-serif text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-pink-200 to-amber-200"
                >
                  {birthdayData.name}
                </motion.h1>
              )}
            </AnimatePresence>
          </div>

          {/* Footer texts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 flex flex-col items-center gap-4"
          >
            <AnimatePresence>
              {stage >= 2 && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-amber-200/80 tracking-widest font-light animate-pulse"
                >
                  Tap anywhere to open
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
