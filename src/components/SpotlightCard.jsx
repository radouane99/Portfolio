import React, { useRef, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

/**
 * Refined Linear-style interactive card with subtle radial cursor highlight
 * Clean flat geometry without gimmicky 3D tilt distortion
 */
export default function SpotlightCard({
  children,
  className = '',
  spotlightColorDark = 'rgba(99, 102, 241, 0.10)',
  spotlightColorLight = 'rgba(67, 56, 202, 0.04)',
  tilt, // accepted for backwards compatibility, intentionally restrained
  maxTilt,
  ...rest
}) {
  const { isDarkMode: dark } = useTheme();
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden transition-colors duration-200 ${className}`}
      {...rest}
    >
      <div
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-0"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${
            dark ? spotlightColorDark : spotlightColorLight
          }, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}
