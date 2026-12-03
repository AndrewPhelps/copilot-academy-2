'use client';

import { useEffect, useRef, useState } from 'react';

interface PixelatedImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  startDelay?: number; // ms before starting depixelation
  duration?: number; // ms for full depixelation
  initialGrain?: number; // starting pixel size (higher = more pixelated)
}

export default function PixelatedImage({
  src,
  alt,
  className = '',
  style,
  startDelay = 0,
  duration = 800,
  initialGrain = 32,
}: PixelatedImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const grainRef = useRef(initialGrain);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    // Create offscreen canvas
    offscreenRef.current = document.createElement('canvas');

    // Load the image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      imgRef.current = img;
      setIsLoaded(true);
    };
    img.src = src;

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [src]);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current || !offscreenRef.current || !imgRef.current) return;

    const canvas = canvasRef.current;
    const offscreen = offscreenRef.current;
    const img = imgRef.current;
    const context = canvas.getContext('2d');
    const offscreenContext = offscreen.getContext('2d');

    if (!context || !offscreenContext) return;

    // Set canvas size to match image aspect ratio
    const rect = canvas.getBoundingClientRect();
    const width = rect.width || img.width;
    const height = (img.height / img.width) * width;

    // Guard against zero dimensions
    if (width <= 0 || height <= 0) return;

    canvas.width = width;
    canvas.height = height;
    offscreen.width = width;
    offscreen.height = height;

    // Disable image smoothing for pixelated effect
    context.imageSmoothingEnabled = false;
    (context as any).msImageSmoothingEnabled = false;
    (context as any).mozImageSmoothingEnabled = false;
    (context as any).webkitImageSmoothingEnabled = false;

    // Initial pixelated render
    const renderPixelated = (grain: number) => {
      const dx = Math.round(width / grain);
      const dy = Math.round(height / grain);

      // Guard against zero dimensions
      if (dx <= 0 || dy <= 0 || width <= 0 || height <= 0) return;

      context.clearRect(0, 0, width, height);
      offscreenContext.clearRect(0, 0, width, height);

      // Draw image scaled down
      offscreenContext.drawImage(img, 0, 0, img.width, img.height, 0, 0, dx, dy);

      // Draw scaled up (pixelated)
      context.drawImage(offscreen, 0, 0, dx, dy, 0, 0, width, height);
    };

    // Initial render at max pixelation
    renderPixelated(initialGrain);

    // Start animation after delay
    const startTimer = setTimeout(() => {
      const startTime = performance.now();
      const steps = initialGrain - 1; // Number of grain steps to go through

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic for smoother ending
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        // Calculate current grain (from initialGrain down to 1)
        const currentGrain = Math.max(1, Math.round(initialGrain - (easedProgress * steps)));

        if (currentGrain !== grainRef.current) {
          grainRef.current = currentGrain;
          renderPixelated(currentGrain);
        }

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          // Final clear render
          context.clearRect(0, 0, width, height);
          context.drawImage(img, 0, 0, img.width, img.height, 0, 0, width, height);
          setIsComplete(true);
        }
      };

      animationRef.current = requestAnimationFrame(animate);
    }, startDelay);

    return () => {
      clearTimeout(startTimer);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isLoaded, startDelay, duration, initialGrain]);

  return (
    <div className={`relative ${className}`} style={style}>
      {/* Canvas for pixelation effect */}
      <canvas
        ref={canvasRef}
        className={`w-full h-full block object-cover ${isComplete ? 'hidden' : ''}`}
        style={{ imageRendering: 'pixelated' }}
      />
      {/* Original image shown after animation completes */}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full block object-cover ${isComplete ? '' : 'hidden'}`}
      />
    </div>
  );
}
