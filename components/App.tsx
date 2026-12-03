'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import VideoBackground from './VideoBackground';
import MissionTimeline from './MissionTimeline';
import Splash from './Splash';
import Registration from './Registration';
import Challenge from './Challenge';
import Results from './Results';
import Celebration from './Celebration';
import { assignments } from '@/lib/assignments';

export type AppState =
  | 'splash'
  | 'registration'
  | 'challenge-1'
  | 'challenge-2'
  | 'challenge-3'
  | 'challenge-4'
  | 'challenge-5'
  | 'challenge-6'
  | 'results';

export interface TeamMember {
  name: string;
  badgeNumber: string;
  email: string;
}

export interface TeamData {
  teamName: string;
  members: TeamMember[];
}

export interface SessionData {
  team: TeamData | null;
  startTime: number | null;
  completionTimes: Record<number, number>;
  endTime: number | null;
}

export default function App() {
  const [state, setState] = useState<AppState>('splash');
  const [session, setSession] = useState<SessionData>({
    team: null,
    startTime: null,
    completionTimes: {},
    endTime: null,
  });
  const [showCelebration, setShowCelebration] = useState(false);
  const [isBigCelebration, setIsBigCelebration] = useState(false);

  // Get current challenge number (0 for registration/splash, 7 for results)
  const getCurrentChallengeNumber = useCallback((): number => {
    if (state === 'splash' || state === 'registration') return 0;
    if (state === 'results') return 7;
    return parseInt(state.split('-')[1]);
  }, [state]);

  // Handle splash continue
  const handleSplashContinue = useCallback(() => {
    setState('registration');
  }, []);

  // Handle registration completion
  const handleRegistrationComplete = useCallback((teamData: TeamData) => {
    setSession({
      team: teamData,
      startTime: Date.now(),
      completionTimes: {},
      endTime: null,
    });
    setState('challenge-1');
  }, []);

  // Handle challenge completion
  const handleChallengeComplete = useCallback((challengeNumber: number) => {
    // Record completion time
    setSession(prev => ({
      ...prev,
      completionTimes: {
        ...prev.completionTimes,
        [challengeNumber]: Date.now(),
      },
    }));

    // Show celebration
    const isLastChallenge = challengeNumber === 6;
    setIsBigCelebration(isLastChallenge);
    setShowCelebration(true);

    // After celebration, move to next state
    setTimeout(() => {
      setShowCelebration(false);
      if (isLastChallenge) {
        setSession(prev => ({ ...prev, endTime: Date.now() }));
        setState('results');
      } else {
        setState(`challenge-${challengeNumber + 1}` as AppState);
      }
    }, isLastChallenge ? 2500 : 1500);
  }, []);

  // Handle restart
  const handleRestart = useCallback(() => {
    setSession({
      team: null,
      startTime: null,
      completionTimes: {},
      endTime: null,
    });
    setState('splash');
  }, []);

  // Get current assignment data
  const getCurrentAssignment = useCallback(() => {
    const num = getCurrentChallengeNumber();
    if (num >= 1 && num <= 6) {
      return assignments[num - 1];
    }
    return null;
  }, [getCurrentChallengeNumber]);

  // Calculate total time
  const getTotalTime = useCallback((): string => {
    if (!session.startTime || !session.endTime) return '0:00';
    const diff = session.endTime - session.startTime;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, [session.startTime, session.endTime]);

  const currentChallenge = getCurrentChallengeNumber();
  const isInChallenges = currentChallenge >= 1 && currentChallenge <= 6;

  return (
    <div className="relative min-h-screen">
      {/* Corner decorations for app window */}
      <div className="fixed top-[8px] left-[8px] w-4 h-4 border-t-2 border-l-2 border-yellow z-50 pointer-events-none" />
      <div className="fixed top-[8px] right-[8px] w-4 h-4 border-t-2 border-r-2 border-yellow z-50 pointer-events-none" />
      <div className="fixed bottom-[8px] left-[8px] w-4 h-4 border-b-2 border-l-2 border-yellow z-50 pointer-events-none" />
      <div className="fixed bottom-[8px] right-[8px] w-4 h-4 border-b-2 border-r-2 border-yellow z-50 pointer-events-none" />

      {/* Video Background - cycles through all videos continuously */}
      <VideoBackground />

      {/* Giant background text for splash - rendered here so it's behind overlay (z-index 0) */}
      <AnimatePresence>
        {state === 'splash' && (
          <motion.div
            className="splash-bg-text"
            aria-hidden="true"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -100,
              transition: {
                y: { duration: 0.25, delay: 0.3, ease: "circOut" },
                opacity: { duration: 0.15, delay: 0.3 },
              }
            }}
            transition={{
              duration: 0.6,
              delay: 1.0, // bg text at 1s
              ease: [0.4, 0, 0.2, 1],
            }}
          >
            <div className="splash-bg-text-line">COPILOT</div>
            <div className="splash-bg-text-line">ACADEMY</div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mission Timeline - only show during challenges */}
      <AnimatePresence>
        {isInChallenges && (
          <MissionTimeline
            currentChallenge={currentChallenge}
            completedChallenges={Object.keys(session.completionTimes).map(Number)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className={`relative z-10 min-h-screen flex items-center justify-center ${isInChallenges ? 'pt-20' : ''}`}>
        <AnimatePresence mode="wait">
          {state === 'splash' && (
            <Splash
              key="splash"
              onContinue={handleSplashContinue}
            />
          )}

          {state === 'registration' && (
            <Registration
              key="registration"
              onComplete={handleRegistrationComplete}
            />
          )}

          {isInChallenges && (
            <Challenge
              key={state}
              assignment={getCurrentAssignment()!}
              onComplete={handleChallengeComplete}
            />
          )}

          {state === 'results' && (
            <Results
              key="results"
              team={session.team!}
              totalTime={getTotalTime()}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Celebration overlay */}
      <Celebration show={showCelebration} isBig={isBigCelebration} />
    </div>
  );
}
