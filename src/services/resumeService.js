import { supabase } from '../lib/supabase'
import { STORAGE_BUCKETS } from '../lib/storage'
import defaultResumePDF from '../assets/img/Radouane-ELASRI_CV.pdf'

const LOCAL_RESUME_KEY = 'portfolio_custom_resume_url'
const RESUME_STORAGE_PATH = 'resume/Radouane-ELASRI_CV.pdf'

/**
 * Get the current active Resume / CV URL
 * Checks Supabase storage / localStorage first, falls back to bundled PDF
 */
export async function getResumeUrl() {
  try {
    const cached = localStorage.getItem(LOCAL_RESUME_KEY)
    if (cached) return cached

    // Check if a custom resume exists in Supabase Storage (certificates bucket)
    const { data: files, error } = await supabase.storage
      .from(STORAGE_BUCKETS.CERTIFICATES)
      .list('resume', { limit: 10 })

    if (!error && Array.isArray(files) && files.length > 0) {
      // Pick the latest uploaded file in 'resume/' folder
      const sorted = [...files].sort(
        (a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)
      )
      const latest = sorted[0]
      if (latest && latest.name) {
        const { data } = supabase.storage
          .from(STORAGE_BUCKETS.CERTIFICATES)
          .getPublicUrl(`resume/${latest.name}`)
        if (data?.publicUrl) {
          const urlWithCacheBust = `${data.publicUrl}?t=${new Date(latest.updated_at || Date.now()).getTime()}`
          localStorage.setItem(LOCAL_RESUME_KEY, urlWithCacheBust)
          return urlWithCacheBust
        }
      }
    }
  } catch (e) {
    console.warn('Using bundled default CV:', e)
  }

  return defaultResumePDF
}

/**
 * Upload a new Resume / CV PDF from the Admin Dashboard
 * @param {File} file - PDF file
 * @returns {Promise<{url: string|null, error: Error|null}>}
 */
export async function uploadResume(file) {
  if (!file) {
    return { url: null, error: new Error('Please select a PDF file') }
  }
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    return { url: null, error: new Error('File must be a PDF document (.pdf)') }
  }

  try {
    const fileName = `Radouane-ELASRI_CV-${Date.now()}.pdf`
    const filePath = `resume/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKETS.CERTIFICATES)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
        contentType: 'application/pdf',
      })

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from(STORAGE_BUCKETS.CERTIFICATES)
      .getPublicUrl(filePath)

    const publicUrl = `${data.publicUrl}?t=${Date.now()}`
    localStorage.setItem(LOCAL_RESUME_KEY, publicUrl)
    window.dispatchEvent(new CustomEvent('resume-updated', { detail: publicUrl }))

    return { url: publicUrl, error: null }
  } catch (error) {
    console.warn('Supabase CV upload fallback to local data URL:', error)
    // Fallback to Data URL in localStorage if storage bucket policy blocks PDF
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        try {
          localStorage.setItem(LOCAL_RESUME_KEY, reader.result)
          window.dispatchEvent(new CustomEvent('resume-updated', { detail: reader.result }))
          resolve({ url: reader.result, error: null })
        } catch (err) {
          resolve({ url: null, error: new Error('CV file is too large for local fallback. Check Supabase Storage permissions.') })
        }
      }
      reader.onerror = () => resolve({ url: null, error })
      reader.readAsDataURL(file)
    })
  }
}

/**
 * Reset Resume back to the default bundled CV
 */
export function resetToDefaultResume() {
  localStorage.removeItem(LOCAL_RESUME_KEY)
  window.dispatchEvent(new CustomEvent('resume-updated', { detail: defaultResumePDF }))
  return defaultResumePDF
}
