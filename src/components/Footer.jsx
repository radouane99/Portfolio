import { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Lock,
  Copy,
  Check,
  ArrowUpRight,
  FileText,
  Trophy,
  Award,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import BrandLogo from './BrandLogo';
import defaultResumePDF from '../assets/img/Radouane-ELASRI_CV.pdf';
import { getResumeUrl } from '../services/resumeService';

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
    setTimeout(() => setCopied(false), 2200);
  };

  const socialLinks = [
    {
      icon: <Github className="w-4 h-4" />,
      name: 'GitHub',
      handle: '@radouane99',
      url: 'https://github.com/radouane99',
    },
    {
      icon: <Linkedin className="w-4 h-4" />,
      name: 'LinkedIn',
      handle: 'in/radouane-elasri',
      url: 'https://linkedin.com/in/radouane-elasri',
    },
    {
      icon: (
        <svg className="w-4 h-4 fill-current text-emerald-400" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.625.846 5.059 2.284 7.033l-1.494 5.455 5.612-1.472c1.907 1.258 4.19 1.984 6.598 1.984 6.627 0 12-5.373 12-12s-5.373-12-12-12z" />
        </svg>
      ),
      name: 'WhatsApp',
      handle: '+212 609-365349',
      url: "https://wa.me/212609365349?text=Bonjour%20Radouane,%20j'ai%20visit%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20avec%20vous.",
    },
    {
      icon: <Mail className="w-4 h-4" />,
      name: 'Email',
      handle: 'radouane.elasri',
      url: 'mailto:radouane.elasri@usmba.ac.ma',
    },
  ];

  const quickLinks = [
    { name: t('nav.home'), href: '/#home' },
    { name: t('nav.about'), href: '/#about' },
    { name: t('nav.skills'), href: '/#skills' },
    { name: t('nav.projects', { defaultValue: 'Projects' }), href: '/#projects' },
    { name: t('nav.hackathons', { defaultValue: 'Hackathons' }), href: '/#hackathons' },
    { name: t('nav.certificates', { defaultValue: 'Certificates' }), href: '/certificates' },
    { name: t('nav.contact'), href: '/#contact' },
  ];

  const highlights = [
    {
      badge: '🚀 NASA 2026',
      title: 'Space Apps Challenge',
      sub: 'Galactic Problem Solver',
      href: '/#hackathons',
    },
    {
      badge: '🏆 1st Place',
      title: 'Build with Gemma AI',
      sub: 'Technopark Casablanca',
      href: '/#hackathons',
    },
    {
      badge: '🇲🇦 Merzouga',
      title: 'Rally IA Future Lab',
      sub: 'AI Made in Morocco',
      href: '/#hackathons',
    },
    {
      badge: '🛡️ Certified',
      title: 'ISTQB® Foundation',
      sub: 'GASQ Software Testing',
      href: '/certificates',
    },
  ];

  const stackPills = ['React 19', 'TypeScript', 'Node.js', 'Supabase', 'Google Gemma AI', 'ISTQB® QA'];

  return (
    <footer
      className={`relative overflow-hidden font-sans antialiased border-t ${
        dark
          ? 'bg-[#06060c] border-white/10 text-white'
          : 'bg-[#f4f1ff] border-violet-200/80 text-gray-900'
      }`}
    >
      {/* Top Glowing Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-60" />

      {/* Ambient Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px] ${
            dark ? 'bg-violet-600/12' : 'bg-violet-400/15'
          }`}
        />
        <div
          className={`absolute -bottom-32 right-1/4 w-[450px] h-[450px] rounded-full blur-[140px] ${
            dark ? 'bg-pink-600/10' : 'bg-pink-400/12'
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">
        {/* Top Executive CTA Banner Dock */}
        <div
          className={`mb-14 p-6 sm:p-8 rounded-3xl border backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-6 ${
            dark
              ? 'bg-gradient-to-r from-violet-950/40 via-[#0d0d1a]/90 to-pink-950/30 border-violet-500/25 shadow-2xl shadow-violet-500/10'
              : 'bg-gradient-to-r from-white via-violet-50/80 to-pink-50/60 border-violet-200 shadow-xl shadow-violet-500/5'
          }`}
        >
          <div className="text-center lg:text-left space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              {isFr
                ? 'Disponible pour stages PFE, Freelance & Opportunités CDI'
                : 'Open for Engineering Roles, Freelance & Collaborations'}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-head">
              {isFr ? (
                <>
                  Construisons votre prochain{' '}
                  <span className="grad-text">projet digital</span>
                </>
              ) : (
                <>
                  Ready to build something{' '}
                  <span className="grad-text">extraordinary?</span>
                </>
              )}
            </h3>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="/#contact"
              className="cursor-target inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-purple-500 to-pink-500 hover:shadow-xl hover:shadow-violet-500/25 transition-all duration-300 hover:scale-105"
            >
              <Mail className="w-4 h-4" />
              {t('nav.explore', { defaultValue: 'Contact Me' })}
            </a>
            <a
              href={resumePDF}
              target="_blank"
              rel="noopener noreferrer"
              className={`cursor-target inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold border transition-all duration-300 hover:scale-105 ${
                dark
                  ? 'bg-white/5 border-white/15 text-gray-200 hover:border-violet-400 hover:text-white'
                  : 'bg-white border-violet-200 text-violet-700 hover:bg-violet-50 shadow-sm'
              }`}
            >
              <FileText className="w-4 h-4 text-violet-400" />
              {t('home.resume_button', { defaultValue: 'My Resume' })}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Main 12-Column Footer Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-violet-500/15">
          {/* Column 1: Brand Identity, Stack & Socials (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <a href="/#home" className="cursor-target inline-block">
              <BrandLogo size="lg" showSubtitle={true} />
            </a>

            <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('footer.about_desc')}
            </p>

            {/* Core Stack Signature Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {stackPills.map((tech) => (
                <span
                  key={tech}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                    dark
                      ? 'bg-white/[0.03] border-white/10 text-violet-300'
                      : 'bg-white border-violet-200/80 text-violet-700 shadow-2xs'
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Social Dock */}
            <div className="flex items-center gap-2.5 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.name}
                  title={`${social.name} (${social.handle})`}
                  className={`cursor-target group flex items-center gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all duration-300 hover:-translate-y-1 ${
                    dark
                      ? 'bg-white/[0.04] border-white/10 text-gray-300 hover:bg-violet-500/20 hover:text-white hover:border-violet-400/50'
                      : 'bg-white border-violet-200/90 text-gray-700 hover:bg-violet-600 hover:text-white hover:border-violet-600 shadow-sm'
                  }`}
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4
              className={`text-xs font-mono font-bold uppercase tracking-widest ${
                dark ? 'text-violet-400' : 'text-violet-700'
              }`}
            >
              {t('footer.links_title')}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`cursor-target group inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:translate-x-1 ${
                      dark
                        ? 'text-gray-400 hover:text-white'
                        : 'text-gray-600 hover:text-violet-700'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500/60 group-hover:bg-pink-500 group-hover:scale-125 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Hackathons & Credentials Highlights (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className={`text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-1.5 ${
                dark ? 'text-violet-400' : 'text-violet-700'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              {isFr ? 'Distinctions & Prix' : 'Awards & Credentials'}
            </h4>
            <div className="space-y-2.5">
              {highlights.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className={`cursor-target group block p-2.5 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 ${
                    dark
                      ? 'bg-white/[0.03] border-white/8 hover:border-violet-500/40 hover:bg-white/[0.06]'
                      : 'bg-white/90 border-violet-100 hover:border-violet-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{item.title}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold ${
                        dark
                          ? 'bg-violet-500/15 text-violet-300'
                          : 'bg-violet-100 text-violet-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className={`text-[11px] mt-0.5 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {item.sub}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Direct Contact Card with Copy Email (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4
              className={`text-xs font-mono font-bold uppercase tracking-widest ${
                dark ? 'text-violet-400' : 'text-violet-700'
              }`}
            >
              {t('footer.talk_title')}
            </h4>

            <div
              className={`p-4 rounded-2xl border space-y-3.5 ${
                dark
                  ? 'bg-white/[0.03] border-white/10'
                  : 'bg-white border-violet-200/80 shadow-sm'
              }`}
            >
              {/* Email with Copy Action */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-semibold uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`cursor-target inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all ${
                      copied
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : dark
                          ? 'bg-violet-500/15 text-violet-300 hover:bg-violet-500/30'
                          : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" />
                        {isFr ? 'Copié' : 'Copied'}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        {isFr ? 'Copier' : 'Copy'}
                      </>
                    )}
                  </button>
                </div>
                <a
                  href="mailto:radouane.elasri@usmba.ac.ma"
                  className={`block text-xs font-mono font-semibold truncate transition-colors ${
                    dark ? 'text-gray-200 hover:text-violet-300' : 'text-gray-800 hover:text-violet-700'
                  }`}
                  title="radouane.elasri@usmba.ac.ma"
                >
                  radouane.elasri@usmba.ac.ma
                </a>
              </div>

              <div className={`h-px w-full ${dark ? 'bg-white/8' : 'bg-violet-100'}`} />

              {/* Phone */}
              <a
                href="tel:+212609365349"
                className="cursor-target flex items-center gap-3 group"
              >
                <div
                  className={`p-2 rounded-xl transition-colors ${
                    dark
                      ? 'bg-violet-500/15 text-violet-300 group-hover:bg-violet-500 group-hover:text-white'
                      : 'bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white'
                  }`}
                >
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className={`block text-[10px] uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {isFr ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}
                  </span>
                  <span className="text-xs font-mono font-bold">+212 609-365349</span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-xl ${
                    dark ? 'bg-pink-500/15 text-pink-300' : 'bg-pink-50 text-pink-600'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className={`block text-[10px] uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {isFr ? 'Localisation' : 'Base'}
                  </span>
                  <span className="text-xs font-semibold">{t('footer.location')} 🇲🇦</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, System Status & Admin Portal Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <p className={`font-medium ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              {t('footer.copyright', { year: new Date().getFullYear() })}
            </p>
            <span className="hidden sm:inline text-gray-500">•</span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono ${
                dark
                  ? 'bg-white/[0.03] border border-white/10 text-gray-400'
                  : 'bg-white border border-violet-200/80 text-gray-600'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              React 19 • Tailwind v4 • Supabase
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`text-[11px] uppercase tracking-wider font-bold ${
                dark ? 'text-gray-400' : 'text-gray-500'
              }`}
            >
              Engineered by <span className="grad-text">Radouane EL-ASRI</span>
            </span>
            <Link
              to="/dashboard"
              title="Admin Dashboard"
              aria-label="Admin Dashboard"
              className={`cursor-target inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-mono transition-all ${
                dark
                  ? 'bg-white/[0.03] border-white/10 text-gray-400 hover:text-violet-300 hover:border-violet-500/40'
                  : 'bg-white border-violet-200 text-gray-500 hover:text-violet-700 hover:border-violet-300 shadow-2xs'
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
