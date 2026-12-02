import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BLOG_POSTS } from '../src/data/blogPosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const BASE_URL = 'https://radouane.elasri.cloud';

const baseHtmlPath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(baseHtmlPath)) {
  console.error('❌ dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml({ route, title, description, keywords, jsonLd, noscriptHtml }) {
  const canonicalUrl = `${BASE_URL}${route === '/' ? '/' : route}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  if (keywords) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="keywords" content="${escapeHtml(keywords)}" />`
    );
  }

  if (jsonLd) {
    const ldTag = `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`;
    html = html.replace('</head>', ldTag);
  }

  if (noscriptHtml) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript>${noscriptHtml}</noscript>`
    );
  }

  return html;
}

const ROUTES = [
  {
    route: '/services',
    title:
      'Services Développement Web Full-Stack, Création ERP, IA & QA ISTQB® à Fès, Maroc | Radouane EL-ASRI',
    description:
      'Développeur Full-Stack Freelance & Ingénieur Logiciel à Fès, Maroc : systèmes ERP sur mesure (ENCG ERP), applications React/Node.js/Spring Boot, intégration IA Google Gemma et tests automatisés ISTQB®.',
    keywords:
      'création ERP Maroc, développeur web freelance Fès, développeur React Node.js Maroc, intégration IA Maroc, testeur QA ISTQB Fès, Radouane EL-ASRI',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Développement Full-Stack, Création ERP, Intégration IA & Tests Logiciels ISTQB®',
      provider: {
        '@type': 'Person',
        name: 'Radouane EL-ASRI',
        url: BASE_URL,
      },
      areaServed: ['Fès', 'Meknès', 'Casablanca', 'Rabat', 'Tanger', 'Maroc'],
      url: `${BASE_URL}/services`,
    },
    noscriptHtml:
      '<main><h1>Services Développement Web Full-Stack, ERP, IA & QA ISTQB® à Fès, Maroc — Radouane EL-ASRI</h1><p>Systèmes ERP sur mesure, Applications React/Node.js/Spring Boot, Intégration IA Google Gemma et Automatisation QA ISTQB® à Fès et au Maroc.</p></main>',
  },
  {
    route: '/blog',
    title: 'Blog Technique & Études de Cas (ERP, IA, ISTQB®) à Fès, Maroc | Radouane EL-ASRI',
    description:
      "Articles techniques et retours d'expérience en ingénierie logicielle au Maroc : architecture ENCG ERP Fès, 1ère place Build with Gemma Casablanca, NASA Space Apps, Rally IA Merzouga et QA ISTQB®.",
    keywords:
      'blog développeur Maroc, architecture ERP Fès, Build with Gemma Casablanca, ISTQB Selenium Maroc, NASA Space Apps Maroc, Radouane EL-ASRI',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Blog Technique — Radouane EL-ASRI (Fès, Maroc)',
      url: `${BASE_URL}/blog`,
      author: { '@type': 'Person', name: 'Radouane EL-ASRI', url: BASE_URL },
    },
    noscriptHtml: `<main><h1>Blog Technique — Radouane EL-ASRI (Fès, Maroc)</h1><ul>${BLOG_POSTS.map(
      (p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.titleFr)}</a></li>`
    ).join('')}</ul></main>`,
  },
  {
    route: '/certificates',
    title:
      'Certificats ISTQB® & Prix Hackathons (Build with Gemma 1er Prix, NASA Space Apps, Rally IA) | Radouane EL-ASRI',
    description:
      'Certifications vérifiées de Radouane EL-ASRI : ISTQB® Foundation Level (GASQ), 1ère Place Build with Gemma Hackathon Casablanca, Galactic Problem Solver NASA Space Apps 2026 et Rally IA Merzouga.',
    keywords:
      'ISTQB Maroc, certificats développeur Fès, Build with Gemma 1st place, NASA Space Apps Morocco, Rally IA Merzouga',
    noscriptHtml:
      '<main><h1>Certificats & Prix Hackathons — Radouane EL-ASRI</h1><p>ISTQB® CTFL, 1ère Place Build with Gemma Casablanca, NASA Space Apps Galactic Problem Solver, Rally IA Future Lab Merzouga.</p></main>',
  },
  {
    route: '/projects/encg-erp-pfa',
    title:
      'ENCG ERP (PFA 2025/2026 — UPF × ENCG Fès) : Digitalisation Totale Administrative & Scolarité | Radouane EL-ASRI',
    description:
      "Étude de cas du Projet de Fin d'Année ENCG ERP conçu par Radouane EL-ASRI pour l'ENCG Fès (USMBA) : architecture 3-tiers, 4 portails RBAC, moteur de délibérations S1–S10 et guichet zéro papier.",
    keywords:
      'ENCG ERP Fès, PFA UPF Fès, ERP gestion scolarité Maroc, digitalisation université Maroc, Radouane EL-ASRI',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'ENCG ERP — Plateforme Intégrée de Gestion Académique & Administrative (ENCG Fès)',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      author: { '@type': 'Person', name: 'Radouane EL-ASRI', url: BASE_URL },
      url: `${BASE_URL}/projects/encg-erp-pfa`,
    },
    noscriptHtml:
      '<main><h1>ENCG ERP — Digitalisation Totale Administrative & Scolarité (ENCG Fès)</h1><p>Projet de Fin d’Année (UPF × ENCG Fès) réalisé par Radouane EL-ASRI. Architecture 3-tiers, 4 portails RBAC, calcul des délibérations et génération PDF.</p></main>',
  },
  ...BLOG_POSTS.map((post) => ({
    route: `/blog/${post.slug}`,
    title: `${post.titleFr} | Radouane EL-ASRI`,
    description: post.summaryFr,
    keywords: post.keywords,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.titleFr,
      description: post.summaryFr,
      datePublished: post.dateISO,
      dateModified: post.dateISO,
      inLanguage: 'fr-MA',
      keywords: post.keywords,
      author: { '@type': 'Person', name: 'Radouane EL-ASRI', url: BASE_URL },
      mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
    },
    noscriptHtml: `<article><h1>${escapeHtml(post.titleFr)}</h1><p>${escapeHtml(
      post.summaryFr
    )}</p>${post.sectionsFr
      .map((s) => `<h2>${escapeHtml(s.heading)}</h2><p>${escapeHtml(s.body)}</p>`)
      .join('')}</article>`,
  })),
];

for (const cfg of ROUTES) {
  const outDir = path.join(DIST_DIR, cfg.route.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'index.html');
  fs.writeFileSync(outPath, buildRouteHtml(cfg), 'utf8');
  console.log(`✓ Pre-rendered SEO route: ${cfg.route}/index.html`);
}

// Ensure GitHub Pages SPA 404 fallback also exists cleanly
fs.copyFileSync(baseHtmlPath, path.join(DIST_DIR, '404.html'));
console.log(`✓ Synced dist/404.html SPA fallback (${ROUTES.length} static SEO routes generated)`);
