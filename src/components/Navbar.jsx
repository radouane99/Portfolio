import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import CommandPalette from './CommandPalette';
import BrandLogo from './BrandLogo';
import { useTheme } from "../contexts/ThemeContext";

const NAV_ITEMS = [
  { key: 'Home', labelKey: 'nav.home', id: 'home' },
  { key: 'About', labelKey: 'nav.about', id: 'about' },
  { key: 'Projects', labelKey: 'nav.projects', id: 'projects' },
  { key: 'Hackathons', labelKey: 'nav.hackathons', id: 'hackathons' },
  { key: 'Services', labelKey: 'nav.services', defaultLabel: 'Services', id: 'services', external: '/services' },
  { key: 'Blog', labelKey: 'nav.blog', defaultLabel: 'Blog', id: 'blog', external: '/blog' },
  { key: 'Certificates', labelKey: 'nav.certificates', id: 'certificates', external: '/certificates' },
];

const Navbar = () => {
  const { isDarkMode: dark, toggleTheme } = useTheme();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  const isHome = location.pathname === '/' || location.pathname === '/Portfolio';
  const currentPath = location.pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveNav(item.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e, id) => {
    if (e?.preventDefault) e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  const handleLinkClick = (e, item) => {
    if (item.external) {
      setMenuOpen(false);
      return;
    }
    if (!isHome) {
      e.preventDefault();
      navigate(`/#${item.id}`);
      setMenuOpen(false);
    } else {
      scrollTo(e, item.id);
    }
  };

  return (
    <>
      <nav
        className={`w-full fixed top-0 left-0 right-0 z-50 px-6 lg:px-10 xl:px-16 py-3.5
          flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? dark
                ? 'bg-[#09090b]/85 backdrop-blur-xl border-b border-zinc-800/80'
                : 'bg-white/90 backdrop-blur-xl border-b border-zinc-200/80'
              : 'bg-transparent'
          }`}
      >
        <a
          href={isHome ? '#home' : '/'}
          onClick={(e) => (isHome ? scrollTo(e, 'home') : (e.preventDefault(), navigate('/')))}
          className="flex items-center gap-2 group"
          aria-label="Home"
        >
          <BrandLogo size="md" showSubtitle={true} />
        </a>

        {/* Clean Desktop Navigation */}
        <ul
          className={`hidden md:flex items-center gap-0.5 rounded-full px-1.5 py-1 border ${
            dark
              ? 'bg-zinc-900/75 border-zinc-800 backdrop-blur-md'
              : 'bg-white/90 border-zinc-200 backdrop-blur-md shadow-2xs'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.external
              ? currentPath === item.external || currentPath.startsWith(`${item.external}/`)
              : activeNav === item.id && isHome;
            return (
              <li key={item.key}>
                <a
                  href={item.external || (isHome ? `#${item.id}` : `/#${item.id}`)}
                  onClick={(e) => {
                    if (item.external) {
                      e.preventDefault();
                      navigate(item.external);
                      setMenuOpen(false);
                    } else {
                      handleLinkClick(e, item);
                    }
                  }}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] font-medium transition-colors inline-block ${
                    isActive
                      ? dark
                        ? 'text-zinc-950'
                        : 'text-white'
                      : dark
                        ? 'text-zinc-400 hover:text-zinc-100'
                        : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className={`absolute inset-0 rounded-full ${
                        dark ? 'bg-zinc-100' : 'bg-zinc-950'
                      }`}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">
                    {t(item.labelKey, { defaultValue: item.defaultLabel || item.key })}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls (Restrained — does not compete with Hero Primary CTA) */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            aria-label="Open command palette"
            title="Quick Command Palette (Ctrl+K)"
            className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-medium transition-colors ${
              dark
                ? 'border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700'
                : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
            }`}
          >
            <span>⌘K</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`p-2 rounded-lg border transition-colors ${
              dark
                ? 'border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:text-white hover:border-zinc-700'
                : 'border-zinc-200 bg-white text-zinc-700 hover:text-zinc-950 hover:border-zinc-400'
            }`}
          >
            {dark ? (
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>

          <div className="hidden md:block">
            <LanguageSwitcher compact />
          </div>

          {/* Subtle Secondary Contact Button (No duplicate neon CTA) */}
          <a
            href="#contact"
            onClick={(e) =>
              isHome ? scrollTo(e, 'contact') : (e.preventDefault(), navigate('/#contact'))
            }
            className={`hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
              dark
                ? 'border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-indigo-500 hover:text-white'
                : 'border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950'
            }`}
          >
            {t('nav.explore', { defaultValue: 'Contact' })}
          </a>

          <div className="md:hidden">
            <LanguageSwitcher compact />
          </div>

          <button
            className={`md:hidden p-2 rounded-lg border transition-colors ${
              dark
                ? 'border-zinc-800 text-zinc-200'
                : 'border-zinc-200 bg-white text-zinc-800'
            }`}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Over Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[9990] bg-black/50 backdrop-blur-xs md:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className={`fixed top-0 right-0 bottom-0 w-72 z-[9995] p-6 border-l flex flex-col md:hidden ${
                dark
                  ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
                  : 'bg-white border-zinc-200 text-zinc-950'
              }`}
            >
              <div className="flex items-center justify-between mb-8">
                <BrandLogo size="sm" showSubtitle={false} />
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className={`p-2 rounded-lg border ${
                    dark ? 'border-zinc-800 text-zinc-400' : 'border-zinc-200 text-zinc-600'
                  }`}
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.external
                    ? currentPath === item.external
                    : activeNav === item.id && isHome;
                  return (
                    <a
                      key={item.key}
                      href={item.external || (isHome ? `#${item.id}` : `/#${item.id}`)}
                      onClick={(e) => {
                        if (item.external) {
                          e.preventDefault();
                          navigate(item.external);
                          setMenuOpen(false);
                        } else {
                          handleLinkClick(e, item);
                        }
                      }}
                      className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? dark
                            ? 'bg-zinc-100 text-zinc-950 font-semibold'
                            : 'bg-zinc-950 text-white font-semibold'
                          : dark
                            ? 'text-zinc-300 hover:bg-zinc-900'
                            : 'text-zinc-700 hover:bg-zinc-100'
                      }`}
                    >
                      {t(item.labelKey, { defaultValue: item.defaultLabel || item.key })}
                    </a>
                  );
                })}
              </div>

              <div className={`pt-4 border-t ${dark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                <LanguageSwitcher />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CommandPalette
        isOpen={cmdOpen}
        onClose={(next) => setCmdOpen(typeof next === 'boolean' ? next : false)}
      />
    </>
  );
};

export default Navbar;
