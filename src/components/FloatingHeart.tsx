"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { contentData } from "@/data/content";

interface HeartParticle {
  id: number;
  x: number; // horizontal offset
  scale: number;
  rotate: number;
  duration: number;
}

export default function FloatingHeart() {
  const [message, setMessage] = useState<string | null>(null);
  const [particles, setParticles] = useState<HeartParticle[]>([]);
  const [particleId, setParticleId] = useState(0);
  const [messageTimeoutId, setMessageTimeoutId] = useState<NodeJS.Timeout | null>(null);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    // 1. Choose a random message
    const msgs = contentData.floatingLove.messages;
    const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
    
    // Clear existing timeout if any
    if (messageTimeoutId) {
      clearTimeout(messageTimeoutId);
    }

    setMessage(randomMsg);
    const timeout = setTimeout(() => {
      setMessage(null);
    }, 3500);
    setMessageTimeoutId(timeout);

    // 2. Generate heart particles rising up
    const newParticles = Array.from({ length: 5 }).map((_, index) => ({
      id: particleId + index,
      x: (Math.random() - 0.5) * 80, // offset between -40px and +40px
      scale: Math.random() * 0.4 + 0.6, // scale between 0.6 and 1.0
      rotate: (Math.random() - 0.5) * 60, // rotate between -30deg and +30deg
      duration: Math.random() * 1.5 + 1.5, // duration between 1.5s and 3.0s
    }));

    setParticles((prev) => [...prev, ...newParticles]);
    setParticleId((prev) => prev + 5);

    // Clean up particles after they finish animating (3.5s limit)
    setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !newParticles.some((np) => np.id === p.id))
      );
    }, 3500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center">
      {/* Message Tooltip */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute bottom-16 right-0 glass px-4 py-2.5 rounded-2xl shadow-xl border border-pink-500/20 max-w-[200px] md:max-w-xs text-center"
          >
            <p className="text-xs font-semibold text-pink-200 glow-text-rose leading-relaxed">
              {message}
            </p>
            {/* Tooltip triangle tail */}
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-[#0d1527] border-r border-b border-pink-500/20 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heart Particles */}
      <div className="absolute bottom-12 pointer-events-none w-0 h-0 overflow-visible">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, y: 0, x: 0, scale: p.scale, rotate: p.rotate }}
              animate={{ opacity: 0, y: -180, x: p.x, rotate: p.rotate + (p.x > 0 ? 45 : -45) }}
              exit={{ opacity: 0 }}
              transition={{ duration: p.duration, ease: "easeOut" }}
              className="absolute text-pink-500"
              style={{ left: "-10px", bottom: "0px" }}
            >
              <Heart size={20} fill="currentColor" />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Main Floating Heart Action Button */}
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 rounded-full bg-pink-500 hover:bg-pink-600 flex items-center justify-center text-white transition-colors shadow-lg shadow-pink-500/30 cursor-pointer glow-rose"
        aria-label="Send love"
      >
        <Heart size={22} fill="white" className="animate-[pulse_2s_infinite]" />
      </motion.button>
    </div>
  );
}
