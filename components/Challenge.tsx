'use client';

import { useState, useEffect } from 'react';
import { motion, type Variants } from 'framer-motion';
import type { Assignment } from '@/lib/assignments';

interface ChallengeProps {
  assignment: Assignment;
  onComplete: (challengeNumber: number) => void;
}

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: 'circle(0% at 50% 50%)',
  },
  visible: {
    opacity: 1,
    clipPath: 'circle(100% at 50% 50%)',
    transition: {
      clipPath: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
      opacity: { duration: 0.3 },
    },
  },
  exit: {
    opacity: 0,
    clipPath: 'circle(0% at 50% 50%)',
    transition: {
      clipPath: { duration: 0.4, ease: [0.4, 0, 1, 1] },
      opacity: { duration: 0.3, delay: 0.1 },
    },
  },
};

const contentVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.4,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },
};

export default function Challenge({ assignment, onComplete }: ChallengeProps) {
  const [answer, setAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Check answer
  useEffect(() => {
    const normalizedAnswer = answer.toLowerCase().trim();
    const correct = assignment.correctAnswers.some(
      (correctAnswer) => normalizedAnswer === correctAnswer.toLowerCase().trim()
    );
    setIsCorrect(correct);
  }, [answer, assignment.correctAnswers]);

  const handleSubmit = () => {
    if (isCorrect) {
      onComplete(assignment.number);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && isCorrect) {
      handleSubmit();
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-4xl mx-auto px-6"
    >
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-8 items-center"
      >
        {/* Left: Image */}
        <motion.div
          variants={itemVariants}
          className="relative"
        >
          <motion.div
            className="relative overflow-hidden rounded-lg"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={assignment.image}
              alt={`Challenge ${assignment.number}`}
              className="w-full h-auto max-h-[400px] object-contain mx-auto"
            />
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-yellow/10 to-transparent pointer-events-none" />
          </motion.div>
        </motion.div>

        {/* Right: Content */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Challenge header */}
          <motion.div variants={itemVariants}>
            <span
              className="text-yellow/60 text-sm tracking-widest"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              MISSION {assignment.number} OF 6
            </span>
            <h2
              className="text-3xl md:text-4xl text-yellow mt-1"
              style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}
            >
              {assignment.title.toUpperCase()}
            </h2>
          </motion.div>

          {/* Riddle */}
          <motion.div
            variants={itemVariants}
            className="space-y-3"
          >
            {assignment.riddle.map((line, index) => (
              <motion.p
                key={index}
                variants={itemVariants}
                className="text-white/90 italic"
                style={{
                  fontFamily: 'var(--font-space-mono)',
                  fontSize: '16px',
                  lineHeight: 1.6,
                }}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          {/* Answer input */}
          <motion.div variants={itemVariants}>
            <label
              className="block mb-2 text-yellow"
              style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}
            >
              {assignment.inputLabel.toUpperCase()}
            </label>
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={handleKeyDown}
              className="input-field"
              placeholder="Type your answer..."
              autoFocus
            />
          </motion.div>

          {/* Hint */}
          {assignment.hint && (
            <motion.div variants={itemVariants}>
              {!showHint ? (
                <motion.button
                  onClick={() => setShowHint(true)}
                  className="text-yellow/60 text-sm hover:text-yellow transition-colors"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                  whileHover={{ x: 5 }}
                >
                  → Need a hint?
                </motion.button>
              ) : (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="text-yellow/80 text-sm"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {assignment.hint}
                </motion.p>
              )}
            </motion.div>
          )}

          {/* Submit button - only shows when correct */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isCorrect ? 1 : 0,
              height: isCorrect ? 'auto' : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              onClick={handleSubmit}
              className="btn-yellow w-full text-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 10 }}
              animate={{ y: 0 }}
            >
              {assignment.buttonText.toUpperCase()}
            </motion.button>
          </motion.div>

          {/* Correct indicator */}
          {isCorrect && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-400 text-sm text-center"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              ✓ Correct! Press Enter or click to continue.
            </motion.p>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
