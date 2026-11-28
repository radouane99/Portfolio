import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

/**
 * Custom Engineered Vector Brand Logo for Radouane EL-ASRI
 * Combines a geometric hexagonal code-monogram ('R' + '</>') with modern typography
 */
export default function BrandLogo({ size = 'md', showSubtitle = true, className = '' }) {
  const { isDarkMode: dark } = useTheme();

  const dimensions = {
    sm: { box: 'w-9 h-9', text: 'text-lg', sub: 'text-[9px]' },
    md: { box: 'w-10 h-10', text: 'text-xl', sub: 'text-[9.5px]' },
    lg: { box: 'w-12 h-12', text: 'text-2xl', sub: 'text-[10px]' },
  }[size] || { box: 'w-10 h-10', text: 'text-xl', sub: 'text-[9.5px]' };

  return (
    <div className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {/* Engineered Monogram Emblem */}
      <div
        className={`relative ${dimensions.box} rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:rotate-3 shadow-lg ${
          dark
            ? 'bg-gradient-to-br from-[#151226] to-[#0c0a18] border border-violet-500/40 shadow-violet-500/20'
            : 'bg-gradient-to-br from-white to-violet-50 border border-violet-200 shadow-violet-500/15'
        }`}
      >
        {/* Ambient hover glow */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-35 blur-md transition-opacity duration-500 pointer-events-none" />

        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 relative z-10"
        >
          <defs>
            <linearGradient id="elasri-grad-primary" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
            <linearGradient id="elasri-grad-accent" x1="40" y1="8" x2="12" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {/* Outer Precision Hexagon Frame */}
          <path
            d="M24 4L41.32 14V34L24 44L6.68 34V14L24 4Z"
            stroke="url(#elasri-grad-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="rgba(139, 92, 246, 0.08)"
          />

          {/* Geometric 'R' Monogram */}
          <path
            d="M16.5 33V15H24.5C28.1 15 30.5 17.1 30.5 20.25C30.5 23.1 28.5 25.1 25.2 25.4L31 33H26.2L21.1 25.6H20.5V33H16.5ZM20.5 22.4H24.2C25.8 22.4 26.7 21.5 26.7 20.25C26.7 19 25.8 18.2 24.2 18.2H20.5V22.4Z"
            fill="url(#elasri-grad-primary)"
          />

          {/* Tech Node Accent Dot */}
          <circle cx="34.5" cy="14.5" r="2.2" fill="#EC4899" />
        </svg>
      </div>

      {/* Typography Wordmark */}
      <div className="flex flex-col leading-none text-left">
        <div className="flex items-center gap-1">
          <span
            className={`font-head font-extrabold tracking-tight ${dimensions.text} ${
              dark ? 'text-white' : 'text-gray-900'
            }`}
          >
            EL-ASRI
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 inline-block" />
        </div>
        {showSubtitle && (
          <span
            className={`font-mono font-semibold uppercase tracking-[0.18em] mt-1 ${dimensions.sub} ${
              dark ? 'text-violet-400/90' : 'text-violet-600'
            }`}
          >
            RADOUANE • DEV
          </span>
        )}
      </div>
    </div>
  );
}
