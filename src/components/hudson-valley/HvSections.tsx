import Image from 'next/image'
import Link from 'next/link'
import { formatPrice, publishedTowns, type Town, type TownPhoto } from '@/data/hudson-valley/towns'
import { hvVideos, videoCategories } from '@/data/hudson-valley/videos'
import { HV, hvColors } from './hv-constants'

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: hvColors.clay }}>
      {children}
    </p>
  )
}

export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="font-serif text-3xl leading-tight md:text-[2.6rem]" style={{ color: hvColors.ink }}>
      {children}
    </h2>
  )
}

/** Switch between the residential and investment experiences */
export function ExperienceSwitch({ active }: { active: 'residential' | 'investment' }) {
  const base = 'rounded-full px-4 py-1.5 text-sm transition-colors'
  return (
    <nav aria-label="Choose an experience" className="flex justify-center">
      <div className="inline-flex gap-1 rounded-full border bg-white/80 p-1 backdrop-blur" style={{ borderColor: hvColors.line }}>
        <Link
          href="/hudson-valley"
          aria-current={active === 'residential' ? 'page' : undefined}
          className={base}
          style={active === 'residential' ? { background: hvColors.moss, color: '#fff' } : { color: hvColors.inkSoft }}
        >
          Buying a home in the Hudson Valley
        </Link>
        <Link
          href="/investing"
          aria-current={active === 'investment' ? 'page' : undefined}
          className={base}
          style={active === 'investment' ? { background: hvColors.ink, color: '#fff' } : { color: hvColors.inkSoft }}
        >
          Investing
        </Link>
      </div>
    </nav>
  )
}

export function TownCard({ town }: { town: Town }) {
  const photo = town.photos?.[0]
  return (
    <Link
      href={`/hudson-valley/${town.slug}`}
      className="group block overflow-hidden rounded-xl border bg-white transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2"
      style={{ borderColor: hvColors.line }}
    >
      {photo && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="p-5">
        <p className="text-xs uppercase tracking-wider" style={{ color: hvColors.clay }}>
          {town.county} County
        </p>
        <h3 className="mt-1 font-serif text-2xl" style={{ color: hvColors.ink }}>
          {town.name}
        </h3>
        <p className="mt-1 text-sm" style={{ color: hvColors.inkSoft }}>
          {town.tagline}
        </p>
        {town.stats && (
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t pt-4 text-sm" style={{ borderColor: hvColors.line }}>
            <div>
              <dt style={{ color: hvColors.inkSoft }}>Median sold</dt>
              <dd className="font-medium" style={{ color: hvColors.ink }}>
                {formatPrice(town.stats.medianSoldPrice)}
                {town.stats.medianSoldPriceNote ? '*' : ''}
              </dd>
            </div>
            <div>
              <dt style={{ color: hvColors.inkSoft }}>Drive to Midtown</dt>
              <dd className="font-medium" style={{ color: hvColors.ink }}>
                {town.stats.driveToMidtown.replace('About ', '~')}
              </dd>
            </div>
          </dl>
        )}
      </div>
    </Link>
  )
}

/** "What your budget can buy", computed only from the dated medians in the town data */
export function BudgetSection() {
  const sorted = [...publishedTowns].sort((a, b) => a.stats!.medianSoldPrice - b.stats!.medianSoldPrice)
  const bands = [
    { label: '$400,000', value: 400000 },
    { label: '$500,000', value: 500000 },
    { label: '$650,000', value: 650000 },
    { label: '$800,000', value: 800000 },
    { label: '$1 million', value: 1000000 },
    { label: '$1.3 million and above', value: 1300000 },
  ]
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {bands.map((b) => {
        const atOrAbove = sorted.filter((t) => t.stats!.medianSoldPrice <= b.value)
        const near = sorted.filter((t) => t.stats!.medianSoldPrice > b.value && t.stats!.medianSoldPrice <= b.value * 1.1)
        let text: string
        if (atOrAbove.length === 0) {
          text = `Below the median in all seven towns. You still have options, most likely near ${near.map((t) => t.name).join(' and ') || 'the lowest-priced towns'} (medians ${near.map((t) => formatPrice(t.stats!.medianSoldPrice)).join(', ')}): expect a smaller or older house, or one that needs work.`
        } else if (atOrAbove.length === sorted.length && b.value >= 1000000) {
          text = `Above the median in all seven towns. At this level the question is less "where can I afford" and more which land, setting and house you want. My current dataset doesn't break out sales at this price, so ask me for a recent-sales pull for the towns you like.`
        } else if (atOrAbove.length === sorted.length) {
          text = `At or above the median in all seven towns, including Rhinebeck (${formatPrice(sorted[sorted.length - 1].stats!.medianSoldPrice)}), the highest. In Kingston, Poughkeepsie or Saugerties this budget reaches well past the typical sale.`
        } else {
          text = `At or above the median in ${atOrAbove.map((t) => `${t.name} (${formatPrice(t.stats!.medianSoldPrice)})`).join(', ')}.${near.length ? ` Close to the median in ${near.map((t) => `${t.name} (${formatPrice(t.stats!.medianSoldPrice)})`).join(', ')}.` : ''}`
        }
        return (
          <div key={b.label} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
            <p className="font-serif text-2xl" style={{ color: hvColors.ink }}>
              {b.label}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>
              {text}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export function MedianTable({ highlight }: { highlight?: string }) {
  const sorted = [...publishedTowns].sort((a, b) => a.stats!.medianSoldPrice - b.stats!.medianSoldPrice)
  return (
    <div className="overflow-x-auto rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
      <table className="w-full min-w-[640px] text-left text-sm">
        <caption className="sr-only">Median sold price, days on market and travel to Midtown Manhattan for seven Hudson Valley towns</caption>
        <thead style={{ background: hvColors.paperDeep, color: hvColors.ink }}>
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Town</th>
            <th scope="col" className="px-4 py-3 font-semibold">Median sold price</th>
            <th scope="col" className="px-4 py-3 font-semibold">Median days on market</th>
            <th scope="col" className="px-4 py-3 font-semibold">Drive to Midtown</th>
            <th scope="col" className="px-4 py-3 font-semibold">Without a car</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((t) => (
            <tr key={t.slug} className="border-t" style={{ borderColor: hvColors.line, background: t.slug === highlight ? '#f4f1e8' : undefined }}>
              <th scope="row" className="px-4 py-3 font-medium">
                <Link href={`/hudson-valley/${t.slug}`} className="underline decoration-1 underline-offset-2" style={{ color: hvColors.moss }}>
                  {t.name}
                </Link>
              </th>
              <td className="px-4 py-3">
                {formatPrice(t.stats!.medianSoldPrice)}
                {t.stats!.medianSoldPriceNote ? '*' : ''}
              </td>
              <td className="px-4 py-3">{t.stats!.medianDaysOnMarket}</td>
              <td className="px-4 py-3">{t.stats!.driveToMidtown}</td>
              <td className="px-4 py-3">{t.stats!.withoutCar}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function VideoLibrary({ townSlug }: { townSlug?: string }) {
  const videos = hvVideos.filter((v) => !townSlug || v.townSlug === townSlug)
  if (townSlug && videos.length === 0) return null
  if (videos.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-6 md:p-8" style={{ borderColor: hvColors.line }}>
        <p className="leading-relaxed" style={{ color: hvColors.inkSoft }}>
          I film the towns, the houses and the questions buyers ask me, then post them on Instagram. The library here is
          organized by {videoCategories.map((c) => c.toLowerCase()).join(', ')}.
        </p>
        <a href={HV.instagramUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-medium underline" style={{ color: hvColors.moss }}>
          Watch the latest on Instagram
        </a>
      </div>
    )
  }
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {videos.map((v) => (
        <figure key={v.idOrUrl} className="overflow-hidden rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
          {v.platform === 'youtube' ? (
            <div className="relative aspect-video">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${v.idOrUrl}`}
                title={v.title}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : null}
          <figcaption className="p-4">
            <p className="text-xs uppercase tracking-wider" style={{ color: hvColors.clay }}>
              {v.category}
            </p>
            {v.platform === 'instagram' ? (
              <a href={v.idOrUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block font-medium underline">
                {v.title}
              </a>
            ) : (
              <p className="mt-1 font-medium">{v.title}</p>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function videoSchemas(townSlug?: string) {
  return hvVideos
    .filter((v) => v.platform === 'youtube' && (!townSlug || v.townSlug === townSlug))
    .map((v) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: v.title,
      description: v.description,
      uploadDate: v.uploadDate,
      thumbnailUrl: `https://i.ytimg.com/vi/${v.idOrUrl}/hqdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${v.idOrUrl}`,
    }))
}

export function PhotoCredits({ photos }: { photos: TownPhoto[] }) {
  return (
    <p className="text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>
      Photos via Wikimedia Commons, cropped:{' '}
      {photos.map((p, i) => (
        <span key={p.src}>
          <a href={p.sourceUrl} className="underline" target="_blank" rel="noopener noreferrer">
            {p.alt.split(' ').slice(0, 4).join(' ')}
          </a>{' '}
          by {p.credit},{' '}
          <a href={p.licenseUrl} className="underline" target="_blank" rel="noopener noreferrer license">
            {p.license}
          </a>
          {i < photos.length - 1 ? '; ' : '.'}
        </span>
      ))}
    </p>
  )
}

export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
      {faqs.map((f) => (
        <details key={f.question} className="group p-5 md:p-6" style={{ borderColor: hvColors.line }}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-medium" style={{ color: hvColors.ink }}>
            <h3 className="text-lg">{f.question}</h3>
            <span aria-hidden className="mt-1 transition-transform group-open:rotate-45" style={{ color: hvColors.clay }}>
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed" style={{ color: hvColors.inkSoft }}>
            {f.answer}
          </p>
        </details>
      ))}
    </div>
  )
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export function BrokerageDisclosure() {
  return (
    <p className="text-xs leading-relaxed" style={{ color: hvColors.inkSoft }}>
      {HV.agent}, {HV.title}, {HV.brokerage}. Equal Housing Opportunity. Every town on this site is open to everyone.
      Market figures are medians from public sources, dated where shown, and change over time; they are not an appraisal
      or a guarantee of any home&apos;s value. Nothing here is legal, tax, lending or engineering advice.
    </p>
  )
}
