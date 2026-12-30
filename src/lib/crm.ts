/**
 * Lead delivery to the CRM of record.
 *
 * GoHighLevel is Saad's CRM. Leads go to a GoHighLevel "Inbound Webhook"
 * workflow trigger (included in GoHighLevel, no extra cost). Set its URL in
 * the GHL_INBOUND_WEBHOOK_URL environment variable on Vercel.
 *
 * Follow Up Boss is kept only as a fallback while that variable is unset, so
 * nothing changes for existing forms until the webhook is configured.
 *
 * deliverLead() reports whether a CRM actually accepted the lead. The API
 * route uses that to decide what the visitor sees: a form never shows
 * success unless a CRM accepted the lead.
 */

import { captureLeadInFUB } from '@/lib/followupboss'

export type BusinessLine = 'residential' | 'investment'

export interface LeadPayload {
  firstName: string
  lastName: string
  email?: string
  phone?: string
  businessLine: BusinessLine
  formType: string
  source: string
  tags: string[]
  notes: string
  /** Structured fields for GoHighLevel custom fields and workflow branching */
  fields?: Record<string, string | undefined>
}

export interface DeliveryResult {
  accepted: boolean
  crm: 'gohighlevel' | 'followupboss' | 'none'
  id?: string
  attempts: number
}

const GHL_WEBHOOK_URL = process.env.GHL_INBOUND_WEBHOOK_URL

async function postWithRetry(url: string, body: unknown, attempts = 3): Promise<{ ok: boolean; attempts: number }> {
  for (let i = 1; i <= attempts; i++) {
    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 8000)
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      })
      clearTimeout(timer)
      if (res.ok) return { ok: true, attempts: i }
      // 4xx other than 429 will not succeed on retry
      if (res.status < 500 && res.status !== 429) return { ok: false, attempts: i }
    } catch {
      // network error or timeout: retry
    }
    if (i < attempts) await new Promise((r) => setTimeout(r, 400 * i))
  }
  return { ok: false, attempts }
}

export async function deliverLead(lead: LeadPayload): Promise<DeliveryResult> {
  if (GHL_WEBHOOK_URL) {
    // GoHighLevel matches existing contacts by email and phone, so a repeat
    // submission updates the same contact instead of creating a duplicate.
    const { ok, attempts } = await postWithRetry(GHL_WEBHOOK_URL, {
      first_name: lead.firstName,
      last_name: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      business_line: lead.businessLine,
      form_type: lead.formType,
      source: lead.source,
      tags: lead.tags.join(','),
      notes: lead.notes,
      ...lead.fields,
      submitted_at: new Date().toISOString(),
    })
    return { accepted: ok, crm: 'gohighlevel', attempts }
  }

  const result = await captureLeadInFUB({
    firstName: lead.firstName,
    lastName: lead.lastName,
    email: lead.email,
    phone: lead.phone,
    source: lead.source,
    notes: lead.notes,
    tags: lead.tags,
  })
  if (result) return { accepted: true, crm: 'followupboss', id: result.id, attempts: 1 }
  return { accepted: false, crm: process.env.FOLLOWUPBOSS_API_KEY ? 'followupboss' : 'none', attempts: 1 }
}
