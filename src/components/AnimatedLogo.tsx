import React from 'react';
import { audioEngine } from '../services/audioEngine';
import logoImg from '../assets/promptx_logo.png';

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
  const [isHovered, setIsHovered] = React.useState(false);

  const dimensions = {
    sm: { container: 'w-10 h-10', text: 'text-sm' },
    md: { container: 'w-12 h-12', text: 'text-base' },
    lg: { container: 'w-20 h-20', text: 'text-2xl' },
    xl: { container: 'w-28 h-28', text: 'text-3xl' },
    hero: { container: 'w-52 h-52 sm:w-64 sm:h-64', text: 'text-4xl' },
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
      {/* 3D Gold Logo Inside a Shining Golden Circle Container */}
      <div className={`relative ${dimensions.container} flex items-center justify-center shrink-0 transition-transform duration-500 ${isHovered ? 'scale-105' : ''}`}>
        
        {/* Soft Gold Radial Ambient Glow */}
        <div
          className={`absolute -inset-4 rounded-full bg-gradient-to-tr from-amber-500/50 via-yellow-400/40 to-amber-600/50 blur-2xl transition-all duration-700 ${
            isHovered ? 'scale-125 opacity-100' : 'opacity-80'
          }`}
        />

        {/* Outer Circular Shining Golden Ring Frame */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-300 via-amber-500 to-yellow-200 p-[2.5px] shadow-[0_0_35px_rgba(245,158,11,0.7)] overflow-hidden">
          <div className="w-full h-full rounded-full bg-[#02050f] flex items-center justify-center relative overflow-hidden p-2">
            <img
              src={logoImg}
              alt="PromptX 3D Gold Logo"
              className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(245,158,11,0.8)] transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </div>
      </div>

      {/* Brand Name Text below: Shining in Golden */}
      {showText && (
        <div className="flex flex-col items-center mt-3 text-center font-black">
          <span className={`font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-300 ${dimensions.text} drop-shadow-[0_0_20px_rgba(245,158,11,0.9)] animate-pulse`}>
            PromptX
          </span>
          <span className="text-xs font-bold tracking-widest text-amber-200/90 uppercase mt-0.5 drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]">
            Precision AI Prompt Generator
          </span>
        </div>
      )}
    </div>
  );
};

