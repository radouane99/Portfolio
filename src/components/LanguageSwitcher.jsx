import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';

const LanguageSwitcher = ({ compact = false }) => {
  const { i18n, t } = useTranslation();
  const { isDarkMode: dark } = useTheme();
  const current = i18n.language?.split('-')[0] || 'en';

  const changeLang = (lng) => {
    i18n.changeLanguage(lng);
    try {
      localStorage.setItem('i18nextLng', lng);
    } catch (e) {
      // ignore
    }
  };

  if (compact) {
    return (
      <div
        className={`cursor-target inline-flex items-center p-1 rounded-xl border transition-all duration-300 ${
          dark
            ? 'glass border-white/10 bg-white/[0.04]'
            : 'bg-white/80 border-violet-100 shadow-sm'
        }`}
      >
        {['en', 'fr'].map((lng) => {
          const active = current === lng;
          return (
            <button
              key={lng}
              type="button"
              onClick={() => changeLang(lng)}
              aria-label={lng === 'en' ? t('language.english') : t('language.french')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                active
                  ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-sm'
                  : dark
                    ? 'text-gray-400 hover:text-white'
                    : 'text-gray-600 hover:text-violet-700'
              }`}
            >
              {lng}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="cursor-target flex items-center justify-between gap-3">
      <span className={`text-sm font-medium ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
        {t('language.switcher')}
      </span>
      <div
        className={`inline-flex items-center p-1 rounded-xl border ${
          dark ? 'bg-white/5 border-white/10' : 'bg-violet-50 border-violet-200'
        }`}
      >
        {[
          { code: 'en', label: 'EN' },
          { code: 'fr', label: 'FR' },
        ].map(({ code, label }) => (
          <button
            key={code}
            type="button"
            onClick={() => changeLang(code)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              current === code
                ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow'
                : dark
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-violet-700'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSwitcher;
