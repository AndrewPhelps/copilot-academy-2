'use client';

import { useState } from 'react';
import PixelatedImage from './PixelatedImage';

interface PulsingHotspotProps {
  revealImage: string;
  revealAlt?: string;
  position: { top: string; left: string };
}

export default function PulsingHotspot({
  revealImage,
  revealAlt = 'Hint',
  position,
}: PulsingHotspotProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [hoverKey, setHoverKey] = useState(0);

  const handleMouseEnter = () => {
    setHoverKey(prev => prev + 1); // Force new pixelation animation each hover
    setIsHovered(true);
  };

  return (
    <div
      className="absolute cursor-pointer"
      style={{
        top: position.top,
        left: position.left,
        width: '50px',
        height: '50px',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="hotspot" style={{ top: 0, left: 0 }} />

      {isHovered && (
        <div
          style={{
            position: 'absolute',
            zIndex: 20,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '120px',
            height: '120px',
          }}
        >
          <PixelatedImage
            key={hoverKey}
            src={revealImage}
            alt={revealAlt}
            className="w-full h-full"
            startDelay={0}
            duration={400}
            initialGrain={16}
          />
        </div>
      )}
    </div>
  );
}
