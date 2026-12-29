import type { TownPhoto } from './hudson-valley/towns'

/**
 * Capital Region market data. Every figure is from Redfin, viewed December 29, 2026.
 * Redfin publishes different periods for different places, so each row carries its own.
 * Re-check before relying on any single number, and refresh this file monthly.
 */
export const CR_DATA_VIEWED = 'December 29, 2026'
export const CR_LAST_REVIEWED = '2026-12-29'

export interface CrMarketRow {
  place: string
  median: number
  change: string
  period: string
  note?: string
}

export const crMarketRows: CrMarketRow[] = [
  { place: 'Albany County', median: 349000, change: 'up 5.7% from a year earlier', period: '3 months ending Nov 2026' },
  { place: 'Albany (city)', median: 293587, change: 'up 3.0%', period: '3 months ending Nov 2026', note: 'Median home sold in about 14 days' },
  { place: 'Schenectady (city)', median: 258313, change: 'about flat', period: 'Nov 2026' },
  { place: 'Troy (city)', median: 234837, change: 'down 6.1%', period: 'Oct 2026' },
  { place: 'Saratoga Springs', median: 738000, change: 'up 5.6%', period: '3 months ending Nov 2026' },
]

export const CR_SOURCE_NOTE =
  'Median sale price, all home types, from Redfin, viewed December 29, 2026. Periods differ by place, as shown. Medians are not appraisals; any one home can sell well above or below them.'

export const crPhotos: Record<'troy' | 'saratoga', TownPhoto> = {
  troy: {
    src: '/images/capital-region/troy-downtown.webp',
    alt: 'Downtown Troy Historic District, Troy, New York',
    credit: 'Ruthkeenoy',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Downtown_Troy_Historic_District.JPG',
    width: 1600,
    height: 1200,
  },
  saratoga: {
    src: '/images/capital-region/saratoga-broadway.webp',
    alt: 'Broadway in downtown Saratoga Springs, New York',
    credit: 'Daniel Case',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Broadway_in_downtown_Saratoga_Springs,_NY.jpg',
    width: 1600,
    height: 1326,
  },
}

export interface CrPlace {
  name: string
  county: string
  summary: string
  goodFor: string
  investorNote?: string
  guideHref?: string
  photo?: TownPhoto
}

export const crPlaces: CrPlace[] = [
  {
    name: 'Albany',
    county: 'Albany County',
    summary:
      'The state capital on the Hudson: government offices, hospitals and colleges, with rowhouse neighborhoods, Washington Park and a growing food and arts scene.',
    goodFor: 'Walkable city living, shorter commutes for state and hospital jobs, and the train to New York City from Albany-Rensselaer.',
    investorNote: 'Deep stock of 2–4 unit buildings; check local tenant rules before counting on rent growth.',
    guideHref: '/investing/albany-multifamily-investing',
  },
  {
    name: 'Schenectady',
    county: 'Schenectady County',
    summary:
      'A practical, changing city with the historic Stockade neighborhood, Proctors theatre downtown and some of the lowest prices in the region.',
    goodFor: 'Buyers who want more house for the money, and neighborhoods where revitalization is in progress.',
    investorNote: 'Lower entry prices often mean stronger cash flow on paper; budget carefully for older buildings.',
    guideHref: '/investing/schenectady-multifamily-investing',
  },
  {
    name: 'Troy',
    county: 'Rensselaer County',
    summary:
      'A river city with a 19th-century downtown, a year-round farmers market and a college presence, across the Hudson from Albany.',
    goodFor: 'Character homes and brownstone-style rowhouses at lower prices than Albany, with a lively downtown.',
    investorNote: 'Strong small-multifamily stock; prices have softened recently, so recent comps matter.',
    guideHref: '/investing/troy-multifamily-investing',
    photo: crPhotos.troy,
  },
  {
    name: 'Saratoga Springs',
    county: 'Saratoga County',
    summary:
      'A walkable small city known for its summer racing season, Saratoga Performing Arts Center and Congress Park, about 35 minutes north of Albany by car.',
    goodFor: 'Buyers who want a lively downtown and higher-end homes, at a much higher price point than the rest of the region.',
    photo: crPhotos.saratoga,
  },
]

/** Suburbs Saad gets asked about; no data or pages yet, so listed without numbers. */
export const crSuburbs = ['Bethlehem and Delmar', 'Colonie and Loudonville', 'Guilderland', 'Niskayuna', 'Clifton Park', 'East Greenbush']

export const crFaqs = [
  {
    question: 'How much does a home cost in the Capital Region of New York?',
    answer:
      "It depends heavily on the city. Redfin's median sale prices, viewed December 29, 2026, were about $349,000 for Albany County and $293,587 for the city of Albany (3 months ending November 2026), $258,313 for Schenectady (November 2026), $234,837 for Troy (October 2026) and $738,000 for Saratoga Springs (3 months ending November 2026).",
  },
  {
    question: 'Is Albany, Schenectady or Troy better to live in?',
    answer:
      "They suit different people. Albany has the most jobs and the train to New York City; Schenectady usually has the lowest prices; Troy has a walkable historic downtown and lower prices than Albany. Saad's advice is to spend a weekday and a weekend in each before choosing.",
  },
  {
    question: 'How long is the trip from Albany to New York City?',
    answer:
      'Amtrak from Albany-Rensselaer to Penn Station takes about two and a half hours. Driving to Midtown is usually two and a half to three hours, depending on traffic. These are typical estimates, not guarantees.',
  },
  {
    question: 'What costs catch people moving to the Capital Region by surprise?',
    answer:
      'Heating and winter energy bills, property taxes, snow removal and seasonal maintenance on older homes. Ask for a year of utility bills and the current tax bill before you make an offer.',
  },
  {
    question: 'Does Saad Tai work with investors in the Capital Region?',
    answer:
      'Yes. Saad works with buyers and sellers of 2–4 unit, small apartment and mixed-use properties in Albany, Schenectady and Troy, with deal analysis based on verified rents and expenses.',
  },
  {
    question: 'When is the best time to buy a home in the Capital Region?',
    answer:
      'Spring and summer bring the most listings and the most competition. Winter has fewer homes for sale but often less competition and easier logistics. Getting pre-approved early helps in either season.',
  },
]
