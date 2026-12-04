export const BLOG_POSTS = [
  {
    slug: 'securite-postgresql-rls-supabase-applications-saas-maroc',
    category: 'qa',
    dateISO: '2026-12-04',
    dateLabel: 'Dec 2026',
    readTimeFr: '7 min de lecture',
    readTimeEn: '7 min read',
    tagFr: 'Sécurité & Data • PostgreSQL / Supabase',
    tagEn: 'Security & Data • PostgreSQL / Supabase',
    projectLink: '/services',
    keywords:
      'Sécurité PostgreSQL Maroc, Supabase Row-Level Security RLS, conformité CNDP loi 09-08 Maroc, développeur backend Fès, architecture SaaS multi-tenant Maroc, audit sécurité base de données Maroc',
    titleFr:
      'Sécurité PostgreSQL & Row-Level Security (RLS) avec Supabase : Protéger les Applications SaaS & PME au Maroc (CNDP Loi 09-08)',
    titleEn:
      'PostgreSQL Security & Supabase Row-Level Security (RLS): Hardening SaaS & Enterprise Apps in Morocco (CNDP Law 09-08)',
    summaryFr:
      "Guide d'ingénierie complet pour sécuriser les bases PostgreSQL / Supabase des SaaS, ERP et portails institutionnels au Maroc : politiques RLS strictes, isolation multi-tenant, conformité CNDP (Loi 09-08) et tests automatisés.",
    summaryEn:
      'Practical engineering blueprint to harden PostgreSQL and Supabase backends for Moroccan SaaS, ERPs, and institutional portals: strict RLS policies, multi-tenant isolation, CNDP (Law 09-08) readiness, and automated security checks.',
    takeawaysFr: [
      'Activer Row-Level Security (RLS) par défaut sur chaque table PostgreSQL pour bloquer toute fuite de données côté API',
      'Concevoir des politiques multi-tenant basées sur `auth.uid()` et les claims JWT plutôt que sur de simples filtres frontend',
      'Aligner la traçabilité (journaux d’audit, minimisation des colonnes) avec les exigences marocaines de la CNDP (Loi 09-08)',
    ],
    takeawaysEn: [
      'Enforce PostgreSQL Row-Level Security (RLS) by default on every table to prevent API-level data leaks',
      'Build multi-tenant policies around `auth.uid()` and verified JWT claims instead of fragile client-side filters',
      'Align audit logs, column minimization, and access revocation with Morocco’s CNDP Law 09-08 data protection framework',
    ],
    sectionsFr: [
      {
        heading: '1. Pourquoi le filtrage côté frontend ne protège jamais une base PostgreSQL',
        body: "De plus en plus de startups et de PME à Fès, Casablanca et Rabat adoptent Supabase et PostgreSQL pour livrer leurs plateformes SaaS et ERP plus rapidement. L'erreur critique la plus fréquente consiste à laisser des tables exposées via l'API PostgREST sans activer Row-Level Security (RLS), en comptant uniquement sur des filtres React (`where user_id = ...`). Un simple appel HTTP avec la clé publique anon suffit alors à lire l'ensemble des données clients.",
      },
      {
        heading: '2. Implémenter un RLS multi-tenant blindé et performant',
        body: "Avec `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`, PostgreSQL applique un principe « deny-by-default ». Chaque politique `SELECT`, `INSERT`, `UPDATE` et `DELETE` doit vérifier explicitement l'identité signée (`auth.uid()`) et le rôle métier (`organization_id`, `role`). Pour préserver des temps de réponse inférieurs à 20ms en production, il est indispensable d'indexer systématiquement les colonnes utilisées dans les clauses `USING` et `WITH CHECK` (ex: `CREATE INDEX idx_records_org_user ON records(organization_id, user_id)`).",
      },
      {
        heading: '3. Conformité CNDP (Loi 09-08) pour les projets web et institutionnels au Maroc',
        body: "Que l'on développe un ERP universitaire (scolarité, notes) ou un outil de gestion pour une PME marocaine, la Loi 09-08 encadrée par la CNDP impose une maîtrise stricte des données à caractère personnel. Isoler les données sensibles dans des vues dédiées, séparer les clés `service_role` exclusivement côté serveur/Edge Functions et conserver un journal d'audit horodaté des modifications garantit une gouvernance solide et auditable.",
      },
      {
        heading: '4. Valider les politiques RLS par des tests QA automatisés (approche ISTQB®)',
        body: "Une politique SQL mal écrite peut silencieusement ouvrir une brèche lors d'une migration. En appliquant une démarche QA inspirée d'ISTQB®, chaque déploiement doit exécuter une matrice de tests négatifs : tenter d'accéder aux lignes d'un autre tenant, tester les requêtes anonymes et vérifier le refus d'escalade de privilèges avant toute mise en production.",
      },
    ],
    sectionsEn: [
      {
        heading: '1. Why Frontend Filters Never Protect a PostgreSQL Database',
        body: 'Startups and SMEs across Fez, Casablanca, and Rabat increasingly rely on Supabase and PostgreSQL to ship SaaS and ERP products rapidly. The most dangerous pitfall is leaving PostgREST-exposed tables without Row-Level Security (RLS) while trusting React filters alone — allowing any client holding the public anon key to query unauthorized rows directly.',
      },
      {
        heading: '2. Designing Bulletproof, Fast Multi-Tenant RLS Policies',
        body: 'Enabling `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` enforces a strict deny-by-default posture. Separate policies for `SELECT`, `INSERT`, `UPDATE`, and `DELETE` should validate signed identity (`auth.uid()`) and tenant membership (`organization_id`, `role`). Always index every column referenced inside `USING` and `WITH CHECK` predicates to keep query latency under 20ms at scale.',
      },
      {
        heading: '3. Aligning with Morocco’s CNDP Law 09-08 Data Protection Standards',
        body: 'For academic ERPs, healthcare portals, and Moroccan enterprise platforms, CNDP Law 09-08 demands rigorous stewardship of personal data. Restricting `service_role` secrets strictly to server/Edge Functions, exposing least-privilege views, and maintaining immutable timestamped audit trails establish verifiable compliance.',
      },
      {
        heading: '4. Automated Negative QA Testing for RLS Policies (ISTQB® Mindset)',
        body: 'A single schema migration can accidentally weaken an authorization predicate. Embedding automated negative test matrices — attempting cross-tenant reads, anonymous writes, and privilege escalations on every release — catches security regressions before they ever reach production.',
      },
    ],
  },
  {
    slug: 'seo-technique-applications-react-vite-maroc-fes',
    category: 'erp',
    dateISO: '2026-12-03',
    dateLabel: 'Dec 2026',
    readTimeFr: '6 min de lecture',
    readTimeEn: '6 min read',
    tagFr: 'SEO & Performance • React / Vite',
    tagEn: 'Technical SEO • React / Vite',
    projectLink: '/services',
    keywords:
      'SEO React Maroc, référencement naturel application React Vite Maroc, développeur Full-Stack Fès, Static Pre-Rendering GitHub Pages, Core Web Vitals Maroc, Schema.org Maroc',
    titleFr:
      'SEO Technique pour Applications React & Vite au Maroc : Static Pre-Rendering, Schema.org & Core Web Vitals',
    titleEn:
      'Technical SEO for React & Vite Apps in Morocco: Static Pre-Rendering, Schema.org & Core Web Vitals',
    summaryFr:
      "Comment faire monter une Single Page Application (React 19 + Vite) en première page de Google à Fès et au Maroc : génération de routes HTTP 200 statiques, JSON-LD local et optimisation 4G mobile.",
    summaryEn:
      'How to rank a React 19 + Vite SPA at the top of Google in Fez and Morocco: build-time static HTTP 200 pre-rendering, local Schema.org JSON-LD, and mobile 4G Core Web Vitals optimization.',
    takeawaysFr: [
      'Générer de vraies pages HTML statiques (HTTP 200 OK) par route au moment du build plutôt que des redirections 404 SPA',
      'Structurer les données locales (Person, Service, BlogPosting, hreflang fr-MA) pour capter les recherches à Fès, Casablanca et Rabat',
      'Optimiser les Core Web Vitals (images compressées, code-splitting lazy, 0ms sans preloader) pour la 4G mobile au Maroc',
    ],
    takeawaysEn: [
      'Generate real static HTTP 200 HTML entry files per route at build time instead of relying on SPA 404 redirects',
      'Embed rich local Schema.org JSON-LD (Person, Service, BlogPosting, hreflang fr-MA) to capture Fez & Morocco search intent',
      'Optimize Core Web Vitals (compressed assets, lazy route splitting, 0ms instant load) for fast Moroccan 4G mobile browsing',
    ],
    sectionsFr: [
      {
        heading: '1. Pourquoi les SPA React classiques peinent à se positionner sur Google Maroc',
        body: "De nombreuses entreprises et développeurs au Maroc déploient des applications React / Vite sur GitHub Pages ou des hébergements statiques en servant un unique fichier index.html. Résultat : lorsque Googlebot visite une URL interne comme /services ou /blog/mon-article, le serveur renvoie souvent un code HTTP 404 avant la redirection client, ce qui freine fortement l'indexation sur des mots-clés locaux comme « développeur Full-Stack Fès » ou « création ERP Maroc ».",
      },
      {
        heading: '2. Le Static SEO Pre-Rendering au moment du build (HTTP 200 garanti)',
        body: "Plutôt que de payer un serveur SSR lourd, une approche redoutablement efficace consiste à exécuter un script Node.js juste après `vite build`. Ce script génère pour chaque route publique un vrai fichier `dist/<route>/index.html` contenant son propre `<title>`, sa `<meta description>`, son `<link rel=\"canonical\">`, ses balises Open Graph et son contenu sémantique `<noscript>`. Google reçoit instantanément une réponse HTTP 200 complète et indexable.",
      },
      {
        heading: '3. Données structurées Schema.org & Ciblage Régional (fr-MA)',
        body: "Pour dominer le référencement naturel dans le secteur tech marocain (Fès-Meknès, Casablanca, Rabat, Tanger), l'ajout d'un graphe JSON-LD combinant `Person`, `Service`, `SoftwareApplication` et `BlogPosting` — couplé à `hreflang=\"fr-MA\"` et un `sitemap.xml` à jour dans Google Search Console — donne à Google une compréhension explicite de votre expertise et de votre zone géographique.",
      },
      {
        heading: '4. Core Web Vitals : la vitesse sur 4G mobile comme levier de classement',
        body: "Au Maroc, plus de 75% des recherches professionnelles passent par mobile. Supprimer les preloaders artificiels (FCP instantané à 0ms), compresser les logos et images de 80%, et découper les pages secondaires (`/blog`, `/services`, `/dashboard`) avec `React.lazy` garantit une expérience fluide et un score Lighthouse proche de 100/100.",
      },
    ],
    sectionsEn: [
      {
        heading: '1. Why Default React SPAs Struggle to Rank on Google Morocco',
        body: 'Many teams deploy React + Vite SPAs with a single index.html file. When Googlebot crawls deep URLs like /services or /blog/my-post on static hosting, it often hits a 404 fallback before client-side routing kicks in — limiting organic visibility for competitive queries across Fez, Casablanca, and Rabat.',
      },
      {
        heading: '2. Build-Time Static SEO Pre-Rendering (Guaranteed HTTP 200)',
        body: 'Running a lightweight Node.js post-build script right after `vite build` generates real `dist/<route>/index.html` entry files for every public page and blog post — injecting route-specific `<title>`, `<meta description>`, canonical URLs, Open Graph tags, JSON-LD, and semantic `<noscript>` markup.',
      },
      {
        heading: '3. Local Schema.org Structured Data & hreflang (fr-MA)',
        body: 'Pairing a clean JSON-LD `@graph` (`Person`, `Service`, `BlogPosting`) with `hreflang="fr-MA"` and an automated `sitemap.xml` submitted to Google Search Console sends crystal-clear relevance signals for regional searches across Morocco.',
      },
      {
        heading: '4. Core Web Vitals on Mobile 4G Networks',
        body: 'Eliminating artificial preloaders (0ms instant paint), optimizing PNG/JPG assets, and code-splitting secondary routes with `React.lazy` ensures sub-second perceived loads on Moroccan mobile networks and top Lighthouse scores.',
      },
    ],
  },
  {
    slug: 'conception-erp-academique-maroc-encg-fes',
    category: 'erp',
    dateISO: '2026-11-25',
    dateLabel: 'Nov 2026',
    readTimeFr: '6 min de lecture',
    readTimeEn: '6 min read',
    tagFr: 'Architecture ERP • Fès, Maroc',
    tagEn: 'ERP Architecture • Fez, Morocco',
    projectLink: '/projects/encg-erp-pfa',
    keywords:
      'ENCG ERP Fès, création ERP Maroc, digitalisation scolarité Maroc, architecture RBAC PostgreSQL, développeur Full-Stack Fès',
    titleFr:
      'Concevoir un ERP Académique Intégré au Maroc (ENCG Fès) : Architecture 3-Tiers, RBAC & Zéro Papier',
    titleEn:
      'Architecting an Integrated Academic ERP in Morocco (ENCG Fez): 3-Tier Design, RBAC & Zero-Paper Workflows',
    summaryFr:
      "Retour d'architecture sur mon Projet de Fin d'Année (UPF × ENCG Fès) : comment digitaliser 100% des processus administratifs et de la scolarité avec sécurité institutionnelle RBAC et génération PDF automatisée.",
    summaryEn:
      'Architecture deep-dive into my End-of-Year Engineering Project (UPF × ENCG Fez): digitalizing administrative and academic (scolarité) workflows with strict RBAC security and automated PDF generation.',
    takeawaysFr: [
      'Séparation stricte de 4 portails (Direction, Scolarité, Enseignants, Étudiants) via JWT & RBAC',
      'Moteur de calcul automatisé des délibérations S1–S10 (compensations, rattrapages, PV de Jury)',
      'Génération PDF instantanée (attestations, relevés de notes, conventions de stage) et audit horodaté',
    ],
    takeawaysEn: [
      'Strict isolation of 4 portals (Direction, Registry, Faculty, Students) enforced via JWT & RBAC',
      'Automated S1–S10 deliberation engine covering continuous assessments, retakes, and Jury minutes',
      'Instant PDF generation (transcripts, enrollment certificates, internship contracts) with audit logs',
    ],
    sectionsFr: [
      {
        heading: '1. Le défi de la digitalisation administrative à Fès et au Maroc',
        body: "Dans de nombreux établissements d'enseignement supérieur et PME au Maroc, la gestion de la scolarité et des flux administratifs repose encore sur des fichiers Excel dispersés et des demandes papier. Dans le cadre de mon Projet de Fin d'Année (PFA 2025/2026 — UPF × ENCG Fès, évalué par Pr. Oussama LAZAAR et Pr. Marwan KZADRI), j'ai conçu ENCG ERP pour unifier toute la chaîne opérationnelle dans une plateforme web sécurisée.",
      },
      {
        heading: '2. Architecture 3-Tiers & Sécurité RBAC multi-acteurs',
        body: "Pour protéger l'intégrité des notes et des dossiers étudiants, le système repose sur 3 couches isolées : une interface réactive React/TypeScript en façade, une API REST protégée par authentification JWT et contrôle d'accès par rôle (RBAC) au centre, et une base PostgreSQL normalisée avec journal d'audit immuable enregistrant chaque action sensible.",
      },
      {
        heading: '3. Moteur de délibérations S1–S10 & Guichet Zéro Papier',
        body: "Le cœur métier automatise le calcul des moyennes par module et semestre, applique les règles de compensation/rattrapage sans erreur humaine, et permet aux étudiants de demander et suivre leurs attestations de scolarité ou conventions de stage en un clic.",
      },
      {
        heading: '4. Qualité logicielle ISTQB® & Confidentialité',
        body: "Le dépôt Git reste strictement privé pour des raisons de sécurité institutionnelle. Chaque module critique a été validé selon une stratégie de test structurée inspirée de la certification internationale ISTQB® Foundation Level.",
      },
    ],
    sectionsEn: [
      {
        heading: '1. The Institutional Digitalization Challenge in Fez & Morocco',
        body: 'Many universities and enterprises in Morocco still rely on fragmented spreadsheets and paper requests for academic registry and administration. As my 2025/2026 End-of-Year Project (PFA — UPF × ENCG Fez, evaluated by Pr. Oussama LAZAAR & Pr. Marwan KZADRI), I engineered ENCG ERP to unify these workflows in one secure web platform.',
      },
      {
        heading: '2. 3-Tier Architecture & Strict Multi-Role RBAC',
        body: 'To safeguard sensitive grades and student records, the system separates 3 clean layers: a reactive React/TypeScript frontend, a JWT + RBAC-guarded REST API core, and a normalized PostgreSQL database paired with immutable timestamped audit trails.',
      },
      {
        heading: '3. Automated S1–S10 Deliberation Engine & Zero-Paper Portal',
        body: 'The business rules engine computes semester grades, handles module compensations and retakes automatically, and generates verified PDF transcripts, enrollment certificates, and Jury minutes on demand.',
      },
      {
        heading: '4. ISTQB® Software Quality & Institutional Security',
        body: 'The Git repository remains private for institutional confidentiality, while every core calculation path is verified using ISTQB® Foundation Level testing practices.',
      },
    ],
  },
  {
    slug: 'build-with-gemma-hackathon-casablanca-1ere-place',
    category: 'ai',
    dateISO: '2026-07-28',
    dateLabel: 'Jul 2026',
    readTimeFr: '4 min de lecture',
    readTimeEn: '4 min read',
    tagFr: 'IA & LLMs • 1ère Place Casablanca',
    tagEn: 'AI & LLMs • 1st Place Casablanca',
    keywords:
      'Build with Gemma Hackathon Maroc, Technopark Casablanca IA, Google Gemma LLMs Maroc, développeur IA Fès Maroc',
    titleFr:
      '1ère Place au Build with Gemma Hackathon (Technopark Casablanca) : Orchestrer des LLMs Open-Weight en Production',
    titleEn:
      '1st Place at Build with Gemma Hackathon (Technopark Casablanca): Orchestrating Open-Weight LLMs',
    summaryFr:
      "Comment nous avons conçu un pipeline IA rapide, fiable et structuré avec les modèles open-weight Google Gemma pour remporter la 1ère place au Technopark Casablanca.",
    summaryEn:
      'How we engineered a low-latency, structured AI pipeline powered by Google Gemma open-weight models to win 1st Place at Technopark Casablanca.',
    takeawaysFr: [
      'Découpage des prompts en micro-étapes déterministes avec validation stricte des schémas JSON',
      'Réduction drastique de la latence par pruning de contexte et mise en cache',
      'UX React fluide + garde-fous défensifs garantissant une démo « zéro crash » devant le jury',
    ],
    takeawaysEn: [
      'Deterministic micro-step inference pipelines with strict JSON schema validation',
      'Aggressive context pruning and caching for sub-second perceived responsiveness',
      'Fluid React UX paired with defensive fallbacks for a zero-crash live jury demo',
    ],
    sectionsFr: [
      {
        heading: '1. Pourquoi les modèles Open-Weight (Gemma) changent la donne au Maroc',
        body: "Lors du Build with Gemma Hackathon au Technopark Casablanca (organisé par GDGC ENSAB, Google Gemma Team et AI Crafters), notre conviction était simple : les entreprises marocaines ont besoin de solutions IA souveraines, rapides et maîtrisées en coûts. Les modèles open-weight légers comme Google Gemma répondent parfaitement à ce besoin lorsqu'ils sont bien orchestrés.",
      },
      {
        heading: '2. Architecture modulaire vs Prompt monolithique',
        body: "Plutôt que d'envoyer un énorme prompt lent et imprévisible, nous avons découpé le flux en étapes courtes à sortie JSON strictement validée. Résultat : des réponses ultra-rapides, exploitables directement par l'interface React.",
      },
      {
        heading: '3. Ce qui fait gagner un Hackathon IA',
        body: "Le modèle IA ne représente que 30% de la victoire. Les 70% restants reposent sur la qualité d'ingénierie logicielle : gestion propre des cas limites, clarté de l'interface et démonstration orientée valeur métier réelle.",
      },
    ],
    sectionsEn: [
      {
        heading: '1. Why Open-Weight Models (Google Gemma) Matter in Morocco',
        body: 'At the Build with Gemma Hackathon at Technopark Casablanca (GDGC ENSAB, Google Gemma Team & AI Crafters), our goal was proving that lightweight open-weight LLMs can power fast, cost-effective, sovereign AI applications when engineered properly.',
      },
      {
        heading: '2. Modular Inference Pipelines vs. Monolithic Prompts',
        body: 'Instead of sending slow monolithic prompts, we decomposed tasks into short, schema-validated JSON steps — delivering crisp latency and predictable UI integration.',
      },
      {
        heading: '3. What Actually Wins a Competitive AI Hackathon',
        body: 'The model call is only 30% of the outcome. The decisive 70% is software engineering discipline: resilient error handling, clear UX, and tangible business value during live jury evaluation.',
      },
    ],
  },
  {
    slug: 'tests-logiciels-istqb-automatisation-selenium-maroc',
    category: 'qa',
    dateISO: '2026-09-18',
    dateLabel: 'Sep 2026',
    readTimeFr: '5 min de lecture',
    readTimeEn: '5 min read',
    tagFr: 'QA & ISTQB® • Automatisation',
    tagEn: 'QA & ISTQB® • Automation',
    keywords:
      'testeur QA ISTQB Maroc, automatisation Selenium Python Fès, qualité logicielle Maroc, Shift-Left Testing React Node.js',
    titleFr:
      'Shift-Left Testing au Maroc : Pourquoi la certification ISTQB® et Selenium renforcent le développement Full-Stack',
    titleEn:
      'Shift-Left Testing in Practice: Why ISTQB® Certification & Selenium Make Full-Stack Systems Stronger',
    summaryFr:
      "Comment combiner 4+ ans d'automatisation Python/Selenium et la méthodologie internationale ISTQB® CTFL pour livrer des applications web et ERP sans régressions critiques.",
    summaryEn:
      'Combining 4+ years of Python/Selenium automation and international ISTQB® CTFL rigor to ship web apps and ERPs with zero critical regressions.',
    takeawaysFr: [
      'Intégration des tests dès la conception (Shift-Left) plutôt qu’en fin de sprint',
      'Automatisation Python/Selenium des parcours critiques (Auth, Paiement, Formulaires, Délibérations)',
      'Validation des états de secours (Fallbacks réseau) pour une résilience maximale sur 4G mobile',
    ],
    takeawaysEn: [
      'Embedding QA assertions from day one (Shift-Left) instead of late-stage patching',
      'Automated Python/Selenium E2E suites covering auth, forms, and core business calculations',
      'Resilient network fallback patterns ensuring rock-solid UX on mobile networks',
    ],
    sectionsFr: [
      {
        heading: '1. Briser la barrière entre Dev Full-Stack et QA',
        body: "Après plus de 4 ans à concevoir des scripts d'automatisation Python/Selenium chez E-Market Solutions à Fès et l'obtention de la certification internationale ISTQB® Foundation Level (GASQ), j'aborde chaque fonctionnalité React, Node.js ou Spring Boot avec un réflexe d'analyse des risques dès la première ligne de code.",
      },
      {
        heading: '2. Quoi automatiser en priorité sur une application métier ?',
        body: "Inutile de tout tester aveuglément. La priorité va aux flux à fort impact métier : authentification & permissions RBAC, soumission de formulaires critiques, calculs financiers/académiques et intégrité des réponses API.",
      },
      {
        heading: '3. Impact direct sur la vitesse de livraison',
        body: "Contrairement aux idées reçues, une suite de tests ciblée accélère les mises en production : chaque déploiement est vérifié automatiquement en quelques minutes, sans crainte de casser l'existant.",
      },
    ],
    sectionsEn: [
      {
        heading: '1. Bridging Full-Stack Development and Software QA',
        body: 'With 4+ years building Python/Selenium automation tooling in Fez and holding the international ISTQB® Foundation Level certification (GASQ), I design every React, Node.js, and Spring Boot feature with risk-based testing from day one.',
      },
      {
        heading: '2. Prioritizing High-ROI Automated Test Coverage',
        body: 'Effective QA focuses on high-impact user flows: RBAC authentication guards, critical form submissions, core calculation engines, and API contract stability.',
      },
      {
        heading: '3. Faster, Safer Production Releases',
        body: 'Targeted automated regression suites accelerate shipping speed — giving teams and clients confidence that every update improves the product without breaking production.',
      },
    ],
  },
  {
    slug: 'rally-ia-merzouga-nasa-space-apps-prototypage-48h',
    category: 'ai',
    dateISO: '2026-11-16',
    dateLabel: 'Nov 2026',
    readTimeFr: '5 min de lecture',
    readTimeEn: '5 min read',
    tagFr: 'Hackathons • NASA & Rally IA',
    tagEn: 'Hackathons • NASA & Rally IA',
    keywords:
      'NASA Space Apps Maroc 2026, Rally IA Future Lab Merzouga, AI Made in Morocco, ingénieur informatique UPF Fès',
    titleFr:
      'De Merzouga (Rally IA Future Lab) au NASA Space Apps 2026 : Playbook d’ingénierie pour livrer un MVP en 48h',
    titleEn:
      'From Rally IA Merzouga to NASA Space Apps 2026: An Engineering Playbook for Shipping MVPs in 48 Hours',
    summaryFr:
      "Méthodologie concrète tirée de mes participations au Rally IA Future Lab (AI Made in Morocco) et au NASA Space Apps Challenge (Galactic Problem Solver).",
    summaryEn:
      'Practical engineering playbook forged at Rally IA Future Lab (Merzouga) and the 2026 NASA Space Apps Challenge (Galactic Problem Solver).',
    takeawaysFr: [
      'H0–H6 : Cadrage strict du problème, schéma PostgreSQL/Supabase et contrat d’API verrouillé',
      'H6–H36 : Livraison parallèle Frontend/Backend/IA avec déploiement continu dès la 12ème heure',
      'H36–H48 : Gel des features, chasse aux bugs critiques et pitch centré sur l’impact mesurable',
    ],
    takeawaysEn: [
      'H0–H6: Ruthless problem scoping, PostgreSQL/Supabase schema, and locked API contract',
      'H6–H36: Parallel Frontend/Backend/AI execution with continuous cloud deployment from hour 12',
      'H36–H48: Strict feature freeze, edge-case QA pass, and impact-driven live demo',
    ],
    sectionsFr: [
      {
        heading: '1. Deux défis exigeants : Rally IA Merzouga & NASA Space Apps',
        body: "Être sélectionné au Rally IA Future Lab à Merzouga (sous le Haut Patronage de S.M. le Roi Mohammed VI — initiative « AI Made in Morocco ») puis recevoir la distinction « Galactic Problem Solver » au 2026 NASA Space Apps Challenge m'a appris à transformer une idée complexe en produit déployé en 48 heures chrono.",
      },
      {
        heading: '2. Le découpage temporel 6h / 30h / 12h',
        body: "Les 6 premières heures servent uniquement à figer l'architecture de données et les contrats d'API. Les 30 heures suivantes sont dédiées au développement parallèle avec un lien déployé dès H12. Enfin, les 12 dernières heures imposent un gel strict des nouvelles features pour tester, stabiliser et préparer une démonstration mémorable.",
      },
    ],
    sectionsEn: [
      {
        heading: '1. Two High-Intensity Arenas: Rally IA Merzouga & NASA Space Apps',
        body: 'Being selected for Rally IA Future Lab in Merzouga ("AI Made in Morocco" under High Royal Patronage) and earning the "Galactic Problem Solver" award at the 2026 NASA Space Apps Challenge forged a battle-tested rapid execution playbook.',
      },
      {
        heading: '2. The 6h / 30h / 12h Delivery Split',
        body: 'Spend the first 6 hours locking database schemas and API contracts. Dedicate the next 30 hours to parallel execution with continuous deployment from hour 12. Reserve the final 12 hours strictly for feature freeze, edge-case testing, and demo polish.',
      },
    ],
  },
];

export function getBlogPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug) || null;
}
