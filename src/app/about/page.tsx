import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema } from '@/lib/schema-generators'
import { BrokerageDisclosure, ExperienceSwitch, Eyebrow, H2, PhotoCredits } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { publishedTowns } from '@/data/hudson-valley/towns'
import { testimonials } from '@/data/testimonials'

export const metadata: Metadata = createPageMetadata({
  title: 'About Saad Tai | Hudson Valley Realtor & Upstate NY Investing',
  description:
    'Saad Tai grew up in Albany, lived in NYC, then moved to the Hudson Valley. He helps buyers make the same move, and helps investors buy upstate rental property.',
  path: '/about',
  ogImage: `${BASE_URL}/saad.png`,
})

const steps = [
  ['Tell me what you want', "Fill in my questionnaire. I'll review it myself and send back the towns I'd start with."],
  ['Talk to a local lender', "I'll introduce you to a mortgage professional who can explain financing in New York."],
  ['Start your search', 'You get a home search set to your towns and budget, so new listings reach you directly.'],
  ['Come and visit', "Set aside a few days. We'll see homes together, and you'll have time to explore."],
  ['Choose and make an offer', "We'll look at what similar homes sold for, then decide on your offer together."],
  ['Close and settle in', "I stay with you from accepted offer to keys, so you always know what happens next."],
]

export default function AboutPage() {
  const view = publishedTowns.find((t) => t.slug === 'rhinebeck')!.photos![1]
  const quotes = testimonials.filter((t) => ['Christine DeGennaro', 'Musa Naji'].includes(t.author))

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${BASE_URL}/about`,
      name: 'About Saad Tai',
      dateModified: '2026-12-29',
      mainEntity: { '@id': `${BASE_URL}/#person` },
    },
    getBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'About', url: `${BASE_URL}/about` },
    ]),
  ]

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={schemas} />

      {/* Intro */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-28 md:grid-cols-[2fr_3fr] md:pt-32">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl">
          <Image src="/saad.png" alt="Saad Tai, licensed real estate salesperson with Real Broker NY LLC" fill priority sizes="(min-width:768px) 380px, 90vw" className="object-cover" />
        </div>
        <div>
          <Eyebrow>About Saad</Eyebrow>
          <h1 className="font-serif text-4xl leading-[1.08] md:text-6xl">I&apos;ve made this move too</h1>
          <p className="mt-6 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            I&apos;m Saad Tai, a licensed real estate salesperson with {HV.brokerage}. I help people move from New York City to the
            Hudson Valley, buy weekend homes here, and, on the investing side, buy and sell rental property in upstate New York.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={HV.guideHref} className="rounded-md px-6 py-3.5 text-center font-medium text-white" style={{ background: hvColors.moss }}>
              Get My Free Hudson Valley Guide
            </Link>
            <Link href={HV.consultationHref} className="rounded-md border px-6 py-3.5 text-center font-medium" style={{ borderColor: hvColors.ink }}>
              Schedule a Buyer Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="border-y py-20" style={{ borderColor: hvColors.line, background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-3xl px-5">
          <H2>Albany, then the city, then the Hudson Valley</H2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            <p>
              I grew up in Albany and moved to New York City. About 18 months later I moved again, this time to the Hudson Valley. We
              made an offer on the home we now call ours without knowing exactly what life here would look like.
            </p>
            <p>
              It may be one of the best decisions I&apos;ve made. But when I first got here, I didn&apos;t realize how different each
              town could feel. A walkable river village, a small city with three neighborhoods and a house ten minutes into the woods
              are three different lives, even when they&apos;re close together on a map.
            </p>
            <p>
              Having lived in both places, I know the questions that come up: how long the Friday drive really is, what an ordinary
              Tuesday looks like, who plows the driveway, and whether you&apos;ll still love the quiet after a full winter. That&apos;s
              what I help people work out before they buy, not after.
            </p>
          </div>
        </div>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-3xl">
          <Eyebrow>How I work</Eyebrow>
          <H2>Ask me everything</H2>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            I&apos;ll explain the process even if you&apos;re not ready to buy for a couple of years. I&apos;ll give you honest advice
            and never push you. When you are ready, I&apos;m with you through the ups and downs: the tours, the offers and all the way
            to closing.
          </p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
              <p className="font-serif text-3xl" style={{ color: hvColors.clay }}>{i + 1}</p>
              <p className="mt-2 font-serif text-xl">{t}</p>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Towns */}
      <section className="relative isolate overflow-hidden py-24">
        <Image src={view.src} alt={view.alt} fill sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <div className="mx-auto max-w-6xl px-5 text-white">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Where I help buyers</p>
          <h2 className="max-w-2xl font-serif text-3xl leading-tight md:text-[2.6rem]">The towns I know, written up honestly</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {publishedTowns.map((t) => (
              <li key={t.slug}>
                <Link href={`/hudson-valley/${t.slug}`} className="inline-block rounded-full bg-white/15 px-4 py-2 ring-1 ring-white/50 backdrop-blur hover:bg-white/25">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/hudson-valley" className="mt-8 inline-block underline">Compare them all</Link>
        </div>
      </section>

      {/* Investing */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <Eyebrow>For investors</Eyebrow>
          <H2>The other half of what I do</H2>
        </div>
        <div className="space-y-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
          <p>
            Before the Hudson Valley, most of my work was with small multifamily investors in the Capital Region: Albany, Schenectady
            and Troy (I grew up in Albany). I still do that work, and it now includes Kingston and Poughkeepsie. See my <Link href="/capital-region" className="underline" style={{ color: hvColors.moss }}>Capital Region guide</Link>.
          </p>
          <p>
            I&apos;ve been in real estate for nearly five years, and I came to it from technology and cybersecurity. That background
            shows in how I look at a deal: verified rents and expenses, conservative numbers, and local tenant rules checked before
            anyone counts on rent growth.
          </p>
          <div className="pt-2">
            <ExperienceSwitch active="residential" />
          </div>
        </div>
      </section>

      {/* Proof + credentials */}
      <section className="py-20" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[3fr_2fr]">
          <div>
            <Eyebrow>From clients</Eyebrow>
            <p className="mb-6" style={{ color: hvColors.inkSoft }}>
              {HV.googleRating.stars} stars from {HV.googleRating.count} Google reviews, as of {HV.googleRating.asOf}.
            </p>
            <div className="space-y-5">
              {quotes.map((q) => (
                <figure key={q.author} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
                  <blockquote className="font-serif text-lg leading-relaxed">&ldquo;{q.text.replace(/[\[\]]/g, '')}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-sm" style={{ color: hvColors.inkSoft }}>{q.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
              <p className="font-serif text-xl">Credentials</p>
              <ul className="mt-3 space-y-2 text-[15px]" style={{ color: hvColors.inkSoft }}>
                <li>{HV.title}, {HV.brokerage}</li>
                <li>New York license #10401373295</li>
                <li>Florida license #SL3651394</li>
                <li>Nearly five years in real estate</li>
              </ul>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
              <p className="font-serif text-xl">Get in touch</p>
              <p className="mt-2 text-[15px]" style={{ color: hvColors.inkSoft }}>
                Call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a>, follow along on{' '}
                <a href={HV.instagramUrl} className="underline" target="_blank" rel="noopener noreferrer">Instagram</a>, or{' '}
                <Link href="/contact" className="underline" style={{ color: hvColors.moss }}>send me a note</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 py-12">
        <BrokerageDisclosure />
        <PhotoCredits photos={[view]} />
      </footer>
    </main>
  )
}
