import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  X,
  ExternalLink,
  Download,
  MapPin,
} from 'lucide-react';
import { SiGithub, SiWhatsapp } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import profileImage from '../assets/img/Radouane.jpg';
import defaultResumePDF from '../assets/img/Radouane-ELASRI_CV.pdf';
import { getResumeUrl } from '../services/resumeService';
import { trackEvent } from '../services/analyticsService';

const scrollTo = (e, id) => {
  if (e?.preventDefault) e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Home() {
  const { isDarkMode: dark } = useTheme();
  const { t, i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const [resumePDF, setResumePDF] = useState(defaultResumePDF);
  const [showCvPreview, setShowCvPreview] = useState(false);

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

  const stats = [
    { value: '5+', label: t('home.stat_exp'), target: 'about' },
    { value: '10+', label: t('home.stat_projects'), target: 'projects' },
    { value: '3', label: t('nav.hackathons', { defaultValue: 'Hackathons' }), target: 'hackathons' },
    { value: '18+', label: t('home.stat_tech'), target: 'skills' },
  ];

  return (
    <div
      className={`relative min-h-screen flex items-center overflow-hidden ${
        dark ? 'hero-bg-dark' : 'hero-bg-light'
      }`}
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: dark
            ? 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(9,9,11,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%, black 35%, transparent 100%)',
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-10 pt-28 pb-16 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN (7 cols) — Crisp Editorial Typography */}
          <motion.div
            className="lg:col-span-7 text-left"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Single Clean Availability Line */}
            <div className="mb-6 inline-flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span
                className={`text-xs font-mono font-medium tracking-wide uppercase ${
                  dark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                {isFr
                  ? 'Disponible — Fès, Maroc & Remote'
                  : 'Available — Fez, Morocco & Remote'}
              </span>
            </div>

            {/* Name */}
            <h1
              className={`font-head font-bold text-5xl sm:text-6xl xl:text-[4.25rem] leading-[1.05] tracking-[-0.03em] mb-4 ${
                dark ? 'text-zinc-50' : 'text-zinc-950'
              }`}
            >
              Radouane{' '}
              <span className={dark ? 'text-indigo-400' : 'text-indigo-700'}>
                El-ASRI
              </span>
            </h1>

            {/* Permanent, Clear Positioning Subtitle (Zero typing distraction) */}
            <p
              className={`text-lg sm:text-xl font-medium tracking-tight mb-5 ${
                dark ? 'text-zinc-200' : 'text-zinc-800'
              }`}
            >
              {isFr
                ? 'Ingénieur Logiciel Full-Stack, IA & QA Certifié ISTQB®'
                : 'Full-Stack Software Engineer, AI & ISTQB® Certified QA'}
            </p>

            {/* Concise Value Bio */}
            <p
              className={`max-w-xl text-base leading-relaxed mb-7 ${
                dark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {isFr
                ? "Étudiant ingénieur en génie informatique (UPF) et développeur à l'ENS Fès. Je conçois des systèmes ERP critiques, des applications React/Node.js évolutives et des solutions d'IA testées selon les standards ISTQB®."
                : 'Computer Engineering student (UPF) and software developer at ENS Fez. I engineer institutional ERPs, scalable React/Node.js applications, and production AI solutions backed by ISTQB® QA rigor.'}
            </p>

            {/* Editorial Inline Proof Links (Replaces Badge Soup) */}
            <div
              className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm mb-8 ${
                dark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              <Link
                to="/projects/encg-erp-pfa"
                className={`group inline-flex items-center gap-1 font-medium transition-colors ${
                  dark
                    ? 'text-zinc-200 hover:text-indigo-400'
                    : 'text-zinc-900 hover:text-indigo-700'
                }`}
              >
                <span className="underline underline-offset-4 decoration-zinc-400/60 group-hover:decoration-indigo-500">
                  {isFr ? 'PFA 2026 : ENCG ERP (Fès)' : 'Flagship PFA: ENCG ERP'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <span className="text-zinc-400/50">•</span>

              <a
                href="#hackathons"
                onClick={(e) => scrollTo(e, 'hackathons')}
                className={`group inline-flex items-center gap-1 font-medium transition-colors ${
                  dark
                    ? 'text-zinc-300 hover:text-indigo-400'
                    : 'text-zinc-700 hover:text-indigo-700'
                }`}
              >
                <span>
                  {isFr
                    ? '1er Prix Gemma AI • NASA Space Apps • RallyIA'
                    : '1st Place Gemma AI • NASA Space Apps • RallyIA'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>
            </div>

            {/* Clean Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-9">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className={`btn-magnetic px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                  dark
                    ? 'bg-zinc-50 text-zinc-950 hover:bg-indigo-100'
                    : 'bg-zinc-950 text-white hover:bg-indigo-700 shadow-sm'
                }`}
              >
                <span>{t('home.contact_button')}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  trackEvent('cvOpens');
                  setShowCvPreview(true);
                }}
                className={`btn-magnetic px-6 py-3 rounded-xl font-semibold text-sm border transition-all ${
                  dark
                    ? 'border-zinc-800 bg-zinc-900/70 text-zinc-100 hover:border-zinc-600 hover:bg-zinc-900'
                    : 'border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950 shadow-2xs'
                }`}
              >
                <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>{t('home.resume_button')}</span>
              </button>

              {/* Social Icon Links inline */}
              <div className="flex items-center gap-1.5 ml-1">
                {[
                  {
                    href: 'https://github.com/radouane99',
                    label: 'GitHub',
                    node: <SiGithub className="w-4 h-4" />,
                  },
                  {
                    href: 'https://linkedin.com/in/radouane-elasri',
                    label: 'LinkedIn',
                    node: (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    ),
                  },
                  {
                    href: "https://wa.me/212609365349?text=Bonjour%20Radouane,%20j'ai%20visit%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20avec%20vous.",
                    label: 'WhatsApp',
                    node: <SiWhatsapp className="w-4 h-4" />,
                  },
                ].map(({ href, label, node }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    onClick={() => label === 'WhatsApp' && trackEvent('whatsappClicks')}
                    className={`p-2.5 rounded-xl border transition-colors ${
                      dark
                        ? 'border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-600'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 hover:border-zinc-400'
                    }`}
                  >
                    {node}
                  </a>
                ))}
              </div>
            </div>

            {/* Flat Editorial Metrics Strip (Zero card boxes / Zero neon gradients) */}
            <div
              className={`pt-7 border-t grid grid-cols-2 sm:grid-cols-4 gap-6 ${
                dark ? 'border-zinc-800/80' : 'border-zinc-200'
              }`}
            >
              {stats.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={(e) => scrollTo(e, s.target)}
                  className="text-left group"
                >
                  <div
                    className={`font-head font-bold text-2xl sm:text-3xl tracking-tight transition-colors ${
                      dark
                        ? 'text-zinc-50 group-hover:text-indigo-400'
                        : 'text-zinc-950 group-hover:text-indigo-700'
                    }`}
                  >
                    {s.value}
                  </div>
                  <div
                    className={`text-xs mt-0.5 font-medium ${
                      dark ? 'text-zinc-500' : 'text-zinc-500'
                    }`}
                  >
                    {s.label}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN (5 cols) — Clean Editorial Portrait Card (Zero Stickers / Zero Neon Rings) */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="w-full max-w-[380px]">
              <div
                className={`relative rounded-3xl overflow-hidden border shadow-xl ${
                  dark
                    ? 'bg-zinc-900 border-zinc-800 shadow-black/50'
                    : 'bg-white border-zinc-200 shadow-zinc-900/10'
                }`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={profileImage}
                    alt="Radouane EL-ASRI — Rally IA Future Lab, Merzouga"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* Editorial Grounded Caption Bar */}
                <div
                  className={`px-5 py-4 border-t flex items-center justify-between gap-3 ${
                    dark
                      ? 'bg-zinc-950/95 border-zinc-800'
                      : 'bg-white border-zinc-100'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-semibold flex items-center gap-1.5 ${
                        dark ? 'text-zinc-100' : 'text-zinc-900'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      <span>Rally IA Future Lab — Merzouga</span>
                    </div>
                    <p
                      className={`text-[11px] font-mono mt-0.5 ${
                        dark ? 'text-zinc-500' : 'text-zinc-500'
                      }`}
                    >
                      UPF • ENS Fès • ISTQB® CTFL
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider border ${
                      dark
                        ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300'
                        : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                    }`}
                  >
                    2026
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive CV Preview Modal */}
      <AnimatePresence>
        {showCvPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setShowCvPreview(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-4xl h-[85vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
                dark
                  ? 'bg-zinc-950 border-zinc-800 text-zinc-50'
                  : 'bg-white border-zinc-200 text-zinc-950'
              }`}
            >
              <div
                className={`px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-3 ${
                  dark ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-200 bg-zinc-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-head font-bold text-sm sm:text-base">
                    Radouane EL-ASRI — Curriculum Vitae (PDF)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={resumePDF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      dark
                        ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                        : 'bg-zinc-950 text-white hover:bg-indigo-700'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {isFr ? 'Ouvrir' : 'Open Tab'}
                  </a>
                  <a
                    href={resumePDF}
                    download="Radouane-ELASRI_CV.pdf"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      dark
                        ? 'border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                        : 'border-zinc-300 text-zinc-800 hover:bg-zinc-100'
                    }`}
                  >
                    <Download className="w-3.5 h-3.5" />
                    PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowCvPreview(false)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      dark ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-200 text-zinc-600'
                    }`}
                    aria-label="Close preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-zinc-900/20">
                <iframe
                  src={`${resumePDF}#view=FitH`}
                  title="Radouane EL-ASRI Resume Preview"
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
