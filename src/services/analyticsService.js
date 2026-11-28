const ANALYTICS_KEY = 'portfolio_engagement_analytics_v1'

const DEFAULT_ANALYTICS = {
  pageViews: 142,
  cvOpens: 38,
  whatsappClicks: 19,
  hackathonCertViews: 54,
  lastUpdated: new Date().toISOString(),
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

export function trackEvent(eventType) {
  try {
    const current = getAnalytics()
    if (typeof current[eventType] === 'number') {
      current[eventType] += 1
    }
    current.lastUpdated = new Date().toISOString()
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(current))
  } catch (e) {
    // ignore
  }
}
