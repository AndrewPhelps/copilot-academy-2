'use client';

import { motion, type Variants } from 'framer-motion';

interface SplashProps {
  onContinue: () => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.5 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function Splash({ onContinue }: SplashProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col min-h-screen"
    >
      {/* Microsoft + Dell Tech logos - top of page */}
      <motion.div variants={itemVariants} className="pt-8">
        <img
          src="/images/microsoft-delltech-logos.png"
          alt="Microsoft and Dell Technologies"
          className="mx-auto max-w-md w-full"
        />
      </motion.div>

      {/* Spacer to push content to center */}
      <div className="flex-1" />

      {/* Intro pilots image + button as unified element */}
      <motion.div variants={itemVariants} className="w-full">
        <img
          src="/images/intro-pilots.png"
          alt="Copilot Academy Pilots"
          className="w-full"
        />
        <button
          onClick={onContinue}
          className="btn-yellow-ghost w-full"
        >
          ACCEPT THE CHALLENGE
        </button>
      </motion.div>

      {/* Spacer for bottom */}
      <div className="flex-1" />
    </motion.div>
  );
}
