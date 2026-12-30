import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema } from '@/lib/schema-generators'
import { HvGuideForm } from '@/components/hudson-valley/HvGuideForm'
import {
  BrokerageDisclosure,
  ExperienceSwitch,
  Eyebrow,
  FaqList,
  faqSchema,
  H2,
  MedianTable,
  PhotoCredits,
  VideoLibrary,
  videoSchemas,
} from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { DATA_SOURCE_NOTE, formatPrice, getTown, publishedTowns } from '@/data/hudson-valley/towns'

export const dynamicParams = false

export function generateStaticParams() {
  return publishedTowns.map((t) => ({ town: t.slug }))
}

type Props = { params: Promise<{ town: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { town: slug } = await params
  const town = getTown(slug)
  if (!town) return {}
  return createPageMetadata({
    title: `Living in ${town.name}, NY: Homes, Prices & NYC Access | Saad Tai`,
    description: `${town.name}, ${town.county} County: median sold price ${formatPrice(town.stats!.medianSoldPrice)} (Redfin, Nov 2026), ${town.stats!.withoutCar.toLowerCase()}, plus trade-offs and how to test it.`.slice(0, 160),
    path: `/hudson-valley/${town.slug}`,
    ogImage: `${BASE_URL}${town.photos?.[0]?.src}`,
  })
}

export default async function TownPage({ params }: Props) {
  const { town: slug } = await params
  const town = getTown(slug)
  if (!town || !town.stats) notFound()
  const s = town.stats
  const url = `${BASE_URL}/hudson-valley/${town.slug}`
  const hero = town.photos![0]
  const second = town.photos?.[1]
  const compare = (town.compareWith ?? [])
    .map((c) => ({ ...c, town: getTown(c.slug) }))
    .filter((c) => c.town)

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: `Living in ${town.name}, NY`,
      description: town.summary,
      image: `${BASE_URL}${hero.src}`,
      datePublished: '2026-12-29',
      dateModified: town.lastReviewed,
      author: { '@type': 'Person', name: HV.agent, url: `${BASE_URL}/about`, jobTitle: HV.title, worksFor: { '@type': 'RealEstateAgent', name: HV.brokerage } },
      publisher: { '@type': 'Person', name: HV.agent, url: BASE_URL },
      mainEntityOfPage: url,
      about: {
        '@type': 'Place',
        name: `${town.name}, New York`,
        containedInPlace: { '@type': 'AdministrativeArea', name: `${town.county} County, New York` },
      },
    },
    getBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Hudson Valley', url: `${BASE_URL}/hudson-valley` },
      { name: town.name, url },
    ]),
    faqSchema(town.faqs ?? []),
    ...videoSchemas(town.slug),
  ]

  const block = 'rounded-xl border bg-white p-6 md:p-7'
  const blockStyle = { borderColor: hvColors.line }

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={schemas} />

      <section className="relative isolate min-h-[70vh] overflow-hidden">
        <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
        <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-5 pb-14 pt-32">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/85">
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="underline-offset-2 hover:underline">Home</Link> /
              </li>
              <li>
                <Link href="/hudson-valley" className="underline-offset-2 hover:underline">Hudson Valley</Link> /
              </li>
              <li aria-current="page">{town.name}</li>
            </ol>
          </nav>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/85">{town.county} County</p>
          <h1 className="font-serif text-5xl leading-[1.05] text-white md:text-7xl">Living in {town.name}</h1>
          <p className="mt-4 max-w-2xl text-xl text-white/90">{town.tagline}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-6">
        <ExperienceSwitch active="residential" />
      </div>

      {/* Direct answer */}
      <section className="mx-auto max-w-3xl px-5 pb-10 pt-6">
        <p className="text-xl leading-relaxed" style={{ color: hvColors.ink }}>
          {town.summary}
        </p>
        <p className="mt-4 text-sm" style={{ color: hvColors.inkSoft }}>
          By {HV.agent}, {HV.title}, {HV.brokerage}. Last reviewed {town.lastReviewed}.
        </p>
      </section>

      {/* At a glance */}
      <section className="mx-auto max-w-6xl px-5 pb-16" aria-labelledby="glance">
        <h2 id="glance" className="sr-only">
          {town.name} at a glance
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ['Median sold price', `${formatPrice(s.medianSoldPrice)}${s.medianSoldPriceNote ? '*' : ''}`],
            ['Median days on market', String(s.medianDaysOnMarket)],
            ['Drive to Midtown', s.driveToMidtown],
            ['Without a car', s.withoutCar],
            ['Residents', s.residents],
          ].map(([k, v]) => (
            <div key={k} className={block} style={blockStyle}>
              <dt className="text-sm" style={{ color: hvColors.inkSoft }}>{k}</dt>
              <dd className="mt-1 font-serif text-xl">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs" style={{ color: hvColors.inkSoft }}>
          {s.medianSoldPriceNote ? `* ${s.medianSoldPriceNote}. ` : ''}Redfin, ZIP {s.zip}, all home types, three months ending
          November 2026. A ZIP code can reach past town lines.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 md:grid-cols-[3fr_2fr]">
        <div className="space-y-12">
          <div>
            <H2>What is it like to live in {town.name}?</H2>
            <p className="mt-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>{town.livingThere}</p>
          </div>
          <div>
            <h2 className="font-serif text-2xl">What kind of homes are there?</h2>
            <p className="mt-3 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>{town.housing}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className={block} style={blockStyle}>
              <h3 className="font-serif text-xl">For weekends</h3>
              <p className="mt-2 leading-relaxed" style={{ color: hvColors.inkSoft }}>{town.weekends}</p>
            </div>
            <div className={block} style={blockStyle}>
              <h3 className="font-serif text-xl">Full time</h3>
              <p className="mt-2 leading-relaxed" style={{ color: hvColors.inkSoft }}>{town.fullTime}</p>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl">How do you get to New York City from {town.name}?</h2>
            <p className="mt-3 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
              By car, it&apos;s {s.driveToMidtown.toLowerCase()} to Midtown without heavy traffic; Friday evenings take longer.
              Without a car: {s.withoutCar.charAt(0).toLowerCase() + s.withoutCar.slice(1)}. Check current timetables with the MTA,
              Amtrak or Trailways, and time the whole trip door to door.
            </p>
          </div>
          {second && (
            <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <Image src={second.src} alt={second.alt} fill sizes="(min-width:768px) 60vw, 100vw" className="object-cover" />
            </figure>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl">Things to do</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5" style={{ color: hvColors.inkSoft }}>
                {town.thingsToDo?.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
            <div>
              <h2 className="font-serif text-2xl">Outdoors</h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5" style={{ color: hvColors.inkSoft }}>
                {town.outdoors?.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
          <div className="rounded-xl p-6 md:p-7" style={{ background: hvColors.paperDeep }}>
            <h2 className="font-serif text-2xl">What&apos;s the trade-off?</h2>
            <p className="mt-3 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>{town.tradeOff}</p>
            <p className="mt-4 leading-relaxed">
              <strong>Start here if:</strong> <span style={{ color: hvColors.inkSoft }}>{town.startHereIf}</span>
            </p>
            <p className="mt-2 leading-relaxed">
              <strong>How to test it:</strong> <span style={{ color: hvColors.inkSoft }}>{town.howToTest}</span>
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl">What should I know before buying a home in {town.name}?</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed" style={{ color: hvColors.inkSoft }}>
              {town.ownership?.map((x) => <li key={x}>{x}</li>)}
              {town.schoolDistrict && (
                <li>
                  School district: {town.schoolDistrict.name}. District lines don&apos;t always follow town lines, so confirm the
                  district for any address. Third-party ratings are on{' '}
                  <a href={town.schoolDistrict.nicheUrl} className="underline" target="_blank" rel="noopener noreferrer">Niche</a>, and
                  state data is at{' '}
                  <a href="https://data.nysed.gov/" className="underline" target="_blank" rel="noopener noreferrer">data.nysed.gov</a>.
                </li>
              )}
            </ul>
          </div>
          {compare.length > 0 && (
            <div>
              <h2 className="font-serif text-2xl">What are the nearby alternatives?</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {compare.map((c) => (
                  <li key={c.slug} className={block} style={blockStyle}>
                    <Link href={`/hudson-valley/${c.slug}`} className="font-serif text-xl underline decoration-1 underline-offset-4" style={{ color: hvColors.moss }}>
                      {c.town!.name}
                    </Link>
                    <p className="mt-1 text-sm" style={{ color: hvColors.inkSoft }}>
                      Median {formatPrice(c.town!.stats!.medianSoldPrice)}. {c.why}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <VideoLibrary townSlug={town.slug} />
        </div>

        <aside className="space-y-6 md:sticky md:top-24 md:self-start">
          <div>
            <p className="font-serif text-2xl">Get the free guide</p>
            <p className="mt-1 text-sm" style={{ color: hvColors.inkSoft }}>
              {town.name} and six other towns, side by side, with a cost-of-ownership worksheet.
            </p>
          </div>
          <HvGuideForm id={`hv-town-${town.slug}`} />
          <div className={block} style={blockStyle}>
            <p className="font-medium">Rather talk it through?</p>
            <p className="mt-1 text-sm" style={{ color: hvColors.inkSoft }}>
              <Link href={HV.consultationHref} className="underline" style={{ color: hvColors.moss }}>
                Request a buyer consultation
              </Link>{' '}
              or call or text{' '}
              <a href={HV.phoneHref} className="underline">{HV.phone}</a>.
            </p>
          </div>
        </aside>
      </section>

      <section className="py-16" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Side by side</Eyebrow>
          <H2>How {town.name} compares</H2>
          <div className="mt-8">
            <MedianTable highlight={town.slug} />
          </div>
          <p className="mt-4 text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>{DATA_SOURCE_NOTE}</p>
        </div>
      </section>

      {town.faqs && town.faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-5 py-20">
          <Eyebrow>Questions buyers ask</Eyebrow>
          <H2>{town.name} FAQ</H2>
          <div className="mt-8">
            <FaqList faqs={town.faqs} />
          </div>
        </section>
      )}

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={town.photos ?? []} />
      </footer>
    </main>
  )
}
