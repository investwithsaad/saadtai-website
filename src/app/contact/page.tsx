import Link from 'next/link'
import type { Metadata } from 'next'
import { createPageMetadata, BASE_URL } from '@/lib/metadata-factory'
import { SchemaRenderer } from '@/components/SchemaRenderer'
import { getBreadcrumbSchema } from '@/lib/schema-generators'
import { HvGuideForm } from '@/components/hudson-valley/HvGuideForm'
import { BrokerageDisclosure, Eyebrow, H2 } from '@/components/hudson-valley/HvSections'
import { HV, hvColors } from '@/components/hudson-valley/hv-constants'

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Saad Tai | Hudson Valley & Upstate NY Real Estate',
  description:
    'Talk with Saad Tai, licensed real estate salesperson with Real Broker NY LLC, about buying or selling in the Hudson Valley or investing in upstate New York.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <main style={{ background: hvColors.paper, color: hvColors.ink }}>
      <SchemaRenderer
        schemas={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            url: `${BASE_URL}/contact`,
            name: 'Contact Saad Tai',
            mainEntity: { '@id': `${BASE_URL}/#person` },
          },
          getBreadcrumbSchema([
            { name: 'Home', url: BASE_URL },
            { name: 'Contact', url: `${BASE_URL}/contact` },
          ]),
        ]}
      />
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:pt-32">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="font-serif text-4xl md:text-6xl">Let&apos;s talk about your move</h1>
        <p className="mt-4 max-w-2xl text-lg" style={{ color: hvColors.inkSoft }}>
          Call or text{' '}
          <a href={HV.phoneHref} className="underline" style={{ color: hvColors.moss }}>{HV.phone}</a>, or send a note below and
          I&apos;ll get back to you personally.
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div id="contact-form">
            <H2>Buying or selling a home</H2>
            <p className="mb-6 mt-3" style={{ color: hvColors.inkSoft }}>
              For Hudson Valley buyers, sellers and people moving from the city. I&apos;ll reach out to set up a consultation.
            </p>
            <HvGuideForm variant="consultation" id="contact-consultation-form" />
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-6 md:p-8" style={{ borderColor: hvColors.line }}>
              <H2>Investing</H2>
              <p className="mt-3" style={{ color: hvColors.inkSoft }}>
                Buying, selling or holding small multifamily in the Capital Region or the Hudson Valley.
              </p>
              <ul className="mt-4 space-y-2">
                <li><Link href="/vip-investor-list" className="underline" style={{ color: hvColors.moss }}>Join the investor list</Link></li>
                <li><Link href="/investing" className="underline" style={{ color: hvColors.moss }}>Investor guides</Link></li>
                <li><Link href="/calculator" className="underline" style={{ color: hvColors.moss }}>Deal calculator</Link></li>
              </ul>
            </div>
            <div className="rounded-xl border bg-white p-6 md:p-8" style={{ borderColor: hvColors.line }}>
              <p className="font-serif text-xl">Selling?</p>
              <p className="mt-2" style={{ color: hvColors.inkSoft }}>
                See <Link href="/selling" className="underline" style={{ color: hvColors.moss }}>how I sell homes</Link>, or use the form
                and mention the address.
              </p>
            </div>
            <p className="text-sm" style={{ color: hvColors.inkSoft }}>
              {HV.agent}, {HV.title}, {HV.brokerage} ·{' '}
              <a href={HV.instagramUrl} className="underline" target="_blank" rel="noopener noreferrer">Instagram</a>
            </p>
          </div>
        </div>
      </section>
      <footer className="mx-auto max-w-6xl px-5 pb-14">
        <BrokerageDisclosure />
      </footer>
    </main>
  )
}
