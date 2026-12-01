import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SiWhatsapp } from 'react-icons/si';
import Navbar from './Navbar.jsx';
import Home from './Home.jsx';
import About from './About.jsx';
import EngineeringBento from './EngineeringBento.jsx';
import ServicesWorkflow from './ServicesWorkflow.jsx';
import TechSkills from './TechSkills.jsx';
import MySkills from './MySkills.jsx';
import Hackathons from './Hackathons.jsx';
import InsightsTestimonials from './InsightsTestimonials.jsx';
import Contact from './Contact.jsx';
import Preloader from './Preloader.jsx';
import ChatBot from './ChatBot.jsx';
import InteractiveBackground from './InteractiveBackground.jsx';
import SEOHead from './SEOHead.jsx';
import { SpringScrollProgress, SectionReveal } from './ScrollChoreography.jsx';
import { useTheme } from '../contexts/ThemeContext';
import { trackEvent } from '../services/analyticsService';

function Portfolio() {
  const { isDarkMode: dark } = useTheme();
  const location = useLocation();
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('has-loaded'));
  const [showFloatingWa, setShowFloatingWa] = useState(false);

  /* Preloader */
  useEffect(() => {
    if (loading) {
      const t = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem('has-loaded', 'true');
      }, 1100);
      return () => clearTimeout(t);
    }
  }, [loading]);

  /* Scroll to hash when navigating from another route */
  useEffect(() => {
    if (!loading && location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [loading, location.hash]);

  /* Scroll Progress Bar */
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : '0%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Scroll Reveal Observer */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loading]);

  /* Back-to-top Button & Floating WhatsApp visibility (keeps Hero clean on mobile) */
  useEffect(() => {
    const btn = document.getElementById('back-to-top');
    const onScroll = () => {
      const passedHero = window.scrollY > 420;
      setShowFloatingWa(passedHero);
      if (btn) btn.classList.toggle('visible', passedHero);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const onClickTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    if (btn) btn.addEventListener('click', onClickTop);
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (btn) btn.removeEventListener('click', onClickTop);
    };
  }, [loading]);

  if (loading) return <Preloader />;

  return (
    <div
      className="w-full min-h-screen relative overflow-x-clip transition-colors duration-300"
      style={{
        backgroundColor: dark ? '#09090b' : '#fafafa',
      }}
    >
      {/* Dynamic SPA SEO Controller */}
      <SEOHead path="/" />

      {/* Physics-Spring GPU Scroll Progress Bar */}
      <SpringScrollProgress />

      {/* Clean Subtle Dark Ambient */}
      <InteractiveBackground />

      <Navbar />

      <main className="relative z-10">
        <section id="home" className="min-h-screen">
          <Home />
        </section>
        <section id="about">
          <SectionReveal>
            <About />
          </SectionReveal>
        </section>
        <section id="engineering">
          <SectionReveal>
            <EngineeringBento />
          </SectionReveal>
        </section>
        <section id="services">
          <SectionReveal>
            <ServicesWorkflow />
          </SectionReveal>
        </section>
        <section id="skills">
          <SectionReveal>
            <TechSkills />
          </SectionReveal>
        </section>
        <section id="projects">
          <SectionReveal>
            <MySkills />
          </SectionReveal>
        </section>
        <section id="hackathons">
          <SectionReveal>
            <Hackathons />
          </SectionReveal>
        </section>
        <section id="insights">
          <SectionReveal>
            <InsightsTestimonials />
          </SectionReveal>
        </section>
        <section id="contact">
          <SectionReveal>
            <Contact />
          </SectionReveal>
        </section>
      </main>

      {/* Back to top */}
      <button id="back-to-top" aria-label="Back to top">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} style={{ width: 16, height: 16 }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Discreet Floating WhatsApp Direct Button (Reveals after Hero so mobile stats stay clean) */}
      <a
        href="https://wa.me/212609365349?text=Bonjour%20Radouane,%20j'ai%20visit%C3%A9%20votre%20portfolio%20et%20je%20souhaite%20discuter%20avec%20vous."
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsappClicks')}
        aria-label="Chat on WhatsApp"
        className={`group fixed bottom-5 left-5 z-[9990] flex items-center transition-all duration-300 ${
          showFloatingWa
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none lg:opacity-100 lg:translate-y-0 lg:pointer-events-auto'
        }`}
      >
        <div className="relative w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-200 group-hover:scale-105 bg-[#25D366] hover:bg-[#1ebe5d] border border-white/20">
          <SiWhatsapp className="w-6 h-6" />
        </div>
        <div
          className={`ml-2.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md border ${
            dark
              ? 'bg-zinc-900 border-zinc-800 text-zinc-100'
              : 'bg-white border-zinc-200 text-zinc-900'
          }`}
        >
          WhatsApp Direct
        </div>
      </a>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
}

export default Portfolio;
