import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, User, ArrowRight, Heart, Code, Coffee, Github, Linkedin, Twitter, Instagram, UserPlus, QrCode, X, Copy, Check } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import logoLight from "../assets/img/1.png";
import logoDark from "../assets/img/2.png";
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import Footer from './Footer';
import { saveContactMessage } from '../services/messagesService';
import { trackEvent } from '../services/analyticsService';
import { showToast } from './ToastViewport';


const Contact = () => {
  const { isDarkMode: drakeMode } = useTheme();
  const { t, i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [selectedTopic, setSelectedTopic] = useState('fullstack_erp');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const inquiryTopics = [
    {
      id: 'career',
      label: isFr ? '💼 Opportunité CDI / Stage Ingénieur' : '💼 Engineering Role / Internship',
      subject: 'Engineering Opportunity / Recruitment Inquiry',
    },
    {
      id: 'fullstack_erp',
      label: isFr ? '🏢 Projet ERP / Web Full-Stack' : '🏢 Custom ERP / Full-Stack Project',
      subject: 'Custom ERP / Full-Stack Development Project',
    },
    {
      id: 'ai_llm',
      label: isFr ? '🤖 Intégration IA & Agents LLMs' : '🤖 AI Integration & LLM Agents',
      subject: 'AI Integration & Custom LLM Solution',
    },
    {
      id: 'qa_istqb',
      label: isFr ? '🛡️ Tests Logiciels & QA (ISTQB®)' : '🛡️ Automated QA & ISTQB® Testing',
      subject: 'QA Automation & ISTQB Software Testing',
    },
  ];

  // Read the key from Vite env (must start with VITE_)
  const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

  // Submit to Supabase + Local Dashboard Inbox AND Web3Forms
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setResult(null);

    const activeTopicObj = inquiryTopics.find((tp) => tp.id === selectedTopic);
    const subjectLine = activeTopicObj ? activeTopicObj.label : 'Portfolio Inquiry';

    // 1. Always save lead in Dashboard Inbox (Supabase Cloud + Local Backup) & track analytics
    await saveContactMessage({
      name: formData.name,
      email: formData.email,
      topic: selectedTopic,
      subject: subjectLine,
      message: formData.message,
    });
    trackEvent('contactSubmits');

    if (!WEB3FORMS_KEY) {
      setResult(t('contact.success'));
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
      return;
    }

    try {
      const form = new FormData(e.target);
      form.append("access_key", WEB3FORMS_KEY);
      if (activeTopicObj) {
        form.append("subject", `[Portfolio] ${activeTopicObj.subject}`);
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form
      });
      const data = await response.json();

      if (data?.success) {
        setResult(t('contact.success'));
        setFormData({ name: '', email: '', message: '' });
      } else {
        // Still show success since lead was safely captured in Dashboard Inbox
        setResult(t('contact.success'));
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (err) {
      // Lead is already stored in Dashboard Inbox
      setResult(t('contact.success'));
      setFormData({ name: '', email: '', message: '' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Generate & Download Digital Business Card (vCard .vcf)
  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:EL-ASRI;Radouane;;;',
      'FN:Radouane EL-ASRI',
      'TITLE:Full-Stack Software Engineer, AI Developer & ISTQB Certified Tester',
      'ORG:ENCG Fès (USMBA) / UPF',
      'TEL;TYPE=CELL,VOICE:+212609365349',
      'EMAIL;TYPE=PREF,INTERNET:radouane.elasri@usmba.ac.ma',
      'URL:https://radouane.elasri.cloud',
      'ADR;TYPE=WORK:;;Fez;Fès-Meknès;;Morocco',
      'NOTE:Full-Stack Engineer (React, Node.js, Spring Boot, Python, Supabase), 3x Hackathon Laureate (NASA Space Apps, Build with Gemma, Rally IA) & ISTQB Certified.',
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Radouane_EL-ASRI.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(isFr ? 'Contact (.vcf) téléchargé' : 'Contact vCard (.vcf) downloaded');
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: t('contact.email_label', { defaultValue: 'Email' }),
      value: "radouane.elasri@usmba.ac.ma",
      link: "mailto:radouane.elasri@usmba.ac.ma"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: t('contact.phone_label', { defaultValue: 'Phone' }),
      value: "+212 609365349",
      link: "tel:+212609365349"
    },
    {
      icon: <SiWhatsapp className="w-5 h-5 text-[#25D366]" />,
      label: "WhatsApp Direct",
      value: "+212 609-365349 (Instant Chat)",
      link: "https://wa.me/212609365349?text=Bonjour%20Radouane,%20j'ai%20visit%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20d'une%20opportunit%C3%A9."
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: t('contact.location_label', { defaultValue: 'Location' }),
      value: t('contact.location_val', { defaultValue: 'Fez, Morocco' }),
      link: "#contact"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      name: "GitHub",
      url: "https://github.com/radouane99",
      color: "hover:text-gray-400"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      name: "LinkedIn",
      url: "https://linkedin.com/in/radouane-elasri",
      color: "hover:text-blue-400"
    },
    {
      icon: <SiWhatsapp className="w-5 h-5 text-[#25D366]" />,
      name: "WhatsApp",
      url: "https://wa.me/212609365349?text=Bonjour%20Radouane,%20j'ai%20visit%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20avec%20vous.",
      color: "hover:text-emerald-400"
    }
  ];

  const quickLinks = [
    { name: t('nav.home'), href: "#home" },
    { name: t('nav.about'), href: "#about" },
    { name: t('nav.skills'), href: "#skills" },
    { name: t('portfolio.title'), href: "#projects" },
    { name: t('nav.contact'), href: "#contact" }
  ];

  return (
    <div className="relative">
      <div id="contact" className={`min-h-screen py-20 px-4 sm:px-6 font-sans antialiased`}
        style={drakeMode ? {
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.1) 0%, transparent 60%), #09090b'
        } : {
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(67,56,202,0.025) 0%, transparent 60%), #fafafa'
        }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="reveal">
              <div className="section-tag mb-6">
                {t('contact.get_in_touch')}
              </div>

              <h2 className={`font-head font-bold text-4xl md:text-5xl mb-6 ${drakeMode ? 'text-white' : 'text-gray-900'}`}>
                {t('contact.work_together')}
              </h2>

              <p className={`max-w-2xl mx-auto text-lg md:text-xl leading-relaxed ${drakeMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('contact.subtitle')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${drakeMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  <MessageCircle className="w-6 h-6 text-cyan-500" />
                  {t('contact.lets_connect')}
                </h3>
                <p className={`text-lg leading-relaxed mb-8 ${drakeMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  {t('contact.interest_opportunities')}
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : undefined}
                    rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`cursor-target group flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 transform hover:-translate-y-1 card-hover ${drakeMode
                      ? 'bg-white/4 border-white/8 card-hover-dark'
                      : 'bg-white border-zinc-200 card-hover-light'
                      }`}
                  >
                    <div className={`p-3 rounded-xl transition-all duration-300 group-hover:scale-110 ${drakeMode
                      ? 'bg-indigo-600/20 text-indigo-500'
                      : 'bg-indigo-600/10 text-indigo-700'
                      }`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className={`text-sm font-semibold ${drakeMode ? 'text-indigo-500' : 'text-indigo-700'}`}>
                        {item.label}
                      </div>
                      <div className={`font-medium ${drakeMode ? 'text-gray-200' : 'text-gray-900'}`}>
                        {item.value}
                      </div>
                    </div>
                    <svg className={`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 ${drakeMode ? 'text-indigo-500' : 'text-indigo-600'}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                ))}
              </div>

              {/* Availability Status */}
              <div className={`p-6 rounded-2xl border ${drakeMode
                ? 'bg-emerald-500/10 border-emerald-500/30'
                : 'bg-emerald-50 border-emerald-200'
                }`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="relative w-3 h-3">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                  </div>
                  <span className={`font-semibold ${drakeMode ? 'text-emerald-400' : 'text-emerald-700'}`}>
                    {t('contact.available_projects')}
                  </span>
                </div>
                <p className={`text-sm mb-4 ${drakeMode ? 'text-emerald-300' : 'text-emerald-600'}`}>
                  {t('contact.currently_accepting')}
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadVCard}
                    className={`cursor-target flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-300 hover:scale-[1.02] ${
                      drakeMode
                        ? 'bg-white/10 hover:bg-white/15 border-emerald-400/30 text-white'
                        : 'bg-white hover:bg-emerald-100/60 border-emerald-300 text-emerald-800 shadow-xs'
                    }`}
                  >
                    <UserPlus className="w-4 h-4 text-emerald-400" />
                    <span>{isFr ? 'Enregistrer Contact (.vcf)' : 'Save Contact (.vcf)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowQrModal(true)}
                    className={`cursor-target inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-300 hover:scale-[1.02] ${
                      drakeMode
                        ? 'bg-indigo-600/20 hover:bg-indigo-600/30 border-indigo-500/40 text-indigo-200'
                        : 'bg-indigo-700 hover:bg-indigo-700 border-violet-600 text-white shadow-xs'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span>{isFr ? 'QR Code Carte Visite' : 'QR Business Card'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`cursor-target p-8 rounded-3xl border-2 transition-all duration-500 card-hover ${drakeMode
              ? 'glass border-indigo-500/30 card-hover-dark'
              : 'bg-white border-zinc-200 card-hover-light'
              }`}>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Smart Inquiry Type Pills */}
                <div className="space-y-2.5">
                  <label className={`block text-xs font-mono font-bold uppercase tracking-wider ${drakeMode ? 'text-indigo-500' : 'text-indigo-700'}`}>
                    {isFr ? 'Sujet de votre demande' : 'What can I help you with?'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {inquiryTopics.map((topic) => {
                      const active = selectedTopic === topic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setSelectedTopic(topic.id)}
                          className={`cursor-target px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left border transition-all duration-200 ${
                            active
                              ? 'bg-indigo-700 hover:bg-indigo-600 text-white border-transparent shadow-md shadow-indigo-500/20'
                              : drakeMode
                                ? 'bg-white/5 border-white/10 text-gray-300 hover:border-indigo-500/50 hover:text-white'
                                : 'bg-zinc-50 border-zinc-200 text-gray-700 hover:border-indigo-500 hover:text-indigo-700'
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name Field */}
                <div className="space-y-2">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${drakeMode ? 'text-indigo-500' : 'text-indigo-700'}`}>
                    <User className="w-4 h-4" />
                    {t('form.full_name')}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={`cursor-target w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:scale-[1.01] ${drakeMode
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-indigo-500'
                      : 'bg-white border-zinc-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:shadow-lg focus:shadow-indigo-500/10'
                      }`}
                    placeholder={t('form.placeholder_name')}
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${drakeMode ? 'text-indigo-500' : 'text-indigo-700'}`}>
                    <Mail className="w-4 h-4" />
                    {t('form.email_address')}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`cursor-target w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:scale-[1.01] ${drakeMode
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-indigo-500'
                      : 'bg-white border-zinc-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:shadow-lg'
                      }`}
                    placeholder={t('form.placeholder_email')}
                  />
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${drakeMode ? 'text-indigo-500' : 'text-indigo-700'}`}>
                    <MessageCircle className="w-4 h-4" />
                    {t('form.your_message')}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className={`cursor-target w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:scale-[1.01] resize-none ${drakeMode
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-indigo-500'
                      : 'bg-white border-zinc-200 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:shadow-lg'
                      }`}
                    placeholder={t('form.placeholder_message')}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-target w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed
                    bg-indigo-700 hover:bg-indigo-600 text-white hover:shadow-2xl hover:shadow-indigo-500/25"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      {t('contact.sending')}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {t('contact.send_message')}
                    </>
                  )}
                </button>

                {/* API result message */}
                {result && (
                  <p className={`text-center mt-2 text-sm ${result.toLowerCase().includes('success') ? 'text-green-400' : 'text-red-400'}`}>
                    {result}
                  </p>
                )}

                {/* Privacy Note */}
                <p className={`text-center text-xs ${drakeMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                  {t('contact.privacy')}
                </p>
              </form>
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center mt-16">
            <p className={`text-lg mb-6 ${drakeMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
              {t('contact.prefer_social')}
            </p>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`cursor-target flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 border ${drakeMode
                    ? 'bg-white/5 text-gray-300 hover:bg-indigo-600/20 hover:text-white border-white/10 hover:border-indigo-500/50'
                    : 'bg-white text-gray-700 hover:bg-indigo-50/70 hover:text-indigo-700 border-zinc-200'
                    }`}
                >
                  {social.icon}
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Digital Business Card & QR Code Modal */}
      {showQrModal && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in"
          onClick={() => setShowQrModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-md rounded-3xl p-6 sm:p-8 border shadow-2xl text-center ${
              drakeMode
                ? 'bg-[#111114] border-indigo-500/35 text-white'
                : 'bg-white border-zinc-200 text-gray-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className={`cursor-target absolute top-4 right-4 p-2 rounded-full transition-colors ${
                drakeMode ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
              }`}
              aria-label="Close QR Modal"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider font-bold bg-indigo-600/15 text-indigo-500 border border-indigo-500/30 mb-3">
              <QrCode className="w-3.5 h-3.5" />
              {isFr ? 'Carte de Visite Numérique' : 'Digital Business Card'}
            </span>

            <h3 className="text-2xl font-bold font-head">Radouane EL-ASRI</h3>
            <p className={`text-xs sm:text-sm mt-1 mb-5 ${drakeMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {isFr
                ? 'Ingénieur Logiciel Full-Stack • Lauréat 3x Hackathons • Certifié ISTQB® (Fès, Maroc)'
                : 'Full-Stack Software Engineer • 3x Hackathon Laureate • ISTQB® Certified (Fez, Morocco)'}
            </p>

            {/* High-Contrast QR Code Frame */}
            <div className="mx-auto w-52 h-52 p-3.5 rounded-2xl bg-white shadow-xl border-2 border-indigo-500/30 flex items-center justify-center mb-5">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=4&color=1e1b4b&bgcolor=ffffff&data=https%3A%2F%2Fradouane.elasri.cloud"
                alt="QR Code — radouane.elasri.cloud"
                className="w-full h-full object-contain rounded-lg"
                loading="lazy"
              />
            </div>

            <p className={`text-xs font-mono mb-5 ${drakeMode ? 'text-indigo-300' : 'text-indigo-700'}`}>
              https://radouane.elasri.cloud
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText('https://radouane.elasri.cloud');
                  setCopiedUrl(true);
                  showToast(isFr ? 'Lien du portfolio copié' : 'Portfolio link copied');
                  setTimeout(() => setCopiedUrl(false), 2000);
                }}
                className={`cursor-target inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                  copiedUrl
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : drakeMode
                      ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-200'
                      : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-gray-800'
                }`}
              >
                {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedUrl ? (isFr ? 'Lien copié !' : 'Copied!') : (isFr ? 'Copier le Lien' : 'Copy Link')}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadVCard}
                className="cursor-target inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-700 hover:bg-indigo-600 text-white hover:opacity-95"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{isFr ? 'Télécharger .vcf' : 'Download .vcf'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Contact;