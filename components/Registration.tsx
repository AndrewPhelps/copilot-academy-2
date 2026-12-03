'use client';

import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import type { TeamData } from './App';

interface RegistrationProps {
  onComplete: (teamData: TeamData) => void;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.3 },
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

export default function Registration({ onComplete }: RegistrationProps) {
  const [teamName, setTeamName] = useState('');
  const [members, setMembers] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim()) return;

    setIsSubmitting(true);

    // Parse members (comma or newline separated)
    const memberList = members
      .split(/[,\n]/)
      .map(m => m.trim())
      .filter(m => m.length > 0);

    // Small delay for animation
    await new Promise(resolve => setTimeout(resolve, 300));

    onComplete({
      teamName: teamName.trim(),
      members: memberList,
    });
  };

  const isValid = teamName.trim().length > 0;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full max-w-lg mx-auto px-6"
    >
      {/* Logo / Header */}
      <motion.div variants={itemVariants} className="text-center mb-8">
        <motion.img
          src="/images/header-logo.png"
          alt="Copilot Academy"
          className="h-16 mx-auto mb-4"
          whileHover={{ scale: 1.02 }}
        />
        <h1
          className="text-4xl md:text-5xl text-yellow tracking-wider"
          style={{ fontFamily: 'var(--font-bebas)' }}
        >
          COPILOT ACADEMY
        </h1>
        <p
          className="text-white/70 mt-2"
          style={{ fontFamily: 'var(--font-space-mono)' }}
        >
          Complete all 6 missions to graduate
        </p>
      </motion.div>

      {/* Registration Form */}
      <motion.form
        variants={itemVariants}
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Team Name */}
        <motion.div variants={itemVariants}>
          <label
            htmlFor="teamName"
            className="block mb-2 text-lg text-yellow"
            style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}
          >
            TEAM NAME
          </label>
          <input
            id="teamName"
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            className="input-field"
            placeholder="Enter your team name"
            disabled={isSubmitting}
          />
        </motion.div>

        {/* Team Members */}
        <motion.div variants={itemVariants}>
          <label
            htmlFor="members"
            className="block mb-2 text-lg text-yellow"
            style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}
          >
            TEAM MEMBERS
            <span className="text-sm text-yellow/60 ml-2">(Optional)</span>
          </label>
          <textarea
            id="members"
            value={members}
            onChange={(e) => setMembers(e.target.value)}
            className="input-field min-h-[100px] resize-y"
            placeholder="Enter team member names (one per line or comma-separated)"
            disabled={isSubmitting}
          />
        </motion.div>

        {/* Submit Button */}
        <motion.div variants={itemVariants}>
          <motion.button
            type="submit"
            className="btn-yellow w-full text-xl"
            disabled={!isValid || isSubmitting}
            whileHover={isValid && !isSubmitting ? { scale: 1.02 } : {}}
            whileTap={isValid && !isSubmitting ? { scale: 0.98 } : {}}
          >
            {isSubmitting ? (
              <motion.span
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                LAUNCHING...
              </motion.span>
            ) : (
              'BEGIN MISSION'
            )}
          </motion.button>
        </motion.div>
      </motion.form>

      {/* Footer hint */}
      <motion.p
        variants={itemVariants}
        className="text-center text-white/50 text-sm mt-8"
        style={{ fontFamily: 'var(--font-space-mono)' }}
      >
        Solve riddles about Microsoft Copilot to advance
      </motion.p>
    </motion.div>
  );
}
