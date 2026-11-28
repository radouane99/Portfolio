import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Home, Trophy, FileText } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import BrandLogo from '../components/BrandLogo';
import defaultResumePDF from '../assets/img/Radouane-ELASRI_CV.pdf';

export default function NotFound() {
  const { isDarkMode: dark } = useTheme();

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center relative overflow-hidden font-sans ${
        dark ? 'bg-[#08080f] text-white' : 'bg-[#f8f7ff] text-gray-900'
      }`}
      style={
        dark
          ? {
              background:
                'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.18) 0%, transparent 65%), #08080f',
            }
          : {
              background:
                'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.09) 0%, transparent 65%), #f8f7ff',
            }
      }
    >
      <div className="mb-8">
        <Link to="/">
          <BrandLogo size="lg" showSubtitle={true} />
        </Link>
      </div>

      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest mb-4 bg-violet-500/15 text-violet-400 border border-violet-500/30">
        <Rocket className="w-3.5 h-3.5" />
        Galactic Problem Solver • Error 404
      </div>

      <h1 className="font-head font-extrabold text-7xl sm:text-8xl grad-text mb-4">
        404
      </h1>

      <h2 className="text-2xl sm:text-3xl font-bold font-head mb-3">
        Coordinates Not Found in This Galaxy
      </h2>

      <p
        className={`max-w-md mx-auto text-sm sm:text-base leading-relaxed mb-8 ${
          dark ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s navigate back
        to mission control.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-pink-500 hover:shadow-xl hover:shadow-violet-500/25 transition-all hover:scale-105"
        >
          <Home className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <Link
          to="/certificates"
          className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold border transition-all hover:scale-105 ${
            dark
              ? 'bg-white/5 border-white/15 text-gray-200 hover:border-violet-400'
              : 'bg-white border-violet-200 text-violet-700 hover:bg-violet-50 shadow-sm'
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-400" />
          Certificates & Hackathons
        </Link>

        <a
          href={defaultResumePDF}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold border transition-all hover:scale-105 ${
            dark
              ? 'bg-white/5 border-white/15 text-gray-200 hover:border-violet-400'
              : 'bg-white border-violet-200 text-violet-700 hover:bg-violet-50 shadow-sm'
          }`}
        >
          <FileText className="w-4 h-4 text-violet-400" />
          Open Resume (PDF)
        </a>
      </div>
    </div>
  );
}
