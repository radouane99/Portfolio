import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, X, Bot, User, Minimize2, Maximize2, Sparkles, ExternalLink, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '../services/analyticsService';
import { getResumeUrl } from '../services/resumeService';

function resolveSmartReply(userMessage, lang) {
  const msg = (userMessage || '').toLowerCase();
  const isFr = lang === 'fr';

  // 1. ENCG ERP / PFA Project
  if (msg.includes('encg') || msg.includes('erp') || msg.includes('pfa') || msg.includes('scolarit')) {
    return {
      text: isFr
        ? "🏛️ **ENCG ERP (PFA 2025/2026 — UPF × ENCG Fès)** est le projet phare de Radouane ! C'est un ERP intégré conçu pour la **digitalisation totale administrative et de la scolarité** de l'ENCG Fès (évalué par Pr. Oussama LAZAAR & Pr. Marwan KZADRI). Il comprend 4 modules : Scolarité & Délibérations, Guichet Administratif (zéro papier), Sécurité RBAC multi-acteurs et Tableaux de bord KPI. Son dépôt Git est privé pour confidentialité institutionnelle."
        : "🏛️ **ENCG ERP (PFA 2025/2026 — UPF × ENCG Fez)** is Radouane's flagship project! It is an integrated ERP engineered for the **complete administrative and academic (scolarité) digitalization** of ENCG Fez (evaluated by Jury Pr. Oussama LAZAAR & Pr. Marwan KZADRI). It covers 4 modules: Academic & Grading Engine, Zero-Paper Administrative Portal, Multi-Role RBAC Security, and Executive Analytics. Its Git repository is private for institutional security.",
      actions: [
        { label: isFr ? '🏛️ Voir l’étude de cas ENCG ERP' : '🏛️ View ENCG ERP Case Study', type: 'route', target: '/projects/encg-erp-pfa' },
        { label: isFr ? '💬 Demander une Démo (WhatsApp)' : '💬 Request Private Demo', type: 'whatsapp', target: 'https://wa.me/212609365349?text=Bonjour%20Radouane,%20je%20souhaite%20voir%20une%20d%C3%A9mo%20de%20votre%20projet%20ENCG%20ERP.' },
      ],
    };
  }

  // 2. Build with Gemma Hackathon (1st Place)
  if (msg.includes('gemma') || msg.includes('1st') || msg.includes('1ère') || msg.includes('premier') || msg.includes('technopark')) {
    return {
      text: isFr
        ? "🏆 Radouane a remporté la **1ère Place (1st Place Winner & Certified)** au **Build with Gemma Hackathon** (Juillet 2026 au Technopark Casablanca), organisé par GDGC ENSAB, Google Gemma Team et AI Crafters ! Il a conçu une architecture IA performante basée sur les modèles open-weight Google Gemma."
        : "🏆 Radouane won **1st Place & Certified** at the **Build with Gemma Hackathon** (July 2026 at Technopark Casablanca), sponsored by the Google Gemma Team & AI Crafters! He engineered an optimized local AI workflow powered by Google's open-weight Gemma models.",
      actions: [
        { label: isFr ? '🏆 Voir les Hackathons & Certificats' : '🏆 View Hackathons & Certificates', type: 'scroll', target: 'hackathons' },
      ],
    };
  }

  // 3. NASA Space Apps
  if (msg.includes('nasa') || msg.includes('space') || msg.includes('galactic')) {
    return {
      text: isFr
        ? "🚀 Lors du **2026 NASA International Space Apps Challenge**, Radouane a reçu la distinction officielle **« Galactic Problem Solver »** décernée par la NASA (signée par Marc Kuchner, Program Scientist) pour sa solution innovante face aux défis terrestres et spatiaux."
        : "🚀 At the **2026 NASA International Space Apps Challenge**, Radouane was officially awarded **'Galactic Problem Solver'** by NASA (signed by Dr. Marc Kuchner) for outstanding problem-solving on Earth and space data challenges.",
      actions: [
        { label: isFr ? '🚀 Voir le Certificat NASA' : '🚀 View NASA Certificate', type: 'scroll', target: 'hackathons' },
      ],
    };
  }

  // 4. Rally IA Merzouga
  if (msg.includes('rally') || msg.includes('merzouga') || msg.includes('royal')) {
    return {
      text: isFr
        ? "🇲🇦 Radouane a été sélectionné parmi les talents nationaux au **Rally IA Future Lab (Hackathon RallyIA)** à Merzouga (Juin 2026), placé sous le **Haut Patronage de S.M. le Roi Mohammed VI** dans le cadre de l'initiative *AI Made in Morocco*."
        : "🇲🇦 Radouane was selected as a National AI Talent at the **Rally IA Future Lab (RallyIA Hackathon)** in Merzouga (June 2026), held under the **High Patronage of H.M. King Mohammed VI** as part of the *AI Made in Morocco* initiative.",
      actions: [
        { label: isFr ? '🇲🇦 Voir Rally IA' : '🇲🇦 View Rally IA', type: 'scroll', target: 'hackathons' },
      ],
    };
  }

  // 5. All Hackathons & Awards
  if (msg.includes('hackathon') || msg.includes('award') || msg.includes('prix') || msg.includes('compétition') || msg.includes('competition')) {
    return {
      text: isFr
        ? "🏆 En 2026, Radouane s'est illustré dans **3 grands hackathons** :\n1. **Build with Gemma Hackathon** (Technopark Casablanca) : **1ère Place 🏆** (Google Gemma & AI Crafters)\n2. **2026 NASA Space Apps Challenge** : **Galactic Problem Solver 🚀**\n3. **Rally IA Future Lab** (Merzouga) : **Talent National IA 🇲🇦** sous le Haut Patronage Royal."
        : "🏆 In 2026, Radouane excelled in **3 major hackathons**:\n1. **Build with Gemma Hackathon** (Technopark Casablanca): **1st Place Winner 🏆** (Google Gemma & AI Crafters)\n2. **2026 NASA Space Apps Challenge**: **Galactic Problem Solver 🚀**\n3. **Rally IA Future Lab** (Merzouga): **National AI Talent 🇲🇦** under High Royal Patronage.",
      actions: [
        { label: isFr ? '🏆 Explorer les 3 Hackathons' : '🏆 Explore All 3 Hackathons', type: 'scroll', target: 'hackathons' },
        { label: isFr ? '📜 Voir toutes les Certifications' : '📜 View All Certifications', type: 'route', target: '/certificates' },
      ],
    };
  }

  // 6. ISTQB / QA Testing / Selenium
  if (msg.includes('istqb') || msg.includes('qa') || msg.includes('test') || msg.includes('selenium') || msg.includes('qualité')) {
    return {
      text: isFr
        ? "🛡️ Radouane est **Certifié ISTQB® Foundation Level (CTFL)** par GASQ et possède plus de **4 ans d'expérience pratique en automatisation Python & Selenium** (chez E-Market Solutions). Il garantit des livrables logiciels fiables, testés de bout en bout (E2E) et sans régression."
        : "🛡️ Radouane is an **ISTQB® Certified Tester (Foundation Level)** accredited by GASQ with **4+ years of hands-on Python & Selenium automation experience**. He ensures every full-stack or ERP deliverable is rigorously tested end-to-end.",
      actions: [
        { label: isFr ? '📜 Voir la certification ISTQB®' : '📜 View ISTQB® Certificate', type: 'route', target: '/certificates' },
        { label: isFr ? '📝 Lire l’article ISTQB® (Blog)' : '📝 Read ISTQB® Article (Blog)', type: 'route', target: '/blog' },
      ],
    };
  }

  // 7. CV / Resume
  if (msg.includes('cv') || msg.includes('resume') || msg.includes('curriculum') || msg.includes('pdf')) {
    return {
      text: isFr
        ? "📄 Vous pouvez consulter ou télécharger le **CV complet (PDF)** de Radouane directement en un clic ci-dessous :"
        : "📄 You can preview or download Radouane's **complete CV / Resume (PDF)** directly with one click below:",
      actions: [
        { label: isFr ? '📄 Ouvrir le CV (PDF)' : '📄 Open CV / Resume (PDF)', type: 'cv' },
        { label: isFr ? '💼 Proposer une opportunité' : '💼 Discuss an Opportunity', type: 'scroll', target: 'contact' },
      ],
    };
  }

  // 8. Availability / Hiring / Fès / Morocco / Freelance / Stage / CDI
  if (
    msg.includes('dispo') ||
    msg.includes('hire') ||
    msg.includes('recrut') ||
    msg.includes('stage') ||
    msg.includes('pfe') ||
    msg.includes('cdi') ||
    msg.includes('freelance') ||
    msg.includes('fès') ||
    msg.includes('fes') ||
    msg.includes('maroc') ||
    msg.includes('tarif') ||
    msg.includes('service')
  ) {
    return {
      text: isFr
        ? "✅ **Disponibilité :** Basé à **Fès, Maroc**, Radouane est ouvert aux opportunités d'**Ingénierie Logicielle (CDI / Stage Ingénieur)** ainsi qu'aux missions **Freelance & Consulting** (Création d'ERP sur mesure, Applications Web React/Node/Spring Boot, Intégration IA & Audit QA ISTQB) à Fès, Casablanca, Rabat et en Remote international."
        : "✅ **Availability:** Based in **Fez, Morocco**, Radouane is open to **Software Engineering roles (Full-Time / Engineering Internships)** as well as **Freelance & Consulting projects** (Custom ERPs, React/Node/Spring Boot Web Apps, AI Integration & ISTQB QA Testing) across Morocco and Remote worldwide.",
      actions: [
        { label: isFr ? '✉️ Envoyer une demande' : '✉️ Send an Inquiry', type: 'scroll', target: 'contact' },
        { label: isFr ? '💬 Discuter sur WhatsApp' : '💬 Chat on WhatsApp', type: 'whatsapp', target: 'https://wa.me/212609365349' },
      ],
    };
  }

  // 9. Projects general
  if (msg.includes('project') || msg.includes('projet') || msg.includes('portfolio') || msg.includes('réalisation')) {
    return {
      text: isFr
        ? "🚀 Les projets majeurs de Radouane incluent :\n• **ENCG ERP (PFA 2025/2026)** : Digitalisation totale administrative et scolarité de l'ENCG Fès (`🔒 Code Privé`)\n• **Plateformes Digitales ENS Fès** : Solutions web académiques\n• **Solutions IA Gemma & NASA Space Apps** : Prototypes primés en hackathons."
        : "🚀 Radouane's key projects include:\n• **ENCG ERP (PFA 2025/2026)**: Complete administrative & academic digitalization ERP for ENCG Fez (`🔒 Private Repo`)\n• **ENS Fez Digital Platforms**: Academic web tools & IT systems\n• **Gemma AI & NASA Space Apps Solutions**: Award-winning hackathon systems.",
      actions: [
        { label: isFr ? '🏛️ Découvrir ENCG ERP' : '🏛️ Explore ENCG ERP', type: 'route', target: '/projects/encg-erp-pfa' },
        { label: isFr ? '📂 Voir tous les projets' : '📂 View All Projects', type: 'scroll', target: 'projects' },
      ],
    };
  }

  // 10. Skills / Tech Stack
  if (msg.includes('skill') || msg.includes('compétence') || msg.includes('tech') || msg.includes('stack') || msg.includes('langage')) {
    return {
      text: isFr
        ? "💻 **Stack Technique de Radouane :**\n• **Frontend :** React 19, TypeScript, Tailwind CSS, Angular, Next.js\n• **Backend & ERP :** Node.js, Spring Boot, Laravel/PHP, .NET/C#, Python\n• **Bases de données :** PostgreSQL, Supabase (RLS), SQL Server, MySQL, MongoDB\n• **IA & QA :** Google Gemma LLMs, ISTQB® QA Testing, Selenium, Docker, Git CI/CD."
        : "💻 **Radouane's Technical Stack:**\n• **Frontend:** React 19, TypeScript, Tailwind CSS, Angular, Next.js\n• **Backend & ERP:** Node.js, Spring Boot, Laravel/PHP, .NET/C#, Python\n• **Databases:** PostgreSQL, Supabase (RLS), SQL Server, MySQL, MongoDB\n• **AI & QA:** Google Gemma LLMs, ISTQB® QA Testing, Selenium, Docker, Git CI/CD.",
      actions: [
        { label: isFr ? '⚡ Voir la matrice des compétences' : '⚡ View Skills Matrix', type: 'scroll', target: 'skills' },
        { label: isFr ? '🏛️ Voir ENCG ERP' : '🏛️ View ENCG ERP', type: 'route', target: '/projects/encg-erp-pfa' },
      ],
    };
  }

  // 11. Experience & Education
  if (msg.includes('experience') || msg.includes('expérience') || msg.includes('parcours') || msg.includes('education') || msg.includes('formation') || msg.includes('upf') || msg.includes('ens') || msg.includes('apog')) {
    return {
      text: isFr
        ? "🎓 **Parcours & Expérience :**\n• **Technicien Spécialisé en Dév. Informatique** à l'**ENCG Fès — USMBA** (Mai 2026 – Présent) : Administration Système Apogée, Portail Web & QA\n• **Technicien Spécialisé en Développement** à l'**ENS Fès** (Sept 2024 – Mai 2026)\n• **Cycle Ingénieur d'État en Génie Informatique** à l'**UPF Fès** (2025 – 2028)\n• **4+ ans d'expérience** en automatisation Python/Selenium chez **E-Market Solutions Fès**\n• **Master** en Marketing Digital & Ingénierie Commerciale à l'**ENCG Fès** (2022)."
        : "🎓 **Experience & Education:**\n• **Specialized Technician in IT Development** at **ENCG Fez — USMBA** (May 2026 – Present): Apogée System administration, Web Portal & QA\n• **Specialized Technician in Development** at **ENS Fez** (Sept 2024 – May 2026)\n• **State Engineering Degree in Computer Engineering** at **UPF Fez** (2025 – 2028)\n• **4+ years experience** in Python/Selenium automation at **E-Market Solutions Fez**\n• **Master's Degree** from **ENCG Fez** (2022).",
      actions: [
        { label: isFr ? '👨‍💻 Voir le parcours complet' : '👨‍💻 View Full Journey', type: 'scroll', target: 'about' },
        { label: isFr ? '📄 Ouvrir le CV (PDF)' : '📄 Open CV (PDF)', type: 'cv' },
      ],
    };
  }

  // 12. Contact
  if (msg.includes('contact') || msg.includes('email') || msg.includes('joindre') || msg.includes('phone') || msg.includes('téléphone') || msg.includes('whatsapp')) {
    return {
      text: isFr
        ? "📬 **Coordonnées directes de Radouane :**\n• **Email :** radouane.elasri@usmba.ac.ma\n• **Téléphone / WhatsApp :** +212 609-365349\n• **Localisation :** Fès, Maroc (Disponible sur site & Remote)\n• **Délai de réponse :** Moins de 24h !"
        : "📬 **Radouane's Direct Contact Info:**\n• **Email:** radouane.elasri@usmba.ac.ma\n• **Phone / WhatsApp:** +212 609-365349\n• **Location:** Fez, Morocco (Available On-site & Remote)\n• **Response time:** Under 24 hours!",
      actions: [
        { label: isFr ? '💬 WhatsApp Direct' : '💬 WhatsApp Direct', type: 'whatsapp', target: 'https://wa.me/212609365349' },
        { label: isFr ? '✉️ Formulaire de Contact' : '✉️ Contact Form', type: 'scroll', target: 'contact' },
      ],
    };
  }

  // Default intelligent guide
  return {
    text: isFr
      ? "Je suis l'assistant IA de **Radouane EL-ASRI** (Ingénieur Logiciel Full-Stack, Lauréat de 3 Hackathons & Certifié ISTQB® à Fès). Vous pouvez me poser des questions sur son **PFA ENCG ERP**, ses **Hackathons (Gemma 1st Place, NASA, Rally IA)**, ses **compétences**, son **CV** ou comment le **contacter** !"
      : "I'm **Radouane EL-ASRI's** AI Assistant (Full-Stack Software Engineer, 3x Hackathon Laureate & ISTQB® Certified Tester in Fez). Ask me about his **ENCG ERP project**, his **Hackathons (Gemma 1st Place, NASA, Rally IA)**, his **tech stack**, his **CV**, or how to **contact him**!",
    actions: [
      { label: isFr ? '🏛️ Projet PFA ENCG ERP' : '🏛️ ENCG ERP Project', type: 'route', target: '/projects/encg-erp-pfa' },
      { label: isFr ? '🏆 Les 3 Hackathons' : '🏆 The 3 Hackathons', type: 'scroll', target: 'hackathons' },
      { label: isFr ? '📄 Ouvrir le CV (PDF)' : '📄 Open CV (PDF)', type: 'cv' },
      { label: isFr ? '💬 WhatsApp Direct' : '💬 WhatsApp Direct', type: 'whatsapp', target: 'https://wa.me/212609365349' },
    ],
  };
}

const ChatBot = () => {
    const { t, i18n } = useTranslation();
    const { isDarkMode: drakeMode } = useTheme();
    const navigate = useNavigate();
    const lang = (i18n.language || 'en').startsWith('fr') ? 'fr' : 'en';
    const [resumeUrl, setResumeUrl] = useState('/Radouane-ELASRI_CV.pdf');

    useEffect(() => {
        getResumeUrl().then((url) => {
            if (url) setResumeUrl(url);
        });
    }, []);

    const handleActionClick = (action) => {
        if (!action) return;
        if (action.type === 'route') {
            setIsOpen(false);
            navigate(action.target);
        } else if (action.type === 'scroll') {
            setIsOpen(false);
            const el = document.getElementById(action.target);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                navigate(`/#${action.target}`);
            }
        } else if (action.type === 'cv') {
            trackEvent('cvOpens');
            window.open(resumeUrl, '_blank', 'noopener,noreferrer');
        } else if (action.type === 'whatsapp') {
            trackEvent('whatsappClicks');
            window.open(action.target, '_blank', 'noopener,noreferrer');
        }
    };

    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: t('chatbot.greeting')
        }
    ]);

    useEffect(() => {
        setMessages(prev => {
            const newMessages = [...prev];
            if (newMessages.length > 0 && newMessages[0].role === 'assistant') {
                newMessages[0].content = t('chatbot.greeting');
            }
            return newMessages;
        });
    }, [i18n.language, t]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const [isMinimized, setIsMinimized] = useState(false);
    const inputRef = useRef(null);
    const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    useEffect(() => {
        if (isOpen && !isMinimized) {
            setTimeout(() => {
                inputRef.current?.focus();
            }, 300);
        }
    }, [isOpen, isMinimized]);

    const handleSend = async (e, directMessage = null) => {
        if (e && e.preventDefault) e.preventDefault();

        const messageToSend = directMessage || input;
        if (!messageToSend.trim() || isLoading) return;

        const userMessage = messageToSend.trim();
        if (!directMessage) setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);
        setIsTyping(true);
        trackEvent('chatbotInteractions');

        const smartFallback = resolveSmartReply(userMessage, lang);

        try {
            // Attempt to use Supabase Edge Function
            const { data, error } = await supabase.functions.invoke('portfolio-chat', {
                body: { message: userMessage, history: messages }
            });

            if (error || !data?.reply) throw error || new Error('Empty reply');
            
            await new Promise(resolve => setTimeout(resolve, 650));
            setMessages(prev => [
                ...prev,
                {
                    role: 'assistant',
                    content: data.reply,
                    actions: smartFallback.actions,
                },
            ]);
        } catch (error) {
            // Intelligent Multi-Intent Local Engine
            await new Promise(resolve => setTimeout(resolve, 600));
            setMessages(prev => [
                ...prev,
                {
                    role: 'assistant',
                    content: smartFallback.text,
                    actions: smartFallback.actions,
                },
            ]);
        } finally {
            setIsLoading(false);
            setIsTyping(false);
        }
    };

    const handleQuickQuestion = (question) => {
        handleSend(null, question);
    };

    // Responsive dimensions based on screen size
    const getChatDimensions = () => {
        if (windowWidth < 640) { // Mobile
            return {
                width: 'calc(100vw - 2rem)',
                height: isMinimized ? '4rem' : 'calc(100vh - 8rem)',
                position: 'fixed inset-0 m-4',
                maxWidth: 'none',
                quickQuestionsCols: 'grid-cols-1',
                messageMaxWidth: '90%',
                inputPadding: 'p-3'
            };
        } else if (windowWidth < 768) { // Small tablet
            return {
                width: isMinimized ? '16rem' : '24rem',
                height: isMinimized ? '4rem' : '32rem',
                position: 'fixed bottom-6 right-6',
                maxWidth: 'none',
                quickQuestionsCols: 'grid-cols-1',
                messageMaxWidth: '85%',
                inputPadding: 'p-3'
            };
        } else if (windowWidth < 1024) { // Tablet
            return {
                width: isMinimized ? '16rem' : '28rem',
                height: isMinimized ? '4rem' : '36rem',
                position: 'fixed bottom-6 right-6',
                maxWidth: 'none',
                quickQuestionsCols: 'grid-cols-2',
                messageMaxWidth: '85%',
                inputPadding: 'p-4'
            };
        } else { // Desktop
            return {
                width: isMinimized ? '16rem' : '28rem',
                height: isMinimized ? '4rem' : '40rem',
                position: 'fixed bottom-6 right-6',
                maxWidth: 'none',
                quickQuestionsCols: 'grid-cols-2',
                messageMaxWidth: '85%',
                inputPadding: 'p-4'
            };
        }
    };

    const dimensions = getChatDimensions();
    const isMobile = windowWidth < 640;

    const quickQuestions = [
        lang === 'fr' ? '🏛️ Parle-moi du PFA ENCG ERP' : '🏛️ Tell me about ENCG ERP (PFA)',
        lang === 'fr' ? '🏆 Tes prix aux 3 Hackathons ?' : '🏆 Your 3 Hackathon awards?',
        t('chatbot.skills_q'),
        lang === 'fr' ? '🛡️ Certification ISTQB® & QA' : '🛡️ ISTQB® QA Certification',
        lang === 'fr' ? '📄 Voir ou télécharger le CV' : '📄 View or download CV (PDF)',
        t('chatbot.contact_q')
    ];

    // Responsive chat position variants
    const chatVariants = isMobile ? {
        hidden: {
            opacity: 0,
            scale: 0.9,
            y: 20,
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 25
            }
        },
        exit: {
            opacity: 0,
            scale: 0.9,
            y: 20,
            transition: {
                duration: 0.2
            }
        }
    } : {
        hidden: {
            opacity: 0,
            scale: 0.8,
            y: 20,
            transformOrigin: 'bottom right'
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 25
            }
        },
        exit: {
            opacity: 0,
            scale: 0.8,
            y: 20,
            transition: {
                duration: 0.2
            }
        }
    };

    // Close on escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen]);

    return (
        <div className={`${isMobile && isOpen ? 'fixed inset-0 z-[9999] bg-black/20 backdrop-blur-sm' : 'fixed bottom-6 right-6 z-[9999]'} font-sans`}>
            {/* Floating Action Button */}
            {!isOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(true)}
                    className={`group relative p-3.5 sm:p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${drakeMode
                        ? 'bg-zinc-950 hover:bg-indigo-700 text-white'
                        : 'bg-zinc-950 hover:bg-indigo-700 text-white'
                        } hover:shadow-3xl hover:shadow-indigo-500/40`}
                    aria-label="Open chat"
                >
                    <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                    <div className="absolute -top-1 -right-1">
                        <div className="relative">
                            <div className={`absolute inset-0 animate-ping ${drakeMode ? 'bg-indigo-400' : 'bg-violet-400'} rounded-full opacity-75`}></div>
                            <div className={`relative w-2 h-2 sm:w-3 sm:h-3 ${drakeMode ? 'bg-indigo-400' : 'bg-violet-400'} rounded-full`}></div>
                        </div>
                    </div>
                </motion.button>
            )}

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Mobile overlay */}
                        {isMobile && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsOpen(false)}
                                className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[-1]"
                            />
                        )}

                        <motion.div
                            variants={chatVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            style={{
                                width: dimensions.width,
                                height: dimensions.height,
                                maxWidth: dimensions.maxWidth,
                                ...(isMobile && {
                                    maxHeight: 'calc(100vh - 2rem)',
                                    margin: '1rem'
                                })
                            }}
                            className={`flex flex-col rounded-2xl sm:rounded-3xl shadow-2xl sm:shadow-3xl overflow-hidden transition-all duration-300 backdrop-blur-xl ${dimensions.position} ${drakeMode
                                ? 'bg-gradient-to-b from-[#111114]/95 to-[#09090b]/95 border border-indigo-500/30 text-white'
                                : 'bg-white border border-zinc-200 text-gray-900'
                                }`}
                        >
                            {/* Header */}
                            <div className={`p-3 sm:p-4 flex items-center justify-between ${drakeMode
                                ? 'bg-zinc-900 border-b border-indigo-500/20'
                                : 'bg-indigo-700 hover:bg-indigo-600 border-b border-zinc-200'
                                } text-white shadow-lg`}>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <motion.div
                                        animate={{ rotate: [0, 10, -10, 0] }}
                                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
                                        className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl ${drakeMode ? 'bg-white/10' : 'bg-white/20'} backdrop-blur-sm`}
                                    >
                                        <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                                    </motion.div>
                                    <div>
                                        <div className="flex items-center gap-1 sm:gap-2">
                                            <h3 className="font-bold text-xs sm:text-sm">{t('chatbot.assistant_title')}</h3>
                                            <Sparkles className="w-3 h-3 text-yellow-300 hidden sm:block" />
                                        </div>
                                        <div className="flex items-center gap-1 sm:gap-1.5">
                                            <motion.span
                                                animate={{ scale: [1, 1.2, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                                className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full"
                                            ></motion.span>
                                            <span className="text-[9px] sm:text-[10px] opacity-90 uppercase tracking-wider font-semibold">{t('chatbot.ready')}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2">
                                    {!isMobile && (
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => setIsMinimized(!isMinimized)}
                                            className="p-1.5 sm:p-2 hover:bg-white/10 rounded-lg transition-colors backdrop-blur-sm"
                                            aria-label={isMinimized ? "Maximize chat" : "Minimize chat"}
                                        >
                                            {isMinimized ? (
                                                <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            ) : (
                                                <Minimize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            )}
                                        </motion.button>
                                    )}
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => setIsOpen(false)}
                                        className="p-1.5 sm:p-2 hover:bg-white/10 rounded-lg transition-colors backdrop-blur-sm"
                                        aria-label="Close chat"
                                    >
                                        <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                    </motion.button>
                                </div>
                            </div>

                            {/* Messages Area */}
                            {!isMinimized && (
                                <>
                                    <div className={`flex-1 overflow-y-auto p-3 sm:p-4 space-y-4 sm:space-y-6 scrollbar-thin scrollbar-track-transparent ${drakeMode
                                        ? 'scrollbar-thumb-indigo-500/30 hover:scrollbar-thumb-indigo-500/50'
                                        : 'scrollbar-thumb-zinc-300 hover:scrollbar-thumb-zinc-400'
                                        }`}>
                                        {messages.map((msg, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                            >
                                                <div className={`flex gap-2 sm:gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                                                    style={{ maxWidth: dimensions.messageMaxWidth }}>
                                                    <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-md ${msg.role === 'user'
                                                        ? 'bg-indigo-700 text-white'
                                                        : drakeMode
                                                            ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                                                            : 'bg-indigo-50 text-indigo-700 border border-zinc-200'
                                                        }`}>
                                                        {msg.role === 'user' ? <User className="w-3 h-3 sm:w-4 sm:h-4" /> : <Bot className="w-3 h-3 sm:w-4 sm:h-4" />}
                                                    </div>
                                                    <motion.div
                                                        initial={{ scale: 0.95 }}
                                                        animate={{ scale: 1 }}
                                                        className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                                            ? 'bg-indigo-700 hover:bg-indigo-600 text-white rounded-br-none sm:rounded-br-none'
                                                            : drakeMode
                                                                ? 'bg-white/5 text-gray-200 rounded-bl-none sm:rounded-bl-none border border-indigo-500/20'
                                                                : 'bg-zinc-50 text-gray-800 rounded-bl-none sm:rounded-bl-none border border-zinc-200'
                                                            }`}
                                                    >
                                                        <div className="whitespace-pre-line">
                                                            {String(msg.content || '').split('**').map((chunk, i) =>
                                                                i % 2 === 1 ? (
                                                                    <strong key={i} className={drakeMode ? 'text-white font-bold' : 'text-zinc-950 font-bold'}>
                                                                        {chunk}
                                                                    </strong>
                                                                ) : (
                                                                    <span key={i}>{chunk}</span>
                                                                )
                                                            )}
                                                        </div>

                                                        {msg.role === 'assistant' && Array.isArray(msg.actions) && msg.actions.length > 0 && (
                                                            <div className="mt-3 pt-2.5 border-t border-indigo-500/20 flex flex-wrap gap-1.5">
                                                                {msg.actions.map((act, aIdx) => (
                                                                    <button
                                                                        key={aIdx}
                                                                        type="button"
                                                                        onClick={() => handleActionClick(act)}
                                                                        className={`cursor-target inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-200 border ${
                                                                            drakeMode
                                                                                ? 'bg-indigo-600/20 hover:bg-indigo-600/35 text-indigo-200 border-indigo-500/30'
                                                                                : 'bg-white hover:bg-indigo-50 text-indigo-700 border-zinc-200 shadow-xs'
                                                                        }`}
                                                                    >
                                                                        <span>{act.label}</span>
                                                                        <ArrowRight className="w-3 h-3" />
                                                                    </button>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </motion.div>
                                                </div>
                                            </motion.div>
                                        ))}

                                        {isTyping && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="flex justify-start"
                                            >
                                                <div className="flex gap-2 sm:gap-3" style={{ maxWidth: dimensions.messageMaxWidth }}>
                                                    <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center ${drakeMode
                                                        ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
                                                        : 'bg-indigo-50 text-indigo-700 border border-zinc-200'
                                                        }`}>
                                                        <Bot className="w-3 h-3 sm:w-4 sm:h-4" />
                                                    </div>
                                                    <div className={`p-2.5 sm:p-4 rounded-xl sm:rounded-2xl rounded-bl-none ${drakeMode
                                                        ? 'bg-white/5 border border-indigo-500/20'
                                                        : 'bg-zinc-50 border border-zinc-200'
                                                        }`}>
                                                        <div className="flex items-center gap-1">
                                                            <motion.div
                                                                animate={{ y: [0, -4, 0] }}
                                                                transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                                                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${drakeMode ? 'bg-violet-400' : 'bg-indigo-600'}`}
                                                            />
                                                            <motion.div
                                                                animate={{ y: [0, -4, 0] }}
                                                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                                                                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${drakeMode ? 'bg-violet-400' : 'bg-indigo-600'}`}
                                                            />
                                                            <motion.div
                                                                animate={{ y: [0, -4, 0] }}
                                                                transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                                                                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${drakeMode ? 'bg-violet-400' : 'bg-indigo-600'}`}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {messages.length === 1 && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.5 }}
                                                className="mt-3 sm:mt-4"
                                            >
                                                <p className={`text-xs font-medium mb-2 sm:mb-3 ${drakeMode ? 'text-indigo-300/80' : 'text-indigo-700/80'} text-center`}>
                                                    {t('chatbot.try_asking', { defaultValue: 'Try asking about:' })}
                                                </p>
                                                <div className={`grid ${dimensions.quickQuestionsCols} gap-1.5 sm:gap-2`}>
                                                    {quickQuestions.map((question, idx) => (
                                                        <motion.button
                                                            key={idx}
                                                            whileHover={{ scale: 1.02 }}
                                                            whileTap={{ scale: 0.98 }}
                                                            onClick={() => handleQuickQuestion(question)}
                                                            className={`p-2 sm:p-3 text-xs rounded-lg sm:rounded-xl text-left transition-all duration-300 ${drakeMode
                                                                ? 'bg-white/5 hover:bg-indigo-600/20 border border-indigo-500/20 hover:border-indigo-500/40 text-gray-200'
                                                                : 'bg-indigo-50/70 hover:bg-indigo-50 border border-zinc-200 hover:border-indigo-300 text-gray-700'
                                                                }`}
                                                        >
                                                            {question}
                                                        </motion.button>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}

                                        <div ref={messagesEndRef} />
                                    </div>

                                    {/* Input Area */}
                                    <motion.form
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        onSubmit={handleSend}
                                        className={`p-3 sm:p-4 pt-2 sm:pt-3 ${drakeMode
                                            ? 'bg-gradient-to-t from-zinc-900/50 to-transparent border-t border-indigo-500/20'
                                            : 'bg-gradient-to-t from-zinc-50 to-transparent border-t border-zinc-200'
                                            } shadow-inner`}
                                    >
                                        <div className={`flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-lg sm:rounded-xl border-2 transition-all duration-300 shadow-sm ${drakeMode
                                            ? 'bg-white/5 border-indigo-500/20 focus-within:border-indigo-500/50'
                                            : 'bg-white border-zinc-200 focus-within:border-indigo-500'
                                            }`}>
                                            <input
                                                ref={inputRef}
                                                type="text"
                                                value={input}
                                                onChange={(e) => setInput(e.target.value)}
                                                placeholder={t('chatbot.placeholder')}
                                                className="flex-1 bg-transparent border-none focus:ring-0 text-xs sm:text-sm p-1.5 sm:p-2 outline-none placeholder-gray-400"
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' && !e.shiftKey) {
                                                        e.preventDefault();
                                                        handleSend(e);
                                                    }
                                                }}
                                            />
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                type="submit"
                                                disabled={!input.trim() || isLoading}
                                                className={`p-2 sm:p-2.5 rounded-lg sm:rounded-xl transition-all duration-300 shadow-md ${!input.trim() || isLoading
                                                    ? 'opacity-50 cursor-not-allowed'
                                                    : 'bg-indigo-700 hover:bg-indigo-600 text-white'
                                                    }`}
                                                aria-label="Send message"
                                            >
                                                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </motion.button>
                                        </div>
                                    </motion.form>
                                </>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ChatBot;