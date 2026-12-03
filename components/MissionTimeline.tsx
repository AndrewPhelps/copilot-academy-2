'use client';

import { motion } from 'framer-motion';

interface MissionTimelineProps {
  currentChallenge: number;
  completedChallenges: number[];
}

const TOTAL_ASSIGNMENTS = 6;

export default function MissionTimeline({
  currentChallenge,
  completedChallenges,
}: MissionTimelineProps) {
  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -60, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-40 pointer-events-none"
    >
      <div className="max-w-4xl mx-auto px-6 pt-2">
        {/* Timeline container - inline with corner decorations */}
        <div className="flex items-center justify-between gap-2">
          {Array.from({ length: TOTAL_ASSIGNMENTS }, (_, index) => {
            const challengeNum = index + 1;
            const isCompleted = completedChallenges.includes(challengeNum);
            const isActive = currentChallenge === challengeNum;
            const isPast = challengeNum < currentChallenge;

            return (
              <motion.div
                key={challengeNum}
                className="flex-1 flex flex-col items-center"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                {/* Line indicator */}
                <motion.div
                  className={`w-full ${isActive ? 'h-1' : 'h-0.5'}`}
                  style={{
                    backgroundColor: isCompleted || isActive || isPast
                      ? 'var(--primary-yellow)'
                      : 'rgba(255, 204, 0, 0.3)',
                  }}
                  animate={isActive ? {
                    boxShadow: [
                      '0 0 4px rgba(255, 204, 0, 0.4)',
                      '0 0 8px rgba(255, 204, 0, 0.6)',
                      '0 0 4px rgba(255, 204, 0, 0.4)',
                    ],
                  } : {}}
                  transition={isActive ? {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  } : {}}
                />

                {/* Label */}
                <motion.span
                  className={`
                    mt-2 text-xs whitespace-nowrap
                    ${isActive ? 'text-yellow font-bold' : isCompleted || isPast ? 'text-yellow/70' : 'text-yellow/40'}
                  `}
                  style={{ fontFamily: 'var(--font-space-mono)', fontSize: '12px' }}
                >
                  ASSIGNMENT #{challengeNum}
                </motion.span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
