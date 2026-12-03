'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import PixelatedImage from './PixelatedImage';

interface SplashProps {
  onContinue: () => void;
}

// Timing constants (in seconds)
const LOGO_DELAY = 0.5;
const CONTENT_DELAY = 1.5;
const TYPING_START_DELAY = CONTENT_DELAY + 0.3;

const BUTTON_TEXT = 'ACCEPT THE CHALLENGE';
const TYPING_SPEED = 50; // ms per character
const DEPIXELATE_DURATION = 800; // ms for pixelation to clear

export default function Splash({ onContinue }: SplashProps) {
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(false);
  const [typingComplete, setTypingComplete] = useState(false);

  useEffect(() => {
    // Start typing after content slides up
    const startTypingTimer = setTimeout(() => {
      setShowCursor(true);
      let currentIndex = 0;

      const typingInterval = setInterval(() => {
        if (currentIndex < BUTTON_TEXT.length) {
          setTypedText(BUTTON_TEXT.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          setTypingComplete(true);
        }
      }, TYPING_SPEED);

      return () => clearInterval(typingInterval);
    }, TYPING_START_DELAY * 1000);

    return () => {
      clearTimeout(startTypingTimer);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col min-h-screen"
    >
      {/* Microsoft + Dell Tech logos - quick slide up, exits first */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          y: -60,
          transition: {
            y: { duration: 0.25, ease: "circOut" },
            opacity: { duration: 0.15 },
          }
        }}
        transition={{
          y: { duration: 0.25, delay: LOGO_DELAY, ease: "circOut" },
          opacity: { duration: 0.1, delay: LOGO_DELAY },
        }}
        className="pt-8"
      >
        <img
          src="/images/microsoft-delltech-logos.png"
          alt="Microsoft and Dell Technologies"
          className="mx-auto max-w-md w-full"
        />
      </motion.div>

      {/* Spacer to push content to center */}
      <div className="flex-1" />

      {/* Intro pilots image + button as unified element - quick slide up, exits after logo */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: -30 }}
        exit={{
          opacity: 0,
          y: -120,
          transition: {
            y: { duration: 0.25, delay: 0.15, ease: "circOut" },
            opacity: { duration: 0.15, delay: 0.15 },
          }
        }}
        transition={{
          y: { duration: 0.25, delay: CONTENT_DELAY, ease: "circOut" },
          opacity: { duration: 0.1, delay: CONTENT_DELAY },
        }}
        className="w-full"
      >
        {/* Image container with border and corner decorations */}
        <div className="relative border border-b-0 border-yellow bg-black/25">
          {/* Corner decorations - top left */}
          <div className="absolute top-[4px] left-[4px] w-3 h-3 border-t-2 border-l-2 border-yellow" />

          {/* Corner decorations - top right */}
          <div className="absolute top-[4px] right-[4px] w-3 h-3 border-t-2 border-r-2 border-yellow" />

          {/* Corner decorations - bottom left */}
          <div className="absolute bottom-[4px] left-[4px] w-3 h-3 border-b-2 border-l-2 border-yellow" />

          {/* Corner decorations - bottom right */}
          <div className="absolute bottom-[4px] right-[4px] w-3 h-3 border-b-2 border-r-2 border-yellow" />

          <PixelatedImage
            src="/images/intro-pilots.png"
            alt="Copilot Academy Pilots"
            className="w-full block"
            startDelay={(CONTENT_DELAY + 0.1) * 1000}
            duration={DEPIXELATE_DURATION}
            initialGrain={32}
          />
        </div>

        {/* Button with typewriter text - always full opacity */}
        <button
          onClick={onContinue}
          disabled={!typingComplete}
          className="btn-yellow-ghost w-full disabled:opacity-100"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
        >
          {/* Invisible text to maintain button height */}
          <span className="invisible" aria-hidden="true">{BUTTON_TEXT}</span>
          {/* Visible typed text overlay */}
          <span className="absolute inset-0 flex items-center justify-center">
            {typedText}
            {/* Fat rectangle cursor - hidden after typing completes */}
            {showCursor && !typingComplete && (
              <span
                className="inline-block w-[0.6em] h-[1.1em] ml-[2px]"
                style={{
                  backgroundColor: 'var(--primary-yellow)',
                  verticalAlign: 'text-bottom',
                }}
              />
            )}
          </span>
        </button>
      </motion.div>

      {/* Spacer for bottom */}
      <div className="flex-1" />
    </motion.div>
  );
}
