import React from 'react';
import logoImg from '../assets/promptx_logo.png';

interface PromptXLogoProps {
  className?: string;
  sizeClassName?: string;
}

export const PromptXLogo: React.FC<PromptXLogoProps> = ({
  className = '',
  sizeClassName = 'w-10 h-10 sm:w-11 sm:h-11',
}) => {
  return (
    <div
      className={`relative ${sizeClassName} rounded-full bg-gradient-to-tr from-amber-300 via-amber-500 to-yellow-200 p-[2px] shadow-[0_0_20px_rgba(245,158,11,0.6)] flex items-center justify-center shrink-0 overflow-hidden ${className}`}
    >
      <div className="w-full h-full rounded-full bg-[#02050f] p-1 flex items-center justify-center overflow-hidden">
        <img
          src={logoImg}
          alt="PromptX 3D Gold Logo"
          className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(245,158,11,0.8)] transition-transform duration-300 hover:scale-110"
        />
      </div>
    </div>
  );
};

