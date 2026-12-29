import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema } from '@/lib/schema-generators'
import { HvGuideForm } from '@/components/hudson-valley/HvGuideForm'
import { BrokerageDisclosure, Eyebrow, FaqList, faqSchema, H2, PhotoCredits } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { testimonials } from '@/data/testimonials'
import {
  CR_DATA_VIEWED,
  CR_LAST_REVIEWED,
  CR_SOURCE_NOTE,
  crFaqs,
  crMarketRows,
  crPhotos,
  crPlaces,
  crSuburbs,
} from '@/data/capital-region'

const PATH = '/capital-region'

export const metadata: Metadata = createPageMetadata({
  title: 'Capital Region NY Realtor: Albany, Schenectady, Troy | Saad Tai',
  description:
    'Buying, selling or investing in Albany, Schenectady, Troy or Saratoga Springs? Dated home prices, how the cities compare, and help from Albany native Saad Tai.',
  path: PATH,
  ogImage: `${BASE_URL}${crPhotos.troy.src}`,
})

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

const costs = [
  ['Heating and winter energy', 'Older homes can be expensive to heat. Ask for a year of utility bills.'],
  ['Property taxes', 'Rates vary a lot between cities, towns and school districts. Ask for the current tax bill, not an estimate.'],
  ['Snow and seasonal upkeep', 'Plowing, shoveling, gutters and roofs. Budget for it before you need it.'],
  ['Moving logistics', 'A truck or professional movers, plus overlap rent if closing and move-out dates do not line up.'],
]

export default function CapitalRegionPage() {
  const quotes = testimonials.filter((t) => ['Christine DeGennaro', 'Michael Downton'].includes(t.author))
  const url = `${BASE_URL}${PATH}`

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: 'Capital Region NY real estate: Albany, Schenectady, Troy and Saratoga Springs',
      description: 'Home prices, city comparisons and buying, selling and investing help in New York’s Capital Region.',
      dateModified: CR_LAST_REVIEWED,
      inLanguage: 'en-US',
      author: { '@id': `${BASE_URL}/#person` },
      publisher: { '@id': `${BASE_URL}/#business` },
      about: [
        { '@type': 'Place', name: 'Capital Region, New York' },
        ...crPlaces.map((p) => ({ '@type': 'City', name: `${p.name}, New York`, containedInPlace: { '@type': 'AdministrativeArea', name: `${p.county}, New York` } })),
      ],
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#cr-answer'] },
    },
    getBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Capital Region', url },
    ]),
    faqSchema(crFaqs),
    {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: 'Capital Region NY median home sale prices, late 2026',
      description: CR_SOURCE_NOTE,
      url: `${url}#prices`,
      creator: { '@id': `${BASE_URL}/#person` },
      isBasedOn: 'https://www.redfin.com/',
      temporalCoverage: '2026-09/2026-11',
      spatialCoverage: crMarketRows.map((r) => r.place + ', NY'),
      license: 'https://www.redfin.com/about/data-center',
    },
  ]

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={schemas} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden pb-20 pt-32 text-white md:pb-28 md:pt-40">
        <Image src={crPhotos.troy.src} alt={crPhotos.troy.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg, rgba(20,22,18,0.55), rgba(20,22,18,0.75))' }} />
        <div className="mx-auto max-w-6xl px-5">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80">
            <Link href="/" className="underline">Home</Link> <span aria-hidden="true">/</span> Capital Region
          </nav>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3a5]">Albany · Schenectady · Troy · Saratoga Springs</p>
          <h1 className="max-w-3xl font-serif text-4xl leading-[1.08] md:text-6xl">Capital Region real estate, from someone who grew up here</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
            Buying your first home, moving to the area, selling, or adding a rental property: I can help you compare the cities, see
            what homes are actually selling for, and plan the costs that listings leave out.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#cr-guide" className="rounded-md bg-white px-6 py-3.5 text-center font-medium" style={{ color: hvColors.ink }}>
              Get the Capital Region Relocation Guide
            </a>
            <Link href="/contact?topic=capital-region#contact-form" className="rounded-md border border-white px-6 py-3.5 text-center font-medium">
              Talk with Saad
            </Link>
          </div>
        </div>
      </section>

      {/* Direct answer */}
      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm" style={{ color: hvColors.inkSoft }}>
          By {HV.agent}, {HV.title}, {HV.brokerage} · Last reviewed {CR_DATA_VIEWED}
        </p>
        <p id="cr-answer" className="mt-4 text-xl leading-relaxed">
          New York&apos;s Capital Region is the Albany, Schenectady and Troy area, plus Saratoga Springs and the suburbs between them.
          It offers government, hospital and university jobs, home prices well below New York City and Boston, and real winters. In
          late 2026, Redfin&apos;s median sale price ran from about $235,000 in Troy to about $738,000 in Saratoga Springs, with
          Albany County at about $349,000.
        </p>
      </section>

      {/* Cities */}
      <section className="border-y py-20" style={{ borderColor: hvColors.line, background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Compare the cities</Eyebrow>
          <H2 id="cities">Which Capital Region city fits you?</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {crPlaces.map((p) => (
              <article key={p.name} className="overflow-hidden rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
                {p.photo && (
                  <div className="relative aspect-[16/9]">
                    <Image src={p.photo.src} alt={p.photo.alt} fill sizes="(min-width:768px) 560px, 100vw" className="object-cover" />
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: hvColors.clay }}>{p.county}</p>
                  <h3 className="mt-1 font-serif text-2xl">{p.name}</h3>
                  <p className="mt-3 leading-relaxed" style={{ color: hvColors.inkSoft }}>{p.summary}</p>
                  <p className="mt-3 text-[15px]"><strong>Good fit for:</strong> {p.goodFor}</p>
                  {p.investorNote && (
                    <p className="mt-2 text-[15px]">
                      <strong>For investors:</strong> {p.investorNote}{' '}
                      {p.guideHref && (
                        <Link href={p.guideHref} className="underline" style={{ color: hvColors.moss }}>
                          {p.name} investing guide
                        </Link>
                      )}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8" style={{ color: hvColors.inkSoft }}>
            I also help buyers in the suburbs: {crSuburbs.join(', ')}. Ask about any of them.
          </p>
        </div>
      </section>

      {/* Prices */}
      <section className="mx-auto max-w-6xl px-5 py-20" id="prices">
        <Eyebrow>Home prices</Eyebrow>
        <H2>What do homes sell for in the Capital Region?</H2>
        <div className="mt-8 overflow-x-auto rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <caption className="sr-only">Median home sale prices in the Capital Region, late 2026</caption>
            <thead style={{ background: hvColors.paperDeep }}>
              <tr>
                <th scope="col" className="px-4 py-3">Place</th>
                <th scope="col" className="px-4 py-3">Median sale price</th>
                <th scope="col" className="px-4 py-3">Change from a year earlier</th>
                <th scope="col" className="px-4 py-3">Period</th>
              </tr>
            </thead>
            <tbody>
              {crMarketRows.map((r) => (
                <tr key={r.place} className="border-t" style={{ borderColor: hvColors.line }}>
                  <th scope="row" className="px-4 py-3 font-medium">{r.place}</th>
                  <td className="px-4 py-3">{usd(r.median)}</td>
                  <td className="px-4 py-3">{r.change}{r.note ? `. ${r.note}` : ''}</td>
                  <td className="px-4 py-3">{r.period}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>{CR_SOURCE_NOTE}</p>
      </section>

      {/* Costs + timing */}
      <section className="py-20" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow>Plan the real budget</Eyebrow>
            <H2>What does it cost to own a home here?</H2>
            <ul className="mt-6 space-y-4">
              {costs.map(([t, d]) => (
                <li key={t} className="rounded-xl border bg-white p-5" style={{ borderColor: hvColors.line }}>
                  <p className="font-serif text-lg">{t}</p>
                  <p className="mt-1 text-[15px]" style={{ color: hvColors.inkSoft }}>{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Timing</Eyebrow>
            <H2>When is the best time to buy?</H2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
              <p>Spring and summer bring the most homes for sale, and the most competition.</p>
              <p>Winter has fewer listings, but often fewer buyers and easier logistics, which can mean a better deal.</p>
              <p>Either way, get pre-approved early. It makes your offer stronger and tells you what you can comfortably spend.</p>
            </div>
            <p className="mb-3 mt-10 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: hvColors.clay }}>Getting around</p>
            <ul className="space-y-2 text-[15px]" style={{ color: hvColors.inkSoft }}>
              <li>Albany-Rensselaer to New York Penn Station by Amtrak: about 2½ hours</li>
              <li>Albany to Saratoga Springs by car: about 35 minutes</li>
              <li>Albany to Kingston and the Hudson Valley by car: about 1 hour</li>
              <li>Albany to Lake George and the Adirondacks by car: about 1 hour</li>
            </ul>
            <p className="mt-2 text-xs" style={{ color: hvColors.inkSoft }}>Typical travel times, not guarantees. Check current schedules.</p>
          </div>
        </div>
      </section>

      {/* About + investing */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[2fr_3fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl">
          <Image src="/saad.png" alt="Saad Tai, licensed real estate salesperson with Real Broker NY LLC" fill sizes="(min-width:768px) 380px, 90vw" className="object-cover" />
        </div>
        <div>
          <Eyebrow>Why work with me</Eyebrow>
          <H2>I grew up in Albany</H2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            <p>
              I know the Capital Region as a place to live, not just a place to invest. I help first-time buyers, people relocating
              from New York City and elsewhere, and owners who are ready to sell.
            </p>
            <p>
              Much of my work has been with small multifamily investors in Albany, Schenectady and Troy: verified rents and expenses,
              conservative numbers, and local rules checked before anyone counts on rent growth.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/capital-region/investing" className="underline" style={{ color: hvColors.moss }}>Investing in the Capital Region</Link></li>
            <li><Link href="/investing/best-multifamily-markets-2026" className="underline" style={{ color: hvColors.moss }}>Albany vs Schenectady vs Troy for investors</Link></li>
            <li><Link href="/investing/cap-rate-guide" className="underline" style={{ color: hvColors.moss }}>Cap rate guide</Link></li>
            <li><Link href="/calculator" className="underline" style={{ color: hvColors.moss }}>Deal calculator</Link></li>
            <li><Link href="/selling" className="underline" style={{ color: hvColors.moss }}>Selling your home or rental</Link></li>
            <li><Link href="/investing/first-time-homebuyer" className="underline" style={{ color: hvColors.moss }}>First-time buyer guide</Link></li>
          </ul>
        </div>
      </section>

      {/* Proof */}
      <section className="py-16" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>From clients</Eyebrow>
          <p style={{ color: hvColors.inkSoft }}>
            {HV.googleRating.stars} stars from {HV.googleRating.count} Google reviews, as of {HV.googleRating.asOf}.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {quotes.map((q) => (
              <figure key={q.author} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
                <blockquote className="font-serif text-lg leading-relaxed">&ldquo;{q.text.replace(/[\[\]]/g, '')}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm" style={{ color: hvColors.inkSoft }}>{q.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Guide */}
      <section id="cr-guide" className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <Eyebrow>Free guide</Eyebrow>
          <H2>The Capital Region Relocation Guide</H2>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            Eight short chapters: why people move here, how the cities differ, budgeting beyond the mortgage, timing your move,
            choosing a neighborhood, four-season living, local resources and the closing process.
          </p>
          <p className="mt-6" style={{ color: hvColors.inkSoft }}>
            Rather talk? Call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a>.
          </p>
          <p className="mt-6" style={{ color: hvColors.inkSoft }}>
            Thinking about the Hudson Valley too?{' '}
            <Link href="/hudson-valley" className="underline" style={{ color: hvColors.moss }}>Compare Hudson Valley towns</Link>.
          </p>
        </div>
        <HvGuideForm id="cr-guide-form" market="capital-region" />
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-20">
        <Eyebrow>Questions</Eyebrow>
        <H2>Capital Region real estate questions</H2>
        <div className="mt-8">
          <FaqList faqs={crFaqs} />
        </div>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={[crPhotos.troy, crPhotos.saratoga]} />
      </footer>
    </main>
  )
}
