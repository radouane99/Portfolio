import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Code2,
  Bot,
  ShieldCheck,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import SpotlightCard from '../components/SpotlightCard';
import { trackEvent } from '../services/analyticsService';

export default function ServicesPage() {
  const { isDarkMode: dark } = useTheme();
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const services = [
    {
      icon: Building2,
      tag: isFr ? 'ERP & Digitalisation' : 'Custom ERP Systems',
      title: isFr
        ? 'Systèmes ERP sur Mesure & Gestion Académique / PME'
        : 'Custom ERP & Enterprise Management Platforms',
      desc: isFr
        ? "Conception de plateformes de gestion intégrées pour écoles supérieures, cliniques et PME à Fès et au Maroc (à l'image d'ENCG ERP)."
        : 'End-to-end management systems tailored for higher-education institutions, clinics, and SMEs across Fez and Morocco (such as ENCG ERP).',
      deliverables: isFr
        ? [
            'Portails multi-rôles sécurisés (RBAC & JWT)',
            'Automatisation des documents officiels PDF & exports Excel',
            'Tableaux de bord KPI temps réel & traçabilité (Audit Logs)',
          ]
        : [
            'Multi-role secure portals (RBAC & JWT)',
            'Automated official PDF generation & structured reporting',
            'Real-time KPI dashboards & immutable audit trails',
          ],
      whatsappText: isFr
        ? 'Bonjour Radouane, je souhaite discuter de la création d’un système ERP / gestion sur mesure.'
        : 'Hello Radouane, I would like to discuss building a custom ERP system.',
    },
    {
      icon: Code2,
      tag: 'Full-Stack Web & SaaS',
      title: isFr
        ? 'Développement d’Applications Web React, Node.js & Spring Boot'
        : 'Full-Stack React, Node.js & Spring Boot Web Applications',
      desc: isFr
        ? 'Applications web rapides, responsives et optimisées pour le référencement naturel (SEO) au Maroc et à l’international.'
        : 'Fast, responsive, SEO-ready web applications engineered with clean architecture for Morocco and international markets.',
      deliverables: isFr
        ? [
            'Frontend moderne React 19, TypeScript & Tailwind CSS',
            'APIs robustes Node.js, Spring Boot & PostgreSQL / Supabase',
            'Performance Core Web Vitals & SEO technique Fès / Maroc',
          ]
        : [
            'Modern React 19, TypeScript & Tailwind CSS frontends',
            'Scalable Node.js, Spring Boot & PostgreSQL / Supabase APIs',
            'Core Web Vitals optimization & technical SEO',
          ],
      whatsappText: isFr
        ? 'Bonjour Radouane, j’ai un projet d’application web Full-Stack à vous présenter.'
        : 'Hello Radouane, I have a Full-Stack web application project to discuss.',
    },
    {
      icon: Bot,
      tag: 'IA & Agents LLMs',
      title: isFr
        ? 'Intégration d’Intelligence Artificielle & Modèles Open-Weight'
        : 'AI Integration & Open-Weight LLM Workflows',
      desc: isFr
        ? 'Déploiement d’assistants IA métiers (RAG), automatisations intelligentes et modèles Google Gemma / Gemini (1er Prix Build with Gemma Casablanca).'
        : 'Production AI assistants (RAG), intelligent workflow automation, and Google Gemma / Gemini integration (1st Place Build with Gemma Casablanca).',
      deliverables: isFr
        ? [
            'Chatbots intelligents connectés à vos données métiers',
            'Orchestration Google Gemma / Gemini à faible latence',
            'Extraction & automatisation de processus documentaires',
          ]
        : [
            'Domain-specific AI assistants grounded in your business data',
            'Low-latency Google Gemma & Gemini orchestration',
            'Intelligent document extraction & process automation',
          ],
      whatsappText: isFr
        ? 'Bonjour Radouane, je souhaite intégrer une solution IA / LLM dans notre activité.'
        : 'Hello Radouane, I would like to discuss an AI / LLM integration.',
    },
    {
      icon: ShieldCheck,
      tag: 'Certifié ISTQB® CTFL',
      title: isFr
        ? 'Tests Logiciels, Audit QA & Automatisation Selenium / Python'
        : 'Software QA Audits & Automated Selenium / Python Testing',
      desc: isFr
        ? 'Assurance qualité rigoureuse selon les standards internationaux ISTQB® avec plus de 4 ans d’expérience en automatisation Python & Selenium.'
        : 'Rigorous quality assurance aligned with international ISTQB® standards backed by 4+ years of Python & Selenium automation.',
      deliverables: isFr
        ? [
            'Suites de tests E2E automatisés (Python / Selenium)',
            'Plans de test, cahiers de recette & stratégie QA ISTQB®',
            'Audit de stabilité, sécurité RBAC et performance web',
          ]
        : [
            'Automated end-to-end regression suites (Python / Selenium)',
            'ISTQB® certified test plans & QA strategy',
            'Stability, RBAC security & web performance audits',
          ],
      whatsappText: isFr
        ? 'Bonjour Radouane, je souhaite un audit QA / automatisation de tests certifié ISTQB®.'
        : 'Hello Radouane, I would like to discuss an ISTQB® QA audit or test automation.',
    },
  ];

  const faqs = [
    {
      q: isFr
        ? 'Intervenez-vous uniquement à Fès ou partout au Maroc et en Remote ?'
        : 'Do you work only in Fez or across Morocco and remotely?',
      a: isFr
        ? 'Basé à Fès (région Fès-Meknès), j’accompagne des entreprises, écoles supérieures et startups partout au Maroc (Casablanca, Rabat, Tanger, Marrakech) ainsi qu’à l’international en télétravail.'
        : 'Based in Fez, Morocco, I work with institutions, SMEs, and startups across Morocco (Casablanca, Rabat, Tangier, Marrakech) as well as remote clients internationally.',
    },
    {
      q: isFr
        ? 'Comment se déroule la création d’un ERP ou d’une application web sur mesure ?'
        : 'How does a custom ERP or web application project run from start to finish?',
      a: isFr
        ? 'Chaque projet suit 4 étapes claires : 1) Cadrage métier & modélisation PostgreSQL/RBAC, 2) Développement itératif avec démonstrations régulières, 3) Validation qualité selon les standards ISTQB®, 4) Déploiement sécurisé & formation.'
        : 'Every engagement follows 4 structured phases: 1) Requirements & PostgreSQL/RBAC architecture, 2) Iterative full-stack delivery with regular demos, 3) ISTQB®-aligned QA testing, and 4) Production deployment & handover.',
    },
    {
      q: isFr
        ? 'Êtes-vous disponible pour des opportunités Ingénieur (CDI / Stage PFE) ou Freelance ?'
        : 'Are you available for full-time Engineering roles, internships, or freelance projects?',
      a: isFr
        ? 'Oui — je suis ouvert aux opportunités d’ingénierie logicielle (Full-Stack, IA, QA) ainsi qu’aux missions freelance de conception d’ERP et d’applications web au Maroc et en remote.'
        : 'Yes — I am open to Full-Stack, AI, and QA engineering roles as well as freelance web and custom ERP engineering engagements.',
    },
  ];

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
        dark ? 'bg-[#09090b] text-zinc-50' : 'bg-[#fafafa] text-zinc-950'
      }`}
    >
      <SEOHead
        path="/services"
        title={
          isFr
            ? 'Services Développement Web Full-Stack, Création ERP, IA & QA ISTQB® à Fès, Maroc | Radouane EL-ASRI'
            : 'Full-Stack Web Development, Custom ERP, AI & ISTQB® QA Services in Fez, Morocco | Radouane EL-ASRI'
        }
        description={
          isFr
            ? 'Développeur Full-Stack Freelance & Ingénieur Logiciel à Fès, Maroc : création de systèmes ERP sur mesure, applications React/Node.js/Spring Boot, intégration IA (Google Gemma) et tests automatisés ISTQB®.'
            : 'Full-Stack Software Engineer in Fez, Morocco offering custom ERP development, React/Node.js/Spring Boot web apps, AI/LLM integration, and ISTQB® automated QA testing.'
        }
      />
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        <div className="mb-8">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 text-xs font-mono font-medium transition-colors ${
              dark ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isFr ? 'Retour au Portfolio' : 'Back to Portfolio'}</span>
          </Link>
        </div>

        {/* Clean Editorial Header */}
        <header className="mb-14">
          <div className="section-tag mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>{isFr ? 'Fès • Casablanca • Rabat • Remote' : 'Fez • Morocco • Remote'}</span>
          </div>
          <h1 className="font-head font-bold text-4xl sm:text-5xl tracking-tight mb-4">
            {isFr ? 'Services d’Ingénierie' : 'Engineering'}{' '}
            <span className={dark ? 'text-indigo-400' : 'text-indigo-700'}>
              {isFr ? '& Solutions Sur Mesure' : '& Consulting Services'}
            </span>
          </h1>
          <p
            className={`max-w-2xl text-base leading-relaxed ${
              dark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            {isFr
              ? "J'accompagne les entreprises, établissements supérieurs et startups au Maroc dans la conception de systèmes ERP, d'applications web Full-Stack et de solutions IA fiables, testées selon les normes ISTQB®."
              : 'Partnering with institutions, SMEs, and tech teams across Morocco and remotely to engineer custom ERPs, scalable Full-Stack web apps, and ISTQB®-verified AI systems.'}
          </p>
        </header>

        {/* 4 Focused Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            const waUrl = `https://wa.me/212609365349?text=${encodeURIComponent(srv.whatsappText)}`;
            return (
              <SpotlightCard
                key={idx}
                className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between ${
                  dark
                    ? 'bg-zinc-900/50 border-zinc-800/90 hover:border-indigo-500/45'
                    : 'bg-white border-zinc-200 hover:border-indigo-300 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        dark
                          ? 'bg-zinc-950 border-zinc-800 text-indigo-400'
                          : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border ${
                        dark
                          ? 'bg-zinc-950 border-zinc-800 text-zinc-400'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-600'
                      }`}
                    >
                      {srv.tag}
                    </span>
                  </div>

                  <h2 className="font-head font-bold text-xl leading-snug mb-2.5">{srv.title}</h2>
                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      dark ? 'text-zinc-400' : 'text-zinc-600'
                    }`}
                  >
                    {srv.desc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {srv.deliverables.map((item, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2 text-xs sm:text-sm ${
                          dark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`pt-4 border-t flex items-center justify-between gap-3 ${
                    dark ? 'border-zinc-800' : 'border-zinc-100'
                  }`}
                >
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsappClicks')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <SiWhatsapp className="w-3.5 h-3.5" />
                    <span>{isFr ? 'Discuter sur WhatsApp' : 'Discuss on WhatsApp'}</span>
                  </a>
                  <Link
                    to="/#contact"
                    className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
                      dark
                        ? 'text-zinc-300 hover:text-indigo-400'
                        : 'text-zinc-800 hover:text-indigo-700'
                    }`}
                  >
                    <span>{isFr ? 'Demander un devis' : 'Inquire'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Regional SEO FAQ (Clean Editorial Accordion) */}
        <section className="max-w-3xl">
          <div className="section-tag mb-3">
            {isFr ? 'Questions Fréquentes • Fès & Maroc' : 'FAQ • Fez & Morocco'}
          </div>
          <h2 className="font-head font-bold text-2xl sm:text-3xl tracking-tight mb-6">
            {isFr ? 'Collaborer ensemble' : 'Working Together'}
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className={`group rounded-xl border p-5 transition-colors ${
                  dark
                    ? 'bg-zinc-900/40 border-zinc-800 open:border-indigo-500/40'
                    : 'bg-white border-zinc-200 open:border-indigo-300'
                }`}
              >
                <summary className="font-head font-semibold text-sm sm:text-base cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-indigo-500 font-mono text-lg transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p
                  className={`mt-3 pt-3 border-t text-sm leading-relaxed ${
                    dark
                      ? 'border-zinc-800 text-zinc-400'
                      : 'border-zinc-100 text-zinc-600'
                  }`}
                >
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
