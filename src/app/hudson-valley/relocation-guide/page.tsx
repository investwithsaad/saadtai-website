import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema } from '@/lib/schema-generators'
import { HvGuideForm } from '@/components/hudson-valley/HvGuideForm'
import { BrokerageDisclosure, Eyebrow, H2, PhotoCredits } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { publishedTowns } from '@/data/hudson-valley/towns'

export const metadata: Metadata = createPageMetadata({
  title: 'Free Hudson Valley Relocation Guide: Find Your Town | Saad Tai',
  description:
    'Seven Hudson Valley towns compared by price, train access, privacy and the real cost of owning there. Free guide for NYC movers and weekend-home buyers.',
  path: '/hudson-valley/relocation-guide',
  ogImage: `${BASE_URL}/images/hudson-valley/saugerties-river.webp`,
})

const inside = [
  ['A two-minute "what matters to you" page', 'Budget, how often you would come, the longest trip you would make, and whether a train is a must.'],
  ['Where I would start', 'Match what you want most to one town to start with and one to compare it against.'],
  ['Seven town pages', 'Kingston, Saugerties, Woodstock, Rhinebeck, Poughkeepsie, Beacon and Cold Spring: weekends, full time, the trade-off, and how to test each one in a single visit.'],
  ['Side-by-side prices and travel', 'Dated median prices, days on market and the trip to Midtown, with or without a car.'],
  ['What it costs to own', 'A worksheet for taxes, insurance, heat, plowing, well and septic, so you get real numbers, not guesses.'],
  ['Spend a weekend first', 'How to test a town like an owner, not a tourist.'],
]

export default function RelocationGuidePage() {
  const photo = publishedTowns.find((t) => t.slug === 'saugerties')!.photos![0]
  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer
        schemas={[
          getBreadcrumbSchema([
            { name: 'Home', url: BASE_URL },
            { name: 'Hudson Valley', url: `${BASE_URL}/hudson-valley` },
            { name: 'Relocation guide', url: `${BASE_URL}/hudson-valley/relocation-guide` },
          ]),
        ]}
      />
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-5 pb-16 pt-28 md:grid-cols-2 md:pt-32">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-sm" style={{ color: hvColors.inkSoft }}>
            <Link href="/hudson-valley" className="underline">Hudson Valley</Link> / Relocation guide
          </nav>
          <Eyebrow>Free guide · for weekend homes and full-time moves</Eyebrow>
          <h1 className="font-serif text-4xl leading-tight md:text-6xl">Find Your Hudson Valley Town</h1>
          <p className="mt-5 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            Seven towns, compared by price, travel, privacy and what it takes to own there. Will you use the home enough to justify
            the cost, the drive and the upkeep? This guide helps you find out.
          </p>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="md:pt-16">
          <HvGuideForm id="hv-relocation-guide-form" />
          <p className="mt-4 text-sm" style={{ color: hvColors.inkSoft }}>
            Rather talk first?{' '}
            <Link href={HV.consultationHref} className="underline" style={{ color: hvColors.moss }}>Request a buyer consultation</Link>{' '}
            or call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a>.
          </p>
        </div>
      </section>

      <section className="py-16" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Inside the guide</Eyebrow>
          <H2>What you&apos;ll get</H2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {inside.map(([t, d]) => (
              <li key={t} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
                <p className="font-serif text-xl">{t}</p>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{d}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8" style={{ color: hvColors.inkSoft }}>
            Prefer to read online first? Every town in the guide has a free page:{' '}
            {publishedTowns.map((t, i) => (
              <span key={t.slug}>
                <Link href={`/hudson-valley/${t.slug}`} className="underline" style={{ color: hvColors.moss }}>{t.name}</Link>
                {i < publishedTowns.length - 1 ? ', ' : '.'}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <H2>Why I wrote it</H2>
        <p className="mt-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
          I grew up in Albany, moved to New York City, and about 18 months later moved again, this time to the Hudson Valley. When I
          first got here, I didn&apos;t realize how different each town could feel. This guide is what I wish I&apos;d had.
        </p>
        <p className="mt-6 text-sm" style={{ color: hvColors.inkSoft }}>
          {HV.agent}, {HV.title}, {HV.brokerage}
        </p>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={[photo]} />
      </footer>
    </main>
  )
}
