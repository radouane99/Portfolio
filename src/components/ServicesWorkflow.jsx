import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Bot,
  ShieldCheck,
  Workflow,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Layers,
  Cpu,
  Rocket,
  Calculator,
  Clock,
} from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import SpotlightCard from './SpotlightCard';
import { trackEvent } from '../services/analyticsService';

export default function ServicesWorkflow() {
  const { isDarkMode: dark } = useTheme();
  const { t, i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [selectedSolution, setSelectedSolution] = useState('erp');
  const [selectedScope, setSelectedScope] = useState('complete');

  const solutionOptions = [
    {
      id: 'erp',
      label: isFr ? '🏛️ Système ERP & Scolarité / Gestion' : '🏛️ Custom ERP & Academic/Enterprise System',
      stack: 'React 19 • TypeScript • Node.js / Spring Boot • PostgreSQL • RBAC JWT • Générateur PDF',
      deliverable: isFr
        ? 'Portails multi-acteurs (Admin, Scolarité, Utilisateurs), moteur de calcul & génération de documents officiels PDF.'
        : 'Multi-role portals (Admin, Staff, Users), automated business rules engine & official PDF document generator.',
    },
    {
      id: 'saas',
      label: isFr ? '💻 Application Web Full-Stack / SaaS' : '💻 Full-Stack Web App / SaaS Platform',
      stack: 'React 19 / Next.js • TypeScript • Tailwind CSS • Supabase / Node.js • PostgreSQL',
      deliverable: isFr
        ? 'Plateforme web responsive haute performance, authentification OAuth/JWT, Dashboard temps réel & SEO.'
        : 'High-performance responsive web application, OAuth/JWT authentication, real-time Dashboard & technical SEO.',
    },
    {
      id: 'ai',
      label: isFr ? '🤖 Intégration IA & Agents LLMs (Gemma / RAG)' : '🤖 AI Integration & Custom LLM Agents',
      stack: 'Google Gemma / Gemini • Python • FastAPI / Edge Functions • Vector DB RAG',
      deliverable: isFr
        ? 'Assistant IA conversationnel connecté à vos données métiers, automatisation intelligente & zéro hallucination.'
        : 'Domain-specific conversational AI assistant connected to your business data with intelligent workflow automation.',
    },
    {
      id: 'qa',
      label: isFr ? '🛡️ Audit QA & Tests Automatisés (ISTQB®)' : '🛡️ Automated QA & ISTQB® Software Testing',
      stack: 'Normes ISTQB® CTFL • Python • Selenium WebDriver • CI/CD GitHub Actions',
      deliverable: isFr
        ? 'Suite de tests E2E automatisés, cahier de recette certifié ISTQB®, détection de régressions & rapport qualité.'
        : 'Automated end-to-end Selenium test suite, ISTQB® certified test plan, regression hunting & QA audit report.',
    },
  ];

  const scopeOptions = [
    {
      id: 'mvp',
      label: isFr ? '⚡ MVP / Prototype Rapide' : '⚡ Rapid MVP / Prototype',
      duration: isFr ? '2 à 4 Semaines' : '2 to 4 Weeks',
      focus: isFr ? 'Validation rapide du cœur métier & mise en ligne initiale' : 'Core feature validation & rapid production launch',
    },
    {
      id: 'complete',
      label: isFr ? '🏢 Système Complet Multi-Rôles (RBAC)' : '🏢 Full Production Multi-Role System',
      duration: isFr ? '1 à 3 Mois' : '1 to 3 Months',
      focus: isFr ? 'Architecture complète, sécurité RBAC, tableaux de bord KPI & tests QA ISTQB®' : 'Complete architecture, RBAC security, KPI dashboards & ISTQB® QA testing',
    },
    {
      id: 'consulting',
      label: isFr ? '👨‍💻 Renfort Ingénierie / Stage PFE / CDI' : '👨‍💻 Engineering Role / Consulting / Internship',
      duration: isFr ? 'Disponibilité Immédiate (Fès / Maroc / Remote)' : 'Immediate Availability (Fez / Morocco / Remote)',
      focus: isFr ? 'Intégration au sein de votre équipe technique en présentiel ou télétravail' : 'Seamless integration into your engineering team on-site or remotely',
    },
  ];

  const activeSolution = solutionOptions.find((s) => s.id === selectedSolution) || solutionOptions[0];
  const activeScope = scopeOptions.find((s) => s.id === selectedScope) || scopeOptions[1];

  const whatsappSpecUrl = `https://wa.me/212609365349?text=${encodeURIComponent(
    isFr
      ? `Bonjour Radouane, j'ai configuré un besoin sur votre portfolio :\n• Solution : ${activeSolution.label}\n• Envergure : ${activeScope.label} (${activeScope.duration})\n• Stack : ${activeSolution.stack}\nJe souhaite en discuter avec vous.`
      : `Hello Radouane, I configured a project inquiry on your portfolio:\n• Solution: ${activeSolution.label}\n• Scope: ${activeScope.label} (${activeScope.duration})\n• Stack: ${activeSolution.stack}\nI would love to discuss this with you.`
  )}`;

  const services = [
    {
      icon: Code2,
      badge: isFr ? 'Web & SaaS' : 'Web & SaaS',
      title: isFr ? 'Développement Full-Stack & SaaS' : 'Full-Stack Web & SaaS Development',
      desc: isFr
        ? "Conception d'applications web modernes, rapides et évolutives de bout en bout avec une architecture propre et sécurisée."
        : 'End-to-end engineering of fast, scalable web applications and SaaS platforms with clean architecture and responsive UI.',
      deliverables: isFr
        ? ['Applications React 19 / Next.js & TypeScript', 'APIs RESTful Node.js, Spring Boot & Supabase', 'Tableaux de bord Admin & Temps réel']
        : ['React 19 / Next.js & TypeScript Web Apps', 'Node.js, Spring Boot & Supabase APIs', 'Real-time Admin Dashboards & Portals'],
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      icon: Bot,
      badge: isFr ? 'IA & LLMs' : 'AI & LLMs',
      title: isFr ? 'Intégration IA & Agents Intelligents' : 'AI Integration & Custom LLM Agents',
      desc: isFr
        ? "Déploiement de solutions d'IA générative, chatbots intelligents (RAG) et modèles open-weight (Google Gemma, Gemini)."
        : 'Integrating generative AI workflows, RAG assistants, and lightweight open-weight models (Google Gemma, Gemini) into production apps.',
      deliverables: isFr
        ? ['Assistants IA sur mesure & RAG', 'Fine-tuning & intégration Google Gemma / Gemini', 'Automatisation intelligente par IA']
        : ['Custom AI Assistants & RAG Pipelines', 'Google Gemma & Gemini API Integration', 'AI-Driven Content & Decision Workflows'],
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: ShieldCheck,
      badge: 'ISTQB® Certified',
      title: isFr ? 'Tests Logiciels & Automatisation QA' : 'Automated QA & ISTQB® Software Testing',
      desc: isFr
        ? 'Assurance qualité rigoureuse selon les standards internationaux ISTQB® avec scripts de tests E2E automatisés.'
        : 'Rigorous quality assurance following international ISTQB® standards with automated end-to-end regression testing suites.',
      deliverables: isFr
        ? ['Tests E2E automatisés (Python & Selenium)', 'Plans de test & Stratégie QA certifiée ISTQB®', 'Détection de bugs & Optimisation performance']
        : ['Automated E2E Testing (Python & Selenium)', 'ISTQB® Certified Test Plans & QA Strategy', 'Bug Hunting, Security & Performance Audits'],
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      icon: Workflow,
      badge: isFr ? 'Automatisation' : 'Automation',
      title: isFr ? 'Automatisation des Processus & Scripts' : 'Workflow & Business Process Automation',
      desc: isFr
        ? "Réduction des tâches manuelles et des erreurs humaines grâce à des scripts Python/JS performants et l'intégration d'outils."
        : 'Eliminating repetitive manual tasks and human errors through custom Python/JS automation scripts and data pipelines.',
      deliverables: isFr
        ? ['Bots d’automatisation web & extraction de données', 'Digitalisation des flux académiques & métiers', 'Intégration Base de données & Reporting SQL']
        : ['Custom Web Automation & Data Extraction Bots', 'Digitalization of Academic & Business Workflows', 'Automated Reporting & SQL Synchronization'],
      gradient: 'from-amber-500 to-orange-500',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      icon: Layers,
      title: isFr ? 'Architecture & UI/UX' : 'Architecture & UI/UX',
      desc: isFr
        ? 'Modélisation UML/SQL, design Figma centré utilisateur et choix de la stack optimale.'
        : 'Database modeling (SQL/UML), user-centric Figma prototyping, and system architecture design.',
    },
    {
      step: '02',
      icon: Cpu,
      title: isFr ? 'Développement Full-Stack & IA' : 'Full-Stack & AI Engineering',
      desc: isFr
        ? 'Code propre et modulaire (React, Node.js, Spring Boot, Python) avec intégration IA et sécurité RLS.'
        : 'Clean, modular code (React, Node.js, Spring Boot, Python) with AI integration and RLS security.',
    },
    {
      step: '03',
      icon: ShieldCheck,
      title: isFr ? 'Tests QA Certifiés ISTQB®' : 'ISTQB® QA & E2E Testing',
      desc: isFr
        ? 'Validation fonctionnelle, tests automatisés Selenium et vérification de la résilience.'
        : 'Automated Selenium regression tests, edge-case validation, and performance benchmarking.',
    },
    {
      step: '04',
      icon: Rocket,
      title: isFr ? 'Déploiement & Suivi Continu' : 'CI/CD & Cloud Delivery',
      desc: isFr
        ? 'Mise en production rapide (Docker, GitHub Actions, Cloud), optimisation SEO et monitoring.'
        : 'Zero-downtime deployment (Docker, GitHub Actions, Cloud) with SEO optimization and monitoring.',
    },
  ];

  return (
    <div
      className={`py-24 px-4 sm:px-6 relative overflow-hidden ${
        dark ? 'bg-[#08080f]' : 'bg-[#f8f7ff]'
      }`}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <div className="section-tag mb-4 inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            {isFr ? 'Solutions & Expertise' : 'Value Proposition'}
          </div>
          <h2
            className={`font-head font-bold text-4xl md:text-6xl mb-5 leading-tight ${
              dark ? 'text-white' : 'text-gray-900'
            }`}
          >
            {isFr ? 'Ce que je peux' : 'What I Can'}{' '}
            <span className="grad-text">{isFr ? 'bâtir pour vous' : 'Build For You'}</span>
          </h2>
          <p
            className={`max-w-2xl mx-auto text-base md:text-lg ${
              dark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            {isFr
              ? "De l'idée initiale jusqu'à la mise en production, je combine développement Full-Stack, Intelligence Artificielle et Assurance Qualité certifiée."
              : 'From initial architecture to production deployment, combining Full-Stack development, Artificial Intelligence, and certified Quality Assurance.'}
          </p>
        </div>

        {/* 4 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <SpotlightCard
                  maxTilt={3}
                  className={`cursor-target rounded-3xl p-7 border h-full flex flex-col ${
                    dark
                      ? 'bg-white/[0.04] border-white/10 hover:border-violet-500/40'
                      : 'bg-white border-violet-100 hover:border-violet-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div
                      className={`p-3.5 rounded-2xl bg-gradient-to-br ${srv.gradient} text-white shadow-lg`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono font-bold border ${
                        dark
                          ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                          : 'bg-violet-50 text-violet-700 border-violet-200'
                      }`}
                    >
                      {srv.badge}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-bold font-head mb-2.5 ${
                      dark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {srv.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      dark ? 'text-gray-300' : 'text-gray-600'
                    }`}
                  >
                    {srv.desc}
                  </p>

                  <div
                    className={`mt-auto pt-5 border-t space-y-2.5 ${
                      dark ? 'border-white/10' : 'border-violet-100'
                    }`}
                  >
                    {srv.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className={dark ? 'text-gray-200' : 'text-gray-700'}>{item}</span>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive 4-Step Engineering Workflow */}
        <div className="reveal">
          <div className="text-center mb-12">
            <span
              className={`text-xs font-mono font-bold uppercase tracking-widest ${
                dark ? 'text-violet-400' : 'text-violet-600'
              }`}
            >
              {isFr ? 'Méthodologie de Travail' : 'Engineering Methodology'}
            </span>
            <h3
              className={`text-2xl sm:text-3xl font-bold font-head mt-1 ${
                dark ? 'text-white' : 'text-gray-900'
              }`}
            >
              {isFr ? 'Comment je transforme une idée en produit' : 'How I Engineer & Ship Products'}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {workflowSteps.map((w, idx) => {
              const Icon = w.icon;
              return (
                <SpotlightCard
                  key={w.step}
                  maxTilt={4}
                  className={`cursor-target relative rounded-2xl p-6 border ${
                    dark
                      ? 'bg-white/[0.03] border-white/10 hover:border-violet-500/40'
                      : 'bg-white border-violet-100 hover:border-violet-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black font-mono grad-text">{w.step}</span>
                    <div
                      className={`p-2.5 rounded-xl ${
                        dark
                          ? 'bg-violet-500/15 text-violet-300'
                          : 'bg-violet-50 text-violet-600'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h4
                    className={`font-bold font-head text-base mb-2 ${
                      dark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {w.title}
                  </h4>
                  <p className={`text-xs leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {w.desc}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>

        {/* Interactive Project & Architecture Configurator (Devis Express) */}
        <div className="mt-20 reveal">
          <SpotlightCard
            maxTilt={2}
            className={`rounded-3xl p-6 sm:p-9 border ${
              dark
                ? 'bg-gradient-to-br from-violet-950/35 via-[#0d0d1a] to-pink-950/25 border-violet-500/35'
                : 'bg-gradient-to-br from-violet-50 via-white to-pink-50/60 border-violet-200 shadow-lg'
            }`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider font-bold bg-violet-500/15 text-violet-400 border border-violet-500/30 mb-2">
                  <Calculator className="w-3.5 h-3.5" />
                  {isFr ? 'Configurateur Interactif de Projet' : 'Interactive Project Configurator'}
                </span>
                <h3 className={`text-2xl sm:text-3xl font-bold font-head ${dark ? 'text-white' : 'text-gray-900'}`}>
                  {isFr
                    ? 'Simulez l’Architecture & le Planning de Votre Projet'
                    : 'Configure Your Project Architecture & Timeline'}
                </h3>
              </div>
              <span
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border self-start lg:self-auto ${
                  dark
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {isFr ? 'Estimation Instantanée • Fès & Maroc' : 'Instant Technical Blueprint'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
              {/* Left 7 Cols: Step 1 & Step 2 Selectors */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <label
                    className={`block text-xs font-mono font-bold uppercase tracking-wider mb-3 ${
                      dark ? 'text-violet-300' : 'text-violet-700'
                    }`}
                  >
                    {isFr ? '1. Choisissez le type de solution' : '1. Select Solution Type'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {solutionOptions.map((opt) => {
                      const active = opt.id === selectedSolution;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedSolution(opt.id)}
                          className={`cursor-target p-3.5 rounded-2xl text-left text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                            active
                              ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white border-transparent shadow-lg shadow-violet-500/20 scale-[1.01]'
                              : dark
                                ? 'bg-white/5 text-gray-300 border-white/10 hover:border-violet-400/40 hover:text-white'
                                : 'bg-white text-gray-800 border-violet-200 hover:border-violet-400 shadow-2xs'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    className={`block text-xs font-mono font-bold uppercase tracking-wider mb-3 ${
                      dark ? 'text-violet-300' : 'text-violet-700'
                    }`}
                  >
                    {isFr ? '2. Envergure & Mode de Collaboration' : '2. Project Scope & Engagement'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {scopeOptions.map((sc) => {
                      const active = sc.id === selectedScope;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setSelectedScope(sc.id)}
                          className={`cursor-target p-3.5 rounded-2xl text-left transition-all duration-200 border ${
                            active
                              ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white border-transparent shadow-lg shadow-violet-500/20 scale-[1.01]'
                              : dark
                                ? 'bg-white/5 text-gray-300 border-white/10 hover:border-violet-400/40 hover:text-white'
                                : 'bg-white text-gray-800 border-violet-200 hover:border-violet-400 shadow-2xs'
                          }`}
                        >
                          <div className="text-xs font-bold">{sc.label}</div>
                          <div
                            className={`text-[11px] font-mono mt-1 ${
                              active ? 'text-violet-100' : dark ? 'text-violet-400' : 'text-violet-600'
                            }`}
                          >
                            {sc.duration}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Live Blueprint Output Card */}
              <div
                className={`lg:col-span-5 rounded-2xl p-6 border flex flex-col justify-between ${
                  dark ? 'bg-black/35 border-white/10' : 'bg-white border-violet-200 shadow-sm'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b pb-3 border-violet-500/20">
                    <span className="text-xs font-mono uppercase tracking-wider text-violet-400 font-bold">
                      {isFr ? 'Architecture Recommandée' : 'Recommended Blueprint'}
                    </span>
                    <span className="text-xs font-bold text-emerald-400 font-mono">
                      {activeScope.duration}
                    </span>
                  </div>

                  <div>
                    <div className={`text-xs font-semibold mb-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {isFr ? 'Stack Technique Cible :' : 'Target Tech Stack:'}
                    </div>
                    <div
                      className={`text-xs sm:text-sm font-mono font-semibold p-3 rounded-xl border ${
                        dark
                          ? 'bg-violet-500/10 border-violet-500/25 text-violet-200'
                          : 'bg-violet-50 border-violet-200 text-violet-900'
                      }`}
                    >
                      {activeSolution.stack}
                    </div>
                  </div>

                  <div>
                    <div className={`text-xs font-semibold mb-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {isFr ? 'Livrables & Garantie Qualité :' : 'Deliverables & QA Guarantee:'}
                    </div>
                    <p className={`text-xs sm:text-sm leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {activeSolution.deliverable}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-violet-500/20 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={whatsappSpecUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsappClicks')}
                    className="cursor-target flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-[#25D366]/20 hover:opacity-95 transition-all"
                  >
                    <SiWhatsapp className="w-4 h-4" />
                    <span>{isFr ? 'Envoyer sur WhatsApp' : 'Send via WhatsApp'}</span>
                  </a>
                  <a
                    href="#contact"
                    className={`cursor-target inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                      dark
                        ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white'
                        : 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-800'
                    }`}
                  >
                    <span>{isFr ? 'Formulaire' : 'Contact Form'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Semantic SEO FAQ & Regional Expertise Block (Fès & Maroc) */}
        <div className="mt-20 max-w-4xl mx-auto reveal">
          <div className="text-center mb-10">
            <span
              className={`text-xs font-mono font-bold uppercase tracking-widest ${
                dark ? 'text-violet-400' : 'text-violet-600'
              }`}
            >
              {isFr ? 'Questions Fréquentes • Fès & Maroc' : 'FAQ • Software Engineering in Fez & Morocco'}
            </span>
            <h3
              className={`text-2xl sm:text-3xl font-bold font-head mt-1 ${
                dark ? 'text-white' : 'text-gray-900'
              }`}
            >
              {isFr
                ? 'Expertise en Développement Web, ERP & IA au Maroc'
                : 'Full-Stack, ERP & AI Development Expertise'}
            </h3>
          </div>

          <div className="space-y-3.5">
            {[
              {
                q: isFr
                  ? 'Quels types de systèmes ERP et applications web développez-vous à Fès et au Maroc ?'
                  : 'What types of ERP systems and web applications do you build in Fez and Morocco?',
                a: isFr
                  ? "Basé à Fès (Maroc), je conçois et développe des systèmes ERP sur mesure (comme ENCG ERP pour la digitalisation totale administrative et de la scolarité de l'ENCG Fès), des plateformes SaaS Full-Stack (React 19, TypeScript, Node.js, Spring Boot, PostgreSQL, Supabase) et des portails métiers sécurisés (RBAC) pour les institutions et entreprises à Fès, Casablanca, Rabat et à l'international."
                  : 'Based in Fez, Morocco, I architect and build custom ERP platforms (such as ENCG ERP for the full administrative and academic digitalization of ENCG Fez), scalable SaaS web apps (React 19, TypeScript, Node.js, Spring Boot, PostgreSQL, Supabase), and secure role-based enterprise portals across Morocco and remotely.',
              },
              {
                q: isFr
                  ? 'Pourquoi choisir un développeur Full-Stack certifié ISTQB® avec une expertise IA ?'
                  : 'Why work with an ISTQB® Certified Full-Stack & AI Engineer?',
                a: isFr
                  ? "La combinaison du développement Full-Stack, de l'Intelligence Artificielle (1er Prix au Build with Gemma Hackathon Casablanca, Rally IA Merzouga, NASA Space Apps) et de la certification internationale ISTQB® (tests automatisés Python/Selenium) garantit des applications modernes, intelligentes et livrées sans bugs critiques."
                  : 'Combining Full-Stack engineering, award-winning AI integration (1st Place Build with Gemma Hackathon Casablanca, Rally IA Merzouga, NASA Space Apps), and international ISTQB® QA certification (automated Python/Selenium testing) ensures intelligent products shipped with zero critical defects.',
              },
              {
                q: isFr
                  ? 'Êtes-vous disponible pour des projets Freelance, stages PFE ou opportunités Ingénieur au Maroc ?'
                  : 'Are you available for Freelance projects, internships, or Software Engineering roles in Morocco?',
                a: isFr
                  ? "Oui, je suis disponible à Fès et en télétravail partout au Maroc (Casablanca, Rabat, Tanger...) et à l'étranger pour des missions de développement Full-Stack, conception d'ERP, intégration IA ou opportunités d'ingénierie logicielle."
                  : 'Yes, I am available in Fez and remotely across Morocco (Casablanca, Rabat, Tangier) and internationally for Full-Stack development, custom ERP engineering, AI integration, and software engineering opportunities.',
              },
            ].map((faq, i) => (
              <details
                key={i}
                className={`cursor-target group rounded-2xl border p-5 transition-all duration-300 ${
                  dark
                    ? 'bg-white/[0.03] border-white/10 open:border-violet-500/40 open:bg-white/[0.05]'
                    : 'bg-white border-violet-100 open:border-violet-300 shadow-2xs'
                }`}
              >
                <summary
                  className={`font-head font-bold text-sm sm:text-base cursor-pointer list-none flex items-center justify-between gap-4 ${
                    dark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  <span>{faq.q}</span>
                  <span className="text-violet-400 font-mono text-lg transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p
                  className={`mt-3 pt-3 border-t text-xs sm:text-sm leading-relaxed ${
                    dark
                      ? 'border-white/10 text-gray-300'
                      : 'border-violet-100 text-gray-600'
                  }`}
                >
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
