<div align="center">

# Radouane EL-ASRI — Engineering Portfolio

**Full-Stack Software Engineer • Custom ERPs • AI & Open-Weight LLMs • ISTQB® Certified QA**  
📍 Fez, Morocco 🇲🇦 | 🌐 **[radouane.elasri.cloud](https://radouane.elasri.cloud)**

[![Live Website](https://img.shields.io/badge/Live-radouane.elasri.cloud-4338CA?style=for-the-badge&logo=googlechrome&logoColor=white)](https://radouane.elasri.cloud)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Radouane_EL--ASRI-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/radouane-elasri)
[![React 19](https://img.shields.io/badge/React-19.1-18181B?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Tailwind v4](https://img.shields.io/badge/Tailwind_CSS-v4-18181B?style=for-the-badge&logo=tailwind-css&logoColor=38BDF8)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-Full--Stack-18181B?style=for-the-badge&logo=supabase&logoColor=3ECF8E)](https://supabase.com)

![Social Preview](./public/og-preview.jpg)

</div>

---

## 🏆 Career, PFA & Hackathon Highlights

- 🏛️ **ENCG, Université USMBA – Fès** (*May 2026 – Present*) — Specialized Technician in IT Development (**Apogée System**, institutional web portal & QA)
- 🎓 **ENCG ERP (Flagship PFA 2025/2026 — UPF × ENCG Fès)** — Integrated academic & administrative digitalization ERP (3-Tier architecture, 4 RBAC portals, automated S1–S10 deliberations, private institutional repository)
- 🥇 **1st Place Winner** — **Build with Gemma AI Hackathon** (*Technopark Casablanca, July 2026* • GDGC ENSAB × Google Gemma Team × AI Crafters)
- 🚀 **Galactic Problem Solver** — **2026 NASA Space Apps Challenge** (*November 2026* • Certified by NASA Program Scientist Marc Kuchner)
- 🇲🇦 **Selected National AI Talent** — **Rally IA Future Lab (RallyIA)** (*Merzouga, June 2026* • *AI Made in Morocco*)
- 🛡️ **ISTQB® Certified Tester (CTFL)** — International Software Testing Certification (*GASQ*)

---

## ✨ Architecture & Engineering Features

1. **Editorial Monochrome + Deep Indigo Design System**
   - Clean, distraction-free UI inspired by Linear & Vercel (`#09090B` / `#FAFAFA` + Deep Indigo `#4338CA` / `#6366F1`)
   - **Mobile-First Editorial Poster Hero** (`Home.jsx`) with smooth multi-stop bottom scrim, count-up metrics, and Apple-style scroll parallax
   - **60fps GPU Scroll Choreography** (`ScrollChoreography.jsx`): physics-spring scroll progress bar, scroll-drawn timeline spine, and Expo-Out section reveals
   - **Sticky Mobile Segmented Tabs** in Experience & Education (`About.jsx`) for crisp mobile ergonomics
2. **Multi-Page SEO Architecture & Static Pre-Rendering (Fès & Morocco)**
   - Dedicated routes: `/` (6 focused sections, 0ms instant load), `/services`, `/blog`, `/blog/:slug`, `/certificates`, and `/projects/:id`
   - **Build-Time Static SEO Pre-Renderer** (`scripts/prerender-seo.mjs`) generating real HTTP `200 OK` HTML entry pages with custom `<title>`, `<meta description>`, `canonical`, Open Graph tags, `Schema.org` JSON-LD (`Person`, `Service`, `BlogPosting`, `SoftwareApplication`), and `<noscript>` semantic HTML on GitHub Pages
3. **Interactive Engineering Showcase (`ENCG ERP`)**
   - Interactive **4-Portal ERP Workflow Simulator**, **3-Tier Visual Architecture Blueprint**, **Private Demo CTA**, and **PDF Case Study Print Export** (`ProjectDetails.jsx`)
4. **AI Portfolio Assistant 2.0 & Global Utilities**
   - **Gemini 2.5 Flash AI Chatbot** (`ChatBot.jsx` + `supabase/functions/portfolio-chat/index.ts`) with smart multi-intent local fallback and interactive action chips
   - **`⌘K / Ctrl+K` Command Palette** (`CommandPalette.jsx`), **QR Digital Business Card**, **One-Click vCard (`.vcf`)**, and **Tactile Toast Notifications** (`ToastViewport.jsx`)
5. **Full-Stack Admin Dashboard (`/dashboard`)**
   - Protected by **Supabase Auth** (Email/Password + Google & GitHub OAuth)
   - Complete CRUD management for **Projects**, **Hackathons**, **Certificates**, **Technologies**, **Resume/CV PDF Uploader**, **Contact Leads Inbox + CSV Export**, and **Global Cloud Visitor Analytics + GA4 Quick Connect**

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend & Motion** | React 19, Vite 7, Tailwind CSS v4, Framer Motion, Lucide Icons |
| **Backend & Cloud** | Supabase (PostgreSQL, Auth, Storage, Deno Edge Functions), Node.js, Spring Boot |
| **AI & QA Automation** | Google Gemini 2.5 Flash, Google Gemma Open-Weight LLMs, Python, Selenium E2E, ISTQB® CTFL |
| **SEO & i18n** | Custom Build-Time Static Pre-Renderer, Schema.org JSON-LD, `i18next` (FR / EN) |

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build + generate static SEO routes
npm run build

# 4. Deploy to GitHub Pages (radouane.elasri.cloud)
npm run deploy
```

---

## 📬 Contact

- **Portfolio:** [https://radouane.elasri.cloud](https://radouane.elasri.cloud)
- **Services:** [https://radouane.elasri.cloud/services](https://radouane.elasri.cloud/services)
- **Engineering Blog:** [https://radouane.elasri.cloud/blog](https://radouane.elasri.cloud/blog)
- **Email:** [radouane.elasri@usmba.ac.ma](mailto:radouane.elasri@usmba.ac.ma)
