'use client';

import { motion, type Variants } from 'framer-motion';
import type { TeamData } from './App';

interface ResultsProps {
  team: TeamData;
  totalTime: string;
  onRestart: () => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function Results({ team, totalTime }: ResultsProps) {
  return (
    <>
      {/* Fixed top logo - same position as intro/onboarding */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          y: { duration: 0.25, delay: 0.3, ease: "circOut" },
          opacity: { duration: 0.1, delay: 0.3 },
        }}
        className="fixed top-0 left-0 right-0 pt-8 z-20 pointer-events-none"
      >
        <img
          src="/images/microsoft-delltech-logos.png"
          alt="Microsoft and Dell Technologies"
          className="mx-auto max-w-md w-full px-6"
        />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-full max-w-2xl mx-auto px-6 pt-28 -mt-20"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        {/* Main content box with styled window */}
        <motion.div
          variants={itemVariants}
          className="relative border border-yellow"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
        >
          {/* Corner decorations */}
          <div className="absolute top-[4px] left-[4px] w-3 h-3 border-t-2 border-l-2 border-yellow" />
          <div className="absolute top-[4px] right-[4px] w-3 h-3 border-t-2 border-r-2 border-yellow" />
          <div className="absolute bottom-[4px] left-[4px] w-3 h-3 border-b-2 border-l-2 border-yellow" />
          <div className="absolute bottom-[4px] right-[4px] w-3 h-3 border-b-2 border-r-2 border-yellow" />

          <div className="p-8 md:p-12">
            {/* Success icon */}
            <motion.div
              variants={itemVariants}
              className="mb-6 text-center"
            >
              <motion.div
                className="w-20 h-20 mx-auto border-2 border-yellow flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              >
                <motion.svg
                  className="w-10 h-10 text-yellow"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </motion.svg>
              </motion.div>
            </motion.div>

            {/* Header */}
            <motion.div variants={itemVariants} className="text-center mb-8">
              <h1
                className="text-3xl md:text-4xl text-yellow mb-2 font-bold tracking-wider"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                MISSION COMPLETE!
              </h1>
              <p className="text-yellow">
                You&apos;ve graduated from Copilot Academy
              </p>
            </motion.div>

            {/* Results info */}
            <motion.div variants={itemVariants} className="space-y-4 mb-8 text-base">
              {/* Team name */}
              <div className="flex justify-between items-baseline border-b border-yellow/20 pb-2">
                <span className="text-yellow">
                  TEAM NAME
                </span>
                <span className="text-yellow">
                  {team.teamName}
                </span>
              </div>

              {/* Team members */}
              {team.members.length > 0 && team.members.some(m => m.name) && (
                <div className="flex justify-between items-baseline border-b border-yellow/20 pb-2">
                  <span className="text-yellow">
                    TEAM MEMBERS
                  </span>
                  <span className="text-yellow text-right">
                    {team.members.map(m => m.name).filter(Boolean).join(', ')}
                  </span>
                </div>
              )}

              {/* Completion time */}
              <div className="flex justify-between items-baseline border-b border-yellow/20 pb-2">
                <span className="text-yellow">
                  COMPLETION TIME
                </span>
                <span className="text-yellow">
                  {totalTime}
                </span>
              </div>
            </motion.div>

            {/* Screenshot hint */}
            <motion.p
              variants={itemVariants}
              className="text-yellow text-center text-xl"
            >
              Screenshot this page. Then, exit the room and submit it to your presenter in the Teams Meeting chat.
            </motion.p>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
