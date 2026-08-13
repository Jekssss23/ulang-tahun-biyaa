"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailOpen, X } from "lucide-react";
import { contentData } from "@/data/content";

export default function LoveLetter() {
  const { letter } = contentData;
  const [isOpen, setIsOpen] = useState(false);
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Typewriter or paragraph reveal states
  const [revealedParagraphs, setRevealedParagraphs] = useState<number[]>([]);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
    setRevealedParagraphs([]);
    setIsTypingComplete(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    // Sequentially reveal paragraphs for a reading rhythm
    const timers: NodeJS.Timeout[] = [];
    letter.paragraphs.forEach((_, index) => {
      const timer = setTimeout(() => {
        setRevealedParagraphs((prev) => [...prev, index]);
        if (index === letter.paragraphs.length - 1) {
          setIsTypingComplete(true);
        }
      }, 1500 + index * 2000); // 2 seconds between paragraphs
      timers.push(timer);
    });

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [isOpen, letter.paragraphs]);

  return (
    <section className="relative w-full min-h-screen py-24 bg-gradient-to-b from-[#0c0f1d] to-[#020617] flex flex-col justify-center items-center px-4 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/5 blur-[130px] rounded-full pointer-events-none select-none" />
      </div>

      <div className="relative z-10 max-w-lg w-full text-center">
        {!isOpen ? (
          /* Sealed Envelope Trigger State */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-2xl md:text-3xl font-light text-pink-100 mb-8 italic">
              &ldquo;{letter.preOpenMessage}&rdquo;
            </h2>

            {/* Interactive Envelope Icon Container */}
            <motion.div
              onClick={handleOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-56 h-40 rounded-2xl bg-gradient-to-br from-pink-500/10 to-rose-500/20 border-2 border-pink-500/30 flex flex-col items-center justify-center cursor-pointer shadow-xl glow-rose hover:border-pink-400 group transition-colors duration-300"
            >
              <MailOpen size={48} className="text-pink-400 group-hover:text-pink-300 transition-colors animate-bounce mb-3" />
              <span className="text-xs font-semibold uppercase tracking-wider text-pink-300 group-hover:text-pink-200">
                {letter.buttonText}
              </span>
            </motion.div>
          </motion.div>
        ) : (
          /* Opened Envelope Letter Overlay (Glass Sheet look) */
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="glass-letter w-full max-w-xl mx-auto rounded-3xl p-8 md:p-12 border border-pink-100 shadow-2xl relative max-h-[85vh] overflow-y-auto select-text text-left"
            >
              {/* Close/Reset Letter Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-pink-100/50 hover:bg-pink-200/50 text-[#0c0f1d] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close letter"
              >
                <X size={18} className="stroke-[2.5]" />
              </button>

              {/* Letter Heading */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-pink-600 font-bold text-xl md:text-2xl mb-6 font-serif"
              >
                {letter.salutation}
              </motion.div>

              {/* Letter Body Paragraphs */}
              <div className="space-y-6 text-gray-800 leading-relaxed font-serif text-base md:text-lg">
                {letter.paragraphs.map((p, index) => {
                  const isRevealed = revealedParagraphs.includes(index);
                  return (
                    <div key={index} className="min-h-[1.5em] relative">
                      {isRevealed && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 1.5 }}
                        >
                          {p}
                        </motion.p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Letter Closing & Sender Signature */}
              <AnimatePresence>
                {isTypingComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="mt-10 pt-6 border-t border-pink-200 text-right font-serif"
                  >
                    <p className="text-pink-700 italic font-semibold mb-2">
                      {letter.closing}
                    </p>
                    <p className="text-pink-600 text-sm font-semibold">
                      {letter.sender}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
