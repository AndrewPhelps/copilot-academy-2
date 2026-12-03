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

export default function Results({ team, totalTime, onRestart }: ResultsProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-lg mx-auto px-6 text-center"
    >
      {/* Success icon */}
      <motion.div
        variants={itemVariants}
        className="mb-6"
      >
        <motion.div
          className="w-24 h-24 mx-auto rounded-full bg-yellow flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
        >
          <motion.svg
            className="w-12 h-12 text-darker"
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
      <motion.div variants={itemVariants}>
        <h1
          className="text-4xl md:text-5xl text-yellow mb-2"
          style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}
        >
          MISSION COMPLETE!
        </h1>
        <p
          className="text-white/70"
          style={{ fontFamily: 'var(--font-space-mono)' }}
        >
          You&apos;ve graduated from Copilot Academy
        </p>
      </motion.div>

      {/* Results box */}
      <motion.div
        variants={itemVariants}
        className="dashed-box mt-8 text-left"
      >
        <div className="space-y-4">
          {/* Team name */}
          <div>
            <span
              className="text-yellow/60 text-sm block"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              TEAM NAME
            </span>
            <span
              className="text-yellow text-2xl"
              style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}
            >
              {team.teamName}
            </span>
          </div>

          {/* Team members */}
          {team.members.length > 0 && (
            <div>
              <span
                className="text-yellow/60 text-sm block"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                TEAM MEMBERS
              </span>
              <span
                className="text-white/90"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                {team.members.join(', ')}
              </span>
            </div>
          )}

          {/* Completion time */}
          <div>
            <span
              className="text-yellow/60 text-sm block"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              COMPLETION TIME
            </span>
            <span
              className="text-yellow text-3xl"
              style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}
            >
              {totalTime}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Screenshot hint */}
      <motion.p
        variants={itemVariants}
        className="text-white/50 text-sm mt-4"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        Take a screenshot to save your results!
      </motion.p>

      {/* Restart button */}
      <motion.div variants={itemVariants} className="mt-8">
        <motion.button
          onClick={onRestart}
          className="btn-yellow px-8"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          START NEW MISSION
        </motion.button>
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={itemVariants}
        className="mt-8 pt-6 border-t border-yellow/20"
      >
        <img
          src="/images/header-logo.png"
          alt="Copilot Academy"
          className="h-10 mx-auto opacity-60"
        />
      </motion.div>
    </motion.div>
  );
}
