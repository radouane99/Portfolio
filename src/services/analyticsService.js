const ANALYTICS_KEY = 'portfolio_engagement_analytics_v2'
const GA_ID_STORAGE_KEY = 'portfolio_ga4_measurement_id'
const CLOUD_NAMESPACE = 'radouane-elasri-cloud-v1'

const DEFAULT_ANALYTICS = {
  pageViews: 1,
  cvOpens: 0,
  whatsappClicks: 0,
  hackathonCertViews: 0,
  chatbotInteractions: 0,
  contactSubmits: 0,
  isLiveCloud: false,
  lastUpdated: new Date().toISOString(),
}

const EVENT_KEYS = [
  'pageViews',
  'cvOpens',
  'whatsappClicks',
  'hackathonCertViews',
  'chatbotInteractions',
  'contactSubmits',
]

/**
 * Initialize Google Analytics 4 (gtag.js) if a Measurement ID (G-XXXXXXXXXX) is configured
 */
export function initGoogleAnalytics() {
  if (typeof window === 'undefined') return
  const gaId =
    import.meta.env.VITE_GA_MEASUREMENT_ID ||
    localStorage.getItem(GA_ID_STORAGE_KEY) ||
    ''

  if (!gaId || !gaId.startsWith('G-')) return
  if (window.__ga4_initialized === gaId) return

  window.__ga4_initialized = gaId

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag = gtag
  gtag('js', new Date())
  gtag('config', gaId, { send_page_view: true })
}

export function getSavedGaId() {
  try {
    return (
      localStorage.getItem(GA_ID_STORAGE_KEY) ||
      import.meta.env.VITE_GA_MEASUREMENT_ID ||
      ''
    )
  } catch (e) {
    return ''
  }
}

export function saveGaId(measurementId) {
  try {
    const clean = (measurementId || '').trim().toUpperCase()
    if (clean) {
      localStorage.setItem(GA_ID_STORAGE_KEY, clean)
      initGoogleAnalytics()
    } else {
      localStorage.removeItem(GA_ID_STORAGE_KEY)
    }
    return clean
  } catch (e) {
    return ''
  }
}

export function getAnalytics() {
  try {
    const raw = localStorage.getItem(ANALYTICS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      return { ...DEFAULT_ANALYTICS, ...parsed }
    }
  } catch (e) {
    // ignore
  }
  return DEFAULT_ANALYTICS
}

/**
 * Fetch real global visitor counters across all devices from CounterAPI Cloud
 */
export async function fetchGlobalAnalytics() {
  const local = getAnalytics()
  try {
    const results = await Promise.all(
      EVENT_KEYS.map(async (key) => {
        const res = await fetch(
          `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/${key}/`
        )
        if (!res.ok) return { key, count: null }
        const data = await res.json()
        return { key, count: typeof data?.count === 'number' ? data.count : null }
      })
    )

    const updated = { ...local, isLiveCloud: true, lastUpdated: new Date().toISOString() }
    results.forEach(({ key, count }) => {
      if (typeof count === 'number') {
        updated[key] = Math.max(count, local[key] || 0)
      }
    })

    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(updated))
    return updated
  } catch (e) {
    return local
  }
}

/**
 * Track an interaction globally (Cloud Counter + Google Analytics 4 + Local Cache)
 */
export async function trackEvent(eventType) {
  try {
    const current = getAnalytics()
    if (typeof current[eventType] === 'number') {
      current[eventType] += 1
    }
    current.lastUpdated = new Date().toISOString()
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(current))

    // 1. Send event to Google Analytics 4 if configured
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventType, {
        event_category: 'portfolio_engagement',
        event_label: eventType,
      })
    }

    // 2. Increment Global Cloud Counter across all devices
    if (EVENT_KEYS.includes(eventType)) {
      const res = await fetch(
        `https://api.counterapi.dev/v1/${CLOUD_NAMESPACE}/${eventType}/up`
      )
      if (res.ok) {
        const data = await res.json()
        if (typeof data?.count === 'number') {
          const latest = getAnalytics()
          latest[eventType] = Math.max(data.count, latest[eventType] || 0)
          latest.isLiveCloud = true
          localStorage.setItem(ANALYTICS_KEY, JSON.stringify(latest))
        }
      }
    }
  } catch (e) {
    // ignore network errors silently
  }
}
