import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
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

function AnimatedStatItem({ target, suffix = '', label, dark, onClick }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId;
    const startAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const duration = 1200;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <button ref={ref} type="button" onClick={onClick} className="text-left group">
      <div
        className={`font-head font-bold text-2xl sm:text-3xl tracking-tight tabular-nums transition-colors ${
          dark
            ? 'text-zinc-50 group-hover:text-indigo-400'
            : 'text-zinc-950 group-hover:text-indigo-700'
        }`}
      >
        {count}
        {suffix}
      </div>
      <div className="text-xs mt-0.5 font-medium text-zinc-500">{label}</div>
    </button>
  );
}

export default function Home() {
  const { isDarkMode: dark } = useTheme();
  const { t, i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const [resumePDF, setResumePDF] = useState(defaultResumePDF);
  const [showCvPreview, setShowCvPreview] = useState(false);

  // Apple-style Hero Scroll-Linked Depth & Portrait Parallax
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const portraitImgScale = useTransform(heroScroll, [0, 1], [1.03, 1.12]);
  const portraitImgY = useTransform(heroScroll, [0, 1], ['0%', '8%']);
  const desktopCardY = useTransform(heroScroll, [0, 1], [0, -28]);
  const desktopTextY = useTransform(heroScroll, [0, 1], [0, -14]);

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
    { target: 5, suffix: '+', label: t('home.stat_exp'), targetId: 'about' },
    { target: 10, suffix: '+', label: t('home.stat_projects'), targetId: 'projects' },
    { target: 3, suffix: '', label: t('nav.hackathons', { defaultValue: 'Hackathons' }), targetId: 'hackathons' },
    { target: 18, suffix: '+', label: t('home.stat_tech'), targetId: 'skills' },
  ];

  const socialItems = [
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
  ];

  return (
    <div
      ref={heroRef}
      className={`relative min-h-screen flex items-center overflow-hidden ${
        dark ? 'hero-bg-dark' : 'hero-bg-light'
      }`}
    >
      {/* Subtle architectural hairline grid (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: dark
            ? 'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)'
            : 'linear-gradient(to right, rgba(9,9,11,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(9,9,11,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 35%, black 35%, transparent 100%)',
        }}
      />

      {/* =================================================================
          MOBILE HERO (< lg) — Apple / Editorial Full-Bleed Poster Card
      ================================================================= */}
      <div className="lg:hidden relative z-10 w-full max-w-[460px] mx-auto px-4 pt-20 pb-14">
        {/* Editorial Poster Portrait Card */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[4/5.25] min-h-[460px] max-h-[75vh] rounded-[28px] overflow-hidden bg-[#09090b] shadow-2xl"
        >
          {/* Full-bleed Portrait with subtle Apple-style scroll parallax zoom */}
          <motion.img
            src={profileImage}
            alt="Radouane EL-ASRI — Rally IA Future Lab, Merzouga"
            style={{ scale: portraitImgScale, y: portraitImgY }}
            className="w-full h-full object-cover object-top will-change-transform"
          />

          {/* Smooth Multi-Stop Bottom Scrim melting cleanly into obsidian */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, rgba(9,9,11,0) 0%, rgba(9,9,11,0.02) 46%, rgba(9,9,11,0.52) 68%, rgba(9,9,11,0.90) 86%, #09090b 100%)',
            }}
          />

          {/* Bottom-Left Airy 3-Line Editorial Stack */}
          <div className="absolute inset-x-0 bottom-0 px-6 pb-6 pt-10 text-left">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-300/80 mb-1.5">
              {isFr ? 'INGÉNIEUR LOGICIEL' : 'SOFTWARE ENGINEER'}
            </p>

            <h1 className="font-head font-medium text-[30px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-white mb-2">
              Radouane{' '}
              <span className="whitespace-nowrap">
                El-ASRI<span className="text-indigo-400">.</span>
              </span>
            </h1>

            <p className="text-[13px] sm:text-sm leading-[1.5] text-zinc-300/85 max-w-[28ch]">
              {isFr
                ? 'Full-Stack, systèmes ERP & IA certifiée ISTQB®.'
                : 'Full-Stack, custom ERPs & ISTQB®-certified AI.'}
            </p>
          </div>
        </motion.div>

        {/* Below-Card Mobile Actions & Proof */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-5 space-y-5 px-1"
        >
          {/* Primary & Secondary CTAs */}
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, 'contact')}
              className={`btn-magnetic justify-center px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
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
              className={`btn-magnetic justify-center px-4 py-3 rounded-xl font-semibold text-sm border transition-all ${
                dark
                  ? 'border-zinc-800 bg-zinc-900/80 text-zinc-100 hover:border-zinc-600'
                  : 'border-zinc-300 bg-white text-zinc-900 hover:border-zinc-950'
              }`}
            >
              <FileText className="w-4 h-4 text-indigo-500" />
              <span>{t('home.resume_button')}</span>
            </button>
          </div>

          {/* Availability + Inline Proof + Social Icons */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span
                  className={`text-[11px] font-mono font-medium uppercase tracking-wide ${
                    dark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  {isFr ? 'Disponible — Fès & Remote' : 'Available — Fez & Remote'}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {socialItems.map(({ href, label, node }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    onClick={() => label === 'WhatsApp' && trackEvent('whatsappClicks')}
                    className={`p-2 rounded-lg border transition-colors ${
                      dark
                        ? 'border-zinc-800 text-zinc-400 hover:text-zinc-100'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {node}
                  </a>
                ))}
              </div>
            </div>

            <div
              className={`flex flex-col gap-1.5 text-xs ${
                dark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              <Link
                to="/projects/encg-erp-pfa"
                className={`inline-flex items-center gap-1 font-medium w-fit ${
                  dark ? 'text-zinc-200' : 'text-zinc-900'
                }`}
              >
                <span className="underline underline-offset-4 decoration-zinc-500/50">
                  {isFr ? 'PFA 2026 : ENCG ERP (Fès)' : 'PFA 2026: ENCG ERP (Fez)'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500" />
              </Link>
              <a
                href="#hackathons"
                onClick={(e) => scrollTo(e, 'hackathons')}
                className="inline-flex items-center gap-1 font-medium w-fit"
              >
                <span>Gemma AI (1st) • NASA • RallyIA</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>

          {/* Animated Count-Up Metrics Strip (0 -> Target) */}
          <div
            className={`pt-5 border-t grid grid-cols-2 sm:grid-cols-4 gap-5 ${
              dark ? 'border-zinc-800/80' : 'border-zinc-200'
            }`}
          >
            {stats.map((s) => (
              <AnimatedStatItem
                key={s.label}
                target={s.target}
                suffix={s.suffix}
                label={s.label}
                dark={dark}
                onClick={(e) => scrollTo(e, s.targetId)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* =================================================================
          DESKTOP HERO (>= lg) — Crisp 2-Column Editorial Split
      ================================================================= */}
      <div className="hidden lg:block relative z-10 w-full max-w-6xl mx-auto px-10 py-32">
        <div className="grid grid-cols-12 gap-14 items-center">
          {/* LEFT COLUMN (7 cols) */}
          <motion.div
            style={{ y: desktopTextY }}
            className="col-span-7 text-left will-change-transform"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Availability Status Line */}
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
              className={`font-head font-bold text-6xl xl:text-[4.25rem] leading-[1.05] tracking-[-0.03em] mb-4 ${
                dark ? 'text-zinc-50' : 'text-zinc-950'
              }`}
            >
              Radouane{' '}
              <span className={`whitespace-nowrap ${dark ? 'text-indigo-400' : 'text-indigo-700'}`}>
                El-ASRI
              </span>
            </h1>

            {/* Permanent Positioning Subtitle */}
            <p
              className={`text-xl font-medium tracking-tight mb-5 ${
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
                ? "Étudiant ingénieur en génie informatique (UPF) et développeur à l'ENCG Fès (USMBA). Je conçois des systèmes ERP critiques, des applications React/Node.js évolutives et des solutions d'IA testées selon les standards ISTQB®."
                : 'Computer Engineering student (UPF) and software developer at ENCG Fez (USMBA). I engineer institutional ERPs, scalable React/Node.js applications, and production AI solutions backed by ISTQB® QA rigor.'}
            </p>

            {/* Editorial Inline Proof Links */}
            <div
              className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm mb-8 ${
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

              <div className="flex items-center gap-1.5 ml-1">
                {socialItems.map(({ href, label, node }) => (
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

            {/* Flat Editorial Animated Metrics Strip (Counts smoothly from 0) */}
            <div
              className={`pt-7 border-t grid grid-cols-4 gap-6 ${
                dark ? 'border-zinc-800/80' : 'border-zinc-200'
              }`}
            >
              {stats.map((s) => (
                <AnimatedStatItem
                  key={s.label}
                  target={s.target}
                  suffix={s.suffix}
                  label={s.label}
                  dark={dark}
                  onClick={(e) => scrollTo(e, s.targetId)}
                />
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN (5 cols) — Matching Editorial Portrait Card with Scroll Parallax */}
          <motion.div
            style={{ y: desktopCardY }}
            className="col-span-5 flex justify-end will-change-transform"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          >
            <div className="w-full max-w-[380px]">
              <div
                className={`relative aspect-[4/5] rounded-[28px] overflow-hidden border shadow-2xl ${
                  dark
                    ? 'bg-zinc-900 border-zinc-800 shadow-black/50'
                    : 'bg-zinc-950 border-zinc-200 shadow-zinc-900/15'
                }`}
              >
                <motion.img
                  src={profileImage}
                  alt="Radouane EL-ASRI — Rally IA Future Lab, Merzouga"
                  style={{ scale: portraitImgScale, y: portraitImgY }}
                  className="w-full h-full object-cover object-top will-change-transform"
                />

                {/* Smooth cinematic bottom scrim matching the Mobile Poster aesthetic */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(9,9,11,0) 45%, rgba(9,9,11,0.55) 75%, rgba(9,9,11,0.92) 100%)',
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Rally IA Future Lab — Merzouga</span>
                    </div>
                    <p className="text-[11px] font-mono text-zinc-300/80 mt-0.5">
                      ENCG Fès (USMBA) • UPF • ISTQB®
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold uppercase tracking-wider bg-white/10 border border-white/15 text-zinc-100 backdrop-blur-md">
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
