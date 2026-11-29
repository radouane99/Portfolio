import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  Github,
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  Star,
  Zap,
  TrendingUp,
  Filter,
  Search,
  X,
  Eye,
  Lock,
} from 'lucide-react';
import LogoLoop from '../hooks/LogoLoop';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiFigma,
  SiGithub,
} from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { getProjects, ENCG_ERP_PROJECT } from '../services/projectsService';
import { useTheme } from '../contexts/ThemeContext';
import SpotlightCard from './SpotlightCard';

const scrollToSection = (e, sectionId) => {
  e.preventDefault();
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
};

const techLogos = [
  { node: <SiReact />, title: 'React', href: 'https://react.dev' },
  { node: <SiNextdotjs />, title: 'Next.js', href: 'https://nextjs.org' },
  { node: <SiTypescript />, title: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  { node: <SiNodedotjs />, title: 'Node.js', href: 'https://nodejs.org' },
  { node: <SiMongodb />, title: 'MongoDB', href: 'https://mongodb.com' },
  { node: <SiFigma />, title: 'Figma', href: 'https://figma.com' },
  { node: <SiGithub />, title: 'GitHub', href: 'https://github.com' },
];

const ProjectsSection = () => {
  const { isDarkMode: drakeMode } = useTheme();
  const { t, i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const FALLBACK_PROJECTS = [
    {
      id: ENCG_ERP_PROJECT.id,
      title: ENCG_ERP_PROJECT.title,
      description: ENCG_ERP_PROJECT.tagline,
      image: ENCG_ERP_PROJECT.image_url,
      technologies: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'Tailwind CSS', 'Supabase'],
      category: 'fullstack',
      status: 'completed',
      featured: true,
      isPrivateRepo: true,
      year: '2026',
      liveUrl: '#',
      githubUrl: 'private',
    },
    {
      id: 'p1',
      title: t('portfolio.fb_p1_title'),
      description: t('portfolio.fb_p1_desc'),
      image:
        'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'Node.js', 'Tailwind CSS', 'Stripe'],
      category: 'fullstack',
      status: 'completed',
      year: '2024',
      liveUrl: '#',
      githubUrl: 'https://github.com/radouane99',
    },
    {
      id: 'p2',
      title: t('portfolio.fb_p2_title'),
      description: t('portfolio.fb_p2_desc'),
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000',
      technologies: ['Next.js', 'OpenAI', 'TypeScript', 'Supabase'],
      category: 'ai',
      status: 'completed',
      year: '2024',
      liveUrl: '#',
      githubUrl: 'https://github.com/radouane99',
    },
    {
      id: 'p3',
      title: t('portfolio.fb_p3_title'),
      description: t('portfolio.fb_p3_desc'),
      image:
        'https://images.unsplash.com/photo-1551288049-bbdac8626ad1?auto=format&fit=crop&q=80&w=1000',
      technologies: ['React', 'D3.js', 'Firebase', 'DataViz'],
      category: 'data',
      status: 'completed',
      year: '2023',
      liveUrl: '#',
      githubUrl: 'https://github.com/radouane99',
    },
  ];

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef(null);

  const mapCategory = (category) => {
    const categoryMap = {
      fullstack: 'fullstack',
      'AI/ML': 'ai',
      ai: 'ai',
      data: 'data',
    };
    return categoryMap[category] || 'fullstack';
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data, error } = await getProjects();
        if (!error && data && data.length > 0) {
          const transformedProjects = data.map((project) => {
            const technologies = project.technologies || [];
            return {
              id: project.id,
              title: project.title,
              description: project.description,
              image:
                project.image_url ||
                'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
              technologies: technologies.map((tech) => tech.name || tech),
              technologies_data: technologies,
              category: mapCategory(project.category),
              status: 'completed',
              liveUrl: project.live_url || '#',
              githubUrl: project.github_url || '#',
              isPrivateRepo:
                Boolean(project.is_private_repo) ||
                project.github_url === 'private' ||
                (project.title || '').toLowerCase().includes('encg erp'),
              featured: Boolean(project.featured) || (project.title || '').toLowerCase().includes('encg erp'),
              year: project.year || (project.created_at
                ? new Date(project.created_at).getFullYear().toString()
                : '2026'),
              highlights: [],
            };
          });
          setProjects(transformedProjects);
        }
      } catch (err) {
        console.error('[MySkills] Error in fetchProjects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => {
      if (sectionRef.current) {
        sectionRef.current
          .querySelectorAll('.reveal')
          .forEach((el) => el.classList.add('visible'));
      }
    }, 800);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const revealEls = sectionRef.current?.querySelectorAll('.reveal');
    if (revealEls) {
      revealEls.forEach((el) => observer.observe(el));
    }

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [loading, projects.length, activeFilter, searchQuery]);

  const categories = [
    {
      id: 'all',
      label: t('portfolio.all_projects'),
      count: projects.length,
      icon: <Zap className="w-4 h-4" />,
    },
    {
      id: 'fullstack',
      label: t('portfolio.fullstack'),
      count: projects.filter((p) => p.category === 'fullstack').length,
      icon: <TrendingUp className="w-4 h-4" />,
    },
    {
      id: 'ai',
      label: t('portfolio.ai'),
      count: projects.filter((p) => p.category === 'ai').length,
      icon: <Star className="w-4 h-4" />,
    },
    {
      id: 'data',
      label: t('portfolio.data'),
      count: projects.filter((p) => p.category === 'data').length,
      icon: <Filter className="w-4 h-4" />,
    },
  ].filter((cat) => cat.id === 'all' || cat.count > 0);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
    if (!matchesCategory) return false;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;

    const titleMatch = (project.title || '').toLowerCase().includes(q);
    const descMatch = (project.description || '').toLowerCase().includes(q);
    const techMatch = (project.technologies || []).some((tech) =>
      String(typeof tech === 'object' ? tech.name : tech)
        .toLowerCase()
        .includes(q)
    );
    return titleMatch || descMatch || techMatch;
  });

  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  const ProjectCard = ({ project }) => {
    const title = project.title || '';
    const description = project.description || '';
    const techs = project.technologies_data || project.technologies || [];
    const hasLive = project.liveUrl && project.liveUrl !== '#';
    const isPrivate = Boolean(project.isPrivateRepo) || project.githubUrl === 'private';
    const hasGithub = !isPrivate && project.githubUrl && project.githubUrl !== '#';

    return (
      <SpotlightCard
        maxTilt={4}
        className={`cursor-target group relative rounded-3xl border overflow-hidden h-full flex flex-col card-hover ${
          drakeMode
            ? 'bg-white/[0.04] border-white/10 card-hover-dark'
            : 'bg-white border-violet-100 card-hover-light shadow-sm'
        }`}
      >
        {/* Image with Overlay */}
        <Link to={`/projects/${project.id}`} className="relative h-48 overflow-hidden block">
          <img
            src={project.image}
            alt={title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
            loading="lazy"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${
              drakeMode
                ? 'from-[#08080f] via-[#08080f]/60 to-transparent'
                : 'from-black/60 via-black/20 to-transparent'
            } transition-all duration-500`}
          />

          {/* Top-Right Status Badge */}
          <div className="absolute top-3.5 right-3.5 z-10">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border ${
                project.status === 'completed'
                  ? drakeMode
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                    : 'bg-emerald-500/90 text-white border-emerald-400'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
              }`}
            >
              {project.status === 'completed'
                ? t('portfolio.status_live')
                : t('portfolio.status_progress')}
            </span>
          </div>

          {/* Bottom-Left Year Pill */}
          <div className="absolute bottom-3 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-lg backdrop-blur-md bg-black/40 border border-white/15 text-white text-xs font-mono font-semibold">
            <Calendar className="w-3.5 h-3.5 text-violet-300" />
            <span>{project.year}</span>
          </div>
        </Link>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col relative z-10">
          <Link to={`/projects/${project.id}`}>
            <h3
              className={`text-xl font-bold mb-2.5 leading-snug font-head transition-colors duration-300 ${
                drakeMode
                  ? 'text-white group-hover:text-violet-300'
                  : 'text-gray-900 group-hover:text-violet-700'
              }`}
            >
              {title}
            </h3>
          </Link>

          <p
            className={`text-sm mb-5 leading-relaxed line-clamp-3 flex-1 ${
              drakeMode ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            {description}
          </p>

          {/* Technologies Section */}
          {techs.length > 0 && (
            <div className="mb-5 pt-3 border-t border-violet-500/15">
              <div className="flex flex-wrap gap-1.5">
                {techs.slice(0, 6).map((tech, index) => {
                  const techName = typeof tech === 'string' ? tech : tech.name || tech;
                  const techImage =
                    typeof tech === 'object' && tech.image_url ? tech.image_url : null;
                  const techId =
                    typeof tech === 'object' && tech.id ? tech.id : `tech-${index}`;

                  return (
                    <span
                      key={techId}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border transition-all duration-300 ${
                        drakeMode
                          ? 'bg-violet-500/10 text-violet-300 border-violet-500/25'
                          : 'bg-violet-50 text-violet-700 border-violet-200'
                      }`}
                      title={techName}
                    >
                      {techImage && (
                        <img
                          src={techImage}
                          alt={techName}
                          className="w-3.5 h-3.5 object-contain flex-shrink-0"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      )}
                      <span className="truncate max-w-[90px]">{techName}</span>
                    </span>
                  );
                })}
                {techs.length > 6 && (
                  <span
                    className={`px-2 py-1 text-xs font-mono font-semibold rounded-lg border ${
                      drakeMode
                        ? 'bg-white/5 text-gray-400 border-white/10'
                        : 'bg-gray-100 text-gray-600 border-gray-200'
                    }`}
                  >
                    +{techs.length - 6}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Sleek Horizontal Action Bar */}
          <div
            className={`mt-auto pt-4 border-t flex items-center gap-2.5 ${
              drakeMode ? 'border-white/10' : 'border-violet-100'
            }`}
          >
            {/* Primary Details Button */}
            <Link
              to={`/projects/${project.id}`}
              className="cursor-target flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-pink-500 hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 hover:scale-[1.02]"
            >
              <Eye className="w-4 h-4" />
              <span>{t('portfolio.view_details')}</span>
            </Link>

            {/* Live Demo Compact Button */}
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t('portfolio.live_demo')}
                aria-label={t('portfolio.live_demo')}
                className={`cursor-target inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-300 hover:scale-105 ${
                  drakeMode
                    ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">Live</span>
              </a>
            )}

            {/* GitHub Code Compact Button or Private Repo Badge */}
            {isPrivate ? (
              <span
                title={
                  isFr
                    ? 'Dépôt Git Privé (Projet Institutionnel Confidentiel — ENCG Fès)'
                    : 'Private Git Repository (Confidential Institutional ERP — ENCG Fez)'
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-mono font-semibold border select-none ${
                  drakeMode
                    ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>{isFr ? 'Code Privé' : 'Private Repo'}</span>
              </span>
            ) : (
              hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t('portfolio.view_code')}
                  aria-label={t('portfolio.view_code')}
                  className={`cursor-target inline-flex items-center justify-center p-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
                    drakeMode
                      ? 'bg-white/5 text-gray-300 border-white/15 hover:bg-white/15 hover:text-white'
                      : 'bg-violet-50/70 text-gray-700 border-violet-200 hover:bg-violet-100 hover:text-violet-800'
                  }`}
                >
                  <Github className="w-4 h-4" />
                </a>
              )
            )}
          </div>
        </div>
      </SpotlightCard>
    );
  };

  return (
    <div
      id="projects"
      ref={sectionRef}
      className="min-h-screen py-24 px-4 sm:px-6 font-sans antialiased"
      style={
        drakeMode
          ? {
              background:
                'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.1) 0%, transparent 60%), #08080f',
            }
          : {
              background:
                'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.06) 0%, transparent 60%), #f8f7ff',
            }
      }
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="reveal">
            <div className="section-tag mb-5">{t('portfolio.showcase')}</div>
            <h2 className="font-head font-bold text-4xl md:text-6xl mb-5 leading-tight">
              <span className={drakeMode ? 'text-white' : 'text-gray-900'}>
                {t('portfolio.title')}
              </span>
            </h2>
            <p
              className={`max-w-2xl mx-auto text-base md:text-lg leading-relaxed ${
                drakeMode ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              {t('portfolio.subtitle')}
            </p>
          </div>
        </div>

        {/* Modern Horizontal Filter Tabs + Live Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 max-w-5xl mx-auto">
          {/* Segmented Glass Pill Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const active = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white border-transparent shadow-lg shadow-violet-500/25 scale-105'
                      : drakeMode
                        ? 'bg-white/5 border-white/10 text-gray-300 hover:border-violet-500/40 hover:text-white'
                        : 'bg-white border-violet-100 text-gray-700 hover:border-violet-300 hover:text-violet-700 shadow-sm'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                  <span
                    className={`px-2 py-0.5 text-[11px] rounded-full font-mono ${
                      active
                        ? 'bg-white/25 text-white'
                        : drakeMode
                          ? 'bg-white/10 text-gray-300'
                          : 'bg-violet-100 text-violet-700'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Instant Search Input */}
          <div
            className={`relative w-full md:w-72 flex items-center rounded-full border px-4 py-2.5 transition-all duration-300 ${
              drakeMode
                ? 'bg-white/[0.04] border-white/10 focus-within:border-violet-400 text-white'
                : 'bg-white border-violet-200 focus-within:border-violet-500 text-gray-900 shadow-sm'
            }`}
          >
            <Search className="w-4 h-4 text-violet-400 mr-2.5 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isFr ? 'Filtrer par techno ou titre...' : 'Search by tech or title...'
              }
              className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder-gray-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className={`text-lg ${drakeMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {t('portfolio.loading')}
            </div>
          </div>
        ) : displayedProjects.length === 0 ? (
          <div className="text-center py-16">
            <p className={`text-base mb-4 ${drakeMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {searchQuery
                ? isFr
                  ? `Aucun projet trouvé pour "${searchQuery}"`
                  : `No projects matching "${searchQuery}"`
                : t('portfolio.no_projects')}
            </p>
            {(searchQuery || activeFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-r from-violet-500 to-pink-500 text-white"
              >
                {isFr ? 'Réinitialiser les filtres' : 'Reset Filters'}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
            {displayedProjects.map((project, i) => (
              <div
                key={project.id}
                className="reveal visible h-full"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        )}

        {/* Show More/Less Button */}
        {filteredProjects.length > 6 && (
          <div className="text-center mb-16">
            <button
              onClick={() => setShowAll(!showAll)}
              className="cursor-target px-8 py-4 rounded-2xl font-semibold transition-all duration-500 transform hover:scale-105 flex items-center gap-3 mx-auto bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-2xl hover:shadow-violet-500/25"
            >
              {showAll ? (
                <>
                  {t('portfolio.show_less')}
                  <ChevronUp className="w-5 h-5" />
                </>
              ) : (
                <>
                  {t('portfolio.view_more')}
                  <ChevronDown className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center mb-16">
          <div
            className={`cursor-target inline-flex flex-col items-center p-8 rounded-3xl border-2 max-w-2xl mx-auto reveal ${
              drakeMode ? 'glass border-violet-400/30' : 'bg-white border-violet-200 shadow-sm'
            }`}
          >
            <h3
              className={`text-2xl sm:text-3xl font-bold mb-3 ${
                drakeMode ? 'text-white' : 'text-gray-900'
              }`}
            >
              {t('portfolio.featured')}
            </h3>
            <p
              className={`text-base sm:text-lg mb-6 ${
                drakeMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              {t('portfolio.technologies')}
            </p>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="cursor-target px-8 py-3.5 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-3 bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:shadow-2xl hover:shadow-violet-500/25"
            >
              {t('portfolio.cta_start')}
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Logo Loop Section */}
        <div className="mt-16">
          <div className={`text-center mb-8 ${drakeMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <h3 className="text-xl font-semibold mb-2 cursor-target">{t('portfolio.powered')}</h3>
            <p className="text-sm cursor-target">{t('portfolio.technologies')}</p>
          </div>

          <div className="cursor-target">
            <LogoLoop
              logos={techLogos}
              speed={120}
              direction="left"
              logoHeight={48}
              gap={40}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              fadeOutColor={drakeMode ? '#08080f' : '#f8f7ff'}
              ariaLabel="Technology partners"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;
