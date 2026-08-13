"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Memories from "@/components/Memories";
import Gallery from "@/components/Gallery";
import Letter from "@/components/Letter";
import Wishes from "@/components/Wishes";
import FinalWish from "@/components/FinalWish";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <main className="relative bg-[#09040f] min-h-screen text-[#fcfafc] overflow-x-hidden selection:bg-purple-500/30">
      
      <AnimatePresence>
        {!loadingComplete && (
          <LoadingScreen onComplete={() => setLoadingComplete(true)} />
        )}
      </AnimatePresence>

      {/* Main Content Area - only visible after loading completes to prevent scrolling while loading */}
      <div 
        className={`transition-opacity duration-1000 ${
          loadingComplete ? "opacity-100" : "opacity-0 h-screen overflow-hidden"
        }`}
      >
        <Navbar />
        {loadingComplete && <MusicPlayer />}
        
        <Hero />
        <Memories />
        <Gallery />
        <Letter />
        <Wishes />
        <FinalWish />
      </div>
      
    </main>
  );
}
