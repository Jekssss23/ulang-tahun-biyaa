"use client";

import { useState, useRef, useEffect } from "react";
import { Music, Pause, Play } from "lucide-react";
import { motion } from "framer-motion";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We try to play automatically but it might fail due to browser policies
    // so we handle it gracefully.
    const audio = new Audio("/music/birthday.mp3");
    audio.loop = true;
    audioRef.current = audio;

    // Autoplay since this component now mounts after a user interaction (tap)
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(e => console.log("Audio autoplay failed:", e));
    }

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 1 }}
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-purple-500/20 text-purple-300 hover:bg-white/10 transition-colors shadow-lg shadow-purple-900/20 group cursor-pointer"
      aria-label="Toggle music"
    >
      {isPlaying ? (
        <div className="relative flex items-center justify-center">
          <Pause size={18} />
          {/* Animated rings */}
          <div className="absolute inset-0 rounded-full border border-purple-400/30 animate-ping" />
        </div>
      ) : (
        <Play size={18} className="ml-1" />
      )}
    </motion.button>
  );
}
