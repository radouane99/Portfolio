import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useTheme } from '../../contexts/ThemeContext'
import { Mail, Lock, LogIn, ArrowLeft, Eye, EyeOff, Sun, Moon, ShieldCheck } from 'lucide-react'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [oauthLoading, setOauthLoading] = useState(null) // 'google' | 'github' | null
  const { signIn, signInWithOAuth, user } = useAuth()
  const navigate = useNavigate()
  const { isDarkMode: darkMode, toggleTheme } = useTheme()

  useEffect(() => {
    if (user) {
      navigate('/dashboard')
    }
  }, [user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data, error: signInError } = await signIn(email, password)

      if (signInError) {
        if (signInError.name === 'ConfigurationError' || signInError.name === 'NetworkError') {
          setError(signInError.message)
        } else {
          setError(signInError.message || 'Invalid email or password')
        }
      } else if (data?.user) {
        navigate('/dashboard')
      }
    } catch (err) {
      if (err.message?.includes('Failed to fetch') || err.message?.includes('ERR_NAME_NOT_RESOLVED')) {
        setError('Cannot connect to Supabase. Please check your .env file configuration.')
      } else {
        setError('An unexpected error occurred. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleOAuthLogin = async (provider) => {
    setError('')
    setOauthLoading(provider)
    try {
      const { error: oauthErr } = await signInWithOAuth(provider)
      if (oauthErr) {
        setError(oauthErr.message || `Failed to sign in with ${provider}`)
        setOauthLoading(null)
      }
    } catch (err) {
      setError(`Could not connect to ${provider}. Ensure ${provider} provider is enabled in Supabase Auth.`)
      setOauthLoading(null)
    }
  }

  return (
    <div
      className={`min-h-screen relative flex flex-col justify-center py-12 px-4 sm:px-6 font-sans antialiased transition-colors duration-300 ${
        darkMode ? 'bg-[#08080f] text-white' : 'bg-[#f8f7ff] text-gray-900'
      }`}
      style={
        darkMode
          ? { background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.15) 0%, transparent 65%), #08080f' }
          : { background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139,92,246,0.08) 0%, transparent 65%), #f8f7ff' }
      }
    >
      {/* Top Bar: Back to Portfolio & Theme Toggle */}
      <div className="fixed top-6 left-6 right-6 max-w-6xl mx-auto flex items-center justify-between z-20">
        <Link
          to="/"
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-300 hover:-translate-x-1 ${
            darkMode
              ? 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:border-violet-400/50'
              : 'bg-white/80 border-violet-200 text-gray-700 hover:text-violet-700 shadow-sm'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className={`p-2.5 rounded-xl border transition-all duration-300 hover:scale-105 ${
            darkMode
              ? 'bg-white/5 border-white/10 text-violet-300 hover:text-white'
              : 'bg-white/80 border-violet-200 text-violet-600 shadow-sm'
          }`}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      <div className="max-w-md w-full mx-auto relative z-10">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center gap-2.5 mb-6 group">
            <div
              className={`flex items-center justify-center w-12 h-12 rounded-2xl border-2 shadow-lg transition-transform duration-300 group-hover:rotate-6 ${
                darkMode
                  ? 'bg-violet-500/10 border-violet-500/30 shadow-violet-500/20'
                  : 'bg-violet-50 border-violet-200 shadow-violet-200/50'
              }`}
            >
              <span className={`font-bold text-2xl ${darkMode ? 'text-violet-400' : 'text-violet-600'}`}>
                R
              </span>
            </div>
            <div className="flex flex-col leading-tight text-left">
              <span className={`text-2xl font-black tracking-tighter ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                EL-ASRI
              </span>
              <div className="h-1.5 w-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full" />
            </div>
          </Link>

          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-0.5 bg-gradient-to-r from-transparent to-violet-500" />
            <span className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase ${
              darkMode ? 'text-violet-400' : 'text-violet-600'
            }`}>
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Portal
            </span>
            <div className="w-10 h-0.5 bg-gradient-to-r from-violet-500 to-transparent" />
          </div>

          <h1 className={`text-3xl font-bold font-head ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Welcome Back
          </h1>
          <p className={`text-sm mt-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Sign in with Google, GitHub, or your admin credentials
          </p>
        </div>

        {/* Login Card */}
        <div
          className={`p-7 sm:p-8 rounded-3xl backdrop-blur-xl border transition-all duration-500 ${
            darkMode
              ? 'bg-white/[0.04] border-white/10 shadow-2xl shadow-black/40'
              : 'bg-white border-violet-100 shadow-2xl shadow-violet-500/10'
          }`}
        >
          {error && (
            <div
              className={`mb-6 px-4 py-3 rounded-xl text-xs sm:text-sm border ${
                darkMode
                  ? 'bg-red-500/15 border-red-500/40 text-red-200'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {error}
            </div>
          )}

          {/* OAuth Providers: Google & GitHub */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {/* Google Button */}
            <button
              type="button"
              onClick={() => handleOAuthLogin('google')}
              disabled={Boolean(oauthLoading) || loading}
              className={`cursor-target flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl font-semibold text-sm border transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 ${
                darkMode
                  ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white hover:border-violet-400/50'
                  : 'bg-white hover:bg-violet-50/60 border-slate-200 text-gray-800 hover:border-violet-300 shadow-sm'
              }`}
            >
              {oauthLoading === 'google' ? (
                <div className="w-4 h-4 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.9C3.5 21.4 7.4 24 12 24z"
                  />
                </svg>
              )}
              <span>Google</span>
            </button>

            {/* GitHub Button */}
            <button
              type="button"
              onClick={() => handleOAuthLogin('github')}
              disabled={Boolean(oauthLoading) || loading}
              className={`cursor-target flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl font-semibold text-sm border transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 ${
                darkMode
                  ? 'bg-white/5 hover:bg-white/10 border-white/15 text-white hover:border-violet-400/50'
                  : 'bg-gray-900 hover:bg-gray-800 border-gray-900 text-white shadow-sm'
              }`}
            >
              {oauthLoading === 'github' ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              )}
              <span>GitHub</span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-6">
            <div className={`w-full border-t ${darkMode ? 'border-white/10' : 'border-slate-200'}`} />
            <span
              className={`px-3 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap ${
                darkMode ? 'bg-[#0e0e1a] text-gray-400' : 'bg-white text-gray-400'
              }`}
            >
              Or continue with email
            </span>
            <div className={`w-full border-t ${darkMode ? 'border-white/10' : 'border-slate-200'}`} />
          </div>

          {/* Email & Password Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${
                  darkMode ? 'text-violet-300' : 'text-violet-700'
                }`}
              >
                <Mail className="w-4 h-4" />
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border transition-all duration-300 focus:outline-none ${
                  darkMode
                    ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-violet-400 focus:shadow-lg focus:shadow-violet-500/15'
                    : 'bg-slate-50/70 border-slate-200 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-violet-400 focus:shadow-lg focus:shadow-violet-500/10'
                }`}
                placeholder="radouane.elasri@usmba.ac.ma"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${
                  darkMode ? 'text-violet-300' : 'text-violet-700'
                }`}
              >
                <Lock className="w-4 h-4" />
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-4 pr-11 py-3 rounded-xl border transition-all duration-300 focus:outline-none ${
                    darkMode
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-violet-400 focus:shadow-lg focus:shadow-violet-500/15'
                      : 'bg-slate-50/70 border-slate-200 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-violet-400 focus:shadow-lg focus:shadow-violet-500/10'
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg transition-colors ${
                    darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-gray-700'
                  }`}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || Boolean(oauthLoading)}
              className="cursor-target w-full flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 hover:shadow-xl hover:shadow-violet-500/25"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
