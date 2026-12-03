'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MissionCompleteProps {
  onComplete: () => void;
}

export default function MissionComplete({ onComplete }: MissionCompleteProps) {
  const [showText, setShowText] = useState(false);
  const [exitAnimation, setExitAnimation] = useState(false);

  useEffect(() => {
    // Show text immediately
    setShowText(true);

    // After 2 seconds, start exit animation
    const exitTimer = setTimeout(() => {
      setExitAnimation(true);
    }, 2000);

    // After exit animation, trigger onComplete
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-30 flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence>
        {showText && !exitAnimation && (
          <motion.div
            key="mission-complete"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2, y: -100 }}
            transition={{
              duration: 0.4,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="flex flex-col items-center justify-center"
          >
            <div
              className="text-yellow font-bold text-center"
              style={{
                fontFamily: 'var(--font-space-mono)',
                fontSize: 'clamp(16vw, 22vw, 28vw)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 0.75,
                textShadow: '0 0 60px rgba(255, 204, 0, 0.5)',
              }}
            >
              MISSION
            </div>
            <div
              className="text-yellow font-bold text-center"
              style={{
                fontFamily: 'var(--font-space-mono)',
                fontSize: 'clamp(16vw, 22vw, 28vw)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 0.75,
                textShadow: '0 0 60px rgba(255, 204, 0, 0.5)',
              }}
            >
              COMPLETE
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
