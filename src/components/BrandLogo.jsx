import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

/**
 * Crisp Swiss/Editorial Monogram Brand Logo for Radouane EL-ASRI
 * Monochrome structure with a single Deep Indigo precision accent
 */
export default function BrandLogo({ size = 'md', showSubtitle = true, className = '' }) {
  const { isDarkMode: dark } = useTheme();

  const dimensions = {
    sm: { box: 'w-8 h-8', text: 'text-base', sub: 'text-[9px]' },
    md: { box: 'w-9 h-9', text: 'text-lg', sub: 'text-[9.5px]' },
    lg: { box: 'w-11 h-11', text: 'text-xl', sub: 'text-[10px]' },
  }[size] || { box: 'w-9 h-9', text: 'text-lg', sub: 'text-[9.5px]' };

  return (
    <div className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      {/* Precision Monogram Box */}
      <div
        className={`relative ${dimensions.box} rounded-xl flex items-center justify-center transition-all duration-300 group-hover:border-indigo-500/60 border ${
          dark
            ? 'bg-zinc-900 border-zinc-800 text-white'
            : 'bg-zinc-950 border-zinc-900 text-white shadow-xs'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
        >
          <path
            d="M10.5 26V10H18.2C21.6 10 23.8 11.9 23.8 14.9C23.8 17.5 22.1 19.3 19.1 19.6L24.5 26H20.1L15.4 19.9H14.2V26H10.5ZM14.2 17H17.9C19.4 17 20.2 16.2 20.2 14.9C20.2 13.7 19.4 13 17.9 13H14.2V17Z"
            fill="currentColor"
          />
          <circle cx="26.5" cy="11.5" r="2.2" fill="#6366F1" />
        </svg>
      </div>

      {/* Typography Wordmark */}
      <div className="flex flex-col leading-none text-left">
        <div className="flex items-center gap-1">
          <span
            className={`font-head font-bold tracking-tight ${dimensions.text} ${
              dark ? 'text-zinc-50' : 'text-zinc-950'
            }`}
          >
            EL-ASRI
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 inline-block" />
        </div>
        {showSubtitle && (
          <span
            className={`font-mono font-medium uppercase tracking-[0.16em] mt-1 ${dimensions.sub} ${
              dark ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            RADOUANE • ENG
          </span>
        )}
      </div>
    </div>
  );
}
