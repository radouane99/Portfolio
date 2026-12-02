import { useState, useEffect } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Lock,
  Copy,
  Check,
  MapPin,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiWhatsapp } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import BrandLogo from './BrandLogo';
import defaultResumePDF from '../assets/img/Radouane-ELASRI_CV.pdf';
import { getResumeUrl } from '../services/resumeService';
import { showToast } from './ToastViewport';
import { trackEvent } from '../services/analyticsService';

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

  const primaryLinks = [
    { label: t('nav.home'), href: '/#home' },
    { label: t('nav.about'), href: '/#about' },
    { label: t('nav.projects', { defaultValue: 'Projects' }), href: '/#projects' },
    { label: t('nav.hackathons', { defaultValue: 'Hackathons' }), href: '/#hackathons' },
    { label: t('nav.skills'), href: '/#skills' },
  ];

  const resourceLinks = [
    { label: 'ENCG ERP (PFA)', to: '/projects/encg-erp-pfa', highlight: true },
    { label: isFr ? 'Services (Fès & Maroc)' : 'Services (Morocco)', to: '/services' },
    { label: isFr ? 'Blog Technique' : 'Engineering Blog', to: '/blog' },
    { label: t('nav.certificates', { defaultValue: 'Certificates' }), to: '/certificates' },
  ];

  const socialItems = [
    {
      href: 'https://github.com/radouane99',
      label: 'GitHub',
      icon: <Github className="w-4 h-4" />,
    },
    {
      href: 'https://linkedin.com/in/radouane-elasri',
      label: 'LinkedIn',
      icon: <Linkedin className="w-4 h-4" />,
    },
    {
      href: "https://wa.me/212609365349?text=Bonjour%20Radouane,%20j'ai%20visit%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20avec%20vous.",
      label: 'WhatsApp',
      icon: <SiWhatsapp className="w-4 h-4" />,
      isWa: true,
    },
    {
      href: 'mailto:radouane.elasri@usmba.ac.ma',
      label: 'Email',
      icon: <Mail className="w-4 h-4" />,
    },
  ];

  return (
    <footer
      className={`border-t transition-colors duration-300 ${
        dark
          ? 'bg-[#09090b] border-zinc-800/80 text-zinc-400'
          : 'bg-white border-zinc-200 text-zinc-600'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        {/* 12-Column Balanced Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-200/80 dark:border-zinc-800/80">
          {/* Col 1: Brand Identity, Status & One-Click Copy Email (5 cols) */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <BrandLogo size="md" showSubtitle={true} />

            <p className="text-sm leading-relaxed max-w-sm text-zinc-500 dark:text-zinc-400">
              {isFr
                ? 'Ingénieur Logiciel Full-Stack, IA & QA Certifié ISTQB®. Développeur à l’ENCG Fès (USMBA) & étudiant ingénieur à l’UPF.'
                : 'Full-Stack Software Engineer, AI & ISTQB® Certified QA. Developer at ENCG Fez (USMBA) & Computer Engineering student at UPF.'}
            </p>

            {/* Availability + Direct Copy Email Pill */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border ${
                  dark
                    ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>{isFr ? 'Disponible • Fès & Remote' : 'Available • Fez & Remote'}</span>
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                  copied
                    ? 'border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
                    : dark
                      ? 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-600 hover:text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? (isFr ? 'Copié !' : 'Copied!') : 'radouane.elasri@usmba.ac.ma'}</span>
              </button>
            </div>
          </div>

          {/* Col 2: Portfolio Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4
              className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] mb-4 ${
                dark ? 'text-zinc-200' : 'text-zinc-900'
              }`}
            >
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {primaryLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={`transition-colors ${
                      dark ? 'hover:text-zinc-100' : 'hover:text-zinc-950'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Explorer & Resources (2 cols) */}
          <div className="lg:col-span-2">
            <h4
              className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] mb-4 ${
                dark ? 'text-zinc-200' : 'text-zinc-900'
              }`}
            >
              {isFr ? 'Explorer' : 'Explore'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {resourceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className={`inline-flex items-center gap-1 transition-colors ${
                      item.highlight
                        ? dark
                          ? 'text-indigo-400 hover:text-indigo-300 font-medium'
                          : 'text-indigo-700 hover:text-indigo-800 font-medium'
                        : dark
                          ? 'hover:text-zinc-100'
                          : 'hover:text-zinc-950'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.highlight && <ArrowUpRight className="w-3.5 h-3.5" />}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={resumePDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cvOpens')}
                  className={`inline-flex items-center gap-1 transition-colors ${
                    dark ? 'hover:text-zinc-100' : 'hover:text-zinc-950'
                  }`}
                >
                  <span>{isFr ? 'Mon CV (PDF)' : 'Resume (PDF)'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Contact & Socials (3 cols) */}
          <div className="lg:col-span-3">
            <h4
              className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] mb-4 ${
                dark ? 'text-zinc-200' : 'text-zinc-900'
              }`}
            >
              {isFr ? 'Contact Direct' : 'Direct Contact'}
            </h4>

            <div className="space-y-2.5 text-sm mb-5">
              <a
                href="tel:+212609365349"
                className={`flex items-center gap-2.5 transition-colors ${
                  dark ? 'hover:text-zinc-100' : 'hover:text-zinc-950'
                }`}
              >
                <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                <span className="font-mono text-xs sm:text-sm">+212 609-365349</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>{isFr ? 'Fès, Maroc 🇲🇦' : 'Fez, Morocco 🇲🇦'}</span>
              </div>
            </div>

            {/* Clean Single-Row Social Bar (Never wraps!) */}
            <div className="flex items-center gap-2 flex-nowrap">
              {socialItems.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  onClick={() => s.isWa && trackEvent('whatsappClicks')}
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                    dark
                      ? 'border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-zinc-100 hover:border-indigo-500/60'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
                  }`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Meta Bar (Safe padding for floating ChatBot) */}
        <div className="pt-6 pr-0 sm:pr-14 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} Radouane EL-ASRI.{' '}
            {isFr ? 'Tous droits réservés.' : 'All rights reserved.'}
          </p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px]">radouane.elasri.cloud</span>
            <span className="text-zinc-400/50">•</span>
            <Link
              to="/login"
              aria-label="Admin Dashboard"
              title="Admin Dashboard"
              className={`inline-flex items-center gap-1 text-[11px] font-mono transition-colors ${
                dark ? 'text-zinc-500 hover:text-zinc-200' : 'text-zinc-500 hover:text-zinc-900'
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
