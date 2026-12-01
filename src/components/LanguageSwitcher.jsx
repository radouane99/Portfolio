import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import { showToast } from './ToastViewport';

const LanguageSwitcher = ({ compact = false }) => {
  const { i18n, t } = useTranslation();
  const { isDarkMode: dark } = useTheme();
  const current = i18n.language?.split('-')[0] || 'en';

  const changeLang = (lng) => {
    if (current === lng) return;
    i18n.changeLanguage(lng);
    showToast(lng === 'fr' ? 'Langue : Français 🇫🇷' : 'Language: English 🇬🇧');
    try {
      localStorage.setItem('i18nextLng', lng);
    } catch (e) {
      // ignore
    }
  };

  if (compact) {
    return (
      <div
        className={`inline-flex items-center p-0.5 rounded-lg border transition-colors ${
          dark
            ? 'border-zinc-800 bg-zinc-900/90'
            : 'border-zinc-200 bg-white'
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
              className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider transition-all ${
                active
                  ? dark
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'bg-zinc-950 text-white'
                  : dark
                    ? 'text-zinc-400 hover:text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-950'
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
    <div className="flex items-center justify-between gap-3">
      <span className={`text-sm font-medium ${dark ? 'text-zinc-400' : 'text-zinc-600'}`}>
        {t('language.switcher')}
      </span>
      <div
        className={`inline-flex items-center p-1 rounded-lg border ${
          dark ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-100 border-zinc-200'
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
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
              current === code
                ? dark
                  ? 'bg-zinc-100 text-zinc-950'
                  : 'bg-zinc-950 text-white'
                : dark
                  ? 'text-zinc-400 hover:text-zinc-100'
                  : 'text-zinc-600 hover:text-zinc-950'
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
