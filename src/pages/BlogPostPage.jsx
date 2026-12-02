import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Clock, Calendar, Share2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import { showToast } from '../components/ToastViewport';
import { BLOG_POSTS, getBlogPostBySlug } from '../data/blogPosts';

export default function BlogPostPage() {
  const { slug } = useParams();
  const { isDarkMode: dark } = useTheme();
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const post = getBlogPostBySlug(slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  // Inject Article JSON-LD dynamically for rich Google search snippets
  useEffect(() => {
    if (!post) return;
    const scriptId = 'blogposting-jsonld';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: isFr ? post.titleFr : post.titleEn,
      description: isFr ? post.summaryFr : post.summaryEn,
      datePublished: post.dateISO,
      dateModified: post.dateISO,
      inLanguage: isFr ? 'fr-MA' : 'en',
      keywords: post.keywords,
      author: {
        '@type': 'Person',
        name: 'Radouane EL-ASRI',
        url: 'https://radouane.elasri.cloud',
      },
      publisher: {
        '@type': 'Person',
        name: 'Radouane EL-ASRI',
      },
      mainEntityOfPage: `https://radouane.elasri.cloud/blog/${post.slug}`,
    });
    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [post, isFr]);

  if (!post) {
    return (
      <div
        className={`min-h-screen font-sans ${
          dark ? 'bg-[#09090b] text-zinc-50' : 'bg-[#fafafa] text-zinc-950'
        }`}
      >
        <Navbar />
        <main className="max-w-3xl mx-auto px-6 pt-36 pb-24 text-center">
          <h1 className="font-head font-bold text-3xl mb-4">
            {isFr ? 'Article introuvable' : 'Article not found'}
          </h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-700 text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {isFr ? 'Retour au Blog' : 'Back to Blog'}
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const title = isFr ? post.titleFr : post.titleEn;
  const summary = isFr ? post.summaryFr : post.summaryEn;
  const tag = isFr ? post.tagFr : post.tagEn;
  const readTime = isFr ? post.readTimeFr : post.readTimeEn;
  const takeaways = isFr ? post.takeawaysFr : post.takeawaysEn;
  const sections = isFr ? post.sectionsFr : post.sectionsEn;
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast(isFr ? "Lien de l'article copié" : 'Article link copied');
  };

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
        dark ? 'bg-[#09090b] text-zinc-50' : 'bg-[#fafafa] text-zinc-950'
      }`}
    >
      <SEOHead
        path={`/blog/${post.slug}`}
        title={`${title} | Radouane EL-ASRI`}
        description={summary}
      />
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <div className="flex items-center justify-between gap-4 mb-10">
          <Link
            to="/blog"
            className={`inline-flex items-center gap-2 text-xs font-mono font-medium transition-colors ${
              dark ? 'text-zinc-400 hover:text-zinc-100' : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isFr ? 'Tous les articles' : 'All articles'}</span>
          </Link>

          <button
            type="button"
            onClick={handleShare}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              dark
                ? 'border-zinc-800 text-zinc-300 hover:bg-zinc-900'
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{isFr ? 'Partager' : 'Share'}</span>
          </button>
        </div>

        <article>
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-4">
              <span
                className={`px-2.5 py-1 rounded-md border font-medium ${
                  dark
                    ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-300'
                    : 'bg-indigo-50 border-indigo-200 text-indigo-700'
                }`}
              >
                {tag}
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-500">
                <Calendar className="w-3.5 h-3.5" />
                {post.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-zinc-500">
                <Clock className="w-3.5 h-3.5" />
                {readTime}
              </span>
            </div>

            <h1 className="font-head font-bold text-3xl sm:text-4xl xl:text-[2.65rem] leading-[1.15] tracking-tight mb-5">
              {title}
            </h1>

            <p
              className={`text-base sm:text-lg leading-relaxed ${
                dark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              {summary}
            </p>
          </header>

          {/* Key Takeaways Box */}
          <div
            className={`rounded-2xl p-6 mb-10 border ${
              dark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-2xs'
            }`}
          >
            <div className="text-[11px] font-mono uppercase tracking-widest font-semibold text-indigo-600 dark:text-indigo-400 mb-3">
              {isFr ? 'Points Clés de l’Étude' : 'Key Engineering Takeaways'}
            </div>
            <ul className="space-y-2.5 text-sm">
              {takeaways.map((item, idx) => (
                <li
                  key={idx}
                  className={`flex items-start gap-2.5 ${dark ? 'text-zinc-300' : 'text-zinc-700'}`}
                >
                  <span className="text-indigo-500 font-bold">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="space-y-9">
            {sections.map((sec, idx) => (
              <section key={idx}>
                <h2 className="font-head font-bold text-xl sm:text-2xl tracking-tight mb-3">
                  {sec.heading}
                </h2>
                <p
                  className={`text-base leading-[1.8] ${
                    dark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* Contextual CTA Footer inside Article */}
          <div
            className={`mt-14 p-6 sm:p-7 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              dark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-2xs'
            }`}
          >
            <div>
              <p className="font-head font-bold text-base">
                {isFr
                  ? 'Besoin d’un Ingénieur Full-Stack, ERP ou QA ISTQB® à Fès / Maroc ?'
                  : 'Looking for a Full-Stack, Custom ERP or ISTQB® QA Engineer in Morocco?'}
              </p>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                {isFr
                  ? 'Discutons de votre projet ou opportunité d’ingénierie.'
                  : 'Let’s discuss your next web platform, ERP, or engineering role.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              {post.projectLink && (
                <Link
                  to={post.projectLink}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                    dark
                      ? 'border-zinc-700 text-zinc-200 hover:border-indigo-500'
                      : 'border-zinc-300 text-zinc-800 hover:border-zinc-950'
                  }`}
                >
                  <span>ENCG ERP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
              <Link
                to="/services"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  dark
                    ? 'bg-zinc-100 text-zinc-950 hover:bg-white'
                    : 'bg-zinc-950 text-white hover:bg-indigo-700'
                }`}
              >
                <span>{isFr ? 'Voir les Services' : 'Explore Services'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </article>

        {/* Related Articles (Internal SEO Linking) */}
        <div className="mt-16 pt-10 border-t border-zinc-200 dark:border-zinc-800">
          <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-5">
            {isFr ? 'Autres Articles' : 'More Engineering Notes'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                to={`/blog/${rel.slug}`}
                className={`group p-5 rounded-xl border transition-colors ${
                  dark
                    ? 'bg-zinc-900/40 border-zinc-800 hover:border-indigo-500/40'
                    : 'bg-white border-zinc-200 hover:border-indigo-300'
                }`}
              >
                <div className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 mb-1.5">
                  {isFr ? rel.tagFr : rel.tagEn}
                </div>
                <div className="font-head font-semibold text-sm leading-snug group-hover:text-indigo-500 transition-colors">
                  {isFr ? rel.titleFr : rel.titleEn}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
