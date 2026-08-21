import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  baseVx: number;
  baseVy: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: 'dot' | 'diamond' | 'cross' | 'ring';
  alpha: number;
}

export const BackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Initialize 150 geometric particles
    const particleCount = 150;
    const particles: Particle[] = [];
    const colors = ['#00f0ff', '#a855f7', '#38bdf8', '#c084fc', '#06b6d4'];
    const types: Particle['type'][] = ['dot', 'diamond', 'cross', 'ring'];

    for (let i = 0; i < particleCount; i++) {
      const vx = (Math.random() - 0.5) * 0.6;
      const vy = (Math.random() - 0.5) * 0.6;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        baseVx: vx,
        baseVy: vy,
        vx,
        vy,
        size: Math.random() * 2.5 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: types[Math.floor(Math.random() * types.length)],
        alpha: Math.random() * 0.5 + 0.25,
      });
    }

    // Physics constants
    const REPULSION_RADIUS = 150;
    const REPULSION_FORCE = 6.5;
    const DAMPING = 0.94;
    const RETURN_SPEED = 0.05;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint connections between nearby particles (distance < 80px)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 6400) { // 80^2
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / 80) * 0.12;
            ctx.strokeStyle = `rgba(0, 240, 255, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Update & render particles
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mouseActive = mouseRef.current.active;

      for (let p of particles) {
        if (mouseActive) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const distSq = dx * dx + dy * dy;

          if (distSq < REPULSION_RADIUS * REPULSION_RADIUS && distSq > 0) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / REPULSION_RADIUS) * REPULSION_FORCE;
            const angle = Math.atan2(dy, dx);

            // Warp & accelerate away
            p.vx += Math.cos(angle) * force;
            p.vy += Math.sin(angle) * force;
          }
        }

        // Apply damping to excess velocity
        p.vx *= DAMPING;
        p.vy *= DAMPING;

        // Smooth return to base vector velocity
        p.vx += (p.baseVx - p.vx) * RETURN_SPEED;
        p.vy += (p.baseVy - p.vy) * RETURN_SPEED;

        // Position update
        p.x += p.vx;
        p.y += p.vy;

        // Screen wrap
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // Render Particle
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        const s = p.size;

        if (p.type === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, s, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s * 1.4);
          ctx.lineTo(p.x + s * 1.4, p.y);
          ctx.lineTo(p.x, p.y + s * 1.4);
          ctx.lineTo(p.x - s * 1.4, p.y);
          ctx.closePath();
          ctx.fill();
        } else if (p.type === 'cross') {
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x - s * 1.2, p.y);
          ctx.lineTo(p.x + s * 1.2, p.y);
          ctx.moveTo(p.x, p.y - s * 1.2);
          ctx.lineTo(p.x, p.y + s * 1.2);
          ctx.stroke();
        } else if (p.type === 'ring') {
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, s * 1.2, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020204]">
      {/* HTML5 Canvas Particle Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Repeating Cyber Grid Overlay */}
      <div className="absolute inset-0 cyber-grid opacity-70 pointer-events-none" />

      {/* Automated Vertical Laser Scanline (4.5s cycle) */}
      <div className="scanline-container">
        <div className="scanline" />
      </div>

      {/* Subtle radial corner glow vignettes */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
};
