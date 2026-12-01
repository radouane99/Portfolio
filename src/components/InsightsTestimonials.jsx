import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Quote,
  Clock,
  ArrowUpRight,
  X,
  Sparkles,
  CheckCircle2,
  Trophy,
  ShieldCheck,
  Cpu,
  Building2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import SpotlightCard from './SpotlightCard';

export default function InsightsTestimonials() {
  const { isDarkMode: dark } = useTheme();
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [activeArticle, setActiveArticle] = useState(null);

  const articles = [
    {
      id: 'encg-erp-architecture',
      tag: isFr ? 'PFA • Architecture ERP' : 'Flagship PFA • ERP Architecture',
      readTime: '5 min read',
      date: '2025 / 2026',
      icon: Building2,
      projectLink: '/projects/encg-erp-pfa',
      title: isFr
        ? "Concevoir un ERP Académique Intégré (ENCG ERP) : Architecture RBAC, Moteur de Délibérations & Zéro Papier"
        : 'Architecting an Integrated Academic ERP (ENCG ERP): Multi-Role RBAC, Grading Engine & Zero-Paper Workflows',
      summary: isFr
        ? "Étude de cas du Projet de Fin d'Année (UPF × ENCG Fès) : comment digitaliser l'ensemble des processus administratifs et de la scolarité avec une sécurité institutionnelle stricte."
        : 'Case study of the End-of-Year Engineering Project (UPF × ENCG Fez): digitalizing end-to-end administrative and academic (scolarité) workflows under strict institutional security.',
      content: isFr
        ? [
            "Dans le cadre de mon Projet de Fin d'Année (PFA 2025/2026) réalisé entre l'Université Privée de Fès (UPF) et l'ENCG Fès (USMBA) devant le Jury composé de Pr. Oussama LAZAAR et Pr. Marwan KZADRI, j'ai conçu et développé ENCG ERP : une plateforme unifiée pour la digitalisation totale du côté administratif et de la scolarité.",
            "1. Architecture 3-Tiers & Sécurité RBAC : Pour protéger les données académiques sensibles, le système isole strictement 4 espaces métiers (Direction, Service Scolarité, Corps Professoral et Étudiants) via une authentification JWT chiffrée et un contrôle d'accès granulaire (Role-Based Access Control).",
            "2. Moteur de Délibérations & Guichet Zéro Papier : L'ERP automatise le calcul des moyennes (S1 à S10, compensations, rattrapages) et génère instantanément les documents officiels PDF (relevés de notes, attestations de scolarité, conventions de stage et PV de jury).",
            "3. Confidentialité & Qualité ISTQB® : En raison de la nature institutionnelle du projet, le dépôt Git est maintenu privé, et chaque flux critique a été validé selon les standards de test logiciel ISTQB®."
          ]
        : [
            'As my 2025/2026 End-of-Year Engineering Project (PFA) bridging the Private University of Fez (UPF) and ENCG Fez (USMBA), evaluated by Jury Pr. Oussama LAZAAR and Pr. Marwan KZADRI, I engineered ENCG ERP: an integrated platform for complete administrative and academic (scolarité) digitalization.',
            '1. 3-Tier Architecture & Strict RBAC: To safeguard confidential academic records, the platform isolates 4 distinct portals (Direction, Academic Registry, Faculty, and Students) enforced via JWT authentication and Role-Based Access Control.',
            '2. Automated Deliberation Engine & Zero-Paper Portal: The ERP automates S1–S10 grade calculations, module compensations, and instant PDF generation for official transcripts, enrollment certificates, internship agreements, and Jury minutes.',
            '3. Institutional Confidentiality & ISTQB® QA: Due to institutional security requirements, the Git repository is strictly private, while every core calculation pipeline is verified under ISTQB® testing standards.'
          ],
    },
    {
      id: 'gemma-hackathon',
      tag: isFr ? 'IA & Hackathons' : 'AI & Hackathons',
      readTime: '4 min read',
      date: 'July 2026',
      icon: Trophy,
      title: isFr
        ? 'Comment nous avons remporté la 1ère place au Build with Gemma Hackathon avec des modèles Open-Weight'
        : 'How We Won 1st Place at Build with Gemma Hackathon Using Lightweight Open-Weight LLMs',
      summary: isFr
        ? "Retour d'expérience technique sur l'optimisation de Google Gemma au Technopark Casablanca : latence réduite, structuration JSON et travail d'équipe sous pression."
        : 'A technical deep-dive into building fast, reliable AI workflows with Google Gemma at Technopark Casablanca — optimizing prompt latency, structured outputs, and rapid prototyping.',
      content: isFr
        ? [
            "Lors du Build with Gemma Hackathon organisé par GDGC ENSAB en collaboration avec Google Gemma Team et AI Crafters au Technopark Casablanca, notre objectif était clair : prouver qu'un modèle open-weight léger peut rivaliser avec des modèles propriétaires lourds lorsqu'il est bien orchestré.",
            "1. Architecture & Choix Techniques : Au lieu d'envoyer des requêtes monolithiques lentes, nous avons découpé le pipeline en micro-étapes avec validation stricte des schémas JSON et mise en cache intelligente.",
            "2. UX & Réactivité : En combinant une interface React ultra-fluide avec un backend Python optimisé, nous avons obtenu des temps de réponse quasi-instantanés lors de la démonstration devant le jury.",
            "3. Leçon Clé : Dans un hackathon, la fiabilité de la démo (zéro crash grâce à nos tests QA) et la clarté de la valeur métier font toute la différence."
          ]
        : [
            'During the Build with Gemma Hackathon organized by GDGC ENSAB in collaboration with the Google Gemma Team and AI Crafters at Technopark Casablanca, our mission was clear: prove that a lightweight open-weight model can deliver production-grade intelligence with minimal latency.',
            '1. Pipeline Architecture: Rather than relying on slow monolithic prompts, we engineered a modular inference pipeline with strict JSON schema validation and context pruning.',
            '2. Full-Stack UX Integration: By pairing a responsive React frontend with an optimized Python inference layer, our live demo responded in milliseconds during the jury evaluation.',
            '3. Key Takeaway: Winning a competitive AI hackathon requires more than just a model call — it requires clean system architecture, resilient error handling, and real user value.'
          ],
    },
    {
      id: 'rally-ia-nasa',
      tag: isFr ? 'Innovation Souveraine' : 'Sovereign AI & Space',
      readTime: '5 min read',
      date: 'Nov 2026',
      icon: Cpu,
      title: isFr
        ? 'De Merzouga (Rally IA Future Lab) au NASA Space Apps : Prototyper des systèmes critiques en 48h'
        : 'From Rally IA Future Lab in Merzouga to NASA Space Apps: Engineering Under 48-Hour Pressure',
      summary: isFr
        ? "Méthodologie pour concevoir, tester et déployer un MVP fonctionnel en 48 heures lors de compétitions nationales et internationales."
        : 'Battle-tested engineering strategies for designing, testing, and shipping working MVPs within 48 hours in national and global hackathons.',
      content: isFr
        ? [
            "Participer au Rally IA Future Lab à Merzouga (initiative 'AI Made in Morocco') puis décrocher le titre 'Galactic Problem Solver' au NASA Space Apps Challenge 2026 m'a appris à structurer le développement logiciel sous forte contrainte de temps.",
            "• Heures 0 à 6 : Définition stricte du problème, architecture de base de données (Supabase/PostgreSQL) et maquettage rapide.",
            "• Heures 6 à 36 : Développement en parallèle des fonctionnalités critiques (Core MVP) avec intégration continue.",
            "• Heures 36 à 48 : Gel des nouvelles fonctionnalités, tests de bout en bout (approche ISTQB®) et préparation d'un pitch orienté impact."
          ]
        : [
            'Competing in the national Rally IA Future Lab in Merzouga ("AI Made in Morocco") and earning the "Galactic Problem Solver" recognition at the 2026 NASA Space Apps Challenge shaped a disciplined 48-hour engineering playbook.',
            '• Hours 0–6: Ruthless problem scoping, database schema design (PostgreSQL/Supabase), and API contract definition.',
            '• Hours 6–36: Parallel full-stack & AI pipeline execution with continuous deployment so the product is always runnable.',
            '• Hours 36–48: Feature freeze, ISTQB-inspired edge-case testing, and crafting an impact-driven technical demonstration.'
          ],
    },
    {
      id: 'istqb-fullstack',
      tag: 'ISTQB® & Selenium',
      readTime: '4 min read',
      date: 'Sept 2026',
      icon: ShieldCheck,
      title: isFr
        ? 'Pourquoi la certification ISTQB® et Selenium font de moi un meilleur Développeur Full-Stack'
        : 'Why ISTQB® Certification & Selenium Automation Make Me a Stronger Full-Stack Engineer',
      summary: isFr
        ? "Comment l'état d'esprit QA et l'automatisation Python/Selenium permettent d'écrire du code React et Node.js plus robuste dès le premier jour."
        : 'How combining software testing rigor (ISTQB® CTFL) with Python/Selenium automation prevents production regressions in React & Node.js apps.',
      content: isFr
        ? [
            "Beaucoup séparent le développement Full-Stack de l'Assurance Qualité (QA). Pourtant, après plus de 4 ans d'automatisation Python/Selenium et l'obtention de la certification internationale ISTQB® Foundation Level, j'applique le 'Shift-Left Testing' dès la première ligne de code.",
            "• Résilience : Chaque composant React et chaque endpoint Supabase/Node.js est conçu avec des états de fallback (comme dans ce portfolio) pour ne jamais planter face à une erreur réseau.",
            "• Automatisation : Les scénarios critiques sont automatisés avec Selenium, garantissant que chaque mise à jour améliore le produit sans casser l'existant."
          ]
        : [
            'Many teams treat Full-Stack Development and Quality Assurance (QA) as separate worlds. Having spent 4+ years building Python/Selenium automation scripts and earning the international ISTQB® Foundation Level certification, I practice "Shift-Left Testing" from day one.',
            '• Defensive Architecture: Every React component and backend service is engineered with graceful fallbacks and strict input sanitization.',
            '• Automated Confidence: Critical user journeys are validated with automated Selenium scripts, ensuring rapid releases never break production.'
          ],
    },
  ];

  const testimonials = [
    {
      quote: isFr
        ? "Une conception rigoureuse et une architecture ERP complète répondant aux exigences réelles de digitalisation administrative et académique (scolarité, délibérations et sécurité RBAC) de l'ENCG Fès."
        : 'A rigorous engineering design and comprehensive ERP architecture addressing real-world administrative and academic digitalization needs (grading, deliberations, and RBAC security) for ENCG Fez.',
      author: isFr ? 'Cadre Académique & Jury PFA (Pr. O. LAZAAR & Pr. M. KZADRI)' : 'Academic PFA Framework & Jury (Pr. O. LAZAAR & Pr. M. KZADRI)',
      role: 'ENCG Fès (USMBA) × Université Privée de Fès (UPF)',
      badge: 'PFA • ENCG ERP 🏛️',
    },
    {
      quote: isFr
        ? "Radouane s'est distingué par sa capacité à digitaliser nos processus académiques et à maintenir une infrastructure fiable avec un grand professionnalisme."
        : 'Radouane stood out for his ability to digitalize academic workflows and maintain reliable web & IT systems with outstanding autonomy and professionalism.',
      author: isFr ? 'Direction Technique & Académique' : 'Academic & IT Department',
      role: 'École Normale Supérieure (ENS), Fès',
      badge: 'Full-Stack & Digitalization',
    },
    {
      quote: isFr
        ? "Ses scripts d'automatisation en Python et Selenium ont considérablement réduit les erreurs humaines et accéléré nos opérations quotidiennes pendant plus de 4 ans."
        : 'His Python and Selenium automation scripts drastically reduced manual errors and accelerated our high-volume campaigns over more than 4 years.',
      author: isFr ? 'Équipe Ingénierie & Opérations' : 'Engineering & Operations Lead',
      role: 'E-Market Solutions, Fès',
      badge: 'Python & Selenium Automation',
    },
    {
      quote: isFr
        ? "Un coéquipier exceptionnel lors des hackathons (Build with Gemma, Rally IA, NASA Space Apps) : rapide, rigoureux sur la qualité du code et toujours orienté solution."
        : 'An exceptional hackathon teammate across Build with Gemma, Rally IA, and NASA Space Apps — fast at prototyping, rigorous on code quality, and solution-driven.',
      author: isFr ? 'Coéquipiers Ingénieurs & Mentors' : 'Engineering Teammates & Hackathon Mentors',
      role: 'UPF • Technopark Casablanca • Merzouga',
      badge: '3× Hackathon Laureate 🏆',
    },
  ];

  return (
    <div
      className={`py-24 px-4 sm:px-6 relative overflow-hidden ${
        dark ? 'bg-[#08080f]' : 'bg-[#f8f7ff]'
      }`}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* PART 1: Engineering Write-ups & Case Studies */}
        <div className="mb-24">
          <div className="text-center mb-14 reveal">
            <div className="section-tag mb-4 inline-flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" />
              {isFr ? 'Articles & Retours Techniques' : 'Engineering Insights'}
            </div>
            <h2
              className={`font-head font-bold text-4xl md:text-5xl mb-4 ${
                dark ? 'text-white' : 'text-gray-900'
              }`}
            >
              {isFr ? 'Notes d’Ingénierie &' : 'Technical Write-Ups &'}{' '}
              <span className="grad-text">{isFr ? 'Études de Cas' : 'Case Studies'}</span>
            </h2>
            <p
              className={`max-w-2xl mx-auto text-base md:text-lg ${
                dark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {isFr
                ? 'Plongée dans les coulisses techniques de mes hackathons, architectures IA et méthodes de tests logiciels.'
                : 'Behind-the-scenes deep dives into hackathon architectures, open-weight LLM optimization, and ISTQB® testing.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {articles.map((art, idx) => {
              const Icon = art.icon;
              return (
                <motion.div
                  key={art.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                >
                  <SpotlightCard
                    maxTilt={4}
                    onClick={() => setActiveArticle(art)}
                    className={`cursor-target cursor-pointer group rounded-3xl p-6 border h-full flex flex-col ${
                      dark
                        ? 'bg-white/[0.04] border-white/10 hover:border-violet-500/40'
                        : 'bg-white border-violet-100 hover:border-violet-300 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold ${
                          dark
                            ? 'bg-violet-500/15 text-violet-300 border border-violet-500/30'
                            : 'bg-violet-50 text-violet-700 border border-violet-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {art.tag}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-mono ${
                          dark ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        {art.readTime}
                      </span>
                    </div>

                    <h3
                      className={`text-lg font-bold font-head mb-3 leading-snug group-hover:text-violet-400 transition-colors ${
                        dark ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      {art.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed mb-6 flex-1 ${
                        dark ? 'text-gray-300' : 'text-gray-600'
                      }`}
                    >
                      {art.summary}
                    </p>

                    <div
                      className={`pt-4 border-t flex items-center justify-between text-xs font-bold ${
                        dark
                          ? 'border-white/10 text-violet-300'
                          : 'border-violet-100 text-violet-700'
                      }`}
                    >
                      <span>{isFr ? "Lire l'article complet" : 'Read Full Article'}</span>
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PART 2: Testimonials & Endorsements */}
        <div>
          <div className="text-center mb-12 reveal">
            <div className="section-tag mb-4 inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              {isFr ? 'Recommandations' : 'Endorsements'}
            </div>
            <h3
              className={`font-head font-bold text-3xl md:text-4xl ${
                dark ? 'text-white' : 'text-gray-900'
              }`}
            >
              {isFr ? 'Ce que disent mes' : 'Trusted by'}{' '}
              <span className="grad-text">
                {isFr ? 'collaborateurs & mentors' : 'Mentors & Collaborators'}
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {testimonials.map((item, idx) => (
              <SpotlightCard
                key={idx}
                maxTilt={3}
                className={`cursor-target rounded-3xl p-6 border h-full flex flex-col ${
                  dark
                    ? 'bg-white/[0.03] border-white/10 hover:border-pink-500/40'
                    : 'bg-white border-violet-100 hover:border-violet-300 shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-8 h-8 text-violet-500/40" />
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      dark
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3 inline mr-1" />
                    {item.badge}
                  </span>
                </div>

                <p
                  className={`text-sm italic leading-relaxed mb-6 flex-1 ${
                    dark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div
                  className={`pt-4 border-t ${
                    dark ? 'border-white/10' : 'border-violet-100'
                  }`}
                >
                  <div className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>
                    {item.author}
                  </div>
                  <div className={`text-xs ${dark ? 'text-violet-400' : 'text-violet-600'}`}>
                    {item.role}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-2xl w-full rounded-3xl border p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto ${
                dark
                  ? 'bg-[#0d0d1a] border-violet-500/30 text-white'
                  : 'bg-white border-violet-200 text-gray-900'
              }`}
            >
              <button
                onClick={() => setActiveArticle(null)}
                className={`absolute top-5 right-5 p-2 rounded-xl ${
                  dark ? 'bg-white/10 hover:bg-white/20 text-gray-300' : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 text-xs font-mono text-violet-400 mb-3">
                <span>{activeArticle.tag}</span>
                <span>•</span>
                <span>{activeArticle.date}</span>
                <span>•</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-head mb-6 leading-snug">
                {activeArticle.title}
              </h3>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed">
                {activeArticle.content.map((para, i) => (
                  <p
                    key={i}
                    className={dark ? 'text-gray-300' : 'text-gray-700'}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-gray-400">
                  Written by Radouane EL-ASRI
                </span>
                <div className="flex items-center gap-2.5">
                  {activeArticle.projectLink && (
                    <Link
                      to={activeArticle.projectLink}
                      onClick={() => setActiveArticle(null)}
                      className="cursor-target inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-violet-500/40 bg-violet-500/15 text-violet-300 hover:bg-violet-500/25"
                    >
                      <span>{isFr ? '🏛️ Voir l’étude de cas ENCG ERP' : '🏛️ Open ENCG ERP Case Study'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-violet-500 to-pink-500 text-white"
                  >
                    {isFr ? 'Fermer' : 'Close'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
