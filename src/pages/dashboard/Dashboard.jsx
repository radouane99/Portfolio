import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../contexts/ThemeContext'
import { useNavigate } from 'react-router-dom'
import { LayoutDashboard, Award, FolderKanban, Code, Trophy, User, Calendar, Mail, FileText, Upload, ExternalLink, RotateCcw, CheckCircle2, Eye, MessageCircle, BarChart3, Inbox, Trash2, RefreshCw, Bot, Send } from 'lucide-react'

import { getProjects } from '../../services/projectsService'
import { getCertificates } from '../../services/certificatesService'
import { getTechnologies } from '../../services/technologiesService'
import { getHackathons } from '../../services/hackathonsService'
import { getResumeUrl, uploadResume, resetToDefaultResume } from '../../services/resumeService'
import { getAnalytics, fetchGlobalAnalytics, getSavedGaId, saveGaId } from '../../services/analyticsService'
import { getContactMessages, toggleMessageRead, deleteContactMessage } from '../../services/messagesService'

function Dashboard() {
  const { user } = useAuth()
  const { isDarkMode } = useTheme()
  const navigate = useNavigate()
  const [projectsCount, setProjectsCount] = useState(0)
  const [certificatesCount, setCertificatesCount] = useState(0)
  const [technologiesCount, setTechnologiesCount] = useState(0)
  const [hackathonsCount, setHackathonsCount] = useState(0)
  const [loading, setLoading] = useState(true)

  // Resume / CV Manager state
  const [resumeUrl, setResumeUrl] = useState('')
  const [cvUploading, setCvUploading] = useState(false)
  const [cvMessage, setCvMessage] = useState(null)
  const [analytics, setAnalytics] = useState(() => getAnalytics())
  const [gaInput, setGaInput] = useState(() => getSavedGaId())
  const [gaSavedMsg, setGaSavedMsg] = useState(false)
  const [refreshingAnalytics, setRefreshingAnalytics] = useState(false)
  const [messages, setMessages] = useState([])

  useEffect(() => {
    loadCounts()
    getResumeUrl().then((url) => setResumeUrl(url))
    setAnalytics(getAnalytics())
    fetchGlobalAnalytics().then((globalData) => {
      if (globalData) setAnalytics(globalData)
    })
    getContactMessages().then(({ data }) => {
      if (data) setMessages(data)
    })
  }, [])

  const handleRefreshAnalytics = async () => {
    setRefreshingAnalytics(true)
    const [globalData, msgRes] = await Promise.all([
      fetchGlobalAnalytics(),
      getContactMessages(),
    ])
    if (globalData) setAnalytics(globalData)
    if (msgRes?.data) setMessages(msgRes.data)
    setRefreshingAnalytics(false)
  }

  const handleToggleMessageRead = async (id, isRead) => {
    await toggleMessageRead(id, isRead)
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, is_read: !isRead } : m))
    )
  }

  const handleDeleteMessage = async (id) => {
    await deleteContactMessage(id)
    setMessages((prev) => prev.filter((m) => m.id !== id))
  }

  const handleExportLeadsCsv = () => {
    if (!messages.length) return
    const headers = ['Date', 'Name', 'Email', 'Subject', 'Status', 'Message']
    const rows = messages.map((m) => [
      m.created_at ? new Date(m.created_at).toISOString() : '',
      `"${String(m.name || '').replace(/"/g, '""')}"`,
      `"${String(m.email || '').replace(/"/g, '""')}"`,
      `"${String(m.subject || '').replace(/"/g, '""')}"`,
      m.is_read ? 'Read' : 'Unread',
      `"${String(m.message || '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`,
    ])
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `Radouane_Portfolio_Leads_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleSaveGaId = (e) => {
    e.preventDefault()
    const saved = saveGaId(gaInput)
    setGaInput(saved)
    setGaSavedMsg(true)
    setTimeout(() => setGaSavedMsg(false), 2500)
  }

  const handleCvUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setCvUploading(true)
    setCvMessage(null)

    const { url, error } = await uploadResume(file)
    if (error) {
      setCvMessage({ type: 'error', text: error.message || 'Failed to upload CV' })
    } else if (url) {
      setResumeUrl(url)
      setCvMessage({ type: 'success', text: 'New CV uploaded and active on your portfolio!' })
    }
    setCvUploading(false)
    e.target.value = ''
  }

  const handleResetCv = () => {
    const defaultUrl = resetToDefaultResume()
    setResumeUrl(defaultUrl)
    setCvMessage({ type: 'success', text: 'Reverted to default bundled CV.' })
  }

  const loadCounts = async () => {
    setLoading(true)
    const [projectsResult, certificatesResult, technologiesResult, hackathonsResult] = await Promise.all([
      getProjects(),
      getCertificates(),
      getTechnologies(),
      getHackathons(),
    ])

    if (projectsResult.data) {
      setProjectsCount(projectsResult.data.length)
    }
    if (certificatesResult.data) {
      setCertificatesCount(certificatesResult.data.length)
    }
    if (technologiesResult.data) {
      setTechnologiesCount(technologiesResult.data.length)
    }
    if (hackathonsResult.data) {
      setHackathonsCount(hackathonsResult.data.length)
    }
    setLoading(false)
  }

  const stats = [
    {
      label: 'Projects',
      value: loading ? '...' : projectsCount.toString(),
      icon: FolderKanban,
      color: 'from-violet-600 to-cyan-500',
      onClick: () => navigate('/dashboard/projects'),
    },
    {
      label: 'Hackathons',
      value: loading ? '...' : hackathonsCount.toString(),
      icon: Trophy,
      color: 'from-amber-500 to-pink-500',
      onClick: () => navigate('/dashboard/hackathons'),
    },
    {
      label: 'Technologies',
      value: loading ? '...' : technologiesCount.toString(),
      icon: Code,
      color: 'from-violet-500 to-pink-500',
      onClick: () => navigate('/dashboard/technologies'),
    },
    {
      label: 'Certificates',
      value: loading ? '...' : certificatesCount.toString(),
      icon: Award,
      color: 'from-cyan-500 to-violet-500',
      onClick: () => navigate('/dashboard/certificates'),
    },
  ]

  return (
    <div className="relative min-h-full">

      <div className="p-6 sm:p-8 lg:p-12">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="cursor-target inline-flex items-center gap-4 mb-6">
              <div className={`w-12 h-0.5 bg-gradient-to-r ${isDarkMode ? 'from-cyan-400 to-violet-500' : 'from-violet-500 to-cyan-500'}`}></div>
              <span className={`text-sm font-semibold tracking-widest uppercase ${isDarkMode ? 'text-cyan-400' : 'text-violet-600'}`}>
                Overview
              </span>
              <div className={`w-12 h-0.5 bg-gradient-to-r ${isDarkMode ? 'from-violet-500 to-cyan-400' : 'from-cyan-500 to-violet-500'}`}></div>
            </div>
            <h1 className={`text-4xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              Welcome Back!
            </h1>
            <p className={`text-lg ${isDarkMode ? 'text-violet-300' : 'text-gray-700'}`}>
              Here's an overview of your dashboard
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <button
                  key={stat.label}
                  onClick={stat.onClick}
                  className={`cursor-target group relative backdrop-blur-xl rounded-3xl border p-6 transition-all duration-500 transform hover:-translate-y-2 text-left ${isDarkMode
                    ? 'bg-white/5 border-white/10 hover:border-violet-500/50 hover:shadow-2xl hover:shadow-violet-500/10'
                    : 'bg-white/80 border-slate-200 hover:border-violet-300 hover:shadow-2xl hover:shadow-violet-500/5'
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className={`text-sm font-medium mb-2 ${isDarkMode ? 'text-cyan-400' : 'text-violet-600'}`}>
                        {stat.label}
                      </p>
                      <p className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        {stat.value}
                      </p>
                    </div>
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Recruiter Engagement & Portfolio Analytics Bar */}
          <div className={`mb-8 backdrop-blur-xl rounded-3xl border p-6 ${
            isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-slate-200'
          }`}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-lg">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Recruiter Engagement & Traffic Pulse
                  </h3>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Live portfolio interactions across your main sections
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRefreshAnalytics}
                  className={`cursor-target inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                    isDarkMode
                      ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300'
                      : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-gray-700'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshingAnalytics ? 'animate-spin text-violet-400' : ''}`} />
                  Refresh
                </button>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Global Cloud Sync Active 🌐
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-5">
              {[
                { label: 'Total Global Visits', value: analytics.pageViews, icon: Eye, color: 'text-violet-400' },
                { label: 'CV / Resume Opens', value: analytics.cvOpens, icon: FileText, color: 'text-pink-400' },
                { label: 'Hackathon Cert Views', value: analytics.hackathonCertViews, icon: Trophy, color: 'text-amber-400' },
                { label: 'WhatsApp & Form Leads', value: (analytics.whatsappClicks || 0) + (analytics.contactSubmits || 0), icon: MessageCircle, color: 'text-emerald-400' },
                { label: 'AI Assistant Chats', value: analytics.chatbotInteractions || 0, icon: Bot, color: 'text-cyan-400' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className={`p-4 rounded-2xl border ${
                      isDarkMode ? 'bg-white/[0.03] border-white/10' : 'bg-slate-50/80 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {item.label}
                      </span>
                      <Icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <div className={`text-2xl font-bold font-head ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {item.value}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Optional Google Analytics 4 (GA4) Quick Connect */}
            <form
              onSubmit={handleSaveGaId}
              className={`pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isDarkMode ? 'border-white/10' : 'border-slate-200'
              }`}
            >
              <div className="text-xs">
                <span className={`font-bold ${isDarkMode ? 'text-violet-300' : 'text-violet-700'}`}>
                  Google Analytics 4 (Optional):
                </span>{' '}
                <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>
                  Global visitor counters work automatically above. Paste a GA4 Measurement ID (G-XXXXXXX) for detailed geographic reports.
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <input
                  type="text"
                  value={gaInput}
                  onChange={(e) => setGaInput(e.target.value)}
                  placeholder="G-XXXXXXXXXX"
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono border focus:outline-none ${
                    isDarkMode
                      ? 'bg-white/5 border-white/15 text-white placeholder-gray-500 focus:border-violet-400'
                      : 'bg-white border-slate-300 text-gray-900 placeholder-gray-400 focus:border-violet-500'
                  }`}
                />
                <button
                  type="submit"
                  className="cursor-target px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-pink-500 text-white hover:opacity-95"
                >
                  {gaSavedMsg ? 'Saved ✓' : 'Connect GA4'}
                </button>
              </div>
            </form>
          </div>

          {/* Contact Leads & Inquiries Inbox */}
          <div
            className={`mb-8 backdrop-blur-xl rounded-3xl border p-6 ${
              isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-slate-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-pink-500 flex items-center justify-center text-white shadow-lg">
                  <Inbox className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Contact Leads & Recruiter Inquiries Inbox
                    {messages.filter((m) => !m.is_read).length > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-pink-500/20 text-pink-400 border border-pink-500/30">
                        {messages.filter((m) => !m.is_read).length} New
                      </span>
                    )}
                  </h3>
                  <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    All inquiries submitted via your Portfolio Contact Form (Supabase Cloud + Local Backup)
                  </p>
                </div>
              </div>

              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportLeadsCsv}
                  className={`cursor-target inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                    isDarkMode
                      ? 'bg-white/5 hover:bg-white/10 border-white/15 text-violet-300'
                      : 'bg-violet-50 hover:bg-violet-100 border-violet-200 text-violet-700'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Export Leads (.CSV)
                </button>
              )}
            </div>

            {messages.length === 0 ? (
              <div
                className={`p-8 rounded-2xl border text-center ${
                  isDarkMode ? 'bg-white/[0.02] border-white/10 text-gray-400' : 'bg-slate-50 border-slate-200 text-gray-500'
                }`}
              >
                No contact inquiries in inbox yet.
              </div>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-4 rounded-2xl border transition-all ${
                      !msg.is_read
                        ? isDarkMode
                          ? 'bg-violet-500/10 border-violet-500/35'
                          : 'bg-violet-50/80 border-violet-300'
                        : isDarkMode
                          ? 'bg-white/[0.02] border-white/10'
                          : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {msg.name}
                          </span>
                          <span className={`text-xs font-mono ${isDarkMode ? 'text-violet-300' : 'text-violet-700'}`}>
                            &lt;{msg.email}&gt;
                          </span>
                          {msg.subject && (
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                                isDarkMode
                                  ? 'bg-white/5 border-white/10 text-cyan-300'
                                  : 'bg-violet-100 border-violet-200 text-violet-800'
                              }`}
                            >
                              {msg.subject}
                            </span>
                          )}
                        </div>
                        <span className={`text-[11px] ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {msg.created_at ? new Date(msg.created_at).toLocaleString() : 'Just now'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject || 'Portfolio Inquiry'}`)}`}
                          className="cursor-target inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-600 to-pink-500 text-white hover:opacity-95"
                        >
                          <Send className="w-3 h-3" />
                          Reply Email
                        </a>
                        <button
                          type="button"
                          onClick={() => handleToggleMessageRead(msg.id, msg.is_read)}
                          className={`cursor-target px-2.5 py-1.5 rounded-xl text-xs font-semibold border ${
                            isDarkMode
                              ? 'bg-white/5 border-white/10 text-gray-300 hover:text-white'
                              : 'bg-slate-100 border-slate-200 text-gray-700 hover:bg-slate-200'
                          }`}
                        >
                          {msg.is_read ? 'Mark Unread' : 'Mark Read ✓'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMessage(msg.id)}
                          title="Delete inquiry"
                          className={`cursor-target p-1.5 rounded-xl border transition-colors ${
                            isDarkMode
                              ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                              : 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
                          }`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                        isDarkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}
                    >
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User Information, Resume / CV Manager & Quick Navigation */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className={`backdrop-blur-xl rounded-3xl border p-6 ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-slate-200'
              }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                  <User className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  User Information
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className={`w-5 h-5 ${isDarkMode ? 'text-cyan-400' : 'text-violet-600'}`} />
                  <div>
                    <p className={`text-sm ${isDarkMode ? 'text-cyan-400' : 'text-violet-600'}`}>Email</p>
                    <p className={`font-medium break-all ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {user?.email || 'N/A'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className={`w-5 h-5 ${isDarkMode ? 'text-cyan-400' : 'text-violet-600'}`} />
                  <div>
                    <p className={`text-sm ${isDarkMode ? 'text-cyan-400' : 'text-violet-600'}`}>Last Sign In</p>
                    <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {user?.last_sign_in_at
                        ? new Date(user.last_sign_in_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume / CV Manager Card */}
            <div className={`backdrop-blur-xl rounded-3xl border p-6 flex flex-col justify-between ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-slate-200'
              }`}>
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      Resume / CV
                    </h3>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      Update your downloadable PDF resume
                    </p>
                  </div>
                </div>

                {cvMessage && (
                  <div className={`mb-4 p-3 rounded-xl text-xs font-medium flex items-center gap-2 border ${
                    cvMessage.type === 'success'
                      ? isDarkMode
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : isDarkMode
                        ? 'bg-red-500/15 border-red-500/30 text-red-300'
                        : 'bg-red-50 border-red-200 text-red-700'
                  }`}>
                    {cvMessage.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    <span>{cvMessage.text}</span>
                  </div>
                )}

                <label className={`cursor-target flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl transition-all cursor-pointer mb-4 ${
                  isDarkMode
                    ? 'border-violet-500/40 bg-violet-500/5 hover:bg-violet-500/15 text-violet-300'
                    : 'border-violet-300 bg-violet-50/60 hover:bg-violet-100/70 text-violet-700'
                }`}>
                  {cvUploading ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs font-semibold">Uploading PDF...</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-center px-4">
                      <Upload className="w-7 h-7 mb-1.5" />
                      <span className="text-sm font-bold">Upload New CV (PDF)</span>
                      <span className={`text-[11px] mt-0.5 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Click to select your new .pdf file
                      </span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleCvUpload}
                    disabled={cvUploading}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex gap-2.5">
                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`cursor-target flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                      isDarkMode
                        ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                        : 'bg-white hover:bg-violet-50 border-slate-200 text-gray-800'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-violet-500" />
                    Preview Current CV
                  </a>
                )}
                <button
                  type="button"
                  onClick={handleResetCv}
                  title="Reset to default CV"
                  className={`cursor-target px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                    isDarkMode
                      ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300'
                      : 'bg-gray-100 hover:bg-gray-200 border-slate-200 text-gray-600'
                  }`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className={`backdrop-blur-xl rounded-3xl border p-6 ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white/80 border-slate-200'
              }`}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
                  <LayoutDashboard className="w-6 h-6 text-white" />
                </div>
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Quick Navigation
                </h3>
              </div>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/dashboard/projects')}
                  className={`cursor-target w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 group hover:scale-105 ${isDarkMode
                    ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-violet-500/50 text-white'
                    : 'bg-white hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-gray-900'
                    }`}
                >
                  <FolderKanban className={`w-5 h-5 group-hover:scale-110 transition-transform ${isDarkMode ? 'text-violet-400' : 'text-violet-600'
                    }`} />
                  <span className="font-medium">View Projects</span>
                </button>
                <button
                  onClick={() => navigate('/dashboard/hackathons')}
                  className={`cursor-target w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 group hover:scale-105 ${isDarkMode
                    ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-violet-500/50 text-white'
                    : 'bg-white hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-gray-900'
                    }`}
                >
                  <Trophy className={`w-5 h-5 group-hover:scale-110 transition-transform ${isDarkMode ? 'text-amber-400' : 'text-amber-600'
                    }`} />
                  <span className="font-medium">Manage Hackathons</span>
                </button>
                <button
                  onClick={() => navigate('/dashboard/technologies')}
                  className={`cursor-target w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 group hover:scale-105 ${isDarkMode
                    ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-violet-500/50 text-white'
                    : 'bg-white hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-gray-900'
                    }`}
                >
                  <Code className={`w-5 h-5 group-hover:scale-110 transition-transform ${isDarkMode ? 'text-violet-400' : 'text-violet-600'
                    }`} />
                  <span className="font-medium">View Technologies</span>
                </button>
                <button
                  onClick={() => navigate('/dashboard/certificates')}
                  className={`cursor-target w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 group hover:scale-105 ${isDarkMode
                    ? 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-violet-500/50 text-white'
                    : 'bg-white hover:bg-violet-50 border-slate-200 hover:border-violet-300 text-gray-900'
                    }`}
                >
                  <Award className={`w-5 h-5 group-hover:scale-110 transition-transform ${isDarkMode ? 'text-violet-400' : 'text-violet-600'
                    }`} />
                  <span className="font-medium">View Certificates</span>
                </button>
                <button
                  onClick={() => navigate('/')}
                  className={`cursor-target w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300 group hover:scale-105 ${isDarkMode
                    ? 'bg-gradient-to-r from-violet-500/20 to-pink-500/20 hover:from-violet-500/30 hover:to-pink-500/30 border-violet-400/30 hover:border-violet-400/50 text-violet-400'
                    : 'bg-gradient-to-r from-violet-500/10 to-pink-500/10 hover:from-violet-500/20 hover:to-pink-500/20 border-violet-300/50 hover:border-violet-400 text-violet-700'
                    }`}
                >
                  <span className="font-medium">Go to Portfolio</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard