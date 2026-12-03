'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TeamData, TeamMember } from './App';

interface RegistrationProps {
  onComplete: (teamData: TeamData) => void;
}

// Timing constants
const CONTENT_APPEAR_DELAY = 0.5; // seconds before content box appears
const TYPING_START_DELAY = 0.8; // seconds after content appears before typing starts
const TYPING_SPEED = 30; // ms per character

const WELCOME_TITLE = 'WELCOME TO COPILOT ACADEMY';
const WELCOME_BODY = `Being a successful Flight Operations Officer means properly identifying strengths of your crew and systems.

This experience will assess your technical knowledge and puzzle solving abilities. Good Luck!`;
const META_TEXT = '<INCOMING TRANSMISSION [MISSION CONTROL] ENCRYPTION: SECURE>';
const TEAM_NAME_PROMPT = 'Enter Team Name:   ';
const TEAM_MEMBERS_PROMPT = 'Enter Team Members:';

type RegistrationPhase = 'welcome' | 'members';

export default function Registration({ onComplete }: RegistrationProps) {
  // Phase state
  const [phase, setPhase] = useState<RegistrationPhase>('welcome');

  // Welcome phase state
  const [typedTitle, setTypedTitle] = useState('');
  const [typedBody, setTypedBody] = useState('');
  const [typedMeta, setTypedMeta] = useState('');
  const [typedPrompt, setTypedPrompt] = useState('');
  const [showCursor, setShowCursor] = useState(false);
  const [typingPhase, setTypingPhase] = useState<'meta' | 'title' | 'body' | 'prompt' | 'input'>('meta');
  const [teamName, setTeamName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Members phase state
  const [typedMembersPrompt, setTypedMembersPrompt] = useState('');
  const [membersTypingComplete, setMembersTypingComplete] = useState(false);
  const [members, setMembers] = useState<TeamMember[]>([{ name: '', badgeNumber: '', email: '' }]);
  const firstNameRef = useRef<HTMLInputElement>(null);

  // Welcome phase typing effect
  useEffect(() => {
    if (phase !== 'welcome') return;

    const startTypingTimer = setTimeout(() => {
      setShowCursor(true);
      let metaIndex = 0;

      const metaInterval = setInterval(() => {
        if (metaIndex < META_TEXT.length) {
          setTypedMeta(META_TEXT.slice(0, metaIndex + 1));
          metaIndex++;
        } else {
          clearInterval(metaInterval);
          setTimeout(() => {
            setTypingPhase('title');
            let titleIndex = 0;
            const titleInterval = setInterval(() => {
              if (titleIndex < WELCOME_TITLE.length) {
                setTypedTitle(WELCOME_TITLE.slice(0, titleIndex + 1));
                titleIndex++;
              } else {
                clearInterval(titleInterval);
                setTimeout(() => {
                  setTypingPhase('body');
                  let bodyIndex = 0;
                  const bodyInterval = setInterval(() => {
                    if (bodyIndex < WELCOME_BODY.length) {
                      setTypedBody(WELCOME_BODY.slice(0, bodyIndex + 1));
                      bodyIndex++;
                    } else {
                      clearInterval(bodyInterval);
                      setTimeout(() => {
                        setTypingPhase('prompt');
                        let promptIndex = 0;
                        const promptInterval = setInterval(() => {
                          if (promptIndex < TEAM_NAME_PROMPT.length) {
                            setTypedPrompt(TEAM_NAME_PROMPT.slice(0, promptIndex + 1));
                            promptIndex++;
                          } else {
                            clearInterval(promptInterval);
                            setTypingPhase('input');
                            setTimeout(() => {
                              inputRef.current?.focus();
                            }, 100);
                          }
                        }, TYPING_SPEED);
                      }, 300);
                    }
                  }, TYPING_SPEED);
                }, 300);
              }
            }, TYPING_SPEED);
          }, 300);
        }
      }, TYPING_SPEED);

      return () => clearInterval(metaInterval);
    }, (CONTENT_APPEAR_DELAY + TYPING_START_DELAY) * 1000);

    return () => {
      clearTimeout(startTypingTimer);
    };
  }, [phase]);

  // Members phase typing effect
  useEffect(() => {
    if (phase !== 'members') return;

    const startTypingTimer = setTimeout(() => {
      let promptIndex = 0;
      const promptInterval = setInterval(() => {
        if (promptIndex < TEAM_MEMBERS_PROMPT.length) {
          setTypedMembersPrompt(TEAM_MEMBERS_PROMPT.slice(0, promptIndex + 1));
          promptIndex++;
        } else {
          clearInterval(promptInterval);
          setMembersTypingComplete(true);
          setTimeout(() => {
            firstNameRef.current?.focus();
          }, 100);
        }
      }, TYPING_SPEED);

      return () => clearInterval(promptInterval);
    }, 300);

    return () => {
      clearTimeout(startTypingTimer);
    };
  }, [phase]);

  const handleTeamNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamName.trim()) {
      setPhase('members');
    }
  };

  const handleMemberChange = (index: number, field: keyof TeamMember, value: string) => {
    setMembers(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const addMember = () => {
    setMembers(prev => [...prev, { name: '', badgeNumber: '', email: '' }]);
  };

  const removeMember = (index: number) => {
    if (members.length > 1) {
      setMembers(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleMembersSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Filter out empty members
    const validMembers = members.filter(m => m.name.trim() || m.badgeNumber.trim() || m.email.trim());
    onComplete({
      teamName: teamName.trim(),
      members: validMembers,
    });
  };

  const hasValidMember = members.some(m => m.name.trim() !== '');

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50, transition: { duration: 0.3 } }}
      className="relative z-10 w-full max-w-3xl mx-auto px-6 flex flex-col items-center justify-center min-h-screen"
    >
      {/* Content box with border and corner decorations */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          y: { duration: 0.25, delay: CONTENT_APPEAR_DELAY, ease: "circOut" },
          opacity: { duration: 0.1, delay: CONTENT_APPEAR_DELAY },
        }}
        className="w-full"
      >
        {/* Main content area */}
        <div className={`w-full bg-black/75 relative border border-yellow p-12 min-h-[500px] ${phase === 'members' ? 'border-b-0' : ''}`}>
          {/* Corner decorations - top */}
          <div className="absolute top-[4px] left-[4px] w-3 h-3 border-t-2 border-l-2 border-yellow" />
          <div className="absolute top-[4px] right-[4px] w-3 h-3 border-t-2 border-r-2 border-yellow" />
          {/* Corner decorations - bottom (only show in welcome phase) */}
          {phase === 'welcome' && (
            <>
              <div className="absolute bottom-[4px] left-[4px] w-3 h-3 border-b-2 border-l-2 border-yellow" />
              <div className="absolute bottom-[4px] right-[4px] w-3 h-3 border-b-2 border-r-2 border-yellow" />
            </>
          )}

          <AnimatePresence mode="wait">
            {/* Welcome Phase */}
            {phase === 'welcome' && (
              <motion.div
                key="welcome"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
              >
                {/* Meta text */}
                <div
                  className="text-yellow text-xs mb-4 opacity-60"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {typedMeta}
                  {showCursor && typingPhase === 'meta' && (
                    <span
                      className="inline-block w-[0.4em] h-[0.9em] ml-[2px] align-middle"
                      style={{ backgroundColor: 'var(--primary-yellow)' }}
                    />
                  )}
                </div>

                {/* Welcome Title */}
                <h1
                  className="text-3xl md:text-4xl text-yellow tracking-wider mb-6 min-h-[3rem] font-bold"
                  style={{ fontFamily: 'var(--font-space-mono)', letterSpacing: '0.05em' }}
                >
                  {typedTitle}
                  {showCursor && typingPhase === 'title' && (
                    <span
                      className="inline-block w-[0.5em] h-[1em] ml-[2px] align-middle"
                      style={{ backgroundColor: 'var(--primary-yellow)' }}
                    />
                  )}
                </h1>

                {/* Welcome Body */}
                <div
                  className="text-yellow text-base md:text-lg leading-relaxed min-h-[12rem] whitespace-pre-line"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {typedBody}
                  {showCursor && typingPhase === 'body' && (
                    <span
                      className="inline-block w-[0.5em] h-[1em] ml-[2px] align-middle"
                      style={{ backgroundColor: 'var(--primary-yellow)' }}
                    />
                  )}
                </div>

                {/* Team name input section */}
                <form onSubmit={handleTeamNameSubmit} className="mt-0">
                  <div
                    className="text-yellow text-base md:text-lg flex items-center"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    <span>{typedPrompt}</span>
                    {showCursor && typingPhase === 'prompt' && (
                      <span
                        className="inline-block w-[0.5em] h-[1em] ml-[2px]"
                        style={{ backgroundColor: 'var(--primary-yellow)' }}
                      />
                    )}
                    {typingPhase === 'input' && (
                      <>
                        <span className="text-yellow font-bold" style={{ fontFamily: 'var(--font-space-mono)' }}>{teamName}</span>
                        <span
                          className="inline-block w-[0.5em] h-[1em] ml-[1px] cursor-blink align-middle"
                          style={{ backgroundColor: 'var(--primary-yellow)' }}
                        />
                        <input
                          ref={inputRef}
                          type="text"
                          value={teamName}
                          onChange={(e) => setTeamName(e.target.value)}
                          className="sr-only"
                          autoComplete="off"
                        />
                      </>
                    )}
                  </div>
                  {typingPhase === 'input' && (
                    <button
                      type="submit"
                      disabled={teamName.trim().length === 0}
                      className="btn-yellow mt-4 px-4 py-1.5 font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                      style={{ fontFamily: 'var(--font-space-mono)' }}
                    >
                      CONTINUE
                    </button>
                  )}
                </form>
              </motion.div>
            )}

            {/* Members Phase */}
            {phase === 'members' && (
              <motion.div
                key="members"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.2, delay: 0.1 } }}
              >
                {/* Team name display */}
                <div
                  className="text-yellow text-xs mb-4 opacity-60"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  TEAM: {teamName.toUpperCase()}
                </div>

                {/* Members prompt */}
                <h2
                  className="text-2xl md:text-3xl text-yellow tracking-wider mb-6 font-bold"
                  style={{ fontFamily: 'var(--font-space-mono)', letterSpacing: '0.05em' }}
                >
                  {typedMembersPrompt}
                  {!membersTypingComplete && (
                    <span
                      className="inline-block w-[0.5em] h-[1em] ml-[2px] align-middle"
                      style={{ backgroundColor: 'var(--primary-yellow)' }}
                    />
                  )}
                </h2>

                {/* Members form - inputs only, button is outside */}
                <div>
                  <AnimatePresence>
                    {membersTypingComplete && members.map((member, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        className="mb-4"
                        style={{ fontFamily: 'var(--font-space-mono)' }}
                      >
                        <div className="flex gap-3">
                          {/* Number box spanning both rows */}
                          <div className="flex items-center justify-center border border-yellow/50 text-yellow opacity-60 text-sm w-10 shrink-0">
                            {(index + 1).toString().padStart(2, '0')}
                          </div>

                          {/* Input fields column */}
                          <div className="flex-1 space-y-2">
                            {/* Line 1: Name, Badge */}
                            <div className="flex items-center gap-3">
                              <input
                                ref={index === 0 ? firstNameRef : undefined}
                                type="text"
                                placeholder="Name"
                                value={member.name}
                                onChange={(e) => handleMemberChange(index, 'name', e.target.value)}
                                className="bg-transparent border border-yellow/50 text-yellow px-3 py-2 text-sm flex-1 focus:border-yellow focus:outline-none"
                                autoComplete="off"
                              />
                              <input
                                type="text"
                                placeholder="Badge ID"
                                value={member.badgeNumber}
                                onChange={(e) => handleMemberChange(index, 'badgeNumber', e.target.value)}
                                className="bg-transparent border border-yellow/50 text-yellow px-3 py-2 text-sm w-32 focus:border-yellow focus:outline-none"
                                autoComplete="off"
                              />
                            </div>
                            {/* Line 2: Email */}
                            <div className="flex items-center gap-3">
                              <input
                                type="email"
                                placeholder="Email"
                                value={member.email}
                                onChange={(e) => handleMemberChange(index, 'email', e.target.value)}
                                className="bg-transparent border border-yellow/50 text-yellow px-3 py-2 text-sm flex-1 focus:border-yellow focus:outline-none"
                                autoComplete="off"
                              />
                            </div>
                          </div>

                          {/* Remove button */}
                          {members.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeMember(index)}
                              className="flex items-center justify-center border border-yellow/50 text-yellow/50 hover:text-yellow hover:border-yellow text-lg w-10 shrink-0 transition-colors"
                            >
                              ×
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {membersTypingComplete && (
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={addMember}
                        className="border border-yellow text-yellow px-4 py-2 text-sm font-bold hover:bg-yellow/10 transition-colors"
                        style={{ fontFamily: 'var(--font-space-mono)' }}
                      >
                        + ADD MEMBER
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* START MISSION button - outside content box, shares top border with box bottom */}
        {phase === 'members' && membersTypingComplete && (
          <form onSubmit={handleMembersSubmit}>
            <button
              type="submit"
              disabled={!hasValidMember}
              className="btn-yellow-ghost w-full disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
            >
              START MISSION
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}
