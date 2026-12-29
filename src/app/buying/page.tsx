import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema, getHowToSchema } from '@/lib/schema-generators'
import { BrokerageDisclosure, Eyebrow, FaqList, faqSchema, H2, PhotoCredits } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'
import { publishedTowns } from '@/data/hudson-valley/towns'
import { crPhotos } from '@/data/capital-region'
import { BUYING_PROCESS_STEPS } from './constants'

export const metadata: Metadata = createPageMetadata({
  // Previous (for rollback): 'Buy Multifamily Properties | Albany, Troy & Hudson Valley NY | Saad Tai'
  title: 'Buy a Home in the Hudson Valley or Albany Area | Saad Tai',
  description:
    'Buying a home, a weekend place or a multifamily in the Hudson Valley or the Albany, Schenectady and Troy area? Step-by-step help from Saad Tai, Real Broker NY.',
  path: '/buying',
  ogImage: `${BASE_URL}/images/hudson-valley/rhinebeck-ferncliff.webp`,
})

const homeSteps = [
  ['Tell me what you want', 'A short call or my questionnaire: how you will use the home, your timeline and the towns you are curious about.'],
  ['Get pre-approved', 'I will introduce you to local lenders. Pre-approval tells you your real budget and makes your offer stronger.'],
  ['Narrow the towns', 'Town guides, current sales and a search set to your budget, so you only tour homes that fit.'],
  ['Tour homes', 'In person or by video. I point out what listings skip: heating systems, wells and septic, roofs and taxes.'],
  ['Make an offer', 'We look at what similar homes actually sold for, then decide on price and terms together.'],
  ['Inspect and close', 'Inspections, appraisal, attorneys and title, coordinated so you know what happens next at every step.'],
]

const faqs = [
  {
    question: 'Does Saad Tai help regular home buyers, or only investors?',
    answer:
      'Both. Saad helps first-time buyers, people relocating from New York City, local move-up buyers and weekend-home buyers in the Hudson Valley and the Capital Region, and he works with investors buying 2–4 unit, small apartment and mixed-use properties in both regions.',
  },
  {
    question: 'Which areas does Saad Tai cover for home buyers?',
    answer:
      'The Hudson Valley (including Kingston, Saugerties, Woodstock, Rhinebeck, Poughkeepsie, Beacon and Cold Spring) and the Capital Region (Albany, Schenectady, Troy, Saratoga Springs and nearby suburbs). He also holds a Florida license for home buyers there.',
  },
  {
    question: 'How much do I need for a down payment in New York?',
    answer:
      'It depends on the loan. Some first-time buyer and FHA programs allow a small down payment, while others need 20% or more. A local lender can tell you what you qualify for; Saad can introduce you to one.',
  },
  {
    question: 'Can I buy a 2-family and live in one unit?',
    answer:
      'Yes. Buying a 2–4 unit home and living in one unit (often called house hacking) is common in Albany, Schenectady, Troy, Kingston and Poughkeepsie, and some owner-occupied loans allow a smaller down payment than an investment loan.',
  },
  {
    question: 'Do I need a lawyer to buy a home in New York?',
    answer:
      'In most New York transactions, buyers and sellers each hire a real estate attorney to review the contract and handle closing. Saad can share names, and your lender and attorney will guide the legal and financing details.',
  },
]

export default function BuyingPage() {
  const hvPhoto = publishedTowns.find((t) => t.slug === 'rhinebeck')!.photos![1]
  const crPhoto = crPhotos.troy
  const url = `${BASE_URL}/buying`

  const schemas = [
    getHowToSchema({
      name: 'How to buy a home in the Hudson Valley or Capital Region of New York',
      description: 'Six steps from first conversation to closing, for primary, weekend and owner-occupied multifamily homes.',
      steps: homeSteps.map(([name, description]) => ({ name, description })),
    }),
    faqSchema(faqs),
    getBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Buying', url },
    ]),
  ]

  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer schemas={schemas} />

      <section className="mx-auto max-w-6xl px-5 pb-12 pt-28 md:pt-36">
        <Eyebrow>Buying</Eyebrow>
        <h1 className="max-w-3xl font-serif text-4xl leading-[1.08] md:text-6xl">Buying a home in the Hudson Valley or the Capital Region</h1>
        <p id="buying-answer" className="mt-6 max-w-3xl text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
          I help first-time buyers, people moving from New York City, local families moving up and weekend-home buyers find the
          right town and the right house, and I help investors buy rental property in the same places. One process, honest
          numbers, and someone who lives here.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact?topic=buying#contact-form" className="rounded-md px-6 py-3.5 text-center font-medium text-white" style={{ background: hvColors.moss }}>
            Talk about your search
          </Link>
          <a href={HV.questionnaireUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border px-6 py-3.5 text-center font-medium" style={{ borderColor: hvColors.ink }}>
            Take the 2-minute questionnaire
          </a>
        </div>
      </section>

      {/* Regions */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 md:grid-cols-2">
        {[
          { href: '/hudson-valley', photo: hvPhoto, title: 'Hudson Valley', text: 'Kingston, Saugerties, Woodstock, Rhinebeck, Poughkeepsie, Beacon and Cold Spring. Primary homes, weekend homes and moves from the city.', cta: 'Compare Hudson Valley towns', guide: HV.guideHref, guideText: 'Free Hudson Valley guide' },
          { href: '/capital-region', photo: crPhoto, title: 'Capital Region', text: 'Albany, Schenectady, Troy, Saratoga Springs and the suburbs. Starter homes, family homes and 2-families with room to grow.', cta: 'Compare Capital Region cities', guide: '/capital-region#cr-guide', guideText: 'Free Capital Region guide' },
        ].map((r) => (
          <article key={r.title} className="overflow-hidden rounded-xl border bg-white" style={{ borderColor: hvColors.line }}>
            <div className="relative aspect-[16/9]">
              <Image src={r.photo.src} alt={r.photo.alt} fill sizes="(min-width:768px) 560px, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <h2 className="font-serif text-2xl">Buying in the {r.title}</h2>
              <p className="mt-2 leading-relaxed" style={{ color: hvColors.inkSoft }}>{r.text}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                <Link href={r.href} className="font-medium underline" style={{ color: hvColors.moss }}>{r.cta}</Link>
                <Link href={r.guide} className="underline" style={{ color: hvColors.inkSoft }}>{r.guideText}</Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Who */}
      <section className="border-y py-20" style={{ borderColor: hvColors.line, background: hvColors.paperDeep }}>
        <div className="mx-auto max-w-6xl px-5">
          <Eyebrow>Who I help</Eyebrow>
          <H2>Whatever kind of buyer you are</H2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['First-time buyers', 'What you can afford, which programs to ask a lender about, and what to look out for in older homes.', '/investing/first-time-homebuyer', 'First-time buyer guide'],
              ['Moving from New York City', 'Which towns fit the life you want, the real commute, and what owning a house up here costs.', '/hudson-valley', 'Start with the town guides'],
              ['Local move-up buyers', 'Timing a sale and a purchase so you are not paying for two homes, or moving twice.', '/selling', 'Selling first? Start here'],
              ['Weekend and second homes', 'Whether you will use it enough, how far you will really drive, and rules on renting it out.', '/hudson-valley#will-you-use-it', 'Weekend-home checklist'],
              ['House hackers', 'Buy a 2–4 family, live in one unit and rent the rest. Common in Albany, Troy, Schenectady, Kingston and Poughkeepsie.', '/blog/house-hacking-live-free-real-estate', 'How house hacking works'],
              ['Investors', 'Small multifamily and mixed-use in both regions, underwritten on verified rents and expenses.', '#investors', 'Buying an investment property'],
            ].map(([t, d, href, link]) => (
              <div key={t} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
                <h3 className="font-serif text-xl">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{d}</p>
                <Link href={href} className="mt-3 inline-block text-[15px] underline" style={{ color: hvColors.moss }}>{link}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>The process</Eyebrow>
        <H2>How buying a home with me works</H2>
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {homeSteps.map(([t, d], i) => (
            <li key={t} className="rounded-xl border bg-white p-6" style={{ borderColor: hvColors.line }}>
              <p className="font-serif text-3xl" style={{ color: hvColors.clay }}>{i + 1}</p>
              <h3 className="mt-2 font-serif text-xl">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: hvColors.inkSoft }}>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Investors */}
      <section id="investors" className="scroll-mt-24 py-20" style={{ background: hvColors.ink }}>
        <div className="mx-auto max-w-6xl px-5 text-white">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#d9c3a5]">For investors</p>
          <h2 className="max-w-3xl font-serif text-3xl leading-tight md:text-[2.6rem]">Buying multifamily and investment property</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
            2–4 unit, small apartment and mixed-use properties in Albany, Schenectady and Troy, and in Kingston and Poughkeepsie in
            the Hudson Valley. The goal is simple: don&apos;t overpay for rents that aren&apos;t real.
          </p>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {BUYING_PROCESS_STEPS.map((s) => (
              <li key={s.num} className="rounded-xl bg-white/5 p-6 ring-1 ring-white/15">
                <p className="font-serif text-2xl text-[#d9c3a5]">{s.num}</p>
                <h3 className="mt-1 font-serif text-xl">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/80">{s.desc}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/investing" className="underline">Investor guides</Link></li>
            <li><Link href="/investing/best-multifamily-markets-2026" className="underline">Albany vs Schenectady vs Troy</Link></li>
            <li><Link href="/investing#hudson-valley" className="underline">Hudson Valley investing</Link></li>
            <li><Link href="/investing/cap-rate-guide" className="underline">Cap rate guide</Link></li>
            <li><Link href="/calculator" className="underline">Deal calculator</Link></li>
            <li><Link href="/vip-investor-list" className="underline">Investor deal list</Link></li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20">
        <Eyebrow>Questions</Eyebrow>
        <H2>Buying questions</H2>
        <div className="mt-8">
          <FaqList faqs={faqs} />
        </div>
        <p className="mt-8" style={{ color: hvColors.inkSoft }}>
          Ready to talk? Call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a>, or{' '}
          <Link href="/contact?topic=buying#contact-form" className="underline" style={{ color: hvColors.moss }}>send me a note</Link>.
          Buying in Florida? I&apos;m also licensed there (#SL3651394) for home buyers and sellers.
        </p>
      </section>

      <footer className="mx-auto max-w-6xl space-y-3 px-5 pb-14">
        <BrokerageDisclosure />
        <PhotoCredits photos={[hvPhoto, crPhoto]} />
      </footer>
    </main>
  )
}
