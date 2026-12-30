import { companyInfo, founder } from '@/data/company-info'

/** Verified destinations only. Add a booking URL here once Saad confirms one. */
export const HV = {
  agent: 'Saad Tai',
  title: 'Licensed Real Estate Salesperson',
  brokerage: 'Real Broker NY LLC',
  phone: companyInfo.contact.phone,
  phoneHref: `tel:${companyInfo.contact.phone.replace(/[^+\d]/g, '')}`,
  smsHref: `sms:${companyInfo.contact.phone.replace(/[^+\d]/g, '')}`,
  instagramUrl: founder.instagramUrl,
  /** Saad's existing buyer questionnaire, linked from his Hudson Valley guide */
  questionnaireUrl: 'https://form.jotform.com/263337912652157',
  consultationHref: '/contact?topic=hudson-valley-consultation#contact-form',
  guideHref: '/hudson-valley/relocation-guide',
  /** Saad's existing guide (17 pages, Dec 2026), shown after the lead is accepted */
  guidePdf: '/guides/find-your-hudson-valley-town.pdf',
  /** Google rating as stated in Saad's guide; update the date whenever the number changes */
  googleRating: { stars: '4.9', count: 19, asOf: 'December 23, 2026' },
} as const

export const hvColors = {
  paper: '#f7f4ee',
  paperDeep: '#efe9df',
  ink: '#2a2a27',
  inkSoft: '#55534c',
  moss: '#4c5a45',
  mossDeep: '#38432f',
  clay: '#9a7452',
  line: '#ddd5c7',
} as const
