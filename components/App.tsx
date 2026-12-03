'use client';

import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import VideoBackground from './VideoBackground';
import MissionTimeline from './MissionTimeline';
import Splash from './Splash';
import Registration from './Registration';
import Countdown from './Countdown';
import Challenge from './Challenge';
import MissionComplete from './MissionComplete';
import Results from './Results';
import SystemTelemetry from './SystemTelemetry';
import { assignments } from '@/lib/assignments';

export type AppState =
  | 'splash'
  | 'registration'
  | 'countdown'
  | 'challenge-1'
  | 'challenge-2'
  | 'challenge-3'
  | 'challenge-4'
  | 'challenge-5'
  | 'challenge-6'
  | 'missionComplete'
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

  // Get current challenge number (0 for registration/splash/countdown, 7 for results)
  const getCurrentChallengeNumber = useCallback((): number => {
    if (state === 'splash' || state === 'registration' || state === 'countdown') return 0;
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
      startTime: null, // Will be set after countdown
      completionTimes: {},
      endTime: null,
    });
    setState('countdown');
  }, []);

  // Handle countdown completion
  const handleCountdownComplete = useCallback(() => {
    setSession(prev => ({
      ...prev,
      startTime: Date.now(),
    }));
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

    // Move to next state
    const isLastChallenge = challengeNumber === 6;
    if (isLastChallenge) {
      setSession(prev => ({ ...prev, endTime: Date.now() }));
      setState('missionComplete');
    } else {
      setState(`challenge-${challengeNumber + 1}` as AppState);
    }
  }, []);

  // Handle mission complete animation
  const handleMissionCompleteFinished = useCallback(() => {
    setState('results');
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
  const showLogo = state === 'splash' || state === 'registration';

  return (
    <div className="relative min-h-screen">
      {/* Corner decorations for app window */}
      <div className="fixed top-[8px] left-[8px] w-4 h-4 border-t-2 border-l-2 border-yellow z-50 pointer-events-none" />
      <div className="fixed top-[8px] right-[8px] w-4 h-4 border-t-2 border-r-2 border-yellow z-50 pointer-events-none" />
      <div className="fixed bottom-[8px] left-[8px] w-4 h-4 border-b-2 border-l-2 border-yellow z-50 pointer-events-none" />
      <div className="fixed bottom-[8px] right-[8px] w-4 h-4 border-b-2 border-r-2 border-yellow z-50 pointer-events-none" />

      {/* Video Background - cycles through all videos continuously */}
      <VideoBackground />

      {/* System telemetry - always visible in top left */}
      <SystemTelemetry />

      {/* Persistent logo - shows during splash and registration */}
      <AnimatePresence>
        {showLogo && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: -60,
              transition: {
                y: { duration: 0.25, ease: "circOut" },
                opacity: { duration: 0.2 },
              }
            }}
            transition={{
              y: { duration: 0.25, delay: 0.5, ease: "circOut" },
              opacity: { duration: 0.1, delay: 0.5 },
            }}
            className="fixed top-0 left-0 right-0 pt-8 z-20 pointer-events-none"
          >
            <img
              src="/images/microsoft-delltech-logos.png"
              alt="Microsoft and Dell Technologies"
              className="mx-auto max-w-md w-full px-6"
            />
          </motion.div>
        )}
      </AnimatePresence>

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
                y: { duration: 0.25, ease: "circOut" },
                opacity: { duration: 0.2 },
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

          {state === 'countdown' && (
            <Countdown
              key="countdown"
              onComplete={handleCountdownComplete}
            />
          )}

          {state === 'missionComplete' && (
            <MissionComplete
              key="missionComplete"
              onComplete={handleMissionCompleteFinished}
            />
          )}

          {isInChallenges && (
            <Challenge
              key={state}
              assignment={getCurrentAssignment()!}
              onComplete={handleChallengeComplete}
              missionStartTime={session.startTime!}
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

    </div>
  );
}
