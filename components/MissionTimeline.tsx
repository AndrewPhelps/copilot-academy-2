'use client';

import { motion } from 'framer-motion';
import { assignments } from '@/lib/assignments';

interface MissionTimelineProps {
  currentChallenge: number;
  completedChallenges: number[];
}

export default function MissionTimeline({
  currentChallenge,
  completedChallenges,
}: MissionTimelineProps) {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-darker/90 backdrop-blur-sm border-b border-yellow/20"
    >
      <div className="max-w-4xl mx-auto px-6 py-4">
        {/* Timeline container */}
        <div className="relative flex items-center justify-between">
          {/* Connecting lines */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2">
            <div className="flex h-full">
              {assignments.map((_, index) => (
                index < assignments.length - 1 && (
                  <motion.div
                    key={`line-${index}`}
                    className="flex-1 h-full"
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: 1,
                      backgroundColor: completedChallenges.includes(index + 1)
                        ? 'var(--primary-yellow)'
                        : 'rgba(255, 204, 0, 0.2)'
                    }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    style={{
                      originX: 0,
                      backgroundColor: completedChallenges.includes(index + 1)
                        ? 'var(--primary-yellow)'
                        : 'rgba(255, 204, 0, 0.2)'
                    }}
                  />
                )
              ))}
            </div>
          </div>

          {/* Nodes */}
          {assignments.map((assignment, index) => {
            const challengeNum = index + 1;
            const isCompleted = completedChallenges.includes(challengeNum);
            const isActive = currentChallenge === challengeNum;

            return (
              <motion.div
                key={assignment.number}
                className="relative z-10 flex flex-col items-center"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {/* Node */}
                <motion.div
                  className={`
                    w-8 h-8 rounded-full border-2 flex items-center justify-center
                    ${isCompleted
                      ? 'bg-yellow border-yellow'
                      : isActive
                        ? 'bg-darker border-yellow'
                        : 'bg-darker border-yellow/40'
                    }
                  `}
                  animate={isActive ? {
                    boxShadow: [
                      '0 0 0 0 rgba(255, 204, 0, 0.4)',
                      '0 0 0 10px rgba(255, 204, 0, 0)',
                    ],
                  } : {}}
                  transition={isActive ? {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: [0.4, 0, 0.2, 1],
                  } : {}}
                >
                  {isCompleted ? (
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-4 h-4 text-darker"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </motion.svg>
                  ) : (
                    <span className={`text-xs font-bold ${isActive ? 'text-yellow' : 'text-yellow/50'}`}>
                      {challengeNum}
                    </span>
                  )}
                </motion.div>

                {/* Label */}
                <motion.span
                  className={`
                    absolute -bottom-6 text-xs whitespace-nowrap
                    ${isActive ? 'text-yellow' : isCompleted ? 'text-yellow/80' : 'text-yellow/40'}
                  `}
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                >
                  {isActive && '→ '}
                  {assignment.title}
                </motion.span>
              </motion.div>
            );
          })}

          {/* Animated spacecraft */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
            animate={{
              left: `${((currentChallenge - 1) / (assignments.length - 1)) * 100}%`,
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            style={{ marginLeft: '-12px', marginTop: '-20px' }}
          >
            <motion.span
              className="text-2xl"
              animate={{
                rotate: [0, 5, -5, 0],
                y: [0, -2, 2, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: [0.4, 0, 0.6, 1],
              }}
            >
              🚀
            </motion.span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
