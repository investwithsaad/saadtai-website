/**
 * Consolidated form submission endpoint.
 * Delivers every website lead to the CRM through deliverLead() (src/lib/crm.ts).
 * The visitor only sees success when a CRM accepted the lead; otherwise the
 * route returns 502 and the form shows an error with Saad's phone number.
 */

import { deliverLead, type BusinessLine } from '@/lib/crm'
import { detectAiReferrer, heardAboutLabel, type LeadAttribution } from '@/lib/lead-attribution'

export interface FormSubmissionRequest {
  formType:
    | 'lead_form'
    | 'qualified_investor_form'
    | 'investment_calculator'
    | 'calculator_access'
    | 'hv_guide_request'
    | 'hv_buyer_profile'
    | 'hv_consultation'
    | 'contact_form'
  data: {
    firstname?: string
    lastname?: string
    name?: string
    email?: string
    phone?: string
    comments?: string
    unitsSelling?: string
    timeline?: string
    condition?: string
    isQualified?: boolean
    attribution?: LeadAttribution
    [key: string]: any
  }
}

export async function POST(request: Request) {
  try {
    const body: FormSubmissionRequest = await request.json()
    const { formType, data } = body

    // Do not log submitted values: they contain personal data
    console.log('Form submission received:', { formType })

    // Honeypot: real visitors never fill this hidden field
    if (data.company_website) {
      return Response.json({ success: true, message: 'Form submitted' })
    }

    // Validate required fields (a first name alone is enough for the short guide forms)
    if (!data.name && !data.firstname) {
      return Response.json(
        { error: 'Name or firstname/lastname is required' },
        { status: 400 }
      )
    }

    // Calculator access and the Hudson Valley guide/profile forms only require email
    const emailOnly = ['calculator_access', 'hv_guide_request', 'hv_buyer_profile']
    if (emailOnly.includes(formType) && !data.email) {
      return Response.json({ error: 'Email is required' }, { status: 400 })
    }
    if (!emailOnly.includes(formType) && !data.phone) {
      return Response.json(
        { error: 'Phone is required' },
        { status: 400 }
      )
    }

    // Extract lead info
    const firstName = data.firstname || data.name?.split(' ')[0] || 'Unknown'
    const lastName = data.lastname || data.name?.split(' ').slice(1).join(' ') || ''

    // Build notes from form data
    const notes = buildNotesFromFormData(formType, data)

    const businessLine = getBusinessLine(formType, data)
    const market: string = data.market === 'capital-region' ? 'capital-region' : 'hudson-valley'
    const result = await deliverLead({
      firstName,
      lastName,
      email: data.email,
      phone: data.phone,
      businessLine,
      formType,
      source: forMarket(getSourceForFormType(formType), market),
      notes,
      tags: [
        ...getTagsForFormType(formType).map((t) => forMarket(t, market)),
        `line-${businessLine}`,
        ...getAttributionTags(data.attribution),
      ],
      fields: {
        guide_requested: formType === 'hv_guide_request' ? `${market}-relocation-guide` : undefined,
        market: formType.startsWith('hv_') ? market : undefined,
        consultation_requested: formType === 'hv_consultation' ? 'yes' : undefined,
        purchase_timeline: data.timeline,
        budget: data.budget,
        preferred_towns: data.preferredTowns,
        home_use: data.homeUse,
        property_preferences: data.propertyPreferences,
        landing_page: data.attribution?.landingPage,
        first_referrer: data.attribution?.referrer,
        heard_about: data.attribution?.heardAbout,
        utm_source: data.attribution?.utm?.utm_source,
        utm_medium: data.attribution?.utm?.utm_medium,
        utm_campaign: data.attribution?.utm?.utm_campaign,
      },
    })

    if (!result.accepted) {
      // Searchable in Vercel runtime logs; the daily health check looks for it
      console.error('LEAD_CAPTURE_FAILED', { formType, businessLine, crm: result.crm, attempts: result.attempts })
      return Response.json(
        { success: false, error: 'lead_not_delivered', message: 'We could not send your request. Please call or text Saad directly.' },
        { status: 502 }
      )
    }

    console.log('LEAD_CAPTURED', { formType, businessLine, crm: result.crm, attempts: result.attempts })
    return Response.json({ success: true, leadId: result.id, message: 'Form submitted successfully' })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error('LEAD_CAPTURE_FAILED', { reason: 'exception', message: errorMessage })
    return Response.json(
      { success: false, error: 'server_error', message: 'We could not send your request. Please call or text Saad directly.' },
      { status: 500 }
    )
  }
}

/**
 * Residential vs investment, so the CRM can route and report each business line separately
 */
function getBusinessLine(formType: string, data: Record<string, any>): BusinessLine {
  if (formType.startsWith('hv_')) return 'residential'
  if (data.businessLine === 'residential' || data.businessLine === 'investment') return data.businessLine
  return 'investment'
}

/**
 * Build notes from form data based on form type
 */
function buildNotesFromFormData(formType: string, data: Record<string, any>): string {
  const parts: string[] = []

  parts.push(`Form Type: ${formType}`)

  // Common fields
  if (data.comments) parts.push(`Comments: ${data.comments}`)

  // Qualified investor specific
  if (data.unitsSelling) parts.push(`Properties to Sell: ${data.unitsSelling}`)
  if (data.timeline) parts.push(`Sale Timeline: ${data.timeline}`)
  if (data.condition) parts.push(`Property Condition: ${data.condition}`)
  if (data.isQualified !== undefined) parts.push(`Qualified Lead: ${data.isQualified ? 'Yes' : 'No'}`)

  // Hudson Valley buyer profile (collected after the guide request)
  if (data.budget) parts.push(`Budget: ${data.budget}`)
  if (data.preferredTowns) parts.push(`Preferred towns: ${data.preferredTowns}`)
  if (data.homeUse) parts.push(`Home use: ${data.homeUse}`)
  if (data.propertyPreferences) parts.push(`Property preferences: ${data.propertyPreferences}`)
  if (formType === 'hv_guide_request') parts.push(data.market === 'capital-region' ? 'Requested: Capital Region relocation guide' : 'Requested: Hudson Valley relocation guide')
  if (formType === 'hv_consultation') parts.push('Requested: buyer consultation')

  // Timestamp if provided
  if (data.timestamp) parts.push(`Submitted: ${data.timestamp}`)

  // Attribution: how the lead found Saad
  const a: LeadAttribution | undefined = data.attribution
  if (a) {
    const heard = heardAboutLabel(a.heardAbout)
    parts.push(`How they found Saad (self-reported): ${heard ?? 'not answered'}`)
    const ai = detectAiReferrer(a.referrer)
    if (a.referrer) parts.push(`First referrer: ${a.referrer}${ai ? ` (AI assistant: ${ai})` : ''}`)
    else parts.push('First referrer: none (direct, app or private browsing)')
    if (a.landingPage) parts.push(`Landing page: ${a.landingPage}`)
    if (a.submittedFrom) parts.push(`Submitted from: ${a.submittedFrom}`)
    if (a.utm && Object.keys(a.utm).length > 0) {
      parts.push(`UTM: ${Object.entries(a.utm).map(([k, v]) => `${k}=${v}`).join(', ')}`)
    }
  }

  return parts.join('\n')
}

/**
 * The hv_* forms also serve the Capital Region page. For those leads, swap the
 * Hudson Valley source and tags for Capital Region ones so the CRM can tell them apart.
 */
function forMarket(value: string, market: string): string {
  if (market !== 'capital-region') return value
  return value.replace('hudson-valley', 'capital-region').replace(/^hv-/, 'cr-').replace('website_hv_', 'website_cr_')
}

/**
 * Get source identifier for the lead based on form type
 */
function getSourceForFormType(formType: string): string {
  const sourceMap: Record<string, string> = {
    lead_form: 'website_lead_form',
    qualified_investor_form: 'website_qualified_investor',
    investment_calculator: 'website_investment_calculator',
    calculator_access: 'website_calculator_access',
    hv_guide_request: 'website_hv_relocation_guide',
    hv_buyer_profile: 'website_hv_buyer_profile',
    hv_consultation: 'website_hv_consultation',
    contact_form: 'website_contact',
  }

  return sourceMap[formType] || 'website_form'
}

/**
 * CRM tags from attribution, so leads can be filtered by source.
 * heard-* is what the lead said; ref-ai-* is what the browser referrer showed.
 */
function getAttributionTags(attribution?: LeadAttribution): string[] {
  if (!attribution) return []
  const tags: string[] = []
  const safe = (v: string) => v.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40)
  if (attribution.heardAbout) tags.push(`heard-${safe(attribution.heardAbout)}`)
  const ai = detectAiReferrer(attribution.referrer)
  if (ai) tags.push(`ref-ai-${ai}`)
  if (attribution.utm?.utm_source) tags.push(`utm-${safe(attribution.utm.utm_source)}`)
  return tags
}

/**
 * Get tags for the lead based on form type
 */
function getTagsForFormType(formType: string): string[] {
  const baseTag = 'real-estate'
  const webLeadTag = 'web-lead'

  const tagMap: Record<string, string[]> = {
    lead_form: [baseTag, webLeadTag, 'form-submission'],
    qualified_investor_form: [baseTag, webLeadTag, 'qualified-investor', 'multifamily-investor'],
    investment_calculator: [baseTag, webLeadTag, 'calculator'],
    calculator_access: [baseTag, webLeadTag, 'calculator-access', 'high-intent'],
    hv_guide_request: [baseTag, webLeadTag, 'hudson-valley', 'hv-guide-requested'],
    hv_buyer_profile: [baseTag, webLeadTag, 'hudson-valley', 'hv-profile-completed'],
    hv_consultation: [baseTag, webLeadTag, 'hudson-valley', 'hv-consultation-requested', 'high-intent'],
    contact_form: [baseTag, webLeadTag, 'contact-form'],
  }

  return tagMap[formType] || [baseTag, webLeadTag]
}
