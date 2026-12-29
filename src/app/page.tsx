// import { getPage } from '@/lib/sanity.queries'
import { HomeContent } from './home-content'
import { HomePathways } from '@/components/hudson-valley/HomePathways'
import { createPageMetadata } from '@/lib/metadata-factory'

const defaultHero = {
  headline: '[Clarity] Before\nYou Commit Capital',
  description: 'Multifamily investment advisor for Albany, Schenectady, Troy NY\nand Kissimmee FL. Honest underwriting, off-market deals,\nand strategic guidance—all handled.',
  ctaText: "Let's Talk"
}

export async function generateMetadata() {
  // TODO: Re-enable Sanity when environment variables are configured
  // const page = await getPage('home')

  return createPageMetadata({
    // Previous (for rollback): 'Multifamily Investment Advisor | Albany NY & Kissimmee FL | Saad Tai'
    title: 'Saad Tai | Hudson Valley Homes & Upstate NY Investing',
    description: 'Hudson Valley homes and relocation from NYC, plus multifamily investing in Albany, Schenectady, Troy and Kingston. Saad Tai, Real Broker NY LLC.',
    path: '/',
    ogImage: undefined,
  })
}

export default async function Home() {
  // TODO: Re-enable Sanity when environment variables are configured
  // const page = await getPage('home')

  return (
    <>
      <HomePathways />
      <HomeContent hero={defaultHero} />
    </>
  )
}
