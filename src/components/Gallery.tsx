"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { birthdayData } from "@/data/birthday";

export default function Gallery() {
  const { gallery } = birthdayData;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const isVideo = (src: string) => src.toLowerCase().endsWith(".mov") || src.toLowerCase().endsWith(".mp4");

  const openLightbox = (index: number) => setSelectedIdx(index);
  const closeLightbox = () => setSelectedIdx(null);
  
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % gallery.photos.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + gallery.photos.length) % gallery.photos.length);
    }
  };

  return (
    <section id="gallery" className="relative w-full py-32 bg-[#09040f]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-purple-100 mb-4 tracking-wide">
            {gallery.title}
          </h2>
          <p className="text-purple-300/60 font-light italic tracking-widest text-sm md:text-base">
            {gallery.subtitle}
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.photos.map((photo, index) => {
            const isLarge = photo.size === "large";
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => openLightbox(index)}
                className={`relative group cursor-pointer overflow-hidden rounded-2xl border border-purple-500/20 glass ${
                  isLarge ? "md:col-span-2 md:row-span-2 h-[524px]" : "col-span-1 row-span-1 h-[250px]"
                }`}
              >
                {/* Fallback background if image is missing */}
                <div className="absolute inset-0 bg-purple-900/20 flex items-center justify-center text-purple-400/30 text-sm">
                  Image Placeholder
                </div>
                
                {isVideo(photo.src) ? (
                  <video
                    src={photo.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <img 
                    src={photo.src} 
                    alt={photo.alt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      // Hide broken image icon, show fallback bg
                      (e.target as HTMLImageElement).style.opacity = '0';
                    }}
                  />
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09040f]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Caption */}
                {photo.caption && (
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="font-serif text-purple-100 text-lg md:text-xl italic">
                      {photo.caption}
                    </p>
                  </div>
                )}
                
                {/* Hover Glow */}
                <div className="absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-purple-400/50 rounded-2xl transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white z-[110] transition-colors cursor-pointer"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>

            <button 
              className="absolute left-4 md:left-10 text-white/50 hover:text-white z-[110] p-2 transition-colors cursor-pointer"
              onClick={handlePrev}
            >
              <ChevronLeft size={40} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="relative max-w-5xl w-full h-full max-h-[85vh] rounded-xl overflow-hidden shadow-2xl shadow-purple-900/50"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
            >
               {/* Fallback bg */}
               <div className="absolute inset-0 bg-purple-900/20 flex items-center justify-center text-purple-400/30">
                  Image Placeholder
               </div>

              {isVideo(gallery.photos[selectedIdx].src) ? (
                <video
                  src={gallery.photos[selectedIdx].src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-contain"
                />
              ) : (
                <img 
                  src={gallery.photos[selectedIdx].src} 
                  alt={gallery.photos[selectedIdx].alt}
                  className="absolute inset-0 w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.opacity = '0';
                  }}
                />
              )}
              
              {gallery.photos[selectedIdx].caption && (
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-center">
                  <p className="font-serif text-white/90 text-xl md:text-3xl italic">
                    {gallery.photos[selectedIdx].caption}
                  </p>
                </div>
              )}
            </motion.div>

            <button 
              className="absolute right-4 md:right-10 text-white/50 hover:text-white z-[110] p-2 transition-colors cursor-pointer"
              onClick={handleNext}
            >
              <ChevronRight size={40} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
