import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession()
      .then(({ data: { session } }) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })
      .catch((error) => {
        console.warn('Failed to get Supabase session:', error)
        setSession(null)
        setUser(null)
        setLoading(false)
      })

    // Listen for auth changes
    let subscription
    try {
      const {
        data: { subscription: sub },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })
      subscription = sub
    } catch (error) {
      console.warn('Failed to set up auth state listener:', error)
      setLoading(false)
    }

    return () => {
      if (subscription) {
        subscription.unsubscribe()
      }
    }
  }, [])

  const signIn = async (email, password) => {
    if (!isSupabaseConfigured) {
      return {
        data: null,
        error: {
          message: 'Supabase is not configured. Please set up VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.',
          name: 'ConfigurationError'
        }
      }
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      return { data, error }
    } catch (err) {
      if (err.message?.includes('Failed to fetch') || err.message?.includes('ERR_NAME_NOT_RESOLVED')) {
        return {
          data: null,
          error: {
            message: 'Cannot connect to Supabase. Please check your VITE_SUPABASE_URL in the .env file.',
            name: 'NetworkError'
          }
        }
      }
      return {
        data: null,
        error: err
      }
    }
  }

  /**
   * Sign in with OAuth Provider ('google' or 'github')
   */
  const signInWithOAuth = async (provider) => {
    if (!isSupabaseConfigured) {
      return {
        data: null,
        error: {
          message: 'Supabase is not configured. Please set up VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file.',
          name: 'ConfigurationError'
        }
      }
    }

    try {
      const redirectTo = `${window.location.origin}/dashboard`
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo,
        },
      })
      return { data, error }
    } catch (err) {
      return {
        data: null,
        error: err
      }
    }
  }

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      setUser(null)
      setSession(null)

      if (error) {
        console.error('Sign out error:', error)
        if (error.message?.includes('session') || error.message?.includes('network')) {
          return { error: null }
        }
        return { error }
      }

      return { error: null }
    } catch (err) {
      console.error('Sign out exception:', err)
      setUser(null)
      setSession(null)
      if (err.message?.includes('network') || err.message?.includes('fetch')) {
        return { error: null }
      }
      return { error: err }
    }
  }

  const value = {
    user,
    session,
    loading,
    signIn,
    signInWithOAuth,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
