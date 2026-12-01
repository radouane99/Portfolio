import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

/**
 * Ultra-subtle Linear/Vercel architectural ambient backdrop
 * Eliminates distracting floating constellation particles & neon fog
 */
export default function InteractiveBackground() {
  const { isDarkMode: dark } = useTheme();

  if (!dark) {
    // Pure editorial canvas in light mode (zero haze)
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{
        background:
          'radial-gradient(ellipse 80% 40% at 50% -15%, rgba(99, 102, 241, 0.10), transparent 65%)',
      }}
    />
  );
}
