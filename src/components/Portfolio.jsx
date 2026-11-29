import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SiWhatsapp } from 'react-icons/si'
import Navbar from './Navbar.jsx'
import Home from './Home.jsx'
import About from './About.jsx'
import EngineeringBento from './EngineeringBento.jsx'
import ServicesWorkflow from './ServicesWorkflow.jsx'
import TechSkills from './TechSkills.jsx'
import MySkills from './MySkills.jsx'
import Hackathons from './Hackathons.jsx'
import InsightsTestimonials from './InsightsTestimonials.jsx'
import Contact from './Contact.jsx'
import Preloader from './Preloader.jsx'
import ChatBot from './ChatBot.jsx'
import InteractiveBackground from './InteractiveBackground.jsx'
import ScrollSpyDots from './ScrollSpyDots.jsx'
import SEOHead from './SEOHead.jsx'
import TargetCursor from '../hooks/TargetCursor'
import { useTheme } from '../contexts/ThemeContext'
import { trackEvent } from '../services/analyticsService'

function Portfolio() {
  const { isDarkMode: dark } = useTheme()
  const location = useLocation()
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('has-loaded'))

  /* Preloader */
  useEffect(() => {
    if (loading) {
      const t = setTimeout(() => {
        setLoading(false)
        sessionStorage.setItem('has-loaded', 'true')
      }, 1500)
      return () => clearTimeout(t)
    }
  }, [loading])

  /* Scroll to hash when navigating from another route */
  useEffect(() => {
    if (!loading && location.hash) {
      const targetId = location.hash.replace('#', '')
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [loading, location.hash])

  /* ── Scroll Progress Bar ──────────────────────────────────── */
  useEffect(() => {
    const bar = document.getElementById('scroll-progress')
    if (!bar) return
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      bar.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : '0%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Scroll Reveal Observer ───────────────────────────────── */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    if (!els.length) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          obs.unobserve(e.target)
        }
      }),
      { threshold: 0.15 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [loading]) // re-run after preloader hides

  /* ── Back-to-top Button ───────────────────────────────────── */
  useEffect(() => {
    const btn = document.getElementById('back-to-top')
    if (!btn) return
    const onScroll = () => btn.classList.toggle('visible', window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (loading) return <Preloader />

  return (
    <div style={{
      backgroundColor: dark ? '#08080f' : '#f8f7ff',
      minHeight: '100vh',
      width: '100vw',
      position: 'relative',
    }}>
      {/* Dynamic SPA SEO Controller */}
      <SEOHead path="/" />

      {/* Scroll progress bar */}
      <div id="scroll-progress" />

      {/* Interactive ambient mouse spotlight & floating particles */}
      <InteractiveBackground />

      {/* Custom cursor */}
      <TargetCursor spinDuration={2} hideDefaultCursor={true} />

      {/* Right-Side Scroll-Spy Section Dots */}
      <ScrollSpyDots />

      <Navbar />

      <main className="relative z-10">
        <section id="home" className="min-h-screen">
          <Home />
        </section>
        <section id="about" className="min-h-screen">
          <About />
        </section>
        <section id="engineering">
          <EngineeringBento />
        </section>
        <section id="services">
          <ServicesWorkflow />
        </section>
        <section id="skills">
          <TechSkills />
        </section>
        <section id="projects" className="min-h-screen">
          <MySkills />
        </section>
        <section id="hackathons">
          <Hackathons />
        </section>
        <section id="insights">
          <InsightsTestimonials />
        </section>
        <section id="contact" className="min-h-screen">
          <Contact />
        </section>
      </main>

      {/* Back to top */}
      <button id="back-to-top" aria-label="Back to top">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
          style={{ width: 18, height: 18 }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Floating WhatsApp Direct Button (Bottom-Left) */}
      <a
        href="https://wa.me/212609365349?text=Bonjour%20Radouane,%20j'ai%20visit%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20avec%20vous."
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsappClicks')}
        aria-label="Chat on WhatsApp"
        className="cursor-target group fixed bottom-6 left-6 z-[9990] flex items-center"
      >
        {/* Main Circular Icon Button */}
        <div className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1 bg-gradient-to-br from-[#25D366] via-[#20bd5a] to-[#128C7E] shadow-[#25D366]/35 border border-white/25">
          {/* Subtle ambient ring on hover */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-0 group-hover:opacity-30 group-hover:scale-125 transition-all duration-500 pointer-events-none" />
          <SiWhatsapp className="w-6 h-6 sm:w-7 sm:h-7 relative z-10 drop-shadow-xs" />
          {/* Crisp Online Status Dot */}
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white" />
          </span>
        </div>

        {/* Sleek Hover Tooltip Pill */}
        <div
          className={`ml-3 px-3.5 py-2 rounded-2xl text-xs font-bold tracking-wide whitespace-nowrap opacity-0 -translate-x-3 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shadow-xl border backdrop-blur-xl ${
            dark
              ? 'bg-[#0d0d1a]/95 border-emerald-500/30 text-white'
              : 'bg-white/95 border-emerald-200 text-gray-900'
          }`}
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[#25D366] mr-2" />
          WhatsApp Direct
        </div>
      </a>

      {/* ChatBot */}
      <ChatBot />
    </div>
  )
}

export default Portfolio
