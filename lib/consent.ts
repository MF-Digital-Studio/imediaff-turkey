export const CONSENT_PREFS_KEY = "cookie-preferences-tr"
export const CONSENT_CHANGE_EVENT = "cookie-consent-change"
export const CONSENT_OPEN_EVENT = "cookie-preferences-open"

export function hasAnalyticsConsent() {
  try {
    return JSON.parse(localStorage.getItem(CONSENT_PREFS_KEY) ?? "{}")?.analytics === true
  } catch {
    return false
  }
}
