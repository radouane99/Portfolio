import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import './i18n'

import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Portfolio from './components/Portfolio.jsx'
import ProtectedRoute from './components/dashboard/ProtectedRoute.jsx'
import ToastViewport from './components/ToastViewport.jsx'
import { trackEvent, initGoogleAnalytics } from './services/analyticsService'

// Lazy-loaded routes for optimal initial bundle size & Lighthouse performance
const Login = lazy(() => import('./pages/auth/Login.jsx'))
const CertificatesPage = lazy(() => import('./pages/CertificatesPage.jsx'))
const BlogPage = lazy(() => import('./pages/BlogPage.jsx'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx'))
const ServicesPage = lazy(() => import('./pages/ServicesPage.jsx'))
const ProjectDetails = lazy(() => import('./pages/ProjectDetails.jsx'))
const DashboardLayout = lazy(() => import('./components/dashboard/DashboardLayout.jsx'))
const Dashboard = lazy(() => import('./pages/dashboard/Dashboard.jsx'))
const Certificates = lazy(() => import('./pages/dashboard/Certificates.jsx'))
const Projects = lazy(() => import('./pages/dashboard/Projects.jsx'))
const Technologies = lazy(() => import('./pages/dashboard/Technologies.jsx'))
const Hackathons = lazy(() => import('./pages/dashboard/Hackathons.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function RouteLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#08080f] text-white">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-mono text-violet-300 uppercase tracking-widest">
          Loading...
        </span>
      </div>
    </div>
  )
}

function App() {
  useEffect(() => {
    initGoogleAnalytics()
    if (!sessionStorage.getItem('visit-tracked')) {
      trackEvent('pageViews')
      sessionStorage.setItem('visit-tracked', 'true')
    }
  }, [])

  return (
    <AuthProvider>
      <ThemeProvider>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/login" element={<Login />} />
            <Route path="/certificates" element={<CertificatesPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="certificates" element={<Certificates />} />
              <Route path="projects" element={<Projects />} />
              <Route path="technologies" element={<Technologies />} />
              <Route path="hackathons" element={<Hackathons />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <ToastViewport />
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App
