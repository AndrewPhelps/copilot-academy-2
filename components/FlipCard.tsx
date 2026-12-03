'use client';

import PixelatedImage from './PixelatedImage';

interface FlipCardProps {
  frontImage: string;
  backImage: string;
  frontAlt?: string;
  backAlt?: string;
  size?: number;
}

export default function FlipCard({
  frontImage,
  backImage,
  frontAlt = 'Card front',
  backAlt = 'Card back',
  size = 100,
}: FlipCardProps) {
  return (
    <div
      className="flip-card"
      style={{ width: size, height: size }}
    >
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <PixelatedImage
            src={frontImage}
            alt={frontAlt}
            className="object-contain"
            style={{ width: size, height: size }}
            startDelay={100}
            duration={400}
            initialGrain={12}
          />
        </div>
        <div className="flip-card-back">
          <PixelatedImage
            src={backImage}
            alt={backAlt}
            className="object-contain"
            style={{ width: size, height: size }}
            startDelay={100}
            duration={400}
            initialGrain={12}
          />
        </div>
      </div>
    </div>
  );
}
