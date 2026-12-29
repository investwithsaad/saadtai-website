import Image from 'next/image'
import Link from 'next/link'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { HomePathways } from '@/components/hudson-valley/HomePathways'
import { HvGuideForm } from '@/components/hudson-valley/HvGuideForm'
import {
  BrokerageDisclosure,
  Eyebrow,
  FaqList,
  faqSchema,
  H2,
  MedianTable,
  PhotoCredits,
  TownCard,
} from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { DATA_SOURCE_NOTE, publishedTowns } from '@/data/hudson-valley/towns'
import { testimonials } from '@/data/testimonials'

export async function generateMetadata() {
  return createPageMetadata({
    // Previous (for rollback): 'Multifamily Investment Advisor | Albany NY & Kissimmee FL | Saad Tai'
    title: 'Saad Tai | Hudson Valley Homes & Albany Multifamily Investing',
    description:
      'Hudson Valley homes and relocation from NYC, plus multifamily investing and home sales in Albany, Schenectady and Troy. Saad Tai, Real Broker NY LLC.',
    path: '/',
    ogImage: `${BASE_URL}/images/hudson-valley/rhinebeck-ferncliff.webp`,
  })
}

const featured = ['kingston', 'beacon', 'rhinebeck']

const homeFaqs = [
  {
    question: 'Who is Saad Tai?',
    answer:
      'Saad Tai is a licensed real estate salesperson with Real Broker NY LLC. He helps people move from New York City to the Hudson Valley and buy primary or weekend homes there, and he works with investors buying and selling small multifamily property in the Capital Region and the Hudson Valley.',
  },
  {
    question: 'Which Hudson Valley towns does Saad cover?',
    answer:
      'His written town guides cover Kingston, Saugerties, Woodstock, Rhinebeck, Poughkeepsie, Beacon and Cold Spring, with more in progress, including Port Ewen, Esopus and New Paltz. Ask about any town; the guides are a starting point, not a limit.',
  },
  {
    question: 'Can Saad help if I am not ready to buy for a year or two?',
    answer:
      "Yes. He'll explain the process, the towns and the real costs of owning well before you're ready, with honest advice and no pressure. The free guide and questionnaire are a good first step.",
  },
  {
    question: 'Does Saad work with investors too?',
    answer:
      'Yes. He works with buyers and sellers of 2–4 unit, small apartment and mixed-use properties in Albany, Schenectady and Troy, and in Kingston and Poughkeepsie, with deal analysis that checks local tenant rules before counting on rent growth.',
  },
]

export default function Home() {
  const towns = featured.map((s) => publishedTowns.find((t) => t.slug === s)!).filter(Boolean)
  const quotes = testimonials.filter((t) => ['Christine DeGennaro', 'Nicholas Totaram', 'Michael Downton'].includes(t.author))
  const kingston = publishedTowns.find((t) => t.slug === 'kingston')!.photos![1]

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={[faqSchema(homeFaqs)]} />

      <HomePathways />

      {/* Story */}
      <section className="border-y py-20" style={{ borderColor: hvColors.line, background: hvColors.paperDeep }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[2fr_3fr]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl">
            <Image src="/saad.png" alt="Saad Tai, licensed real estate salesperson with Real Broker NY LLC" fill sizes="(min-width:768px) 380px, 90vw" className="object-cover" />
          </div>
          <div>
            <Eyebrow>Meet Saad</Eyebrow>
            <H2>I&apos;ve made this move too</H2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
              <p>
                I grew up in Albany, moved to New York City, and about 18 months later moved again, this time to the Hudson Valley.
                When I first got here, I didn&apos;t realize how different each town could feel.
              </p>
              <p>
                Now I help people make the same move: working out which town fits the way they want to live, what their budget
                really buys, and what it costs to own a home here before they fall for a kitchen.
              </p>
            </div>
            <Link href="/about" className="mt-6 inline-block font-medium underline" style={{ color: hvColors.moss }}>
              More about me
            </Link>
          </div>
        </div>
      </section>

      {/* Towns */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow>Explore by town</Eyebrow>
            <H2>Where would you start?</H2>
          </div>
          <Link href="/hudson-valley" className="font-medium underline" style={{ color: hvColors.moss }}>
            All seven town guides
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {towns.map((t) => (
            <TownCard key={t.slug} town={t} />
          ))}
        </div>
      </section>

      {/* Prices */}
      <section className="py-20" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>What your budget buys</Eyebrow>
          <H2>Seven towns, side by side</H2>
          <p className="mt-4 max-w-2xl" style={{ color: hvColors.inkSoft }}>
            Median sold price, days on market and the trip to Midtown, with or without a car.
          </p>
          <div className="mt-8">
            <MedianTable />
          </div>
          <p className="mt-4 text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>
            * Small sample, so the median can swing. {DATA_SOURCE_NOTE}
          </p>
        </div>
      </section>

      {/* Investing */}
      <section className="relative isolate overflow-hidden py-24 text-white">
        <Image src={kingston.src} alt={kingston.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10" style={{ background: 'rgba(26,28,24,0.72)' }} />
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3a5]">For investors</p>
            <h2 className="font-serif text-3xl leading-tight md:text-[2.6rem]">Invest in Upstate New York Real Estate</h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-white/90">
              Small multifamily in Albany, Schenectady and Troy, and in Kingston and Poughkeepsie. Verified rents and expenses,
              conservative numbers, and local tenant rules checked before anyone counts on rent growth.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <li><Link href="/investing" className="underline">Investor guides</Link></li>
              <li><Link href="/capital-region/investing" className="underline">Capital Region investing</Link></li>
              <li><Link href="/investing#hudson-valley" className="underline">Hudson Valley investing</Link></li>
              <li><Link href="/calculator" className="underline">Deal calculator</Link></li>
              <li><Link href="/vip-investor-list" className="underline">Investor deal list</Link></li>
              <li><Link href="/selling" className="underline">Selling a rental</Link></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>From clients</Eyebrow>
        <H2>What working together is like</H2>
        <p className="mt-4" style={{ color: hvColors.inkSoft }}>
          {HV.googleRating.stars} stars from {HV.googleRating.count} Google reviews, as of {HV.googleRating.asOf}.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.author} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
              <blockquote className="font-serif text-lg leading-relaxed">&ldquo;{q.text.replace(/[\[\]]/g, '')}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm" style={{ color: hvColors.inkSoft }}>{q.author}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Guide */}
      <section className="py-20" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div>
            <Eyebrow>Free guide</Eyebrow>
            <H2>Find Your Hudson Valley Town</H2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
              Seven towns compared by price, travel, privacy and what it takes to own there, plus a worksheet for the costs listings
              skip.
            </p>
            <p className="mt-6" style={{ color: hvColors.inkSoft }}>
              Rather talk?{' '}
              <Link href={HV.consultationHref} className="underline" style={{ color: hvColors.moss }}>Request a buyer consultation</Link>{' '}
              or call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a>.
            </p>
          </div>
          <HvGuideForm id="home-guide-form" />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20">
        <Eyebrow>Questions</Eyebrow>
        <H2>Common questions</H2>
        <div className="mt-8">
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={[...publishedTowns.find((t) => t.slug === 'rhinebeck')!.photos!.slice(1), kingston, ...towns.map((t) => t.photos![0])]} />
      </footer>
    </main>
  )
}
