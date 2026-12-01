import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  Tag,
  Github,
  ExternalLink,
  Layers,
  ChevronRight,
  Clock,
  Users,
  Code,
  MessageSquare,
  Rocket,
  Lock,
  Share2,
  Check,
  Database,
  ShieldCheck,
  FileCheck2,
  GraduationCap,
  Cpu,
  Printer,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getProjectById } from '../services/projectsService'
import TechBadge from '../components/TechBadge'
import ErrorState from '../components/ErrorState'
import ProjectGallery from '../components/ProjectGallery'
import SpotlightCard from '../components/SpotlightCard'
import SEOHead from '../components/SEOHead'

import { useTheme } from '../contexts/ThemeContext'
import { useTranslation } from 'react-i18next'

const ProjectDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isDarkMode: dark } = useTheme()
  const { t, i18n } = useTranslation()
  const isFr = i18n.language?.startsWith('fr')

  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const [activeErpRole, setActiveErpRole] = useState('scolarite')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const fetchProject = async () => {
      if (!id) return

      setLoading(true)
      setError(null)

      try {
        const { data, error: fetchError } = await getProjectById(id)

        if (fetchError || !data) {
          setError(
            isFr
              ? 'Impossible de charger les détails du projet.'
              : 'Unable to load project details.'
          )
        } else {
          setProject(data)
          document.title = `${data.title} | Radouane EL-ASRI — Portfolio`
        }
      } catch (err) {
        console.error('Unexpected error:', err)
        setError(isFr ? 'Une erreur inattendue est survenue.' : 'An unexpected error occurred.')
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [id, isFr])

  const handleBack = () => {
    navigate('/#projects')
  }

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 2200)
  }

  const formatDate = (dateString) => {
    if (!dateString) return '2026'
    return new Date(dateString).toLocaleDateString(isFr ? 'fr-FR' : 'en-US', {
      year: 'numeric',
      month: 'long',
    })
  }

  const isEncgErp =
    id === 'encg-erp-pfa' || (project?.title || '').toLowerCase().includes('encg erp')

  const erpModules = [
    {
      icon: GraduationCap,
      title: isFr ? '1. Module Scolarité & Délibérations' : '1. Academic & Grading Engine',
      desc: isFr
        ? 'Gestion complète du cursus étudiant : inscriptions, filières, semestres, saisie des notes, calcul automatisé des moyennes et PV de délibérations.'
        : 'End-to-end student lifecycle management: enrollments, semesters, automated grade calculations, and official deliberation transcripts.',
    },
    {
      icon: FileCheck2,
      title: isFr ? '2. Guichet Administratif & Documents' : '2. Administrative Automation Portal',
      desc: isFr
        ? 'Digitalisation des demandes étudiantes et génération instantanée de documents officiels (attestations de scolarité, relevés de notes, conventions de stage).'
        : 'Zero-paper administrative workflow with instant generation of official academic certificates, transcripts, and internship agreements.',
    },
    {
      icon: ShieldCheck,
      title: isFr ? '3. Sécurité RBAC & Portails Multi-Acteurs' : '3. Multi-Role RBAC Security',
      desc: isFr
        ? 'Contrôle d’accès granulaire (Direction, Scolarité, Enseignants, Étudiants) avec journalisation des actions (Audit Logs) et protection des données.'
        : 'Strict Role-Based Access Control separating Direction, Administration, Professors, and Students with full audit trail logging.',
    },
    {
      icon: Database,
      title: isFr ? '4. Base de Données & Analytique Décisionnelle' : '4. Relational DB & KPI Analytics',
      desc: isFr
        ? 'Modélisation PostgreSQL normalisée avec tableaux de bord en temps réel (taux de réussite, suivi des absences, statistiques par cohorte).'
        : 'Normalized PostgreSQL schema powering real-time institutional dashboards (pass rates, attendance tracking, cohort analytics).',
    },
  ]

  const erpRoleSimulations = [
    {
      id: 'scolarite',
      badge: isFr ? '🏛️ Service Scolarité & Jury' : '🏛️ Academic Registry & Jury',
      actor: isFr ? 'Administration & Scolarité ENCG Fès' : 'ENCG Fez Academic Administration',
      summary: isFr
        ? 'Pilotage centralisé des inscriptions, filières ( Commerce / Gestion ), semestres S1–S10, calcul automatisé des délibérations et édition des PV officiels.'
        : 'Centralized management of student enrollments, S1–S10 semesters, automated deliberation engine, and official transcript generation.',
      kpis: [
        { label: isFr ? 'Traitement Délibérations' : 'Deliberation Speed', value: '-85% Temps' },
        { label: isFr ? 'Documents Officiels' : 'Official PDF Docs', value: '100% Automatisé' },
        { label: isFr ? 'Fiabilité Calcul Notes' : 'Grade Calculation QA', value: 'Zéro Erreur' },
      ],
      workflows: isFr
        ? [
            'Import & validation des inscriptions administratives et pédagogiques par semestre',
            'Moteur de délibération automatique (pondération CC/Examen, compensation, rattrapage)',
            'Génération PDF instantanée : Relevés de notes, Attestations de réussite & PV de Jury',
          ]
        : [
            'Automated academic enrollment validation across all semester cohorts',
            'Rule-based deliberation engine (continuous assessment, final exams, compensation rules)',
            'Instant official PDF generation: Transcripts, enrollment certificates & Jury minutes',
          ],
    },
    {
      id: 'etudiant',
      badge: isFr ? '👨‍🎓 Portail Étudiant' : '👨‍🎓 Student Portal',
      actor: isFr ? 'Étudiants ENCG Fès (S1 à S10)' : 'ENCG Fez Students (S1 to S10)',
      summary: isFr
        ? 'Guichet numérique unique (« Zéro Papier ») permettant aux étudiants de suivre leur parcours, consulter leurs notes et télécharger leurs documents administratifs.'
        : 'Single digital self-service portal ("Zero Paper") enabling students to track grades, schedules, and request official academic documents online.',
      kpis: [
        { label: isFr ? 'Guichet Numérique' : 'Digital Portal', value: '24h/24 • 7j/7' },
        { label: isFr ? 'Demandes d’Attestations' : 'Certificate Requests', value: 'En 1 Clic' },
        { label: isFr ? 'Suivi de Statut' : 'Status Tracking', value: 'Temps Réel' },
      ],
      workflows: isFr
        ? [
            'Consultation sécurisée des notes par module, élément et semestre avec statut de validation',
            'Demande en ligne de documents (Attestation de scolarité, Convention de stage PFE/PFA)',
            'Notifications instantanées lors de la signature ou disponibilité d’un document officiel',
          ]
        : [
            'Secure personal grade & module validation dashboard across all semesters',
            'One-click online requests for enrollment certificates and internship agreements',
            'Real-time status notifications when official documents are approved and ready',
          ],
    },
    {
      id: 'enseignant',
      badge: isFr ? '👨‍🏫 Portail Enseignant' : '👨‍🏫 Professor Portal',
      actor: isFr ? 'Corps Professoral & Responsables de Modules' : 'Faculty & Module Coordinators',
      summary: isFr
        ? 'Espace dédié à la saisie sécurisée des évaluations (Contrôles Continus, Examens, Rattrapages), au suivi des présences et à la validation pédagogique.'
        : 'Dedicated faculty workspace for secure grade entry (continuous assessments, finals, retakes), attendance tracking, and module sign-off.',
      kpis: [
        { label: isFr ? 'Saisie des Notes' : 'Grade Entry', value: 'Double Validation' },
        { label: isFr ? 'Import / Export' : 'Batch Lists', value: 'Excel & PDF' },
        { label: isFr ? 'Verrouillage Jury' : 'Jury Lock', value: 'Chiffré & Audité' },
      ],
      workflows: isFr
        ? [
            'Saisie assistée ou import structuré des notes par groupe de TD/TP avec contrôle de bornes (0–20)',
            'Suivi numérique des absences et alertes automatiques de dépassement de seuil',
            'Validation électronique et verrouillage sécurisé avant lancement des délibérations',
          ]
        : [
            'Validated grade entry or structured batch import with automatic 0–20 range assertions',
            'Digital attendance logging with automated threshold alerts',
            'Electronic module sign-off and cryptographic lock prior to jury deliberations',
          ],
    },
    {
      id: 'direction',
      badge: isFr ? '🔐 Direction, RBAC & Audit' : '🔐 Executive KPI & RBAC Security',
      actor: isFr ? 'Direction Académique & Administrateur Système' : 'Academic Direction & System Admin',
      summary: isFr
        ? 'Supervision globale de l’établissement via des indicateurs KPI en temps réel et architecture de sécurité stricte avec traçabilité complète (Audit Trail).'
        : 'Executive institutional analytics dashboard paired with strict Role-Based Access Control and immutable audit trail logging.',
      kpis: [
        { label: isFr ? 'Architecture Sécurité' : 'Security Model', value: 'RBAC + JWT/RLS' },
        { label: isFr ? 'Traçabilité Actions' : 'Audit Trail', value: '100% Horodaté' },
        { label: isFr ? 'Qualité Logicielle' : 'Software QA', value: 'Normes ISTQB®' },
      ],
      workflows: isFr
        ? [
            'Tableaux de bord décisionnels : taux de réussite par filière, semestre et promotion',
            'Matrice RBAC stricte isolant les permissions (Direction, Scolarité, Enseignant, Étudiant)',
            'Journal d’audit immuable enregistrant chaque modification de note ou génération d’acte officiel',
          ]
        : [
            'Executive KPI dashboards: pass rates, cohort progression, and departmental metrics',
            'Granular RBAC permission matrix isolating Direction, Registry, Faculty, and Student views',
            'Immutable audit logs recording every grade update and official document issuance',
          ],
    },
  ]

  if (loading) {
    return (
      <div
        className={`min-h-screen ${
          dark ? 'bg-[#08080f] text-white' : 'bg-[#f8f7ff] text-gray-900'
        }`}
      >
        <SEOHead
        path={`/projects/${id}`}
        title={
          project?.title
            ? `${project.title} | Radouane EL-ASRI — Portfolio Ingénieur Logiciel Fès`
            : undefined
        }
        description={
          project?.tagline ||
          (project?.description ? project.description.substring(0, 160) : undefined)
        }
      />
      <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="animate-pulse space-y-8">
            <div className={`h-80 rounded-3xl ${dark ? 'bg-white/5' : 'bg-violet-100'}`} />
            <div className={`h-8 rounded-xl w-3/4 ${dark ? 'bg-white/5' : 'bg-violet-100'}`} />
            <div className={`h-4 rounded-xl w-1/2 ${dark ? 'bg-white/5' : 'bg-violet-100'}`} />
          </div>
        </div>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div
        className={`min-h-screen ${
          dark ? 'bg-[#08080f] text-white' : 'bg-[#f8f7ff] text-gray-900'
        }`}
      >
        <SEOHead
        path={`/projects/${id}`}
        title={
          project?.title
            ? `${project.title} | Radouane EL-ASRI — Portfolio Ingénieur Logiciel Fès`
            : undefined
        }
        description={
          project?.tagline ||
          (project?.description ? project.description.substring(0, 160) : undefined)
        }
      />
      <Navbar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <ErrorState
            message={error || (isFr ? 'Projet introuvable' : 'Project not found')}
            onRetry={() => window.location.reload()}
            onBack={handleBack}
          />
        </div>
      </div>
    )
  }

  const isPrivate =
    Boolean(project.is_private_repo) ||
    project.github_url === 'private' ||
    isEncgErp

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
        dark ? 'bg-[#08080f] text-white' : 'bg-[#f8f7ff] text-gray-900'
      }`}
    >
      <SEOHead
        path={`/projects/${id}`}
        title={
          project?.title
            ? `${project.title} | Radouane EL-ASRI — Portfolio Ingénieur Logiciel Fès`
            : undefined
        }
        description={
          project?.tagline ||
          (project?.description ? project.description.substring(0, 160) : undefined)
        }
      />
      <Navbar />

      <main className="px-6 lg:px-12 xl:px-16 pt-32 lg:pt-36 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Top Navigation & Share Bar */}
          <nav className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handleBack}
              className={`cursor-target group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl transition-all duration-300 transform hover:scale-105 border ${
                dark
                  ? 'bg-white/5 hover:bg-violet-500/20 text-violet-300 hover:text-white border-violet-500/30'
                  : 'bg-white text-violet-700 hover:text-violet-800 shadow-sm hover:shadow-md border-violet-200'
              }`}
              aria-label="Back to projects"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-sm font-bold tracking-wide">
                {t('portfolio.all_projects', { defaultValue: 'All Projects' })}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className={`cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all duration-300 ${
                  dark
                    ? 'bg-violet-500/15 border-violet-500/35 text-violet-200 hover:bg-violet-500/25'
                    : 'bg-violet-50 border-violet-200 text-violet-800 hover:bg-violet-100 shadow-sm'
                }`}
              >
                <Printer className="w-4 h-4 text-violet-400" />
                <span>{isFr ? 'Exporter Fiche (PDF)' : 'Export Case Study (PDF)'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className={`cursor-target inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all duration-300 ${
                  copiedLink
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : dark
                      ? 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:border-violet-400/50'
                      : 'bg-white border-violet-200 text-gray-700 hover:text-violet-700 shadow-sm'
                }`}
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{isFr ? 'Lien copié !' : 'Link Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-violet-400" />
                    <span>{isFr ? 'Partager le projet' : 'Share Project'}</span>
                  </>
                )}
              </button>
            </div>
          </nav>

          {/* Gallery Slider */}
          <div className="mb-14">
            <ProjectGallery
              images={[project.image_url, ...(project.gallery_urls || [])].filter(Boolean)}
              title={project.title}
            />
          </div>

          {/* Project Header */}
          <header className="mb-14">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      dark
                        ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                        : 'bg-violet-100 text-violet-700 border-violet-200'
                    }`}
                  >
                    <Tag className="w-3 h-3" />
                    {project.category || 'Full-Stack'}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-medium border ${
                      dark
                        ? 'bg-white/5 text-gray-300 border-white/10'
                        : 'bg-white text-gray-700 border-violet-100'
                    }`}
                  >
                    <Calendar className="w-3 h-3 text-violet-400" />
                    {formatDate(project.created_at)}
                  </span>

                  {isEncgErp && (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-500 to-pink-500 text-white shadow">
                      ⭐ Projet de Fin d&apos;Année (PFA — UPF × ENCG Fès)
                    </span>
                  )}
                </div>

                <h1 className="font-head font-bold text-3xl sm:text-5xl mb-4 leading-tight">
                  {project.title}
                </h1>

                <p
                  className={`text-base sm:text-lg leading-relaxed max-w-3xl ${
                    dark ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {project.tagline || project.description?.substring(0, 180)}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                {project.live_url && project.live_url !== '#' && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg shadow-violet-500/25 hover:scale-105 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{t('portfolio.live_demo', { defaultValue: 'View Live Demo' })}</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                )}

                {isPrivate ? (
                  <div className="flex flex-col gap-2.5">
                    <div
                      className={`inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl font-mono text-xs sm:text-sm font-semibold border ${
                        dark
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                          : 'bg-amber-50 border-amber-300 text-amber-800'
                      }`}
                    >
                      <Lock className="w-4 h-4 shrink-0" />
                      <span>
                        {isFr
                          ? 'Dépôt Git Privé (Code Institutionnel Confidentiel)'
                          : 'Private Git Repository (Confidential Institutional Code)'}
                      </span>
                    </div>

                    <a
                      href={`https://wa.me/212609365349?text=${encodeURIComponent(
                        isFr
                          ? `Bonjour Radouane, j'ai consulté votre étude de cas "${project.title}" et je souhaite planifier une démonstration privée (Live Walkthrough).`
                          : `Hello Radouane, I viewed your "${project.title}" case study and would like to request a private live walkthrough.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-target group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-semibold text-xs sm:text-sm bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg shadow-violet-500/25 hover:opacity-95 transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>
                        {isFr
                          ? '🖥️ Demander une Démo Privée (Live Walkthrough)'
                          : '🖥️ Request Private Demo (Live Walkthrough)'}
                      </span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                ) : (
                  project.github_url &&
                  project.github_url !== '#' && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm border transition-all duration-300 ${
                        dark
                          ? 'bg-white/5 border-white/15 text-gray-200 hover:bg-white/10 hover:text-white'
                          : 'bg-white border-violet-200 text-gray-800 hover:bg-violet-50 shadow-sm'
                      }`}
                    >
                      <Github className="w-4 h-4" />
                      <span>{t('portfolio.view_code', { defaultValue: 'View Source Code' })}</span>
                    </a>
                  )
                )}
              </div>
            </div>
          </header>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left 2 Columns: Overview, ERP Architecture Modules, Features */}
            <div className="lg:col-span-2 space-y-12">
              {/* Overview */}
              <SpotlightCard
                maxTilt={2}
                className={`rounded-3xl p-7 sm:p-8 border ${
                  dark ? 'bg-white/[0.03] border-white/10' : 'bg-white border-violet-100 shadow-sm'
                }`}
              >
                <h2 className="text-2xl font-bold font-head mb-4">
                  {isFr ? 'Présentation Générale du Projet' : 'Project Overview'}
                </h2>
                <div className="space-y-4">
                  {project.description?.split('\n\n').map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={`leading-relaxed text-sm sm:text-base ${
                        dark ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </SpotlightCard>

              {/* Special ERP System Architecture Breakdown (Shown for ENCG ERP) */}
              {isEncgErp && (
                <section className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 text-white">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold font-head">
                        {isFr
                          ? 'Architecture Système & Modules de l’ERP (ENCG Fès)'
                          : 'ERP System Architecture & Core Modules'}
                      </h2>
                      <p className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {isFr
                          ? 'Digitalisation totale des flux administratifs et de la scolarité'
                          : 'Complete digitalization of academic and administrative workflows'}
                      </p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    {erpModules.map((mod, i) => {
                      const Icon = mod.icon
                      return (
                        <SpotlightCard
                          key={i}
                          maxTilt={3}
                          className={`rounded-2xl p-6 border ${
                            dark
                              ? 'bg-white/[0.04] border-white/10 hover:border-violet-500/40'
                              : 'bg-white border-violet-100 hover:border-violet-300 shadow-sm'
                          }`}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div
                              className={`p-2.5 rounded-xl ${
                                dark
                                  ? 'bg-violet-500/15 text-violet-300'
                                  : 'bg-violet-50 text-violet-600'
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold font-head text-base">{mod.title}</h3>
                          </div>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              dark ? 'text-gray-300' : 'text-gray-600'
                            }`}
                          >
                            {mod.desc}
                          </p>
                        </SpotlightCard>
                      )
                    })}
                  </div>

                  {/* Interactive Multi-Role ERP Workflow Simulator */}
                  {(() => {
                    const activeSim =
                      erpRoleSimulations.find((r) => r.id === activeErpRole) ||
                      erpRoleSimulations[0]
                    return (
                      <div
                        className={`rounded-3xl p-6 sm:p-7 border transition-all ${
                          dark
                            ? 'bg-gradient-to-br from-violet-950/30 via-[#0d0d1a] to-pink-950/20 border-violet-500/30'
                            : 'bg-gradient-to-br from-violet-50 via-white to-pink-50/50 border-violet-200 shadow-sm'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                          <div>
                            <span className="text-[11px] font-mono uppercase tracking-widest text-violet-400 font-bold">
                              {isFr
                                ? '⚡ Simulateur d’Architecture Multi-Portails'
                                : '⚡ Interactive Multi-Portal ERP Simulator'}
                            </span>
                            <h3 className="text-lg sm:text-xl font-bold font-head mt-0.5">
                              {isFr
                                ? 'Explorez les 4 Espaces Métiers d’ENCG ERP'
                                : 'Explore ENCG ERP’s 4 Role-Based Portals'}
                            </h3>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                              dark
                                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                          >
                            {isFr ? 'Architecture Vérifiée ✓' : 'Verified Architecture ✓'}
                          </span>
                        </div>

                        {/* Role Tabs */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {erpRoleSimulations.map((role) => {
                            const isSelected = role.id === activeSim.id
                            return (
                              <button
                                key={role.id}
                                type="button"
                                onClick={() => setActiveErpRole(role.id)}
                                className={`cursor-target px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 border ${
                                  isSelected
                                    ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white border-transparent shadow-md shadow-violet-500/20 scale-[1.02]'
                                    : dark
                                      ? 'bg-white/5 text-gray-300 border-white/10 hover:border-violet-400/40 hover:text-white'
                                      : 'bg-white text-gray-700 border-violet-200 hover:border-violet-400'
                                }`}
                              >
                                {role.badge}
                              </button>
                            )
                          })}
                        </div>

                        {/* Active Role Details */}
                        <div
                          className={`rounded-2xl p-5 border ${
                            dark ? 'bg-black/30 border-white/10' : 'bg-white border-violet-100'
                          }`}
                        >
                          <div className="mb-3">
                            <span className="text-xs font-mono text-violet-400 font-semibold">
                              {activeSim.actor}
                            </span>
                            <p
                              className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                                dark ? 'text-gray-200' : 'text-gray-700'
                              }`}
                            >
                              {activeSim.summary}
                            </p>
                          </div>

                          {/* Simulated KPIs */}
                          <div className="grid grid-cols-3 gap-3 my-4">
                            {activeSim.kpis.map((kpi, kIdx) => (
                              <div
                                key={kIdx}
                                className={`p-3 rounded-xl border text-center ${
                                  dark
                                    ? 'bg-white/[0.03] border-white/10'
                                    : 'bg-violet-50/60 border-violet-100'
                                }`}
                              >
                                <div className="text-xs sm:text-sm font-bold font-head text-violet-400">
                                  {kpi.value}
                                </div>
                                <div
                                  className={`text-[10px] sm:text-xs mt-0.5 ${
                                    dark ? 'text-gray-400' : 'text-gray-600'
                                  }`}
                                >
                                  {kpi.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Workflow Pipelines */}
                          <div className="space-y-2 mt-4">
                            {activeSim.workflows.map((wf, wIdx) => (
                              <div
                                key={wIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm"
                              >
                                <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-[11px] font-bold shrink-0 mt-0.5">
                                  {wIdx + 1}
                                </span>
                                <span className={dark ? 'text-gray-300' : 'text-gray-700'}>
                                  {wf}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })()}

                  {/* 3-Tier Technical System Architecture Blueprint (ENCG ERP) */}
                  <div
                    className={`rounded-3xl p-6 sm:p-7 border ${
                      dark
                        ? 'bg-white/[0.03] border-white/10'
                        : 'bg-white border-violet-100 shadow-sm'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                          {isFr
                            ? '📐 Schéma d’Architecture Logicielle 3-Tiers'
                            : '📐 3-Tier Software Architecture Blueprint'}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold font-head mt-0.5">
                          {isFr
                            ? 'Flux de Données, Sécurité RBAC & Persistance (ENCG Fès)'
                            : 'Data Flow, RBAC Security & Persistence Layer'}
                        </h3>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border ${
                          dark
                            ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                            : 'bg-violet-50 text-violet-700 border-violet-200'
                        }`}
                      >
                        REST • JWT/RBAC • PostgreSQL
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
                      {[
                        {
                          tier: 'TIER 01 • PRESENTATION',
                          title: isFr ? 'Portails Clients & UI Réactive' : 'Client Portals & Reactive UI',
                          badge: 'React 19 • TypeScript • Tailwind',
                          points: isFr
                            ? [
                                '4 Portails isolés (Direction, Scolarité, Enseignant, Étudiant)',
                                'Tableaux de bord KPI dynamiques & formulaires validés',
                                'Génération et prévisualisation instantanée de documents',
                              ]
                            : [
                                '4 isolated role portals (Direction, Registry, Faculty, Student)',
                                'Dynamic KPI charts & client-side schema validation',
                                'Instant official PDF preview and status notifications',
                              ],
                          accent: 'from-violet-500 to-purple-600',
                        },
                        {
                          tier: 'TIER 02 • CORE ENGINE & RBAC',
                          title: isFr ? 'Logique Métier & Sécurité JWT' : 'Business Engine & JWT Security',
                          badge: 'API REST • Guard RBAC • Moteur PDF',
                          points: isFr
                            ? [
                                'Middleware RBAC strict + Authentification JWT chiffrée',
                                'Moteur de calcul des délibérations (S1–S10, compensations)',
                                'Générateur automatisé d’attestations, relevés & PV de Jury',
                              ]
                            : [
                                'Strict RBAC authorization middleware & encrypted JWT auth',
                                'Automated S1–S10 deliberation & grade calculation engine',
                                'Official PDF generator for transcripts, certificates & Jury minutes',
                              ],
                          accent: 'from-pink-500 to-rose-500',
                        },
                        {
                          tier: 'TIER 03 • DATA & AUDIT QA',
                          title: isFr ? 'Persistance & Audit Immuable' : 'Persistence & Immutable Audit',
                          badge: 'PostgreSQL • RLS • Normes ISTQB®',
                          points: isFr
                            ? [
                                'Schéma relationnel normalisé (Filières, Semestres, Notes)',
                                'Journal d’audit horodaté (traçabilité de chaque action)',
                                'Tests de non-régression certifiés selon les standards ISTQB®',
                              ]
                            : [
                                'Normalized relational schema (Programs, Semesters, Grades)',
                                'Timestamped audit trail logging every sensitive mutation',
                                'End-to-end regression validation under ISTQB® QA standards',
                              ],
                          accent: 'from-cyan-500 to-blue-600',
                        },
                      ].map((layer, lIdx) => (
                        <div
                          key={lIdx}
                          className={`rounded-2xl p-5 border flex flex-col justify-between ${
                            dark
                              ? 'bg-black/30 border-white/10 hover:border-violet-500/40'
                              : 'bg-violet-50/40 border-violet-200 hover:border-violet-400'
                          } transition-all`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-violet-400">
                                {layer.tier}
                              </span>
                            </div>
                            <h4 className="font-head font-bold text-base mb-2">{layer.title}</h4>
                            <div
                              className={`inline-block px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-gradient-to-r ${layer.accent} text-white mb-4`}
                            >
                              {layer.badge}
                            </div>
                            <ul className="space-y-2">
                              {layer.points.map((pt, pIdx) => (
                                <li
                                  key={pIdx}
                                  className={`text-xs leading-relaxed flex items-start gap-2 ${
                                    dark ? 'text-gray-300' : 'text-gray-700'
                                  }`}
                                >
                                  <span className="text-violet-400 font-bold">•</span>
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              )}

              {/* Key Features */}
              {project.features && project.features.length > 0 && (
                <section className="space-y-5">
                  <h2 className="text-2xl font-bold font-head">
                    {isFr ? 'Fonctionnalités Clés' : 'Key Features'}
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {project.features.map((feature, idx) => (
                      <SpotlightCard
                        key={idx}
                        maxTilt={3}
                        className={`p-4 rounded-2xl border ${
                          dark
                            ? 'border-white/10 bg-white/[0.03]'
                            : 'border-violet-100 bg-white shadow-2xs'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`p-2 rounded-xl shrink-0 ${
                              dark
                                ? 'bg-violet-500/15 text-violet-300'
                                : 'bg-violet-50 text-violet-600'
                            }`}
                          >
                            <Code className="w-4 h-4" />
                          </div>
                          <span className="text-xs sm:text-sm font-medium leading-relaxed">
                            {feature}
                          </span>
                        </div>
                      </SpotlightCard>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="space-y-7">
              {/* Tech Stack */}
              <SpotlightCard
                maxTilt={3}
                className={`rounded-3xl p-6 border ${
                  dark ? 'border-white/10 bg-white/[0.03]' : 'border-violet-100 bg-white shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-5">
                  <Layers className="w-5 h-5 text-violet-400" />
                  <h3 className="text-lg font-bold font-head">
                    {isFr ? 'Technologies Utilisées' : 'Tech Stack'}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies?.map((tech, idx) => {
                    const techName = typeof tech === 'object' ? tech.name : tech
                    const techImage = typeof tech === 'object' ? tech.image_url : null

                    return (
                      <TechBadge
                        key={idx}
                        name={techName}
                        imageUrl={techImage}
                        darkMode={dark}
                      />
                    )
                  })}
                </div>
              </SpotlightCard>

              {/* Project Metadata */}
              <SpotlightCard
                maxTilt={3}
                className={`rounded-3xl p-6 border ${
                  dark ? 'border-white/10 bg-white/[0.03]' : 'border-violet-100 bg-white shadow-sm'
                }`}
              >
                <h3 className="text-lg font-bold font-head mb-5">
                  {isFr ? 'Informations du Projet' : 'Project Details'}
                </h3>

                <div className="space-y-4">
                  {project.duration && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-violet-400">
                          {isFr ? 'Durée / Cadre' : 'Duration'}
                        </p>
                        <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {project.duration}
                        </p>
                      </div>
                    </div>
                  )}

                  {project.team_size && (
                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-pink-400">
                          {isFr ? 'Équipe / Jury' : 'Team & Jury'}
                        </p>
                        <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {project.team_size}
                        </p>
                      </div>
                    </div>
                  )}

                  {project.role && (
                    <div className="flex items-start gap-3">
                      <Code className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                          {isFr ? 'Mon Rôle' : 'My Role'}
                        </p>
                        <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {project.role}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </SpotlightCard>

              {/* Challenges & Solutions */}
              {(project.challenges || project.solutions) && (
                <SpotlightCard
                  maxTilt={3}
                  className={`rounded-3xl p-6 border ${
                    dark
                      ? 'border-white/10 bg-white/[0.03]'
                      : 'border-violet-100 bg-white shadow-sm'
                  }`}
                >
                  <h3 className="text-lg font-bold font-head mb-5">
                    {isFr ? 'Défis & Solutions Techniques' : 'Challenges & Solutions'}
                  </h3>

                  {project.challenges && (
                    <div className="mb-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-pink-400 mb-1.5">
                        {isFr ? 'Problématique & Défis' : 'Challenges'}
                      </h4>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          dark ? 'text-gray-300' : 'text-gray-600'
                        }`}
                      >
                        {project.challenges}
                      </p>
                    </div>
                  )}

                  {project.solutions && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1.5">
                        {isFr ? 'Architecture & Solution Apportée' : 'Solutions'}
                      </h4>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          dark ? 'text-gray-300' : 'text-gray-600'
                        }`}
                      >
                        {project.solutions}
                      </p>
                    </div>
                  )}
                </SpotlightCard>
              )}
            </div>
          </div>

          {/* Premium CTA Section */}
          <div className="mt-20">
            <div
              className={`relative overflow-hidden rounded-3xl p-8 md:p-12 ${
                dark
                  ? 'bg-gradient-to-br from-violet-600/20 via-[#0d0d1a] to-pink-500/20 border border-violet-500/30'
                  : 'bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 text-white shadow-2xl shadow-violet-500/20'
              }`}
            >
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
                <div className="max-w-2xl">
                  <h2 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight text-white font-head">
                    {t('contact.work_together', { defaultValue: 'Interested in this project?' })}
                  </h2>
                  <p className={`text-base md:text-lg ${dark ? 'text-gray-300' : 'text-violet-50'}`}>
                    {t('contact.subtitle')}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto shrink-0">
                  <Link
                    to="/#contact"
                    className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 ${
                      dark
                        ? 'bg-gradient-to-r from-violet-500 to-pink-500 text-white shadow-lg shadow-violet-500/25'
                        : 'bg-white text-violet-700 hover:bg-violet-50 shadow-xl'
                    }`}
                  >
                    <MessageSquare className="w-5 h-5" />
                    {t('contact.get_in_touch', { defaultValue: 'Get In Touch' })}
                  </Link>
                  <button
                    onClick={handleBack}
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 border-2 border-white/25 hover:bg-white/10 text-white backdrop-blur-sm"
                  >
                    <Rocket className="w-5 h-5" />
                    {t('portfolio.view_more', { defaultValue: 'View More Projects' })}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default ProjectDetails
