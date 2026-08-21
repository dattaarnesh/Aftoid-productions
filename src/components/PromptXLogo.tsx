import React from 'react';

interface PromptXLogoProps {
  className?: string;
  sizeClassName?: string;
}

/**
 * PromptX Official Logo
 * Displays the EXACT image provided by the user (/promptx_logo.png)
 * positioned inside a black circle with a deep shadow effect and NO border.
 */
export const PromptXLogoImage: React.FC<{ className?: string; imgClassName?: string }> = ({
  className = 'w-full h-full',
  imgClassName = 'w-full h-full object-cover scale-105',
}) => {
  return (
    <div
      className={`rounded-full bg-black flex items-center justify-center overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.95),0_0_20px_rgba(245,158,11,0.4)] border-0 ${className}`}
    >
      <img
        src="/promptx_logo.png"
        alt="PromptX Official Logo"
        onError={(e) => {
          // Fallback to jpg if png fails
          (e.currentTarget as HTMLImageElement).src = '/promptx_logo.jpg';
        }}
        className={`select-none pointer-events-none rounded-full transition-transform duration-300 ${imgClassName}`}
      />
    </div>
  );
};

// Backward compatibility alias
export const PromptXPenBubbleLogo = PromptXLogoImage;

export const PromptXLogo: React.FC<PromptXLogoProps> = ({
  className = '',
  sizeClassName = 'w-10 h-10 sm:w-11 sm:h-11',
}) => {
  return (
    <div className={`relative ${sizeClassName} flex items-center justify-center shrink-0 ${className}`}>
      <PromptXLogoImage className="w-full h-full transition-transform duration-300 hover:scale-105" />
    </div>
  );
};
