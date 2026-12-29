'use client'

import { useRef, useState } from 'react'
import { getLeadAttribution, HEARD_ABOUT_OPTIONS } from '@/lib/lead-attribution'
import { trackEvent } from '@/lib/tracking'
import { HV, hvColors } from './hv-constants'

type Step = 'guide' | 'sending' | 'profile' | 'sendingProfile' | 'done' | 'error'

export type GuideMarket = 'hudson-valley' | 'capital-region'

const MARKET_CONFIG: Record<GuideMarket, { pdf: string; pdfLabel: string; towns: string[]; budgets: string[]; uses: string[] }> = {
  'hudson-valley': {
    pdf: HV.guidePdf,
    pdfLabel: 'Download the guide (PDF, 17 pages)',
    towns: ['Kingston', 'Saugerties', 'Woodstock', 'Rhinebeck', 'Poughkeepsie', 'Beacon', 'Cold Spring', 'New Paltz', 'Not sure yet'],
    budgets: ['Under $450K', '$450K to $600K', '$600K to $800K', '$800K to $1.3M', 'Over $1.3M'],
    uses: ['Primary residence', 'Weekend or second home', 'Weekends now, full time later'],
  },
  'capital-region': {
    pdf: '/guides/capital-region-relocation-guide.pdf',
    pdfLabel: 'Download the Capital Region guide (PDF)',
    towns: ['Albany', 'Schenectady', 'Troy', 'Saratoga Springs', 'Niskayuna', 'Bethlehem / Delmar', 'Clifton Park', 'Not sure yet'],
    budgets: ['Under $250K', '$250K to $350K', '$350K to $500K', '$500K to $750K', 'Over $750K'],
    uses: ['Primary residence', 'Rental or investment property', 'Both: live in one unit, rent the others'],
  },
}

const inputClass =
  'w-full rounded-md border bg-white px-4 py-3 text-base text-[#2a2a27] placeholder:text-[#8a867c] focus:outline-none focus:ring-2 focus:ring-[#4c5a45]'

/**
 * Hudson Valley guide request, then optional buyer profile (progressive profiling).
 * Step 1 asks only for first name and email (phone optional). Step 2 is optional
 * and updates the same CRM contact, matched by email.
 */
export function HvGuideForm({ variant = 'guide', id, market = 'hudson-valley' }: { variant?: 'guide' | 'consultation'; id?: string; market?: GuideMarket }) {
  const cfg = MARKET_CONFIG[market]
  const [step, setStep] = useState<Step>('guide')
  const [error, setError] = useState('')
  const contact = useRef<{ firstname: string; email: string; phone?: string }>({ firstname: '', email: '' })
  const busy = step === 'sending' || step === 'sendingProfile'

  async function send(formType: string, data: Record<string, unknown>) {
    const res = await fetch('/api/forms/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formType, data }),
    })
    if (!res.ok) throw new Error('not_delivered')
  }

  async function onGuide(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const fd = new FormData(e.currentTarget)
    const firstname = String(fd.get('firstname') || '').trim()
    const email = String(fd.get('email') || '').trim()
    const phone = String(fd.get('phone') || '').trim() || undefined
    contact.current = { firstname, email, phone }
    setStep('sending')
    try {
      await send(variant === 'consultation' ? 'hv_consultation' : 'hv_guide_request', {
        firstname,
        lastname: '',
        email,
        phone,
        comments: String(fd.get('comments') || '') || undefined,
        company_website: fd.get('company_website') || undefined,
        businessLine: 'residential',
        market,
        attribution: getLeadAttribution(fd.get('heardAbout')),
      })
      trackEvent(variant === 'consultation' ? 'hv_consultation_requested' : 'hv_guide_requested', { location: id || variant })
      setStep('profile')
    } catch {
      setError('Your request did not go through.')
      setStep('error')
    }
  }

  async function onProfile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const fd = new FormData(e.currentTarget)
    const towns = fd.getAll('towns').map(String).join(', ')
    setStep('sendingProfile')
    try {
      await send('hv_buyer_profile', {
        ...contact.current,
        lastname: '',
        timeline: String(fd.get('timeline') || '') || undefined,
        budget: String(fd.get('budget') || '') || undefined,
        homeUse: String(fd.get('homeUse') || '') || undefined,
        preferredTowns: towns || undefined,
        propertyPreferences: String(fd.get('propertyPreferences') || '') || undefined,
        businessLine: 'residential',
        market,
        attribution: getLeadAttribution(null),
      })
      trackEvent('hv_profile_completed', { location: id || variant })
      setStep('done')
    } catch {
      // The guide request already went through; keep the visitor on a success state but say so plainly
      setError('Your guide request was received, but these extra answers did not save. You can send them by text instead.')
      setStep('done')
    }
  }

  const box = 'rounded-xl border p-6 md:p-8'
  const boxStyle = { borderColor: hvColors.line, background: '#fffdf9' }

  if (step === 'error') {
    return (
      <div className={box} style={boxStyle} role="alert" id={id}>
        <p className="font-serif text-2xl" style={{ color: hvColors.ink }}>
          Sorry, that didn&apos;t send.
        </p>
        <p className="mt-3" style={{ color: hvColors.inkSoft }}>
          {error} Please call or text me at{' '}
          <a className="underline" href={HV.phoneHref}>
            {HV.phone}
          </a>{' '}
          and I&apos;ll send it to you directly.
        </p>
        <button className="mt-5 underline" onClick={() => setStep('guide')} style={{ color: hvColors.moss }}>
          Try again
        </button>
      </div>
    )
  }

  if (step === 'profile' || step === 'sendingProfile') {
    return (
      <form onSubmit={onProfile} className={box} style={boxStyle} id={id} aria-live="polite">
        <p className="font-serif text-2xl" style={{ color: hvColors.ink }}>
          Thanks, {contact.current.firstname || 'got it'}. {variant === 'consultation' ? "I'll be in touch to set a time." : "Here's your guide."}
        </p>
        {variant !== 'consultation' && <GuideDownload location={id || variant} href={cfg.pdf} label={cfg.pdfLabel} />}
        <p className="mt-2" style={{ color: hvColors.inkSoft }}>
          Optional: four quick answers help me send towns and homes that fit. Skip anything you&apos;re unsure of.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">When are you hoping to buy?</span>
            <select name="timeline" className={inputClass} style={{ borderColor: hvColors.line }} defaultValue="">
              <option value="">Choose one</option>
              <option>0 to 3 months</option>
              <option>3 to 6 months</option>
              <option>6 to 12 months</option>
              <option>Just looking</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Approximate budget</span>
            <select name="budget" className={inputClass} style={{ borderColor: hvColors.line }} defaultValue="">
              <option value="">Choose one</option>
              {cfg.budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">How will you use it?</span>
            <select name="homeUse" className={inputClass} style={{ borderColor: hvColors.line }} defaultValue="">
              <option value="">Choose one</option>
              {cfg.uses.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Must-haves (optional)</span>
            <input name="propertyPreferences" className={inputClass} style={{ borderColor: hvColors.line }} placeholder="e.g. walk to town, some land, near a train" />
          </label>
        </div>
        <fieldset className="mt-5">
          <legend className="mb-2 text-sm font-medium">Towns you&apos;re curious about</legend>
          <div className="flex flex-wrap gap-2">
            {cfg.towns.map((t) => (
              <label key={t} className="flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm" style={{ borderColor: hvColors.line }}>
                <input type="checkbox" name="towns" value={t} /> {t}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="submit" disabled={busy} className="rounded-md px-6 py-3 font-medium text-white disabled:opacity-60" style={{ background: hvColors.moss }}>
            {step === 'sendingProfile' ? 'Saving…' : 'Send my answers'}
          </button>
          <button type="button" className="underline" onClick={() => setStep('done')} style={{ color: hvColors.inkSoft }}>
            Skip for now
          </button>
        </div>
      </form>
    )
  }

  if (step === 'done') {
    return (
      <div className={box} style={boxStyle} id={id} aria-live="polite">
        <p className="font-serif text-2xl" style={{ color: hvColors.ink }}>
          You&apos;re all set.
        </p>
        {error && <p className="mt-2 text-sm" style={{ color: hvColors.clay }}>{error}</p>}
        {variant !== 'consultation' && <GuideDownload location={id || variant} href={cfg.pdf} label={cfg.pdfLabel} />}
        <p className="mt-3" style={{ color: hvColors.inkSoft }}>
          Want a guide built around you? My{' '}
          <a href={HV.questionnaireUrl} className="underline" target="_blank" rel="noopener noreferrer">
            two-minute questionnaire
          </a>{' '}
          tells me how you&apos;d use the home, and I&apos;ll send back the towns I&apos;d start with. Or call or text{' '}
          <a href={HV.phoneHref} className="underline">
            {HV.phone}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onGuide} className={box} style={boxStyle} id={id} noValidate={false}>
      <div className="grid gap-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">First name</span>
          <input name="firstname" required autoComplete="given-name" className={inputClass} style={{ borderColor: hvColors.line }} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Email</span>
          <input name="email" type="email" required autoComplete="email" className={inputClass} style={{ borderColor: hvColors.line }} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">
            Phone <span className="font-normal" style={{ color: hvColors.inkSoft }}>(optional)</span>
          </span>
          <input name="phone" type="tel" autoComplete="tel" className={inputClass} style={{ borderColor: hvColors.line }} />
        </label>
        {variant === 'consultation' && (
          <label className="block">
            <span className="mb-1 block text-sm font-medium">What would you like to talk through? (optional)</span>
            <textarea name="comments" rows={3} className={inputClass} style={{ borderColor: hvColors.line }} />
          </label>
        )}
        <label className="block">
          <span className="mb-1 block text-sm font-medium">
            How did you find me? <span className="font-normal" style={{ color: hvColors.inkSoft }}>(optional)</span>
          </span>
          <select name="heardAbout" className={inputClass} style={{ borderColor: hvColors.line }} defaultValue="">
            <option value="">Choose one</option>
            {HEARD_ABOUT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        {/* Honeypot, hidden from people and screen readers */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Leave this empty
            <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      <button type="submit" disabled={busy} className="mt-6 w-full rounded-md px-6 py-3.5 text-base font-medium text-white disabled:opacity-60" style={{ background: hvColors.moss }}>
        {busy ? 'Sending…' : variant === 'consultation' ? 'Request a consultation' : 'Send me the free guide'}
      </button>
      <p className="mt-3 text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>
        You&apos;ll get the guide right away, and I may follow up about your search. No spam, and you can unsubscribe anytime. See the{' '}
        <a href="/privacy-policy" className="underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  )
}

function GuideDownload({ location, href, label }: { location: string; href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      onClick={() => trackEvent('hv_guide_downloaded', { location })}
      className="mt-4 inline-flex items-center gap-2 rounded-md px-5 py-3 font-medium text-white"
      style={{ background: hvColors.clay }}
    >
      {label}
    </a>
  )
}
