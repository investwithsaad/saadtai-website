'use client'

import { useState, useEffect } from 'react'
import {
  Section,
  Container,
  Button,
  Card,
  FadeIn,
  StaggerContainer,
  Heading,
  Text
} from '@/components/ui'
import { HeroSection } from '@/components/HeroSection'
import { COLORS } from '@/lib/colors'
import { multifamilyInvestorFAQs } from '@/data/faq-data'
import { FAQSectionWithSchema } from '@/components/faq/FAQSection'
import Link from 'next/link'
import { LeadFormModal } from '@/components/LeadFormModal'
import { EventBanner } from '@/components/EventBanner'
import { MortgageCalculator } from '@/components/MortgageCalculator'
import { AffordabilityCalculator } from '@/components/AffordabilityCalculator'
import { trackEvent, trackMetaPageView } from '@/lib/tracking'
import { useScrollTracking } from '@/hooks/useScrollTracking'
import { StatsSection } from '@/components/StatsSection'
import { SectionHeader } from '@/components/SectionHeader'

// Filter for buying-related FAQs
const buyingFAQs = multifamilyInvestorFAQs.filter(faq =>
  faq.id.includes('cap-rate') ||
  faq.id.includes('pencils') ||
  faq.id.includes('closing-costs') ||
  faq.id.includes('offmarket') ||
  faq.id.includes('multifamily-closing') ||
  faq.id.includes('financing-programs')
)

interface BuyingContentProps {
  hero?: {
    headline?: string
    description?: string
    ctaText?: string
  }
}

export function BuyingContent({ hero }: BuyingContentProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    trackMetaPageView('buying_page')
  }, [])
  const [activeCalculator, setActiveCalculator] = useState<'affordability' | 'mortgage'>('affordability')


  // Scroll tracking refs
  const heroRef = useScrollTracking({ sectionName: 'buyer_hero' })
  const problemRef = useScrollTracking({ sectionName: 'buyer_problem' })
  const proofRef = useScrollTracking({ sectionName: 'buyer_proof' })
  const processRef = useScrollTracking({ sectionName: 'buyer_process' })
  const toolsRef = useScrollTracking({ sectionName: 'buyer_tools' })
  const faqRef = useScrollTracking({ sectionName: 'buyer_faq' })

  return (
    <>
      <EventBanner />
      {/* Hero Section */}
      <HeroSection
        ref={heroRef}
        headline={hero?.headline || ''}
        description={hero?.description || ''}
        ctaText={hero?.ctaText || 'Find Your Next Deal'}
        backgroundImage="/home buyer.webp"
        onCtaClick={() => {
          trackEvent('cta_clicked', { location: 'buyer_hero', label: hero?.ctaText || 'Find Your Next Deal' })
          setIsModalOpen(true)
        }}
      />

      {/* The Problem Section */}
      <Section background='dark' className='!pt-0'>
        <Container>
          <div ref={problemRef} className="max-w-3xl mx-auto">
            <SectionHeader
              title={"How Do You Find the Right\nMultifamily Property?"}
              subtitle={"Sourcing, analyzing, financing, closing;\nIt's a lot to do alone."}
              titleColor="white"
              subtitleColor="white"
              centered
              className="mb-12"
            />

            <FadeIn delay={0.2}>
              <Card color="dark">
                <Text color='white' className="mb-6">
                  Most investors juggle:
                </Text>
                <ul className="space-y-3 text-white">
                  <li className="flex items-start gap-3">
                    <span className="text-brand-secondary font-bold">•</span>
                    <span>Sourcing properties that actually fit their criteria</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-secondary font-bold">•</span>
                    <span>Running numbers and due diligence on multiple deals</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-secondary font-bold">•</span>
                    <span>Finding lenders who understand small multifamily</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-secondary font-bold">•</span>
                    <span>Managing inspections, appraisals, and closing logistics on every deal</span>
                  </li>
                </ul>
              </Card>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* Credibility Stats Section */}
      <Section background='white'>
        <Container>
          <StatsSection 
            stats={[
              { value: '13', label: 'Days on Market Average', color: COLORS.dark },
              { value: '97%', label: 'Sell at or Above Asking Price', color: '#15803d' }
            ]}
          />
        </Container>
      </Section>

      {/* Real-World Expertise Section */}
      <Section background='background'>
        <Container>
          <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto items-center">
            <FadeIn>
              <div>
                <Heading size="h2" className="mb-6">
                  How Do You Build a Portfolio<br />Without Guessing?
                </Heading>
                <Text className="text-lg text-slate-600 mb-6">
                  Smart investors aren't waiting for the "right" market—they're making disciplined decisions with data, underwriting, and clear criteria.
                </Text>
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  Want to know what separates investors who scale from those who get stuck? It's decision clarity. Join our Capital Region Investment Group to connect with other portfolio-focused investors, discuss real opportunities, and execute with confidence.
                </p>
                <Button
                  variant="default"
                  onClick={() => {
                    trackEvent('cta_clicked', { location: 'buyer_expertise', label: 'Get Decision Clarity' })
                    setIsModalOpen(true)
                  }}
                >
                  Get Decision Clarity →
                </Button>
              </div>
            </FadeIn>

            {/* <FadeIn delay={0.2}>
              <div className="w-full md:w-auto md:ml-auto" style={{ width: '267px' }}>
                <iframe
                    src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F665808239899279%2F&show_text=false&width=267&t=0"
                    width="267"
                    height="476"
                    style={{border: 'none', overflow: 'hidden'}}
                    scrolling="no"
                    frameBorder="0"
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>
            </FadeIn> */}
          </div>
        </Container>
      </Section>

      {/* Proof Section */}
      <Section background='white'>
        <Container>
          <div ref={proofRef}>
            <SectionHeader
              title="What Are the 3 Biggest Multifamily Investor Mistakes?"
              subtitle="Most investors stumble on the same three pitfalls. Here's how I help you avoid them and protect your capital."
              centered
              className="max-w-3xl mx-auto mb-16"
            />

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card
                className="!overflow-hidden !shadow-none !rounded-none !bg-white !p-0 hover:!translate-y-0"
                style={{ borderColor: COLORS.dark, borderWidth: '2px' }}
              >
                <div className="p-6">
                  <Heading size="h4" className="mb-3">Don't Overpay for Fantasy Rents</Heading>
                  <p className="text-slate-600 mb-4">
                    Off-market deals with verified rent rolls, not wishful thinking.
                  </p>
                  <p className="text-slate-600 text-sm">
                    <strong>Conservative underwriting</strong> so you know what actually pencils and don't overpay.
                  </p>
                </div>
              </Card>

              <Card
                className="!overflow-hidden !shadow-none !rounded-none !bg-white !p-0 hover:!translate-y-0"
                style={{ borderColor: COLORS.dark, borderWidth: '2px' }}
              >
                <div className="p-6">
                  <Heading size="h4" className="mb-3">Buy at the Right Price</Heading>
                  <p className="text-slate-600 mb-4">
                    Cap rate analysis and comparable pricing so you know what's fair and what's overvalued.
                  </p>
                  <p className="text-slate-600 text-sm">
                    <strong>Data-driven pricing</strong> based on verified comps and real underwriting, not market hype.
                  </p>
                </div>
              </Card>

              <Card
                className="!overflow-hidden !shadow-none !rounded-none !bg-white !p-0 hover:!translate-y-0"
                style={{ borderColor: COLORS.dark, borderWidth: '2px' }}
              >
                <div className="p-6">
                  <Heading size="h4" className="mb-3">Don't Misallocate Capital</Heading>
                  <p className="text-slate-600 mb-4">
                    Fast lender network and transaction coordination keeps you moving quick.
                  </p>
                  <p className="text-slate-600 text-sm">
                    <strong>1031 ready</strong> so you can redeploy capital on your timeline.
                  </p>
                </div>
              </Card>
            </StaggerContainer>
          </div>
        </Container>
      </Section>

      {/* Tools Section */}
      <Section background='background'>
        <Container>
          <div ref={toolsRef}>
            <FadeIn>
              <Card className="max-w-4xl mx-auto">
                {/* Calculator Tabs */}
                <div className="flex gap-0 mb-8 border-b border-gray-300">
                  <button
                    onClick={() => setActiveCalculator('affordability')}
                    className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                      activeCalculator === 'affordability'
                        ? 'border-gray-900 text-gray-900'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Affordability Calculator
                  </button>
                  <button
                    onClick={() => setActiveCalculator('mortgage')}
                    className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                      activeCalculator === 'mortgage'
                        ? 'border-gray-900 text-gray-900'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Mortgage Calculator
                  </button>
                </div>

                {/* Calculator Content */}
                {activeCalculator === 'affordability' && <AffordabilityCalculator />}
                {activeCalculator === 'mortgage' && <MortgageCalculator />}
              </Card>
            </FadeIn>
          </div>
        </Container>
      </Section>

      {/* E-E-A-T Section */}
      <Section background='white'>
        <Container>
          <FadeIn>
            <div className="max-w-4xl mx-auto">
              <Heading size="h2" className="mb-4 text-center">
                About Saad Tai
              </Heading>
              <Text className="text-lg text-slate-600 mb-6 text-center">
                Multifamily investor and advisor serving Albany, Schenectady, Troy and the Hudson Valley. Also licensed in Florida (#SL3651394) for home buyers and sellers.
                Focused on underwriting accuracy, capital protection, and long-term portfolio strategy.
              </Text>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                <ul className="space-y-2 text-slate-700">
                  <li><strong>NY License:</strong> #10401373295</li>
                  <li><strong>FL License:</strong> #SL3651394</li>
                  <li><strong>Focus:</strong> 2-10 unit acquisitions, pricing strategy, and exit planning</li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* Related Resources */}
      <Section background='background'>
        <Container>
          <FadeIn>
            <div className="max-w-3xl mx-auto">
              <Heading size="h2" className="mb-6 text-center">
                Explore More Investment Resources
              </Heading>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link href="/investing/cap-rate-guide" className="block p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
                  <Text className="font-semibold text-slate-900">Cap Rate Guide</Text>
                  <Text className="text-sm text-slate-600">Understand cap rates and how to use them to evaluate deals.</Text>
                </Link>
                <Link href="/investing/multifamily-investment-guide" className="block p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
                  <Text className="font-semibold text-slate-900">Multifamily Investment Guide</Text>
                  <Text className="text-sm text-slate-600">Complete guide to buying and owning small multifamily properties.</Text>
                </Link>
                <Link href="/investing/albany-multifamily-investing" className="block p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
                  <Text className="font-semibold text-slate-900">Albany Market Guide</Text>
                  <Text className="text-sm text-slate-600">Cap rates, rents, and neighborhoods in Albany NY.</Text>
                </Link>
                <Link href="/investing/evaluate-multifamily-deals-capital-region" className="block p-4 bg-white border border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
                  <Text className="font-semibold text-slate-900">How to Evaluate Deals</Text>
                  <Text className="text-sm text-slate-600">Step-by-step deal analysis framework for the Capital Region.</Text>
                </Link>
              </div>
            </div>
          </FadeIn>
        </Container>
      </Section>

      {/* FAQ Section */}
      <div ref={faqRef}>
        <FAQSectionWithSchema
          title="Buyer Questions Answered"
          description="Get answers about the buying process, neighborhoods, pre-approval, down payments, and more."
          faqs={buyingFAQs}
          background="white"
          schemaName="Multifamily Buying Advisory"
        />
      </div>

      {/* Lead Form Modal */}
      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
