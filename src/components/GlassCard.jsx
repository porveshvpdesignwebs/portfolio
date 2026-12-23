import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Reusable glossy glassmorphism card with subtle 3D hover tilt
 * and cursor-following specular shine sweep.
 */
export default function GlassCard({
  children,
  className = '',
  contentClassName = '',
  tilt = true,
  strong = false,
  hoverGlow = 'cream',
  onClick,
  as = 'div',
  ...props
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [shine, setShine] = useState({ x: 50, y: 50, opacity: 0 });

  const enableTilt = tilt && !prefersReducedMotion;

  const handleMouseMove = (event) => {
    if (!cardRef.current || !enableTilt) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(2px)`);
    setShine({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    if (!enableTilt) return;
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
    setShine((prev) => ({ ...prev, opacity: 0 }));
  };

  const glowColor =
    hoverGlow === 'bordo'
      ? 'rgba(168, 42, 56, 0.28)'
      : hoverGlow === 'green'
        ? 'rgba(42, 138, 131, 0.28)'
        : 'rgba(245, 218, 191, 0.22)';

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: enableTilt ? transform : undefined,
        transition: enableTilt ? 'transform 0.18s ease-out, border-color 0.25s ease' : undefined,
        willChange: enableTilt ? 'transform' : undefined,
      }}
      className={`group relative overflow-hidden rounded-2xl ${
        strong ? 'glass-panel-strong' : 'glass-panel'
      } ${className}`}
      {...props}
    >
      {/* Top glossy glass rim reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cream/60 to-transparent opacity-70"
      />

      {/* Interactive specular spotlight shine */}
      {enableTilt && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: shine.opacity,
            background: `radial-gradient(360px circle at ${shine.x}% ${shine.y}%, ${glowColor}, transparent 62%)`,
          }}
        />
      )}

      <div className={`relative z-10 h-full ${contentClassName}`}>{children}</div>
    </MotionTag>
  );
}
