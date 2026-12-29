import Image from 'next/image'
import Link from 'next/link'
import { HV, hvColors } from './hv-constants'

/**
 * Homepage entry: two pathways. Residential is the primary (larger) path;
 * investing stays one click away. Server-rendered, so crawlers see both.
 */
export function HomePathways() {
  return (
    <section style={{ background: hvColors.paper, color: hvColors.ink }} className="pb-14 pt-24 md:pt-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: hvColors.clay }}>
          {HV.agent} · {HV.title} · {HV.brokerage}
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.08] md:text-6xl">
          New York real estate, for the life you&apos;re moving toward
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: hvColors.inkSoft }}>
          I help people move from the city to the Hudson Valley, buy weekend homes, and invest in upstate New York rental property.
          Choose where you&apos;d like to start.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-[3fr_2fr]">
          <Link
            href="/hudson-valley"
            className="group relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-2xl p-7 text-white md:min-h-[520px] md:p-10"
          >
            <Image
              src="/images/hudson-valley/rhinebeck-ferncliff.webp"
              alt="The Catskill Mountains and the Hudson River seen from Ferncliff Forest near Rhinebeck"
              fill
              priority
              sizes="(min-width:1024px) 60vw, 100vw"
              className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">Homes &amp; relocation</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight md:text-5xl">Find Your Home in the Hudson Valley</h2>
            <p className="mt-3 max-w-xl text-white/90">
              For people relocating, buying a primary residence or a weekend home, or exploring life outside NYC.
            </p>
            <span className="mt-6 inline-flex w-fit rounded-md px-6 py-3 font-medium" style={{ background: hvColors.paper, color: hvColors.ink }}>
              Explore the Hudson Valley →
            </span>
          </Link>

          <Link
            href="/investing"
            className="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl p-7 text-white md:p-9"
          >
            <Image
              src="/153 2nd St.webp"
              alt="A multifamily property in upstate New York"
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">Investors</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">Invest in Upstate New York Real Estate</h2>
            <p className="mt-3 text-white/90">
              Multifamily in the Capital Region and the Hudson Valley, rental income and investment opportunities.
            </p>
            <span className="mt-6 inline-flex w-fit rounded-md bg-white/15 px-6 py-3 font-medium ring-1 ring-white/60 backdrop-blur">
              Explore Investment Opportunities →
            </span>
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" style={{ color: hvColors.inkSoft }}>
          <li><Link href={HV.guideHref} className="underline" style={{ color: hvColors.moss }}>Free Hudson Valley relocation guide</Link></li>
          <li><Link href="/capital-region" className="underline" style={{ color: hvColors.moss }}>Albany, Schenectady &amp; Troy</Link></li>
          <li><Link href="/selling" className="underline" style={{ color: hvColors.moss }}>Selling a home</Link></li>
          <li><Link href="/contact" className="underline" style={{ color: hvColors.moss }}>Contact</Link></li>
          <li>Call or text <a href={HV.phoneHref} className="underline">{HV.phone}</a></li>
        </ul>
      </div>
    </section>
  )
}
