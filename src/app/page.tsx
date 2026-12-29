import Image from 'next/image'
import Link from 'next/link'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { BrokerageDisclosure, Eyebrow, FaqList, faqSchema, H2, PhotoCredits } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { publishedTowns } from '@/data/hudson-valley/towns'
import { crPhotos } from '@/data/capital-region'
import { testimonials } from '@/data/testimonials'

export async function generateMetadata() {
  return createPageMetadata({
    // Previous (for rollback): 'Multifamily Investment Advisor | Albany NY & Kissimmee FL | Saad Tai'
    title: 'Saad Tai | Hudson Valley & Albany Realtor: Homes & Multifamily',
    description:
      'Buy, sell or invest in the Hudson Valley or the Albany, Schenectady and Troy area, including multifamily property. Saad Tai, Real Broker NY LLC.',
    path: '/',
    ogImage: `${BASE_URL}/images/hudson-valley/rhinebeck-ferncliff.webp`,
  })
}

const homeFaqs = [
  {
    question: 'Who is Saad Tai?',
    answer:
      'Saad Tai is a licensed real estate salesperson with Real Broker NY LLC. He helps people buy and sell homes in the Hudson Valley and the Capital Region of New York (Albany, Schenectady, Troy and Saratoga Springs), helps people relocate from New York City, and works with investors buying and selling multifamily property in both regions.',
  },
  {
    question: 'What areas does Saad Tai serve?',
    answer:
      'The Hudson Valley, including Kingston, Saugerties, Woodstock, Rhinebeck, Poughkeepsie, Beacon and Cold Spring, and the Capital Region, including Albany, Schenectady, Troy, Saratoga Springs and nearby suburbs. He is also licensed in Florida for home buyers and sellers.',
  },
  {
    question: 'Does Saad help first-time buyers and regular home sellers, or only investors?',
    answer:
      'Both. Saad works with first-time buyers, families moving up, people relocating, weekend-home buyers and home sellers, and he also works with investors buying and selling 2–4 unit, apartment and mixed-use property.',
  },
  {
    question: 'Can Saad show homes in both Albany and the Hudson Valley?',
    answer:
      'Yes. Saad works in both regions every week and makes the trip for showings in either one, including day trips and same-day showings for buyers coming up from New York City. He has assistants in both regions to keep every client supported.',
  },
  {
    question: 'Can Saad help if I am not ready to buy for a year or two?',
    answer:
      "Yes. He'll explain the process, the towns and the real costs of owning well before you're ready, with honest advice and no pressure.",
  },
]

const regions = [
  {
    href: '/hudson-valley',
    eyebrow: 'Kingston · Poughkeepsie · Rhinebeck · Beacon',
    title: 'Hudson Valley',
    text: 'Buying and selling every kind of home, from starter homes to family homes and weekend places, plus rental property.',
    cta: 'Explore the Hudson Valley →',
  },
  {
    href: '/capital-region',
    eyebrow: 'Albany · Schenectady · Troy · Saratoga Springs',
    title: 'Capital Region',
    text: 'Buying and selling every kind of home in Albany, Schenectady, Troy, Saratoga Springs and the suburbs, plus rental property.',
    cta: 'Explore the Capital Region →',
  },
]

const services = [
  { href: '/buying', title: 'Buy a home', text: 'First home, a bigger home, a weekend place or a move from the city. Town-by-town help and honest numbers.' },
  { href: '/selling', title: 'Sell a home', text: 'Pricing from real sales, strong marketing and steady help from listing to closing, for homes and rentals.' },
  { href: '/investing', title: 'Invest', text: '2–4 unit, apartment and mixed-use property in both regions, underwritten on verified rents and expenses.' },
]

export default function Home() {
  const hvPhoto = publishedTowns.find((t) => t.slug === 'rhinebeck')!.photos![1]
  const photos = [hvPhoto, crPhotos.troy]
  const quotes = testimonials.filter((t) => ['Christine DeGennaro', 'Nicholas Totaram', 'Michael Downton'].includes(t.author))

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={[faqSchema(homeFaqs)]} />

      {/* Hero */}
      <section className="pb-14 pt-24 md:pt-28">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: hvColors.clay }}>
            {HV.agent} · {HV.title} · {HV.brokerage}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.08] md:text-6xl">
            Buy, sell or invest in the Hudson Valley and the Capital Region
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            First-time buyers, families moving up, people leaving New York City, home sellers and investors: I work with all of
            them, in both regions, with showings wherever you need them. Choose a region to start.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {regions.map((r, i) => (
              <Link
                key={r.href}
                href={r.href}
                className="group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-2xl p-7 text-white md:min-h-[460px] md:p-9"
              >
                <Image
                  src={photos[i].src}
                  alt={photos[i].alt}
                  fill
                  priority
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/85">{r.eyebrow}</p>
                <h2 className="mt-2 font-serif text-3xl leading-tight md:text-5xl">{r.title}</h2>
                <p className="mt-3 max-w-md text-white/90">{r.text}</p>
                <span className="mt-6 inline-flex w-fit rounded-md px-6 py-3 font-medium" style={{ background: hvColors.paper, color: hvColors.ink }}>
                  {r.cta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-y py-20" style={{ borderColor: hvColors.line, background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>How I can help</Eyebrow>
          <H2>Buying, selling and investing, in both regions</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {services.map((s) => (
              <Link key={s.href} href={s.href} className="rounded-xl border bg-white p-7 hover:shadow-sm" style={{ borderColor: hvColors.line }}>
                <h3 className="font-serif text-2xl">{s.title}</h3>
                <p className="mt-2 leading-relaxed" style={{ color: hvColors.inkSoft }}>{s.text}</p>
                <span className="mt-4 inline-block font-medium underline" style={{ color: hvColors.moss }}>Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Both regions */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 md:grid-cols-[2fr_3fr]">
          <div>
            <Eyebrow>One agent, both regions</Eyebrow>
            <H2>Wherever you&apos;re buying or selling, I&apos;ll be there</H2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
              Albany and the Hudson Valley are about an hour apart, and I work in both every week. You get one person who knows
              both markets, not a hand-off.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ['Showings in either region', 'Need to see homes in Albany one day and Kingston the next? I make that trip, no problem.'],
              ['Day trips and same-day showings', 'Coming up from the city for one day, or found a listing this morning? I can usually get you in that day.'],
              ['Selling in Albany or the Hudson Valley', 'Pricing, marketing, showings and closing handled the same way in both regions.'],
              ['A team behind me', 'Assistants in both regions and systems that keep every showing, deadline and follow-up on track, so every client feels supported.'],
            ].map(([t, d]) => (
              <li key={t} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
                <h3 className="font-serif text-xl">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[2fr_3fr]">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl">
          <Image src="/saad.png" alt="Saad Tai, licensed real estate salesperson with Real Broker NY LLC" fill sizes="(min-width:768px) 380px, 90vw" className="object-cover" />
        </div>
        <div>
          <Eyebrow>Meet Saad</Eyebrow>
          <H2>Albany, then the city, then the Hudson Valley</H2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
            <p>
              I grew up in Albany, moved to New York City, and later moved again to the Hudson Valley. I know both regions as places
              to live, not just places to sell.
            </p>
            <p>
              Whether you&apos;re buying your first home, selling the one you raised your family in, or adding a rental, I&apos;ll
              give you straight answers, real numbers and the costs listings leave out.
            </p>
          </div>
          <Link href="/about" className="mt-6 inline-block font-medium underline" style={{ color: hvColors.moss }}>
            More about me
          </Link>
        </div>
      </section>

      {/* Proof */}
      <section className="py-20" style={{ background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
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
        </div>
      </section>

      {/* Guides + contact */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>Get started</Eyebrow>
        <H2>Free guides, or just talk</H2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Link href={HV.guideHref} className="rounded-xl border bg-white p-6 hover:shadow-sm" style={{ borderColor: hvColors.line }}>
            <p className="font-serif text-xl">Find Your Hudson Valley Town</p>
            <p className="mt-1 text-[15px]" style={{ color: hvColors.inkSoft }}>Free guide comparing seven towns.</p>
          </Link>
          <Link href="/capital-region#cr-guide" className="rounded-xl border bg-white p-6 hover:shadow-sm" style={{ borderColor: hvColors.line }}>
            <p className="font-serif text-xl">Capital Region Relocation Guide</p>
            <p className="mt-1 text-[15px]" style={{ color: hvColors.inkSoft }}>Free guide to Albany, Schenectady and Troy.</p>
          </Link>
          <Link href="/contact" className="rounded-xl p-6 text-white" style={{ background: hvColors.moss }}>
            <p className="font-serif text-xl">Talk with Saad</p>
            <p className="mt-1 text-[15px] text-white/85">Call or text {HV.phone}, or send a note.</p>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-20">
        <Eyebrow>Questions</Eyebrow>
        <H2>Common questions</H2>
        <div className="mt-8">
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={photos} />
      </footer>
    </main>
  )
}
