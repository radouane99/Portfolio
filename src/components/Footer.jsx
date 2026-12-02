import { useState, useEffect } from 'react';
import { Mail, Github, Linkedin, Lock, Copy, Check, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiWhatsapp } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import BrandLogo from './BrandLogo';
import defaultResumePDF from '../assets/img/Radouane-ELASRI_CV.pdf';
import { getResumeUrl } from '../services/resumeService';
import { showToast } from './ToastViewport';

const Footer = () => {
  const { isDarkMode: dark } = useTheme();
  const { t, i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [copied, setCopied] = useState(false);
  const [resumePDF, setResumePDF] = useState(defaultResumePDF);

  useEffect(() => {
    getResumeUrl().then((url) => {
      if (url) setResumePDF(url);
    });
    const onUpdate = (e) => {
      if (e.detail) setResumePDF(e.detail);
    };
    window.addEventListener('resume-updated', onUpdate);
    return () => window.removeEventListener('resume-updated', onUpdate);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('radouane.elasri@usmba.ac.ma');
    setCopied(true);
    showToast(isFr ? 'Adresse e-mail copiée' : 'Email address copied');
    setTimeout(() => setCopied(false), 2200);
  };

  const navLinks = [
    { label: t('nav.about'), to: '/#about' },
    { label: t('nav.projects', { defaultValue: 'Projects' }), to: '/#projects' },
    { label: t('nav.hackathons', { defaultValue: 'Hackathons' }), to: '/#hackathons' },
    { label: 'Services', to: '/services', isRoute: true },
    { label: 'Blog', to: '/blog', isRoute: true },
    { label: t('nav.certificates', { defaultValue: 'Certificates' }), to: '/certificates', isRoute: true },
  ];

  return (
    <footer
      className={`border-t transition-colors duration-300 ${
        dark
          ? 'bg-[#09090b] border-zinc-800/80 text-zinc-400'
          : 'bg-[#fafafa] border-zinc-200 text-zinc-600'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Top Row: Identity + Minimal Nav + Direct Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-zinc-200/80 dark:border-zinc-800/80">
          <div>
            <BrandLogo size="sm" showSubtitle={true} />
            <p className="text-xs mt-2.5 max-w-xs leading-relaxed text-zinc-500">
              {isFr
                ? 'Ingénieur Logiciel Full-Stack, IA & QA Certifié ISTQB® — Fès, Maroc.'
                : 'Full-Stack Software Engineer, AI & ISTQB® Certified QA — Fez, Morocco.'}
            </p>
          </div>

          {/* Clean Flat Navigation Links */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
            {navLinks.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`transition-colors ${
                    dark ? 'hover:text-zinc-100' : 'hover:text-zinc-950'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.to}
                  className={`transition-colors ${
                    dark ? 'hover:text-zinc-100' : 'hover:text-zinc-950'
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          {/* Compact Utility Row */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                copied
                  ? 'border-emerald-500/40 text-emerald-500 bg-emerald-500/10'
                  : dark
                    ? 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-600'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (isFr ? 'Copié' : 'Copied') : 'Email'}</span>
            </button>

            <a
              href={resumePDF}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                dark
                  ? 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-600'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-indigo-500" />
              <span>CV</span>
            </a>

            {[
              { href: 'https://github.com/radouane99', label: 'GitHub', icon: <Github className="w-4 h-4" /> },
              { href: 'https://linkedin.com/in/radouane-elasri', label: 'LinkedIn', icon: <Linkedin className="w-4 h-4" /> },
              { href: 'https://wa.me/212609365349', label: 'WhatsApp', icon: <SiWhatsapp className="w-4 h-4" /> },
              { href: 'mailto:radouane.elasri@usmba.ac.ma', label: 'Email', icon: <Mail className="w-4 h-4" /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className={`p-2 rounded-lg border transition-colors ${
                  dark
                    ? 'border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
                }`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright + Discreet Admin Access */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Radouane EL-ASRI. {isFr ? 'Tous droits réservés.' : 'All rights reserved.'}</p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px]">radouane.elasri.cloud</span>
            <Link
              to="/login"
              aria-label="Admin Dashboard"
              title="Admin Dashboard"
              className={`inline-flex items-center gap-1 text-[11px] font-mono transition-colors ${
                dark ? 'text-zinc-600 hover:text-zinc-300' : 'text-zinc-400 hover:text-zinc-800'
              }`}
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
