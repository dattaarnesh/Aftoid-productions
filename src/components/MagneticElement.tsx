import React, { useRef, useState } from 'react';
import { audioEngine } from '../services/audioEngine';

interface MagneticElementProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  strength?: number; // Pull strength multiplier, default 0.35
  threshold?: number; // Activation threshold in px, default 45
  audioFeedback?: 'click' | 'hum' | 'sweep' | 'none';
}

export const MagneticElement: React.FC<MagneticElementProps> = ({
  children,
  className = '',
  onClick,
  strength = 0.35,
  threshold = 45,
  audioFeedback = 'click',
}) => {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = elementRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = e.clientX - centerX;
    const distY = e.clientY - centerY;
    const distance = Math.sqrt(distX * distX + distY * distY);

    if (distance < threshold + Math.max(rect.width, rect.height) / 2) {
      setPosition({
        x: distX * strength,
        y: distY * strength,
      });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    if (audioFeedback === 'click') {
      audioEngine.playHoverClick();
    } else if (audioFeedback === 'hum') {
      audioEngine.playCardHum();
    } else if (audioFeedback === 'sweep') {
      audioEngine.playHoverClick();
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    if (audioFeedback === 'sweep') {
      audioEngine.playCommandSweep();
    } else {
      audioEngine.playHoverClick();
    }
    if (onClick) onClick(e);
  };

  return (
    <div
      ref={elementRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      className={`transition-transform duration-200 ease-out cursor-pointer inline-block ${className}`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0px)`,
      }}
    >
      {children}
    </div>
  );
};
