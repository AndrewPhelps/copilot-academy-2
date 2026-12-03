'use client';

import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

interface CelebrationProps {
  show: boolean;
  isBig: boolean;
}

export default function Celebration({ show, isBig }: CelebrationProps) {
  const hasRun = useRef(false);

  useEffect(() => {
    if (!show || hasRun.current) return;

    hasRun.current = true;

    if (isBig) {
      // Big celebration for final completion
      const duration = 2000;
      const end = Date.now() + duration;

      const colors = ['#FFCC00', '#FFE066', '#FFFFFF', '#d4a800'];

      const frame = () => {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
          colors,
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
          colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      // Initial burst
      confetti({
        particleCount: 100,
        spread: 100,
        origin: { y: 0.6 },
        colors,
      });

      frame();

      // Finale burst
      setTimeout(() => {
        confetti({
          particleCount: 150,
          spread: 160,
          origin: { y: 0.5, x: 0.5 },
          colors,
        });
      }, 1500);
    } else {
      // Small celebration for challenge completion
      const colors = ['#FFCC00', '#FFE066', '#FFFFFF'];

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7, x: 0.5 },
        colors,
        ticks: 100,
      });
    }

    return () => {
      hasRun.current = false;
    };
  }, [show, isBig]);

  // Reset the ref when show becomes false
  useEffect(() => {
    if (!show) {
      hasRun.current = false;
    }
  }, [show]);

  return null; // canvas-confetti creates its own canvas
}
