import React, { useState } from 'react';
import { audioEngine } from '../services/audioEngine';
import { PromptXLogoImage } from './PromptXLogo';

interface AnimatedLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showText?: boolean;
  onClick?: () => void;
  className?: string;
}

export const AnimatedLogo: React.FC<AnimatedLogoProps> = ({
  size = 'md',
  showText = true,
  onClick,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const dimensions = {
    sm: { container: 'w-10 h-10', text: 'text-sm' },
    md: { container: 'w-12 h-12', text: 'text-base' },
    lg: { container: 'w-20 h-20', text: 'text-2xl' },
    xl: { container: 'w-28 h-28', text: 'text-3xl' },
    hero: { container: 'w-48 h-48 sm:w-60 sm:h-60', text: 'text-4xl' },
  }[size];

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => {
        setIsHovered(true);
        audioEngine.playHoverClick();
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`inline-flex flex-col items-center cursor-pointer group select-none ${className}`}
    >
      {/* Black circle container housing the EXACT uploaded logo image with shadow effect and NO border */}
      <div
        className={`relative ${dimensions.container} rounded-full bg-black flex items-center justify-center shrink-0 transition-transform duration-500 shadow-[0_12px_40px_rgba(0,0,0,0.95),0_0_30px_rgba(245,158,11,0.45)] border-0 ${
          isHovered ? 'scale-105 shadow-[0_16px_50px_rgba(0,0,0,1),0_0_40px_rgba(245,158,11,0.65)]' : ''
        }`}
      >
        <PromptXLogoImage className="w-full h-full" />
      </div>

      {/* Spaced Gold Metallic Wordmark: P R O M P T X */}
      {showText && (
        <div className="flex flex-col items-center mt-3 text-center font-black">
          <span className={`font-black tracking-[0.35em] text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 via-amber-300 to-yellow-200 ${dimensions.text} drop-shadow-[0_0_20px_rgba(245,158,11,0.8)]`}>
            PROMPTX
          </span>
          <span className="text-[11px] font-bold tracking-[0.25em] text-amber-200/90 uppercase mt-1 drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]">
            Precision AI Prompt Generator
          </span>
        </div>
      )}
    </div>
  );
};
