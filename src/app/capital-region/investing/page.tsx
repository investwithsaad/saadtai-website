import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema, getHowToSchema } from '@/lib/schema-generators'
import { BrokerageDisclosure, Eyebrow, FaqList, faqSchema, H2, PhotoCredits } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { CR_DATA_VIEWED, CR_LAST_REVIEWED, CR_SOURCE_NOTE, crMarketRows, crPhotos } from '@/data/capital-region'

const PATH = '/capital-region/investing'

export const metadata: Metadata = createPageMetadata({
  title: 'Capital Region Real Estate Investing: Albany, Schenectady, Troy',
  description:
    'Investing in 2–4 unit, apartment or mixed-use property in Albany, Schenectady or Troy? How the cities compare, current prices, tenant rules and deal help.',
  path: PATH,
  ogImage: `${BASE_URL}${crPhotos.troy.src}`,
})

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

const cities = [
  {
    name: 'Albany',
    angle: 'Stability',
    text: 'The largest job base in the region (state government, hospitals, colleges) and the deepest pool of renters. Prices are higher than Schenectady and Troy. Albany has opted into Good Cause Eviction, so underwrite rent growth inside its formula.',
    guide: '/investing/albany-multifamily-investing',
  },
  {
    name: 'Schenectady',
    angle: 'Entry price',
    text: 'Usually the lowest purchase prices of the three, which can mean stronger cash flow on paper. Older housing stock means you should budget carefully for capital repairs and get a thorough inspection.',
    guide: '/investing/schenectady-multifamily-investing',
  },
  {
    name: 'Troy',
    angle: 'Character and value-add',
    text: 'A walkable historic downtown, college renters and lots of 2–4 unit rowhouse buildings. Prices have softened over the past year, so lean on the most recent comparable sales.',
    guide: '/investing/troy-multifamily-investing',
  },
]

const steps = [
  ['Set your buy box', 'Property type, unit count, price range, financing and whether you will live in one unit.'],
  ['Find the deals', 'On-market listings plus off-market buildings from owners and agents I work with.'],
  ['Underwrite with real numbers', 'Verified rents and leases, actual taxes, insurance, utilities and repairs, and local tenant rules, before any offer.'],
  ['Line up financing', 'Introductions to lenders who do 2–4 unit, DSCR and small-balance commercial loans.'],
  ['Offer and due diligence', 'Price based on net operating income, then inspections, rent rolls, estoppels and title.'],
  ['Close and plan the exit', 'Coordinate closing, then revisit refinance, hold or 1031 options as the property performs.'],
]

const faqs = [
  {
    question: 'Is the Capital Region a good place to invest in rental property?',
    answer:
      'It can be. Albany, Schenectady and Troy have steady demand from government, hospital and college employers and purchase prices far below New York City. Returns depend on the specific building, so underwrite each deal with verified rents and expenses.',
  },
  {
    question: 'Which is better for investing: Albany, Schenectady or Troy?',
    answer:
      'Albany usually offers the most stability, Schenectady the lowest entry prices, and Troy character buildings with value-add potential. Saad’s comparison guide covers each in more detail.',
  },
  {
    question: 'Does Good Cause Eviction apply in the Capital Region?',
    answer:
      'Outside New York City, it applies only where a locality opts in. The City of Albany opted in in 2024. Check the state’s current list (NYS Homes and Community Renewal) for any other city or town before you buy.',
  },
  {
    question: 'Can I buy a 2–4 family in Albany and live in one unit?',
    answer:
      'Yes. Owner-occupied 2–4 unit purchases are common in Albany, Schenectady and Troy, and some owner-occupied loans allow a smaller down payment than an investment loan. Ask a lender what you qualify for.',
  },
  {
    question: 'Does Saad Tai work with out-of-area investors?',
    answer:
      'Yes. Saad works with investors from New York City and elsewhere, with video tours, verified numbers and introductions to local lenders, inspectors, attorneys and property managers.',
  },
]

export default function CapitalRegionInvestingPage() {
  const url = `${BASE_URL}${PATH}`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: 'Real estate investing in the Capital Region of New York',
      dateModified: CR_LAST_REVIEWED,
      author: { '@id': `${BASE_URL}/#person` },
      publisher: { '@id': `${BASE_URL}/#business` },
      about: ['Albany', 'Schenectady', 'Troy'].map((c) => ({ '@type': 'City', name: `${c}, New York` })),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#cri-answer'] },
    },
    getBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Capital Region', url: `${BASE_URL}/capital-region` },
      { name: 'Investing', url },
    ]),
    getHowToSchema({
      name: 'How to buy an investment property in the Capital Region of New York',
      description: 'Six steps from setting a buy box to closing, for 2–4 unit, apartment and mixed-use properties.',
      steps: steps.map(([name, description]) => ({ name, description })),
    }),
    faqSchema(faqs),
  ]
  const rows = crMarketRows.filter((r) => /Albany|Schenectady|Troy/.test(r.place))

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={schemas} />

      <section className="relative isolate overflow-hidden pb-20 pt-32 text-white md:pb-24 md:pt-40">
        <Image src={crPhotos.troy.src} alt={crPhotos.troy.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg, rgba(20,22,18,0.6), rgba(20,22,18,0.8))' }} />
        <div className="mx-auto max-w-6xl px-5">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80">
            <Link href="/" className="underline">Home</Link> / <Link href="/capital-region" className="underline">Capital Region</Link> / Investing
          </nav>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3a5]">Albany · Schenectady · Troy</p>
          <h1 className="max-w-3xl font-serif text-4xl leading-[1.08] md:text-6xl">Investing in Capital Region real estate</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
            2–4 unit buildings, small apartment buildings and mixed-use property, underwritten on verified rents and expenses by an
            agent who grew up in Albany.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact?topic=investing#contact-form" className="rounded-md bg-white px-6 py-3.5 text-center font-medium" style={{ color: hvColors.ink }}>
              Talk about your next deal
            </Link>
            <Link href="/vip-investor-list" className="rounded-md border border-white px-6 py-3.5 text-center font-medium">
              Join the investor deal list
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="text-sm" style={{ color: hvColors.inkSoft }}>
          By {HV.agent}, {HV.title}, {HV.brokerage} · Last reviewed {CR_DATA_VIEWED}
        </p>
        <p id="cri-answer" className="mt-4 text-xl leading-relaxed">
          The Capital Region (Albany, Schenectady and Troy) is one of upstate New York&apos;s main small-multifamily markets: steady
          renter demand from government, hospital and college employers, and purchase prices far below New York City. Albany offers
          the most stability, Schenectady the lowest entry prices, and Troy historic buildings with value-add potential. Local tenant
          rules, including Albany&apos;s Good Cause Eviction law, should shape how you underwrite rent growth.
        </p>
      </section>

      <section className="border-y py-20" style={{ borderColor: hvColors.line, background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Compare the cities</Eyebrow>
          <H2>Albany vs Schenectady vs Troy for investors</H2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {cities.map((c) => (
              <article key={c.name} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
                <p className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: hvColors.clay }}>{c.angle}</p>
                <h3 className="mt-1 font-serif text-2xl">{c.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{c.text}</p>
                <Link href={c.guide} className="mt-4 inline-block underline" style={{ color: hvColors.moss }}>
                  {c.name} investing guide
                </Link>
              </article>
            ))}
          </div>
          <p className="mt-8">
            <Link href="/investing/best-multifamily-markets-2026" className="underline" style={{ color: hvColors.moss }}>
              Full side-by-side comparison of the three cities
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>Prices</Eyebrow>
        <H2>What property sells for right now</H2>
        <div className="mt-8 overflow-x-auto rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <caption className="sr-only">Median home sale prices in Albany, Schenectady and Troy</caption>
            <thead style={{ background: hvColors.paperDeep }}>
              <tr>
                <th scope="col" className="px-4 py-3">Place</th>
                <th scope="col" className="px-4 py-3">Median sale price</th>
                <th scope="col" className="px-4 py-3">Change from a year earlier</th>
                <th scope="col" className="px-4 py-3">Period</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.place} className="border-t" style={{ borderColor: hvColors.line }}>
                  <th scope="row" className="px-4 py-3 font-medium">{r.place}</th>
                  <td className="px-4 py-3">{usd(r.median)}</td>
                  <td className="px-4 py-3">{r.change}</td>
                  <td className="px-4 py-3">{r.period}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>
          {CR_SOURCE_NOTE} These medians cover all home types; multifamily buildings are valued on their net operating income, so
          use them as context, not as a price for a specific building.
        </p>
      </section>

      <section className="py-20" style={{ background: hvColors.ink }}>
        <div className="mx-auto max-w-6xl px-5 text-white">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3a5]">The process</p>
          <h2 className="font-serif text-3xl leading-tight md:text-[2.6rem]">How we buy an investment property together</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-xl bg-white/5 p-6 ring-1 ring-white/15">
                <p className="font-serif text-2xl text-[#d9c3a5]">{i + 1}</p>
                <h3 className="mt-1 font-serif text-xl">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>Tools and guides</Eyebrow>
        <H2>Run the numbers before you offer</H2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ['/calculator', 'Deal calculator', 'Cash flow, cap rate and cash-on-cash for any building.'],
            ['/investing/cap-rate-guide', 'Cap rate guide', 'What cap rates mean and how to use them.'],
            ['/investing/evaluate-multifamily-deals-capital-region', 'How to evaluate a deal', 'Cash flow, value-add and exit options.'],
            ['/investing/buying-apartment-buildings-upstate-ny', 'Buying a 5–20 unit building', 'Financing, valuation and Albany’s tenant rules, with sources.'],
            ['/investing/negative-cash-flow-warning-signs', 'Negative cash flow warning signs', 'Red flags that sink deals.'],
            ['/investing/1031-exchange-multifamily-strategy', '1031 exchange strategy', 'Trading up without an immediate tax bill.'],
          ].map(([href, t, d]) => (
            <li key={href}>
              <Link href={href} className="block h-full rounded-xl border bg-white p-6 hover:shadow-sm" style={{ borderColor: hvColors.line }}>
                <p className="font-serif text-xl">{t}</p>
                <p className="mt-1 text-[15px]" style={{ color: hvColors.inkSoft }}>{d}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8" style={{ color: hvColors.inkSoft }}>
          Living in the property, or buying a home here too? See the{' '}
          <Link href="/capital-region" className="underline" style={{ color: hvColors.moss }}>Capital Region home buyer&apos;s overview</Link>.
          Also looking south? <Link href="/investing#hudson-valley" className="underline" style={{ color: hvColors.moss }}>Hudson Valley investing</Link>.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-20">
        <Eyebrow>Questions</Eyebrow>
        <H2>Capital Region investing questions</H2>
        <div className="mt-8">
          <FaqList faqs={faqs} />
        </div>
        <p className="mt-8" style={{ color: hvColors.inkSoft }}>
          Have a building in mind? Call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a>, or{' '}
          <Link href="/contact?topic=investing#contact-form" className="underline" style={{ color: hvColors.moss }}>send me the address</Link>.
        </p>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={[crPhotos.troy]} />
      </footer>
    </main>
  )
}
