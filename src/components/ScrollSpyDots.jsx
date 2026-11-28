import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from 'react-i18next';

const SECTIONS = [
  { id: 'home', labelEn: 'Home', labelFr: 'Accueil' },
  { id: 'about', labelEn: 'Journey', labelFr: 'Parcours' },
  { id: 'engineering', labelEn: 'Engineering DNA', labelFr: 'ADN Ingénieur' },
  { id: 'services', labelEn: 'Services', labelFr: 'Services' },
  { id: 'skills', labelEn: 'Tech Stack', labelFr: 'Compétences' },
  { id: 'projects', labelEn: 'Projects', labelFr: 'Projets' },
  { id: 'hackathons', labelEn: 'Hackathons', labelFr: 'Hackathons' },
  { id: 'insights', labelEn: 'Insights & Reviews', labelFr: 'Articles & Avis' },
  { id: 'contact', labelEn: 'Contact', labelFr: 'Contact' },
];

export default function ScrollSpyDots() {
  const { isDarkMode: dark } = useTheme();
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveId(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Section navigation"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        const label = isFr ? sec.labelFr : sec.labelEn;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(sec.id)}
            aria-label={label}
            className="cursor-target group flex items-center gap-2.5 focus:outline-none"
          >
            {/* Hover Label Tooltip */}
            <span
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 border shadow-md ${
                dark
                  ? 'bg-[#0d0d1a]/95 border-violet-500/30 text-violet-200'
                  : 'bg-white/95 border-violet-200 text-violet-700'
              }`}
            >
              {label}
            </span>

            {/* Indicator Dot */}
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'w-3 h-3 bg-gradient-to-r from-violet-500 to-pink-500 shadow-[0_0_10px_#8b5cf6] scale-110'
                  : dark
                    ? 'w-2 h-2 bg-white/25 group-hover:bg-violet-400 group-hover:scale-125'
                    : 'w-2 h-2 bg-violet-300 group-hover:bg-violet-600 group-hover:scale-125'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
