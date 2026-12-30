import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema } from '@/lib/schema-generators'
import { HvGuideForm } from '@/components/hudson-valley/HvGuideForm'
import {
  BrokerageDisclosure,
  BudgetSection,
  ExperienceSwitch,
  Eyebrow,
  FaqList,
  faqSchema,
  H2,
  MedianTable,
  PhotoCredits,
  TownCard,
  VideoLibrary,
  videoSchemas,
} from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import {
  DATA_SOURCE_NOTE,
  LAST_REVIEWED,
  lifestyleInfo,
  plannedTowns,
  publishedTowns,
  type Lifestyle,
} from '@/data/hudson-valley/towns'
import { testimonials } from '@/data/testimonials'

export const metadata: Metadata = createPageMetadata({
  title: 'Hudson Valley Homes & Relocation From NYC | Saad Tai',
  description:
    'Moving from NYC or buying a weekend home? Compare Kingston, Beacon, Rhinebeck, Cold Spring and more by price, train access and lifestyle, with dated data.',
  path: '/hudson-valley',
  ogImage: `${BASE_URL}/images/hudson-valley/rhinebeck-ferncliff.webp`,
})

const lifestyleOrder: Lifestyle[] = [
  'moving-from-nyc',
  'weekend-homes',
  'acreage',
  'mountain-views',
  'near-the-water',
  'historic',
  'walkable',
  'train',
]

const lifestylePhotos: Record<Lifestyle, string> = {
  'moving-from-nyc': '/images/hudson-valley/kingston-uptown.webp',
  'weekend-homes': '/images/hudson-valley/saugerties-lighthouse.webp',
  acreage: '/images/hudson-valley/rhinebeck-ferncliff.webp',
  'mountain-views': '/images/hudson-valley/beacon-mount.webp',
  'near-the-water': '/images/hudson-valley/coldspring-river.webp',
  historic: '/images/hudson-valley/rhinebeck-beekman.webp',
  walkable: '/images/hudson-valley/beacon-main.webp',
  train: '/images/hudson-valley/poughkeepsie-walkway.webp',
}

const pageFaqs = [
  {
    question: 'Where should I live in the Hudson Valley if I am moving from NYC?',
    answer:
      'Start with how you will get to the city and how often. If you need a train, compare Beacon, Cold Spring and Poughkeepsie (Metro-North) or Rhinebeck (Amtrak from Rhinecliff). If you want the lowest prices and the most in town, start with Kingston. If land and privacy matter most, start with Saugerties or Woodstock and plan to drive.',
  },
  {
    question: 'Which Hudson Valley towns have a train to New York City?',
    answer:
      'Of the seven towns in my guide: Cold Spring (about 1h 30m to Grand Central), Beacon (about 1h 40m) and Poughkeepsie (about 1h 55m) on Metro-North, and Rhinebeck via Amtrak from Rhinecliff to Penn Station (about 1h 45m). Kingston and Woodstock have buses to Port Authority; Saugerties has no train.',
  },
  {
    question: 'What is the cheapest of these Hudson Valley towns to buy a house in?',
    answer:
      'Kingston and Poughkeepsie tied for the lowest median sold price, $425K, for the three months ending November 2026 (Redfin, all home types). Saugerties was next at $475K. A median means half of homes sold for less, usually smaller, older or needing work.',
  },
  {
    question: 'Should I buy a weekend home or rent first?',
    answer:
      'Work out how many weekends you would really come, including January, and what happens if Friday traffic adds an hour. If the honest answer is a few times a season, a few hotel weekends may cost less. If it is most weekends, spend one weekend living like an owner first: leave on a Friday evening, run errands, and see the town after dark.',
  },
  {
    question: 'What does it cost to own a second home in the Hudson Valley beyond the mortgage?',
    answer:
      "Property taxes (town, county, school and sometimes village), insurance that knows the house sits empty on weekdays, heat and power, plowing, well and septic upkeep, repairs, and the cost of getting there. New York's STAR school tax savings are only for a primary residence, so a second-home buyer's tax bill can be higher than the seller's.",
  },
]

export default function HudsonValleyPage() {
  const proof = testimonials.filter((t) => ['Christine DeGennaro', 'Nicholas Totaram', 'Michael Downton'].includes(t.author))
  const heroPhoto = publishedTowns.find((t) => t.slug === 'rhinebeck')!.photos![1]
  const allPhotos = publishedTowns.flatMap((t) => t.photos ?? [])

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${BASE_URL}/hudson-valley#webpage`,
      url: `${BASE_URL}/hudson-valley`,
      name: 'Find Your Place in the Hudson Valley',
      description: 'Hudson Valley town comparisons, budgets and relocation help for buyers moving from NYC and second-home buyers.',
      dateModified: LAST_REVIEWED,
      inLanguage: 'en-US',
      about: { '@type': 'Place', name: 'Hudson Valley, New York' },
      author: { '@id': `${BASE_URL}/#person` },
      isPartOf: { '@id': `${BASE_URL}/#website` },
    },
    getBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Hudson Valley', url: `${BASE_URL}/hudson-valley` },
    ]),
    faqSchema(pageFaqs),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Hudson Valley town guides',
      itemListElement: publishedTowns.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${BASE_URL}/hudson-valley/${t.slug}`,
        name: t.name,
      })),
    },
    ...videoSchemas(),
  ]

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }} className="font-sans">
      <SchemaRenderer schemas={schemas} />

      {/* SECTION 1: HERO */}
      <section className="relative isolate min-h-[88vh] overflow-hidden">
        <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/25 to-black/65" />
        <div className="mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32 md:pb-24">
          <div className="mb-8">
            <ExperienceSwitch active="residential" />
          </div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">Hudson Valley, New York</p>
          <h1 className="max-w-3xl font-serif text-5xl leading-[1.05] text-white md:text-7xl">Find Your Place in the Hudson Valley</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">
            Whether you&apos;re leaving the city, searching for a weekend escape or looking for a little more space, I&apos;ll help you
            find the right home and town for the way you want to live.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={HV.guideHref} className="rounded-md px-7 py-4 text-center font-medium text-white shadow-lg" style={{ background: hvColors.moss }}>
              Get My Free Hudson Valley Guide
            </Link>
            <Link href={HV.consultationHref} className="rounded-md border border-white/70 bg-white/10 px-7 py-4 text-center font-medium text-white backdrop-blur hover:bg-white/20">
              Schedule a Buyer Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Direct answer, for readers and answer engines */}
      <section className="border-b" style={{ borderColor: hvColors.line }}>
        <div className="mx-auto max-w-3xl px-5 py-12 text-center text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
          <p>
            <strong style={{ color: hvColors.ink }}>Saad Tai</strong> is a licensed real estate salesperson with {HV.brokerage} who
            helps people move from New York City to the Hudson Valley and buy weekend homes there. He compares towns like
            Kingston, Beacon, Rhinebeck and Cold Spring by price, train access and day-to-day life, using dated market data.
          </p>
        </div>
      </section>

      {/* SECTION 2: LIFESTYLE */}
      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="lifestyle">
        <Eyebrow>Explore by lifestyle</Eyebrow>
        <H2 id="lifestyle">Start with how you want to live</H2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lifestyleOrder.map((key) => {
            const matches = publishedTowns.filter((t) => t.lifestyles?.includes(key))
            return (
              <div key={key} className="overflow-hidden rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
                <div className="relative aspect-[3/2]">
                  <Image src={lifestylePhotos[key]} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl">{lifestyleInfo[key].title}</h3>
                  <p className="mt-1 text-sm" style={{ color: hvColors.inkSoft }}>
                    {lifestyleInfo[key].blurb}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                    {key === 'moving-from-nyc' && (
                      <li>
                        <Link href={HV.guideHref} className="font-medium underline" style={{ color: hvColors.moss }}>
                          Relocation guide
                        </Link>
                      </li>
                    )}
                    {key === 'weekend-homes' && (
                      <li>
                        <a href="#will-you-use-it" className="font-medium underline" style={{ color: hvColors.moss }}>
                          Will you use it?
                        </a>
                      </li>
                    )}
                    {matches.map((t) => (
                      <li key={t.slug}>
                        <Link href={`/hudson-valley/${t.slug}`} className="underline decoration-1 underline-offset-2" style={{ color: hvColors.moss }}>
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* SECTION 3: TOWNS */}
      <section className="py-20" style={{ background: hvColors.paperDeep }} aria-labelledby="towns">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Explore by town</Eyebrow>
          <H2 id="towns">Seven towns, compared honestly</H2>
          <p className="mt-4 max-w-2xl" style={{ color: hvColors.inkSoft }}>
            Each guide covers weekends, full-time living, the trade-off, and how to test the town in one visit.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {publishedTowns.map((t) => (
              <TownCard key={t.slug} town={t} />
            ))}
          </div>
          <p className="mt-4 text-xs" style={{ color: hvColors.inkSoft }}>
            * Small sample (fewer than 20 sales), so the median can swing.
          </p>
          <div className="mt-10 rounded-xl border bg-white/60 p-6" style={{ borderColor: hvColors.line }}>
            <p className="font-medium">Guides in progress</p>
            <p className="mt-1 text-sm" style={{ color: hvColors.inkSoft }}>
              {plannedTowns.map((t) => t.name).join(', ')}. Ask me about any of them now; I know these towns, and the written guides
              follow once the numbers are verified.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: BUDGET */}
      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="budget">
        <Eyebrow>What your budget can buy</Eyebrow>
        <H2 id="budget">Where your number lands</H2>
        <p className="mt-4 max-w-2xl" style={{ color: hvColors.inkSoft }}>
          Median sold price, lowest to highest. A median means half of homes sold for less: below it, expect a smaller or older
          house, or one that needs work; a finished, move-in-ready home can cost more.
        </p>
        <div className="mt-10">
          <MedianTable />
        </div>
        <div className="mt-10">
          <BudgetSection />
        </div>
        <p className="mt-6 text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>
          {DATA_SOURCE_NOTE}
        </p>
      </section>

      {/* Weekend home reality check */}
      <section id="will-you-use-it" className="py-20" style={{ background: hvColors.mossDeep, color: '#f3efe6' }}>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3a5]">Before the house</p>
            <h2 className="font-serif text-3xl leading-tight md:text-[2.6rem]">Will you really use it?</h2>
            <p className="mt-5 leading-relaxed text-[#e6e0d3]">
              Loving a visit and owning a home are different things. Work this out before you fall for a kitchen. A town you love but
              only reach twice a year is the wrong town.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-serif text-xl">Adding a weekend home</h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-[#e6e0d3]">
                <li>How many weekends would you really come, including January?</li>
                <li>What happens if Friday traffic adds an hour?</li>
                <li>Who checks on the house Monday to Friday?</li>
                <li>Would a few hotel weekends do the job for less?</li>
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl">Moving up full time</h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-[#e6e0d3]">
                <li>What does an ordinary Tuesday look like here?</li>
                <li>If you&apos;ll commute, how long is it door to door?</li>
                <li>How far are groceries, a doctor and a hardware store?</li>
                <li>Would you still like the quiet after a full winter?</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: MEET SAAD */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[2fr_3fr]" aria-labelledby="meet-saad">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl">
          <Image src="/saad.png" alt="Saad Tai, licensed real estate salesperson with Real Broker NY LLC" fill sizes="(min-width:768px) 380px, 90vw" className="object-cover" />
        </div>
        <div>
          <Eyebrow>Meet Saad</Eyebrow>
          <H2 id="meet-saad">I&apos;ve made this move too</H2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            <p>
              I grew up in Albany, moved to New York City, and about 18 months later moved again, this time to the Hudson Valley. We
              made an offer on the home we now call ours without knowing exactly what life here would look like.
            </p>
            <p>
              It may be one of the best decisions I&apos;ve made. But when I first got here, I didn&apos;t realize how different each
              town could feel, or how different an ordinary Tuesday up here is from one in the city. That&apos;s what I help people
              figure out before they buy.
            </p>
            <p>
              I&apos;ll explain the process even if you&apos;re not ready to buy for a couple of years, give you honest advice and never
              push you. When you are ready, I&apos;m with you through the tours, the offers and all the way to closing.
            </p>
          </div>
          <p className="mt-6 text-sm" style={{ color: hvColors.inkSoft }}>
            {HV.agent}, {HV.title}, {HV.brokerage}. Nearly five years in real estate.{' '}
            <Link href="/about" className="underline">
              More about me
            </Link>
          </p>
        </div>
      </section>

      {/* SECTION 6: VIDEO */}
      <section className="py-20" style={{ background: hvColors.paperDeep }} aria-labelledby="videos">
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Video library</Eyebrow>
          <H2 id="videos">See the towns before you visit</H2>
          <div className="mt-8">
            <VideoLibrary />
          </div>
        </div>
      </section>

      {/* SECTION 7: SOCIAL PROOF */}
      <section className="mx-auto max-w-6xl px-5 py-20" aria-labelledby="clients">
        <Eyebrow>From clients</Eyebrow>
        <H2 id="clients">What working together is like</H2>
        <p className="mt-4" style={{ color: hvColors.inkSoft }}>
          {HV.googleRating.stars} stars from {HV.googleRating.count} Google reviews, as of {HV.googleRating.asOf}.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {proof.map((t) => (
            <figure key={t.author} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
              <blockquote className="font-serif text-lg leading-relaxed" style={{ color: hvColors.ink }}>
                &ldquo;{t.text.replace(/[\[\]]/g, '')}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm" style={{ color: hvColors.inkSoft }}>
                {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* SECTION 8: LEAD GENERATION */}
      <section className="py-20" style={{ background: hvColors.paperDeep }} aria-labelledby="get-guide">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow>Free guide</Eyebrow>
            <H2 id="get-guide">Find Your Hudson Valley Town</H2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
              Seven towns compared by price, travel, privacy and what it takes to own there, plus a worksheet for the costs listings
              skip and a two-minute questionnaire so I can send back the towns I&apos;d start with.
            </p>
            <ul className="mt-6 space-y-2" style={{ color: hvColors.inkSoft }}>
              <li>
                Prefer to talk?{' '}
                <Link href={HV.consultationHref} className="underline" style={{ color: hvColors.moss }}>
                  Request a buyer consultation
                </Link>
              </li>
              <li>
                Ready to look at homes?{' '}
                <Link href="/listings" className="underline" style={{ color: hvColors.moss }}>
                  Search listings
                </Link>
              </li>
              <li>
                Call or text{' '}
                <a href={HV.phoneHref} className="underline" style={{ color: hvColors.moss }}>
                  {HV.phone}
                </a>
              </li>
            </ul>
          </div>
          <HvGuideForm id="hv-landing-guide-form" />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20" aria-labelledby="faq">
        <Eyebrow>Questions buyers ask me</Eyebrow>
        <H2 id="faq">Hudson Valley buying questions</H2>
        <div className="mt-8">
          <FaqList faqs={pageFaqs} />
        </div>
      </section>

      {/* Investing pathway */}
      <section className="border-t" style={{ borderColor: hvColors.line }}>
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-12 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-2xl">Looking at the Hudson Valley as an investor?</p>
            <p className="mt-1" style={{ color: hvColors.inkSoft }}>
              Small multifamily in Kingston and Poughkeepsie, local tenant law, and how the numbers work.
            </p>
          </div>
          <Link href="/investing#hudson-valley" className="rounded-md px-6 py-3 font-medium text-white" style={{ background: hvColors.ink }}>
            Explore Investment Opportunities
          </Link>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={allPhotos} />
        <p className="text-xs" style={{ color: hvColors.inkSoft }}>
          Last reviewed {LAST_REVIEWED}.
        </p>
      </footer>
    </main>
  )
}
