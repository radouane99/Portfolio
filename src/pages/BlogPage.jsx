import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Clock,
  Search,
  Share2,
  X,
  Building2,
  Trophy,
  Cpu,
  ShieldCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import SpotlightCard from '../components/SpotlightCard';
import { showToast } from '../components/ToastViewport';

export default function BlogPage() {
  const { isDarkMode: dark } = useTheme();
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  const categories = [
    { id: 'all', label: isFr ? 'Tous les articles' : 'All Posts' },
    { id: 'erp', label: isFr ? 'Architecture ERP' : 'ERP Architecture' },
    { id: 'ai', label: isFr ? 'IA & Hackathons' : 'AI & Hackathons' },
    { id: 'qa', label: 'QA & ISTQB®' },
  ];

  const articles = useMemo(
    () => [
      {
        id: 'encg-erp-architecture',
        category: 'erp',
        tag: isFr ? 'PFA • Architecture ERP' : 'Flagship PFA • ERP Architecture',
        readTime: isFr ? '5 min de lecture' : '5 min read',
        date: '2025 / 2026',
        icon: Building2,
        projectLink: '/projects/encg-erp-pfa',
        title: isFr
          ? "Concevoir un ERP Académique Intégré (ENCG ERP) : Architecture RBAC, Moteur de Délibérations & Zéro Papier"
          : 'Architecting an Integrated Academic ERP (ENCG ERP): Multi-Role RBAC, Grading Engine & Zero-Paper Workflows',
        summary: isFr
          ? "Étude de cas du Projet de Fin d'Année (UPF × ENCG Fès) : comment digitaliser l'ensemble des processus administratifs et de la scolarité avec une sécurité institutionnelle stricte."
          : 'Case study of the End-of-Year Engineering Project (UPF × ENCG Fez): digitalizing end-to-end administrative and academic (scolarité) workflows under strict institutional security.',
        takeaways: isFr
          ? [
              'Isolation stricte de 4 portails (Direction, Scolarité, Enseignants, Étudiants) via RBAC & JWT',
              'Moteur de calcul automatisé des délibérations S1–S10 avec génération PDF instantanée',
              'Traçabilité complète (Audit Logs) et tests validés selon les standards ISTQB®',
            ]
          : [
              'Strict isolation of 4 role portals (Direction, Registry, Faculty, Students) via RBAC & JWT',
              'Automated S1–S10 grading & deliberation calculation engine with instant PDF generation',
              'Immutable audit logging and regression validation aligned with ISTQB® QA standards',
            ],
        content: isFr
          ? [
              "Dans le cadre de mon Projet de Fin d'Année (PFA 2025/2026) réalisé entre l'Université Privée de Fès (UPF) et l'ENCG Fès (USMBA) devant le Jury composé de Pr. Oussama LAZAAR et Pr. Marwan KZADRI, j'ai conçu et développé ENCG ERP : une plateforme unifiée assurant la digitalisation totale du côté administratif et de la scolarité.",
              "1. Architecture 3-Tiers & Sécurité RBAC : Les établissements universitaires manipulent des données hautement sensibles (notes, délibérations, dossiers étudiants). Le système applique une séparation stricte des responsabilités : portail React/TypeScript en façade, API REST sécurisée par JWT & Guard RBAC au centre, et base PostgreSQL normalisée avec journalisation horodatée des actions.",
              "2. Moteur de Délibérations & Guichet Zéro Papier : L'un des principaux goulets d'étranglement administratifs était le traitement manuel des relevés, attestations et calculs de compensation. Le moteur règle-métier calcule automatiquement les moyennes semestrielles (S1–S10), gère les rattrapages et génère en un clic les actes officiels PDF.",
              "3. Confidentialité & Assurance Qualité : Le code source est maintenu dans un dépôt Git privé pour protéger les spécifications institutionnelles, tout en validant chaque scénario critique grâce à une discipline QA certifiée ISTQB®.",
            ]
          : [
              'As my 2025/2026 End-of-Year Engineering Project (PFA) between the Private University of Fez (UPF) and ENCG Fez (USMBA), evaluated by Jury Pr. Oussama LAZAAR and Pr. Marwan KZADRI, I architected ENCG ERP: an integrated platform for complete administrative and academic (scolarité) digitalization.',
              '1. 3-Tier Architecture & Strict RBAC: Higher-education institutions handle highly sensitive records. The architecture isolates 4 distinct portals (Direction, Academic Registry, Faculty, Students) backed by JWT authentication, RBAC middleware, and a normalized PostgreSQL schema with immutable audit logs.',
              '2. Automated Deliberation Engine & Zero-Paper Portal: The platform eliminates manual spreadsheets by automating S1–S10 grade averages, compensation logic, and one-click PDF generation for official transcripts, enrollment certificates, and Jury minutes.',
              '3. Institutional Confidentiality & ISTQB® QA: While the Git repository remains private for institutional security, every core workflow is verified through ISTQB®-aligned test plans.',
            ],
      },
      {
        id: 'gemma-hackathon',
        category: 'ai',
        tag: isFr ? 'IA • 1ère Place Hackathon' : 'AI • 1st Place Hackathon',
        readTime: isFr ? '4 min de lecture' : '4 min read',
        date: 'July 2026',
        icon: Trophy,
        title: isFr
          ? 'Comment nous avons remporté la 1ère place au Build with Gemma Hackathon avec des modèles Open-Weight'
          : 'How We Won 1st Place at Build with Gemma Hackathon Using Lightweight Open-Weight LLMs',
        summary: isFr
          ? "Retour d'expérience technique au Technopark Casablanca : latence réduite, structuration JSON fiable et démonstration sans faille avec Google Gemma."
          : 'A technical deep-dive at Technopark Casablanca — optimizing prompt latency, structured JSON outputs, and reliable UX with Google Gemma open-weight models.',
        takeaways: isFr
          ? [
              'Découpage du pipeline IA en micro-étapes rapides avec validation stricte des schémas JSON',
              'Temps de réponse quasi-instantané devant le jury grâce au pruning de contexte',
              'Fiabilité de démonstration « zéro crash » grâce aux garde-fous et fallbacks',
            ]
          : [
              'Modular micro-step inference pipeline with strict JSON schema validation',
              'Sub-second perceived responsiveness during jury demo via context pruning',
              'Zero-crash demo reliability engineered with defensive fallbacks',
            ],
        content: isFr
          ? [
              "Lors du Build with Gemma Hackathon organisé par GDGC ENSAB en collaboration avec Google Gemma Team et AI Crafters au Technopark Casablanca, notre objectif était clair : prouver qu'un modèle open-weight léger peut délivrer une intelligence fiable en production lorsqu'il est bien orchestré.",
              "1. Architecture & Choix Techniques : Au lieu d'envoyer des prompts monolithiques lents et imprévisibles, nous avons conçu un pipeline modulaire avec validation stricte des schémas de sortie et réduction intelligente du contexte.",
              "2. UX & Réactivité : En combinant une interface React fluide avec une couche backend Python optimisée, notre démonstration devant le jury a répondu avec une latence minimale et une clarté immédiate.",
              "3. Leçon Clé : Dans un hackathon compétitif, le modèle ne représente que 30% du résultat — les 70% restants reposent sur l'architecture système, la gestion d'erreurs et la valeur métier concrète.",
            ]
          : [
              'During the Build with Gemma Hackathon organized by GDGC ENSAB with the Google Gemma Team and AI Crafters at Technopark Casablanca, our mission was clear: prove that a lightweight open-weight model can deliver production-grade intelligence with minimal latency.',
              '1. Pipeline Architecture: Rather than relying on slow monolithic prompts, we built a modular inference pipeline with strict JSON schema validation and context pruning.',
              '2. Full-Stack UX Integration: Pairing a responsive React frontend with an optimized Python inference layer delivered crisp, fast interactions during live jury evaluation.',
              '3. Key Takeaway: Winning an AI hackathon is rarely about raw prompt size — it is about clean architecture, resilient error handling, and real user value.',
            ],
      },
      {
        id: 'rally-ia-nasa',
        category: 'ai',
        tag: isFr ? 'IA Souveraine & Espace' : 'Sovereign AI & Space',
        readTime: isFr ? '5 min de lecture' : '5 min read',
        date: 'Nov 2026',
        icon: Cpu,
        title: isFr
          ? 'De Merzouga (Rally IA Future Lab) au NASA Space Apps : Prototyper des systèmes critiques en 48h'
          : 'From Rally IA Future Lab in Merzouga to NASA Space Apps: Engineering Under 48-Hour Pressure',
        summary: isFr
          ? "Méthodologie d'ingénierie pour concevoir, tester et déployer un MVP fonctionnel en 48 heures lors de compétitions nationales et internationales."
          : 'Battle-tested engineering strategies for designing, testing, and shipping working MVPs within 48 hours across national and global hackathons.',
        takeaways: isFr
          ? [
              'H0–H6 : Cadrage strict du problème, schéma PostgreSQL/Supabase et contrat d’API',
              'H6–H36 : Développement parallèle Full-Stack & IA avec déploiement continu',
              'H36–H48 : Gel des features, tests E2E inspirés ISTQB® et préparation du pitch',
            ]
          : [
              'H0–H6: Ruthless scoping, PostgreSQL/Supabase schema, and fixed API contract',
              'H6–H36: Parallel Full-Stack & AI pipeline shipping with continuous deployment',
              'H36–H48: Feature freeze, ISTQB-inspired edge-case checks, and technical demo polish',
            ],
        content: isFr
          ? [
              "Participer au Rally IA Future Lab à Merzouga (initiative nationale « AI Made in Morocco » sous Haut Patronage Royal) puis décrocher la distinction « Galactic Problem Solver » au NASA Space Apps Challenge 2026 m'a permis d'affiner une discipline de livraison ultra-rapide.",
              "• Heures 0 à 6 : Définition impitoyable du périmètre, modélisation de la base de données et fixation des contrats d'API pour éviter tout blocage entre frontend et backend.",
              "• Heures 6 à 36 : Exécution en parallèle du cœur métier et de la couche IA, avec une version déployable en continu dès la 12ème heure.",
              "• Heures 36 à 48 : Gel total des nouvelles fonctionnalités, chasse aux cas limites (approche ISTQB®) et structuration d'une démonstration claire centrée sur l'impact.",
            ]
          : [
              'Competing at Rally IA Future Lab in Merzouga ("AI Made in Morocco") and earning the "Galactic Problem Solver" award at the 2026 NASA Space Apps Challenge shaped a disciplined 48-hour engineering playbook.',
              '• Hours 0–6: Ruthless problem scoping, relational schema design, and locked API contracts so frontend and backend never block each other.',
              '• Hours 6–36: Parallel core feature and AI pipeline development with continuous deployment from hour 12 onward.',
              '• Hours 36–48: Strict feature freeze, ISTQB-inspired edge-case validation, and an impact-focused live demonstration.',
            ],
      },
      {
        id: 'istqb-fullstack',
        category: 'qa',
        tag: 'ISTQB® & Selenium',
        readTime: isFr ? '4 min de lecture' : '4 min read',
        date: 'Sept 2026',
        icon: ShieldCheck,
        title: isFr
          ? 'Pourquoi la certification ISTQB® et Selenium font de moi un meilleur Ingénieur Full-Stack'
          : 'Why ISTQB® Certification & Selenium Automation Make Me a Stronger Full-Stack Engineer',
        summary: isFr
          ? "Comment la culture Shift-Left Testing et 4+ ans d'automatisation Python/Selenium permettent de livrer des applications React & Node.js plus robustes."
          : 'How combining Shift-Left Testing (ISTQB® CTFL) with 4+ years of Python/Selenium automation prevents production regressions in React & Node.js apps.',
        takeaways: isFr
          ? [
              'Conception défensive des APIs et composants UI dès la première ligne de code',
              'Automatisation Python/Selenium des parcours critiques contre les régressions',
              'Réduction drastique des bugs en production sur les plateformes académiques & ERP',
            ]
          : [
              'Defensive UI and API architecture designed from line one',
              'Automated Python/Selenium coverage for critical user journeys',
              'Dramatically fewer production defects across institutional ERP and web platforms',
            ],
        content: isFr
          ? [
              "Beaucoup d'équipes séparent encore le développement Full-Stack de l'Assurance Qualité (QA). Pourtant, après plus de 4 ans d'automatisation Python/Selenium chez E-Market Solutions et l'obtention de la certification internationale ISTQB® Foundation Level (GASQ), j'applique le « Shift-Left Testing » dès la phase d'architecture.",
              "• Résilience par défaut : Chaque service (Supabase, Node.js, Spring Boot) et chaque écran React est pensé avec des états de secours propres, une validation stricte des entrées et une gestion propre des latences réseau.",
              "• Automatisation ciblée : Les scénarios critiques sont couverts par des scripts Selenium automatisés, garantissant que chaque évolution produit reste 100% stable en production.",
            ]
          : [
              'Many organizations still treat Full-Stack Development and Quality Assurance (QA) as separate silos. After 4+ years building Python/Selenium automation tooling and earning the international ISTQB® Foundation Level certification (GASQ), I practice Shift-Left Testing from day one.',
              '• Defensive by Default: Every API endpoint and React flow is engineered with graceful fallback states, strict input sanitization, and predictable error boundaries.',
              '• Automated Confidence: Critical user journeys are verified via automated Selenium suites, keeping rapid iterations safe in production.',
            ],
      },
    ],
    [isFr]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchesCat = selectedCategory === 'all' || art.category === selectedCategory;
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.tag.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  const handleShare = (article) => {
    const url = `${window.location.origin}/blog#${article.id}`;
    navigator.clipboard?.writeText(url);
    showToast(isFr ? "Lien de l'article copié" : 'Article link copied');
  };

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
        dark ? 'bg-[#09090b] text-zinc-50' : 'bg-[#fafafa] text-zinc-950'
      }`}
    >
      <SEOHead
        path="/blog"
        title={
          isFr
            ? 'Blog Technique & Études de Cas (ERP, IA, ISTQB®) | Radouane EL-ASRI'
            : 'Engineering Blog & Case Studies (ERP, AI, ISTQB®) | Radouane EL-ASRI'
        }
        description={
          isFr
            ? "Notes d'ingénierie logicielle, architecture ENCG ERP, retours de hackathons (Build with Gemma, NASA Space Apps, Rally IA) et QA certifié ISTQB® par Radouane EL-ASRI à Fès."
            : 'Software engineering write-ups, ENCG ERP architecture case study, hackathon breakdowns (Build with Gemma, NASA Space Apps, Rally IA), and ISTQB® QA practices.'
        }
      />
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 text-xs font-mono font-medium transition-colors ${
              dark
                ? 'text-zinc-400 hover:text-zinc-100'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isFr ? 'Retour au Portfolio' : 'Back to Portfolio'}</span>
          </Link>
        </div>

        {/* Editorial Blog Header */}
        <header className="mb-12">
          <div className="section-tag mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isFr ? 'Journal Technique' : 'Engineering Journal'}</span>
          </div>
          <h1 className="font-head font-bold text-4xl sm:text-5xl tracking-tight mb-4">
            {isFr ? 'Blog &' : 'Writing &'}{' '}
            <span className={dark ? 'text-indigo-400' : 'text-indigo-700'}>
              {isFr ? 'Études de Cas' : 'Case Studies'}
            </span>
          </h1>
          <p
            className={`max-w-2xl text-base leading-relaxed ${
              dark ? 'text-zinc-400' : 'text-zinc-600'
            }`}
          >
            {isFr
              ? "Retours d'expérience concrets sur l'architecture de systèmes ERP (ENCG ERP), l'optimisation de modèles IA open-weight et l'ingénierie qualité certifiée ISTQB®."
              : 'Deep dives into institutional ERP architecture (ENCG ERP), open-weight LLM engineering in competitive hackathons, and ISTQB®-certified QA workflows.'}
          </p>
        </header>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-zinc-200 dark:border-zinc-800/80">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    active
                      ? dark
                        ? 'bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold'
                        : 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                      : dark
                        ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-100'
                        : 'bg-white border-zinc-200 text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border w-full sm:w-64 ${
              dark
                ? 'bg-zinc-900/70 border-zinc-800 text-zinc-200'
                : 'bg-white border-zinc-200 text-zinc-900'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isFr ? 'Rechercher un article...' : 'Search articles...'}
              className="w-full bg-transparent text-xs outline-none placeholder-zinc-500"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div
            className={`text-center py-16 rounded-2xl border ${
              dark ? 'border-zinc-800 bg-zinc-900/30 text-zinc-400' : 'border-zinc-200 bg-white text-zinc-600'
            }`}
          >
            {isFr ? 'Aucun article ne correspond à votre recherche.' : 'No articles match your filter.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((art, idx) => {
              const Icon = art.icon;
              return (
                <motion.div
                  key={art.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <SpotlightCard
                    onClick={() => setActiveArticle(art)}
                    className={`cursor-pointer group rounded-2xl p-6 border h-full flex flex-col transition-all ${
                      dark
                        ? 'bg-zinc-900/50 border-zinc-800/90 hover:border-indigo-500/45'
                        : 'bg-white border-zinc-200 hover:border-indigo-300 shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono font-medium border ${
                          dark
                            ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25'
                            : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {art.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                        <Clock className="w-3 h-3" />
                        {art.readTime}
                      </span>
                    </div>

                    <h2
                      className={`font-head font-bold text-lg sm:text-xl leading-snug mb-3 transition-colors ${
                        dark
                          ? 'text-zinc-100 group-hover:text-indigo-400'
                          : 'text-zinc-950 group-hover:text-indigo-700'
                      }`}
                    >
                      {art.title}
                    </h2>

                    <p
                      className={`text-sm leading-relaxed mb-6 flex-1 ${
                        dark ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      {art.summary}
                    </p>

                    <div
                      className={`pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                        dark
                          ? 'border-zinc-800 text-zinc-300'
                          : 'border-zinc-100 text-zinc-800'
                      }`}
                    >
                      <span className="font-mono text-zinc-500 font-normal">{art.date}</span>
                      <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                        {isFr ? 'Lire l’étude' : 'Read article'}
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Clean Editorial Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setActiveArticle(null)}
          >
            <motion.article
              initial={{ scale: 0.96, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-2xl w-full rounded-2xl border p-6 sm:p-8 shadow-2xl max-h-[86vh] overflow-y-auto ${
                dark
                  ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
                  : 'bg-white border-zinc-200 text-zinc-950'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className={`absolute top-5 right-5 p-2 rounded-lg border transition-colors ${
                  dark
                    ? 'border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900'
                    : 'border-zinc-200 text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100'
                }`}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-3 pr-10">
                <span>{activeArticle.tag}</span>
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-500">{activeArticle.date}</span>
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-500">{activeArticle.readTime}</span>
              </div>

              <h2 className="font-head font-bold text-2xl sm:text-3xl leading-tight mb-6">
                {activeArticle.title}
              </h2>

              {/* Key Engineering Takeaways Box */}
              {activeArticle.takeaways && (
                <div
                  className={`rounded-xl p-4 mb-6 border ${
                    dark
                      ? 'bg-zinc-900/70 border-zinc-800'
                      : 'bg-zinc-50 border-zinc-200'
                  }`}
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                    {isFr ? 'Points Clés' : 'Key Takeaways'}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm">
                    {activeArticle.takeaways.map((tk, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-2 ${
                          dark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        <span className="text-indigo-500 font-bold mt-0.5">→</span>
                        <span>{tk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-4 text-sm sm:text-base leading-relaxed">
                {activeArticle.content.map((para, i) => (
                  <p key={i} className={dark ? 'text-zinc-300' : 'text-zinc-700'}>
                    {para}
                  </p>
                ))}
              </div>

              <div
                className={`mt-8 pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                  dark ? 'border-zinc-800' : 'border-zinc-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleShare(activeArticle)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    dark
                      ? 'border-zinc-800 text-zinc-300 hover:bg-zinc-900'
                      : 'border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{isFr ? 'Partager' : 'Share'}</span>
                </button>

                <div className="flex items-center gap-2">
                  {activeArticle.projectLink && (
                    <Link
                      to={activeArticle.projectLink}
                      onClick={() => setActiveArticle(null)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                        dark
                          ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20'
                          : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                      }`}
                    >
                      <span>{isFr ? 'Voir ENCG ERP' : 'View ENCG ERP'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveArticle(null)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      dark
                        ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                        : 'bg-zinc-950 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {isFr ? 'Fermer' : 'Close'}
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
