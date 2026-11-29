import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

/**
 * Dynamic SPA SEO Controller
 * Updates document title, meta description, canonical URL, Open Graph tags, and html lang attribute
 * whenever route or language changes.
 */
export default function SEOHead({ title, description, path }) {
  const { i18n } = useTranslation();
  const location = useLocation();
  const isFr = i18n.language?.startsWith('fr');

  useEffect(() => {
    const cleanPath = path || location.pathname || '/';
    const canonicalUrl = `https://radouane.elasri.cloud${cleanPath === '/' ? '/' : cleanPath}`;

    const defaultTitle = isFr
      ? 'Radouane EL-ASRI | Développeur Full-Stack, Ingénieur IA & QA Certifié ISTQB® à Fès, Maroc'
      : 'Radouane EL-ASRI | Full-Stack Software Engineer, AI Developer & ISTQB® Certified Tester (Fez, Morocco)';

    const defaultDesc = isFr
      ? "Radouane EL-ASRI — Développeur Full-Stack et Ingénieur Logiciel à Fès, Maroc. Expert en création d'applications web & ERP (ENCG ERP, ENS Fès, React, Node.js, Spring Boot, Supabase), Intégration IA (1er Prix Build with Gemma, NASA Space Apps, Rally IA) et Tests Logiciels Certifiés ISTQB®."
      : 'Portfolio of Radouane EL-ASRI — Full-Stack Software Engineer in Fez, Morocco. Specializing in ERP & Web Applications (ENCG ERP, React 19, Node.js, Spring Boot, Supabase), AI Integration (1st Place Build with Gemma, NASA Space Apps, Rally IA) and ISTQB® Certified QA Automation.';

    const finalTitle = title || defaultTitle;
    const finalDesc = description || defaultDesc;

    document.title = finalTitle;
    document.documentElement.lang = isFr ? 'fr-MA' : 'en';

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', finalDesc);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('meta[property="og:title"]', 'content', finalTitle);
    setMeta('meta[property="og:description"]', 'content', finalDesc);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', finalTitle);
    setMeta('meta[name="twitter:description"]', 'content', finalDesc);
  }, [title, description, path, location.pathname, isFr]);

  return null;
}
