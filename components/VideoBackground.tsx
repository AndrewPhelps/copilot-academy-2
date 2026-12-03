'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

// Cloudinary base URLs with optimization transformations:
// - w_1280: max width 1280px
// - q_auto:low: low quality (fine for backgrounds)
// - f_auto: auto format (WebM where supported)
// - br_1500k: max 1.5 Mbps bitrate
const CLOUDINARY_TRANSFORMS = 'w_1280,q_auto:low,f_auto,br_1500k';

const videos = [
  // Space station orbiting earth
  `https://res.cloudinary.com/dnn21gsse/video/upload/${CLOUDINARY_TRANSFORMS}/v1796302391/futuristic-space-station-orbiting-earth-like-plane-2026-10-03-07-21-28-utc_hrrg4k.mp4`,
  // Rotating earth from space station
  `https://res.cloudinary.com/dnn21gsse/video/upload/${CLOUDINARY_TRANSFORMS}/v1796302382/view-of-rotating-earth-from-space-station-hexagona-2026-10-03-07-55-11-utc_hhryfl.mp4`,
  // Space station corridor
  `https://res.cloudinary.com/dnn21gsse/video/upload/${CLOUDINARY_TRANSFORMS}/v1796302379/futuristic-space-station-corridor-interior-3d-anim-2026-10-03-08-10-38-utc_zfudfu.mp4`,
];

export default function VideoBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // When current video ends, switch to the next one
  const handleVideoEnded = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  }, []);

  return (
    <>
      {/* Video container with fade-in */}
      <motion.div
        className="video-background"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <video
          key={currentIndex}
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={handleVideoEnded}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={videos[currentIndex]} type="video/mp4" />
        </video>

        {/* Fallback background if videos don't load */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #0d0d1a 100%)',
          }}
        />
      </motion.div>

      {/* LCD dot pattern - behind splash text (z-index -1) */}
      <motion.div
        className="dot-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />

      {/* Gradient overlay - in front of splash text (z-index 1) */}
      <motion.div
        className="video-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
    </>
  );
}
