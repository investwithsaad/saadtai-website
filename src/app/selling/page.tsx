import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema, getHowToSchema } from '@/lib/schema-generators'
import { BrokerageDisclosure, Eyebrow, FaqList, faqSchema, H2 } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { testimonials } from '@/data/testimonials'

export const metadata: Metadata = createPageMetadata({
  // Previous (for rollback): 'Sell Multifamily Property | Albany, Troy & Hudson Valley NY | Saad Tai'
  title: 'Sell Your Home in the Hudson Valley or Albany Area | Saad Tai',
  description:
    'Selling a house, condo or multifamily in the Hudson Valley or Albany, Schenectady and Troy? Pricing from real sales and strong marketing from Saad Tai.',
  path: '/selling',
  ogImage: `${BASE_URL}/153 2nd St.webp`,
})

const steps = [
  ['Price it from real sales', 'We look at what similar homes nearby actually sold for, not just list prices, and agree on a price and a plan.'],
  ['Prepare the home', 'Simple fixes, cleaning and staging advice that pay off, and the ones that do not. No pressure to over-renovate.'],
  ['Professional photos and listing', 'Professional photography, a strong listing description and broad online exposure, including to buyers relocating from New York City.'],
  ['Showings and open houses', 'Scheduled around your life. For tenant-occupied properties, showings follow the leases and give tenants proper notice.'],
  ['Review offers and negotiate', 'Price is only part of an offer. We compare financing, contingencies and timing, then negotiate.'],
  ['Inspection to closing', 'I coordinate with the buyer’s agent, the attorneys and the title company so the sale stays on track to closing day.'],
]

const sales = [
  { src: '/429 1st St.webp', name: '429 1st St (2-family)', result: 'Above asking in 3 days' },
  { src: '/12 Tyler St.webp', name: '12 Tyler St (3-family)', result: 'Above asking in 3 days' },
  { src: '/553 Morris St.webp', name: '553 Morris Ave (2-family)', result: 'Above asking in 2 days' },
]

const faqs = [
  {
    question: 'Does Saad Tai help people sell a regular house, or only investment property?',
    answer:
      'Both. Saad helps homeowners sell single-family homes, condos and weekend homes in the Hudson Valley and the Capital Region, and he helps owners sell 2–4 unit, small apartment and mixed-use buildings.',
  },
  {
    question: 'How do you decide what my home is worth?',
    answer:
      'By comparing it with similar homes nearby that sold recently, then adjusting for condition, size, location and the current market. An online estimate is a starting point, not a price.',
  },
  {
    question: 'Should I renovate before I sell?',
    answer:
      'Usually not a full renovation. Cleaning, small repairs, paint and fixing anything an inspector will flag often pay off; large projects often do not. Saad will tell you which is which for your home.',
  },
  {
    question: 'Can I sell a rental property with tenants in it?',
    answer:
      'Yes. Many 2–4 unit buildings sell with tenants in place. Showings must respect the leases and tenants’ rights, and investor buyers will want current rents, leases and expenses.',
  },
  {
    question: 'How long does it take to sell a home in the Capital Region or Hudson Valley?',
    answer:
      'It varies by town, price and season. Well-priced homes in popular areas can go under contract within weeks; closing usually follows about 30 to 60 days later, depending on the buyer’s financing.',
  },
  {
    question: 'Do I need to buy my next home before I sell?',
    answer:
      'Not necessarily. Saad can help you plan the order (sell first, buy first, or both at once) based on your finances and how much flexibility you have on timing.',
  },
]

export default function SellingPage() {
  const quote = testimonials.find((t) => t.author === 'Christine DeGennaro')
  const url = `${BASE_URL}/selling`

  const schemas = [
    getHowToSchema({
      name: 'How to sell a home in the Hudson Valley or Capital Region of New York',
      description: 'Six steps from pricing to closing, for single-family homes, condos and 2–4 unit properties.',
      steps: steps.map(([name, description]) => ({ name, description })),
    }),
    faqSchema(faqs),
    getBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Selling', url },
    ]),
  ]

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={schemas} />

      <section className="mx-auto max-w-6xl px-5 pb-16 pt-28 md:pt-36">
        <Eyebrow>Selling</Eyebrow>
        <h1 className="max-w-3xl font-serif text-4xl leading-[1.08] md:text-6xl">Selling your home in the Hudson Valley or the Capital Region</h1>
        <p id="selling-answer" className="mt-6 max-w-3xl text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
          Whether it&apos;s the house you raised your family in, a weekend place, a condo or a rental building, I&apos;ll help you
          price it from real sales, get it in front of the right buyers and keep the sale on track to closing.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact?topic=selling#contact-form" className="rounded-md px-6 py-3.5 text-center font-medium text-white" style={{ background: hvColors.moss }}>
            Ask what your home could sell for
          </Link>
          <a href={HV.phoneHref} className="rounded-md border px-6 py-3.5 text-center font-medium" style={{ borderColor: hvColors.ink }}>
            Call or text {HV.phone}
          </a>
        </div>
      </section>

      {/* Who */}
      <section className="border-y py-20" style={{ borderColor: hvColors.line, background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Who I help</Eyebrow>
          <H2>Every kind of seller</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              ['Homeowners', 'Selling a single-family home or condo, whether you are moving up, downsizing or leaving the area.'],
              ['Sell and buy', 'Timing the sale with your next purchase, here or somewhere else, so you only move once.'],
              ['Weekend and second homes', 'Selling a Hudson Valley or Capital Region place you no longer use enough, including from out of town.'],
              ['Rental and multifamily owners', '2–4 units, small apartment and mixed-use buildings, with or without tenants in place.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
                <h3 className="font-serif text-xl">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8" style={{ color: hvColors.inkSoft }}>
            Areas: the Hudson Valley (Kingston, Saugerties, Woodstock, Rhinebeck, Poughkeepsie, Beacon, Cold Spring) and the Capital
            Region (Albany, Schenectady, Troy, Saratoga Springs and the suburbs). Also licensed in Florida (#SL3651394) for home sellers.{' '}
            <Link href="/hudson-valley" className="underline" style={{ color: hvColors.moss }}>Hudson Valley</Link>
            {' · '}
            <Link href="/capital-region" className="underline" style={{ color: hvColors.moss }}>Capital Region</Link>
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>The process</Eyebrow>
        <H2>How selling with me works</H2>
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
              <p className="font-serif text-3xl" style={{ color: hvColors.clay }}>{i + 1}</p>
              <h3 className="mt-2 font-serif text-xl">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {quote && (
        <section className="py-16" style={{ background: hvColors.paperDeep }}>
          <figure className="mx-auto max-w-3xl px-5 text-center">
            <blockquote className="font-serif text-2xl leading-relaxed">&ldquo;{quote.text.replace(/[\[\]]/g, '')}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm" style={{ color: hvColors.inkSoft }}>
              {quote.author} · {HV.googleRating.stars} stars from {HV.googleRating.count} Google reviews, as of {HV.googleRating.asOf}
            </figcaption>
          </figure>
        </section>
      )}

      {/* Investment property */}
      <section id="multifamily" className="scroll-mt-24 py-20" style={{ background: hvColors.ink }}>
        <div className="mx-auto max-w-6xl px-5 text-white">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3a5]">Rental and multifamily</p>
          <h2 className="max-w-3xl font-serif text-3xl leading-tight md:text-[2.6rem]">Selling a rental or multifamily property</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
            Investor buyers decide on numbers. I package rents, leases and expenses so they can underwrite quickly, reach out to
            investors I work with, and handle tenant-occupied showings properly.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-[3fr_2fr]">
            <div className="overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/15">
              <div className="relative aspect-[16/10]">
                <Image src="/153 2nd St.webp" alt="153 2nd Ave, Troy: the John Hooper House" fill sizes="(min-width:768px) 640px, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl">The John Hooper House, 153 2nd Ave, Troy</h3>
                <p className="mt-2 text-white/80">
                  A documented Underground Railroad stop, once owned by Harriet Tubman&apos;s cousin, and featured in HBO&apos;s{' '}
                  <em>The Gilded Age</em>. Sold and closed.
                </p>
              </div>
            </div>
            <ul className="grid gap-4">
              {sales.map((s) => (
                <li key={s.name} className="flex gap-4 overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/15">
                  <div className="relative w-32 flex-shrink-0">
                    <Image src={s.src} alt={s.name} fill sizes="128px" className="object-cover" />
                  </div>
                  <div className="py-4 pr-4">
                    <h3 className="font-serif text-lg">{s.name}</h3>
                    <p className="text-sm text-[#d9c3a5]">{s.result}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/investing/cap-rate-guide" className="underline">How investors value buildings (cap rates)</Link></li>
            <li><Link href="/investing/1031-exchange-multifamily-strategy" className="underline">1031 exchange guide</Link></li>
            <li><Link href="/calculator" className="underline">Deal calculator</Link></li>
            <li><Link href="/investing" className="underline">Investor guides</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20">
        <Eyebrow>Questions</Eyebrow>
        <H2>Selling questions</H2>
        <div className="mt-8">
          <FaqList faqs={faqs} />
        </div>
        <p className="mt-8" style={{ color: hvColors.inkSoft }}>
          Want a price opinion for your home? Call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a>, or{' '}
          <Link href="/contact?topic=selling#contact-form" className="underline" style={{ color: hvColors.moss }}>send me the address</Link>.
        </p>
      </section>

      <footer className="mx-auto max-w-6xl px-5 pb-14">
        <BrokerageDisclosure />
      </footer>
    </main>
  )
}
