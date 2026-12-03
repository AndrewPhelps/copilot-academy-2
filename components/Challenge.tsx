'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Assignment } from '@/lib/assignments';
import PixelatedImage from './PixelatedImage';
import FlipCard from './FlipCard';
import PulsingHotspot from './PulsingHotspot';
import ScrollingConsole from './ScrollingConsole';

interface ChallengeProps {
  assignment: Assignment;
  onComplete: (challengeNumber: number) => void;
  missionStartTime: number;
}

const DEPIXELATE_DELAY = 200; // ms before starting depixelation
const DEPIXELATE_DURATION = 600; // ms for full depixelation

const TYPING_SPEED = 30; // ms per character

// Format seconds as MM:SS
const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export default function Challenge({ assignment, onComplete, missionStartTime }: ChallengeProps) {
  const [answer, setAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [typedHint, setTypedHint] = useState('');
  const [imageKey, setImageKey] = useState(0); // Force re-render of PixelatedImage
  const [typedHeading, setTypedHeading] = useState('');
  const [typedButtonText, setTypedButtonText] = useState('');
  const [buttonTypingComplete, setButtonTypingComplete] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const hintIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const buttonIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const headingText = `ASSIGNMENT #${assignment.number}`;

  // Reset state when assignment changes
  useEffect(() => {
    setAnswer('');
    setIsCorrect(false);
    setShowHint(false);
    setTypedHint('');
    setTypedButtonText('');
    setButtonTypingComplete(false);
    setImageKey(prev => prev + 1); // Force new pixelation animation
    setTypedHeading(''); // Reset typed heading
    if (hintIntervalRef.current) {
      clearInterval(hintIntervalRef.current);
    }
    if (buttonIntervalRef.current) {
      clearInterval(buttonIntervalRef.current);
    }

    // Start mission timer (calculates from global start time)
    const updateElapsed = () => {
      const elapsed = Math.floor((Date.now() - missionStartTime) / 1000);
      setElapsedSeconds(elapsed);
    };
    updateElapsed(); // Set initial value immediately

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(updateElapsed, 1000);

    // Start typing heading after a brief delay
    const startDelay = setTimeout(() => {
      let charIndex = 0;
      const typingInterval = setInterval(() => {
        if (charIndex < headingText.length) {
          setTypedHeading(headingText.slice(0, charIndex + 1));
          charIndex++;
        } else {
          clearInterval(typingInterval);
        }
      }, TYPING_SPEED);

      return () => clearInterval(typingInterval);
    }, 200);

    // Focus input after a brief delay for animation
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 600);
    return () => {
      clearTimeout(timer);
      clearTimeout(startDelay);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [assignment.number, headingText, missionStartTime]);

  // Check answer
  useEffect(() => {
    const normalizedAnswer = answer.toLowerCase().trim();
    const correct = assignment.correctAnswers.some(
      (correctAnswer) => normalizedAnswer === correctAnswer.toLowerCase().trim()
    );
    setIsCorrect(correct);
  }, [answer, assignment.correctAnswers]);

  // Button text typing effect when correct
  useEffect(() => {
    if (!isCorrect) {
      setTypedButtonText('');
      setButtonTypingComplete(false);
      if (buttonIntervalRef.current) {
        clearInterval(buttonIntervalRef.current);
      }
      return;
    }

    const buttonText = assignment.buttonText.toUpperCase();
    let charIndex = 0;

    buttonIntervalRef.current = setInterval(() => {
      if (charIndex < buttonText.length) {
        setTypedButtonText(buttonText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        if (buttonIntervalRef.current) {
          clearInterval(buttonIntervalRef.current);
        }
        setButtonTypingComplete(true);
      }
    }, TYPING_SPEED);

    return () => {
      if (buttonIntervalRef.current) {
        clearInterval(buttonIntervalRef.current);
      }
    };
  }, [isCorrect, assignment.buttonText]);

  // Hint typing effect
  useEffect(() => {
    if (!showHint || !assignment.hint) return;

    const hintText = `//: ${assignment.hint.toUpperCase()}`;
    let charIndex = 0;

    hintIntervalRef.current = setInterval(() => {
      if (charIndex < hintText.length) {
        setTypedHint(hintText.slice(0, charIndex + 1));
        charIndex++;
      } else {
        if (hintIntervalRef.current) {
          clearInterval(hintIntervalRef.current);
        }
      }
    }, TYPING_SPEED);

    return () => {
      if (hintIntervalRef.current) {
        clearInterval(hintIntervalRef.current);
      }
    };
  }, [showHint, assignment.hint]);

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
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{
        opacity: 0,
        y: -120,
        transition: {
          y: { duration: 0.25, ease: "circOut" },
          opacity: { duration: 0.2 },
        }
      }}
      transition={{
        y: { duration: 0.25, ease: "circOut" },
        opacity: { duration: 0.2 },
      }}
      className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center pt-4"
    >
      {/* Two-column layout with overlapping windows */}
      <div className="w-full relative -mt-24">
        {/* Image window + console - positioned to overlap text window */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="absolute left-[-20px] top-[40px] w-[340px] z-20 hidden md:block"
          style={{ marginRight: '-40px' }}
        >
          {/* Image container */}
          <div className={`w-full h-[340px] border border-yellow relative ${assignment.number === 2 ? 'bg-black/75' : 'bg-black/25'}`}>
            {/* Corner + marker */}
            <div className="absolute top-[6px] left-[6px] text-yellow text-xl font-bold leading-none" style={{ fontFamily: 'var(--font-space-mono)' }}>+</div>

            {/* Pixelated Image - no padding */}
            <PixelatedImage
              key={`${assignment.number}-${imageKey}`}
              src={assignment.image}
              alt={`Assignment ${assignment.number}`}
              className="w-full h-full"
              startDelay={DEPIXELATE_DELAY}
              duration={DEPIXELATE_DURATION}
              initialGrain={24}
            />

            {/* Flip cards overlay for assignment 4 */}
            {assignment.number === 4 && (
              <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-4">
                <FlipCard
                  frontImage="/images/card-front.png"
                  backImage="/images/card-3squared.png"
                  frontAlt="Mystery card"
                  backAlt="3 squared"
                  size={90}
                />
                <FlipCard
                  frontImage="/images/card-front.png"
                  backImage="/images/card-x10.png"
                  frontAlt="Mystery card"
                  backAlt="times 10"
                  size={90}
                />
                <FlipCard
                  frontImage="/images/card-front.png"
                  backImage="/images/card-div3.png"
                  frontAlt="Mystery card"
                  backAlt="divided by 3"
                  size={90}
                />
              </div>
            )}

            {/* Pulsing hotspots for assignment 5 */}
            {assignment.number === 5 && (
              <>
                <PulsingHotspot
                  revealImage="/images/hotspot-recall.png"
                  revealAlt="Recall icon"
                  position={{ top: '19%', left: '20%' }}
                />
                <PulsingHotspot
                  revealImage="/images/hotspot-checklist.png"
                  revealAlt="Checklist icon"
                  position={{ top: '37%', left: '46%' }}
                />
              </>
            )}
          </div>

          {/* Scrolling console below image */}
          <div className="mt-2 px-1 ml-[60px]">
            <ScrollingConsole />
          </div>
        </motion.div>

        {/* Text/form window - offset to allow image overlap */}
        <div className="w-full md:pl-[300px]">
          {/* Main content area */}
          <div className="w-full bg-black/75 relative border border-b-0 border-yellow py-12 px-16">
            {/* Corner decorations - top */}
            <div className="absolute top-[4px] left-[4px] w-3 h-3 border-t-2 border-l-2 border-yellow" />
            <div className="absolute top-[4px] right-[4px] w-3 h-3 border-t-2 border-r-2 border-yellow" />

            {/* Meta text */}
            <div
              className="text-yellow text-xs mb-4 opacity-60"
              style={{ fontFamily: 'var(--font-space-mono)' }}
            >
              //: ASSIGNMENT {assignment.number} OF 6
            </div>

            {/* Typing heading */}
            <h1
              className="text-2xl md:text-3xl text-yellow tracking-wider mb-6 min-h-[2.5rem] font-bold"
              style={{ fontFamily: 'var(--font-space-mono)', letterSpacing: '0.05em' }}
            >
              {typedHeading}
              {typedHeading.length < headingText.length && (
                <span
                  className="inline-block w-[0.5em] h-[1em] ml-[2px] align-middle"
                  style={{ backgroundColor: 'var(--primary-yellow)' }}
                />
              )}
            </h1>

            {/* Mobile image - only show on small screens */}
            <div className="md:hidden mb-6 flex justify-center">
              <div className="w-[200px] h-[200px] bg-black/90 border border-yellow relative">
                <div className="absolute top-[4px] left-[4px] w-2 h-2 border-t-2 border-l-2 border-yellow" />
                <div className="absolute top-[4px] right-[4px] w-2 h-2 border-t-2 border-r-2 border-yellow" />
                <div className="absolute bottom-[4px] left-[4px] w-2 h-2 border-b-2 border-l-2 border-yellow" />
                <div className="absolute bottom-[4px] right-[4px] w-2 h-2 border-b-2 border-r-2 border-yellow" />
                <PixelatedImage
                  key={`mobile-${assignment.number}-${imageKey}`}
                  src={assignment.image}
                  alt={`Assignment ${assignment.number}`}
                  className="w-full h-full"
                  startDelay={DEPIXELATE_DELAY}
                  duration={DEPIXELATE_DURATION}
                  initialGrain={16}
                />

                {/* Flip cards overlay for assignment 4 (mobile) */}
                {assignment.number === 4 && (
                  <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-2">
                    <FlipCard
                      frontImage="/images/card-front.png"
                      backImage="/images/card-3squared.png"
                      frontAlt="Mystery card"
                      backAlt="3 squared"
                      size={55}
                    />
                    <FlipCard
                      frontImage="/images/card-front.png"
                      backImage="/images/card-x10.png"
                      frontAlt="Mystery card"
                      backAlt="times 10"
                      size={55}
                    />
                    <FlipCard
                      frontImage="/images/card-front.png"
                      backImage="/images/card-div3.png"
                      frontAlt="Mystery card"
                      backAlt="divided by 3"
                      size={55}
                    />
                  </div>
                )}

                {/* Pulsing hotspots for assignment 5 (mobile) */}
                {assignment.number === 5 && (
                  <>
                    <PulsingHotspot
                      revealImage="/images/hotspot-recall.png"
                      revealAlt="Recall icon"
                      position={{ top: '15%', left: '5%' }}
                    />
                    <PulsingHotspot
                      revealImage="/images/hotspot-checklist.png"
                      revealAlt="Checklist icon"
                      position={{ top: '35%', left: '40%' }}
                    />
                  </>
                )}
              </div>
            </div>

            {/* Riddle */}
            <div className="space-y-3 mb-6">
              {assignment.riddle.map((line, index) => (
                <p
                  key={index}
                  className="text-yellow text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Answer input */}
            <div className="mb-4">
              <div
                className="text-yellow text-sm mb-2"
                style={{ fontFamily: 'var(--font-space-mono)' }}
              >
                {assignment.inputLabel}:
              </div>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your answer..."
                  className="bg-transparent border border-yellow/50 text-yellow px-3 py-2 text-sm w-full focus:border-yellow focus:outline-none pr-10"
                  style={{ fontFamily: 'var(--font-space-mono)' }}
                  autoComplete="off"
                />
                {/* Checkmark indicator */}
                <AnimatePresence>
                  {isCorrect && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Hint - styled like meta text */}
            {assignment.hint && (
              <div className="mb-4 min-h-[1.5rem]">
                {!showHint ? (
                  <button
                    onClick={() => setShowHint(true)}
                    className="text-yellow text-xs leading-6 opacity-60 hover:opacity-100 transition-opacity"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    //: NEED A HINT?
                  </button>
                ) : (
                  <div
                    className="text-yellow text-xs leading-6 opacity-60"
                    style={{ fontFamily: 'var(--font-space-mono)' }}
                  >
                    {typedHint}
                    {typedHint.length < `//: ${assignment.hint.toUpperCase()}`.length && (
                      <span
                        className="inline-block w-[0.5em] h-[1em] ml-[2px] align-middle"
                        style={{ backgroundColor: 'var(--primary-yellow)' }}
                      />
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Ghost button */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isCorrect}
            className={`btn-yellow-ghost w-full disabled:opacity-40 disabled:cursor-not-allowed relative ${isCorrect ? 'btn-active' : ''}`}
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.75)' }}
          >
            {/* Invisible text to maintain button height */}
            <span className="invisible">{assignment.buttonText.toUpperCase()}</span>
            {/* Mission timer when not correct, typed button text when correct */}
            <span className="absolute inset-0 flex items-center justify-center">
              {isCorrect ? (
                <>
                  {typedButtonText}
                  {/* Fat rectangle cursor - hidden after typing completes */}
                  {!buttonTypingComplete && (
                    <span
                      className="inline-block w-[0.6em] h-[1.1em] ml-[2px]"
                      style={{
                        backgroundColor: 'var(--primary-yellow)',
                        verticalAlign: 'text-bottom',
                      }}
                    />
                  )}
                </>
              ) : (
                <span style={{ opacity: 0.5 }}>
                  MISSION TIME: {formatTime(elapsedSeconds)}
                </span>
              )}
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
