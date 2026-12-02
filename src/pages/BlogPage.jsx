import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Clock,
  Search,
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
import { BLOG_POSTS } from '../data/blogPosts';

const CATEGORY_ICON = {
  erp: Building2,
  ai: Trophy,
  qa: ShieldCheck,
};

export default function BlogPage() {
  const { isDarkMode: dark } = useTheme();
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: isFr ? 'Tous les articles' : 'All Posts' },
    { id: 'erp', label: isFr ? 'Architecture ERP' : 'ERP Architecture' },
    { id: 'ai', label: isFr ? 'IA & Hackathons' : 'AI & Hackathons' },
    { id: 'qa', label: 'QA & ISTQB®' },
  ];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((art) => {
      const title = isFr ? art.titleFr : art.titleEn;
      const summary = isFr ? art.summaryFr : art.summaryEn;
      const tag = isFr ? art.tagFr : art.tagEn;
      const matchesCat = selectedCategory === 'all' || art.category === selectedCategory;
      const matchesQuery =
        !q ||
        title.toLowerCase().includes(q) ||
        summary.toLowerCase().includes(q) ||
        tag.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery, isFr]);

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
            ? 'Blog Technique & Études de Cas (ERP, IA, ISTQB®) à Fès, Maroc | Radouane EL-ASRI'
            : 'Engineering Blog & Case Studies (ERP, AI, ISTQB®) — Fez, Morocco | Radouane EL-ASRI'
        }
        description={
          isFr
            ? "Notes d'ingénierie logicielle, étude de cas ENCG ERP Fès, retours de hackathons (Build with Gemma Casablanca, NASA Space Apps, Rally IA) et QA certifié ISTQB® au Maroc."
            : 'Software engineering write-ups, ENCG ERP Fez case study, hackathon breakdowns (Build with Gemma Casablanca, NASA Space Apps, Rally IA), and ISTQB® QA practices in Morocco.'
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

        <header className="mb-12">
          <div className="section-tag mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isFr ? 'Journal d’Ingénierie • Fès & Maroc' : 'Engineering Journal • Fez & Morocco'}</span>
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
              ? "Articles techniques dédiés à l'architecture ERP (ENCG Fès), à l'intégration de modèles IA open-weight (Google Gemma) et à l'assurance qualité logicielle certifiée ISTQB® au Maroc."
              : 'In-depth technical articles on custom ERP architecture (ENCG Fez), open-weight LLM workflows (Google Gemma), and ISTQB®-certified QA engineering in Morocco.'}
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

        {/* Articles Grid (Each card links to its own SEO-indexable /blog/:slug URL) */}
        {filteredArticles.length === 0 ? (
          <div
            className={`text-center py-16 rounded-2xl border ${
              dark
                ? 'border-zinc-800 bg-zinc-900/30 text-zinc-400'
                : 'border-zinc-200 bg-white text-zinc-600'
            }`}
          >
            {isFr ? 'Aucun article ne correspond à votre recherche.' : 'No articles match your search.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((art, idx) => {
              const Icon = art.slug.includes('nasa') ? Cpu : CATEGORY_ICON[art.category] || BookOpen;
              const title = isFr ? art.titleFr : art.titleEn;
              const summary = isFr ? art.summaryFr : art.summaryEn;
              const tag = isFr ? art.tagFr : art.tagEn;
              const readTime = isFr ? art.readTimeFr : art.readTimeEn;

              return (
                <motion.div
                  key={art.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <Link to={`/blog/${art.slug}`} className="block h-full">
                    <SpotlightCard
                      className={`group rounded-2xl p-6 border h-full flex flex-col transition-all ${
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
                          {tag}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                          <Clock className="w-3 h-3" />
                          {readTime}
                        </span>
                      </div>

                      <h2
                        className={`font-head font-bold text-lg sm:text-xl leading-snug mb-3 transition-colors ${
                          dark
                            ? 'text-zinc-100 group-hover:text-indigo-400'
                            : 'text-zinc-950 group-hover:text-indigo-700'
                        }`}
                      >
                        {title}
                      </h2>

                      <p
                        className={`text-sm leading-relaxed mb-6 flex-1 ${
                          dark ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                      >
                        {summary}
                      </p>

                      <div
                        className={`pt-4 border-t flex items-center justify-between text-xs font-semibold ${
                          dark ? 'border-zinc-800 text-zinc-300' : 'border-zinc-100 text-zinc-800'
                        }`}
                      >
                        <span className="font-mono text-zinc-500 font-normal">{art.dateLabel}</span>
                        <span className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                          {isFr ? 'Lire l’article' : 'Read article'}
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </SpotlightCard>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
