import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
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
import TargetCursor from '../hooks/TargetCursor'
import { useTheme } from '../contexts/ThemeContext'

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
      {/* Scroll progress bar */}
      <div id="scroll-progress" />

      {/* Interactive ambient mouse spotlight & floating particles */}
      <InteractiveBackground />

      {/* Custom cursor */}
      <TargetCursor spinDuration={2} hideDefaultCursor={true} />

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
        aria-label="Chat on WhatsApp"
        title="Chat with Radouane on WhatsApp"
        className="cursor-target group fixed bottom-6 left-6 z-[9990] flex items-center gap-2.5 p-3.5 sm:px-4 sm:py-3 rounded-full text-white font-semibold text-xs sm:text-sm shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:shadow-emerald-500/40 border border-emerald-300/30"
      >
        <span className="relative flex items-center justify-center">
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-ping opacity-75" />
          <svg className="w-5 h-5 sm:w-5 sm:h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.625.846 5.059 2.284 7.033l-1.494 5.455 5.612-1.472c1.907 1.258 4.19 1.984 6.598 1.984 6.627 0 12-5.373 12-12s-5.373-12-12-12z" />
          </svg>
        </span>
        <span className="hidden sm:inline font-bold tracking-wide">WhatsApp</span>
      </a>

      {/* ChatBot */}
      <ChatBot />
    </div>
  )
}

export default Portfolio
