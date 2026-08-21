import React, { useEffect, useState, useRef } from 'react';

export const SpotlightCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const spotlightPos = useRef({ x: -1000, y: -1000 });
  const dotPos = useRef({ x: -1000, y: -1000 });
  
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Hide standard cursor on body if active
    document.body.classList.add('hide-system-cursor');

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    let animationFrameId: number;

    // Smooth Lerp Loop (Factor 0.1 for spotlight lag, direct for microdot)
    const updateCursor = () => {
      const targetX = mousePos.current.x;
      const targetY = mousePos.current.y;

      // Direct position for dot
      dotPos.current.x = targetX;
      dotPos.current.y = targetY;

      // Lerp position for broad spotlight (factor 0.1)
      spotlightPos.current.x += (targetX - spotlightPos.current.x) * 0.1;
      spotlightPos.current.y += (targetY - spotlightPos.current.y) * 0.1;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${spotlightPos.current.x}px, ${spotlightPos.current.y}px, 0px) translate(-50%, -50%)`;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0px) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(updateCursor);
    };

    updateCursor();

    return () => {
      document.body.classList.remove('hide-system-cursor');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Broad blurred neon-cyan spotlight orb (#00f0ff, ~250px radius, opacity 0.07) */}
      <div
        ref={spotlightRef}
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#00f0ff] opacity-10 blur-[90px] transition-opacity duration-300 pointer-events-none"
        style={{ willChange: 'transform' }}
      />

      {/* Secondary ambient violet trail glow */}
      <div
        className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-[#a855f7] opacity-15 blur-[70px] pointer-events-none"
        style={{
          transform: `translate3d(${spotlightPos.current.x}px, ${spotlightPos.current.y}px, 0px) translate(-50%, -50%)`,
          willChange: 'transform',
        }}
      />

      {/* Sharp micro-dot cursor with crisp cyan ring */}
      <div
        ref={dotRef}
        className="absolute top-0 left-0 flex items-center justify-center pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#00f0ff]" />
        <div className="absolute w-6 h-6 rounded-full border border-cyan-400/40 animate-ping opacity-20" />
      </div>
    </div>
  );
};
