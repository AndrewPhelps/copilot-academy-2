'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface VideoBackgroundProps {
  activeIndex: number;
}

// Video sources - we'll use placeholder paths for now
// These should be replaced with actual royalty-free space videos
const videos = [
  '/videos/space-1.mp4',
  '/videos/space-2.mp4',
  '/videos/space-3.mp4',
];

export default function VideoBackground({ activeIndex }: VideoBackgroundProps) {
  return (
    <div className="video-background">
      {/* Render all videos, only active one is visible */}
      <AnimatePresence>
        {videos.map((src, index) => (
          index === activeIndex && (
            <motion.video
              key={src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={src} type="video/mp4" />
            </motion.video>
          )
        ))}
      </AnimatePresence>

      {/* Gradient overlay for text readability */}
      <div className="video-overlay" />

      {/* Fallback background if videos don't load */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0d0d1a 100%)',
        }}
      />
    </div>
  );
}
