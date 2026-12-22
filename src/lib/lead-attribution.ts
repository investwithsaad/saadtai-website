/**
 * Lead attribution
 *
 * Records how a visitor first arrived (referrer + landing page, first touch,
 * per browser session) and combines it with UTM parameters and the visitor's
 * own answer to "How did you find me?" so every lead reaches the CRM with a
 * source.
 *
 * AI assistants do not always pass a referrer, so analytics alone undercounts
 * AI-driven visits. The self-reported answer is the main signal; the
 * referrer is supporting evidence only.
 */

import { getUtmParameters, type UtmParameters } from './utm'

const FIRST_TOUCH_KEY = 'saad_first_touch'

export interface FirstTouch {
  referrer?: string
  landingPage?: string
  timestamp?: string
}

export interface LeadAttribution extends FirstTouch {
  heardAbout?: string
  submittedFrom?: string
  utm?: UtmParameters
}

/** Options shown in the "How did you find me?" field. Values are stable keys for CRM filters. */
export const HEARD_ABOUT_OPTIONS = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'google_search', label: 'Google search' },
  { value: 'google_maps', label: 'Google Maps / Business Profile' },
  { value: 'chatgpt', label: 'ChatGPT' },
  { value: 'gemini', label: 'Google Gemini' },
  { value: 'perplexity', label: 'Perplexity' },
  { value: 'copilot', label: 'Microsoft Copilot / Bing' },
  { value: 'other_ai', label: 'Another AI assistant' },
  { value: 'referral', label: 'Referred by someone' },
  { value: 'listing_site', label: 'Zillow, Realtor.com or another listing site' },
  { value: 'other', label: 'Other' },
] as const

/** Hostnames of AI assistants that sometimes send referral traffic. */
const AI_REFERRER_HOSTS: Record<string, string> = {
  'chatgpt.com': 'chatgpt',
  'chat.openai.com': 'chatgpt',
  'perplexity.ai': 'perplexity',
  'www.perplexity.ai': 'perplexity',
  'gemini.google.com': 'gemini',
  'copilot.microsoft.com': 'copilot',
  'claude.ai': 'claude',
}

/**
 * Save the external referrer and landing page the first time a visitor
 * arrives in this browser session. Later page views never overwrite it.
 */
export function initializeFirstTouch(): void {
  if (typeof window === 'undefined' || typeof sessionStorage === 'undefined') return

  try {
    if (sessionStorage.getItem(FIRST_TOUCH_KEY)) return

    let referrer: string | undefined
    if (document.referrer) {
      const ref = new URL(document.referrer)
      // Ignore internal navigation; keep only origin + path (no query strings, which may hold personal data)
      if (ref.hostname !== window.location.hostname) {
        referrer = `${ref.origin}${ref.pathname}`
      }
    }

    const firstTouch: FirstTouch = {
      referrer,
      landingPage: window.location.pathname,
      timestamp: new Date().toISOString(),
    }
    sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(firstTouch))
  } catch {
    // Storage blocked or malformed referrer: attribution is best effort
  }
}

export function getFirstTouch(): FirstTouch {
  if (typeof window === 'undefined' || typeof sessionStorage === 'undefined') return {}
  try {
    const stored = sessionStorage.getItem(FIRST_TOUCH_KEY)
    return stored ? (JSON.parse(stored) as FirstTouch) : {}
  } catch {
    return {}
  }
}

/** Attribution payload to send with a form submission. */
export function getLeadAttribution(heardAbout?: FormDataEntryValue | null): LeadAttribution {
  if (typeof window === 'undefined') return {}
  const heard = typeof heardAbout === 'string' && heardAbout ? heardAbout : undefined
  const utm = getUtmParameters()
  return {
    ...getFirstTouch(),
    heardAbout: heard,
    submittedFrom: window.location.pathname,
    ...(Object.keys(utm).length > 0 && { utm }),
  }
}

/** Map a referrer URL to an AI assistant key, if it is one. Works on server and client. */
export function detectAiReferrer(referrer?: string): string | undefined {
  if (!referrer) return undefined
  try {
    return AI_REFERRER_HOSTS[new URL(referrer).hostname.toLowerCase()]
  } catch {
    return undefined
  }
}

/** Label for a heard-about key, for CRM notes. */
export function heardAboutLabel(value?: string): string | undefined {
  if (!value) return undefined
  return HEARD_ABOUT_OPTIONS.find((o) => o.value === value)?.label ?? value
}
