/**
 * Hudson Valley town guides.
 *
 * Source of every number: Saad's guide "Find Your Hudson Valley Town"
 * (7 towns, prepared December 2026). Prices and days on market are Redfin,
 * by ZIP code, all home types, three months ending November 2026, viewed
 * December 22-23, 2026. Travel times are estimates without heavy traffic.
 *
 * status 'published' renders a page and enters the sitemap.
 * status 'planned' shows on the landing page as "guide in progress" with no
 * link and no page, so no thin location pages are indexed. To publish one,
 * fill every field with sourced facts, set status to 'published' and update
 * lastReviewed.
 */

export type TownStatus = 'published' | 'planned'

export type Lifestyle =
  | 'moving-from-nyc'
  | 'weekend-homes'
  | 'acreage'
  | 'mountain-views'
  | 'near-the-water'
  | 'historic'
  | 'walkable'
  | 'train'

export interface TownPhoto {
  src: string
  alt: string
  credit: string
  license: string
  licenseUrl: string
  sourceUrl: string
  width: number
  height: number
}

export interface TownFAQ {
  question: string
  answer: string
}

export interface Town {
  slug: string
  name: string
  county: 'Ulster' | 'Dutchess' | 'Putnam' | 'Orange'
  status: TownStatus
  tagline?: string
  /** One or two sentence direct answer for search and AI answer engines */
  summary?: string
  livingThere?: string
  housing?: string
  weekends?: string
  fullTime?: string
  tradeOff?: string
  startHereIf?: string
  howToTest?: string
  thingsToDo?: string[]
  outdoors?: string[]
  ownership?: string[]
  stats?: {
    medianSoldPrice: number
    medianSoldPriceNote?: string
    medianDaysOnMarket: number
    zip: string
    driveToMidtown: string
    withoutCar: string
    residents: string
  }
  schoolDistrict?: { name: string; nicheUrl: string }
  compareWith?: { slug: string; why: string }[]
  lifestyles?: Lifestyle[]
  photos?: TownPhoto[]
  faqs?: TownFAQ[]
  lastReviewed?: string
}

const CC_BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/'
const CC_BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/'
const CC_BY_SA_2 = 'https://creativecommons.org/licenses/by-sa/2.0/'
const CC_BY_4 = 'https://creativecommons.org/licenses/by/4.0/'
const CC_BY_3 = 'https://creativecommons.org/licenses/by/3.0/'
const CC_BY_2 = 'https://creativecommons.org/licenses/by/2.0/'

export const DATA_SOURCE_NOTE =
  'Median sold price and days on market: Redfin, by ZIP code, all home types, three months ending November 2026, viewed December 22–23, 2026. Drive times are estimates without heavy traffic; Friday evenings take longer. Train and bus times: MTA, Amtrak and Trailways estimates. Residents: New York Demographics, latest listed estimate.'

export const DATA_AS_OF = '2026-11-30'
export const LAST_REVIEWED = '2026-12-23'

const OWNERSHIP_COMMON = [
  'Ask for the full property tax bill: town, county, school and, where there is one, village.',
  "New York's STAR school tax savings apply only to a primary residence, so a second-home buyer's bill can be higher than the seller's.",
  'Many homes outside village centers have a private well and septic system. Ask when each was last tested, serviced or replaced.',
  'Get a plowing quote for the driveway you are actually buying, and line up someone nearby with a key before the first snow.',
  "Thinking about renting it out? Check that town's short-term rental rules for that specific property before you buy.",
]

export const towns: Town[] = [
  {
    slug: 'kingston',
    name: 'Kingston',
    county: 'Ulster',
    status: 'published',
    tagline: "New York's first capital, in three neighborhoods",
    summary:
      'Kingston is a small Ulster County city with three distinct neighborhoods (Uptown, Midtown and the Rondout waterfront), a direct bus to Port Authority and, with Poughkeepsie, the lowest median sold price of the seven towns in this guide: $425K (Redfin, three months ending November 2026).',
    livingThere:
      'Kingston feels like several places at once. Uptown has walkable streets, historic buildings, shops and cafés. Midtown has a growing creative energy. The Rondout sits on the water, with restaurants and marinas.',
    housing:
      'You get more housing variety here than in the smaller towns, from homes in the historic Uptown streets to houses near the Rondout waterfront. Because the three neighborhoods feel so different, the house and the neighborhood are really one decision.',
    weekends:
      "Groceries, hardware and dinner are all in town, so a short trip isn't spent on errands. Woodstock, Rhinebeck and the Catskills are easy day trips.",
    fullTime:
      'You get more housing variety and local services than in the smaller towns, plus a direct bus to Port Authority.',
    tradeOff:
      "It's a small city, not a village. Uptown, Midtown and the Rondout each feel different, so visit all three before you choose a house.",
    startHereIf: 'You want character, choice and errands close by, at the lowest median price in this guide.',
    howToTest:
      "Have coffee Uptown, drive through Midtown, then finish at the Rondout waterfront. You'll know which one is yours by dinner.",
    thingsToDo: [
      'Uptown cafés, shops and the historic streets around Wall Street',
      'Restaurants and marinas along the Rondout Creek',
      'Day trips to Woodstock, Rhinebeck and the Catskills',
    ],
    outdoors: ['The Rondout Creek waterfront', 'The Catskills, an easy drive west'],
    ownership: OWNERSHIP_COMMON,
    stats: {
      medianSoldPrice: 425000,
      medianDaysOnMarket: 48,
      zip: '12401',
      driveToMidtown: 'About 2h',
      withoutCar: 'Bus direct to Port Authority, from 1h 45m',
      residents: '24,260',
    },
    schoolDistrict: {
      name: 'Kingston City School District',
      nicheUrl: 'https://www.niche.com/k12/d/kingston-city-school-district-ny/',
    },
    compareWith: [
      { slug: 'poughkeepsie', why: 'The same median price, with Metro-North instead of a bus.' },
      { slug: 'beacon', why: 'Both are small cities with plenty in town, if you might live here one day.' },
    ],
    lifestyles: ['moving-from-nyc', 'historic', 'walkable', 'near-the-water'],
    photos: [
      {
        src: '/images/hudson-valley/kingston-uptown.webp',
        alt: 'Historic stone and brick buildings along Wall Street in Uptown Kingston',
        credit: 'Andre Carrotflower',
        license: 'CC BY-SA 4.0',
        licenseUrl: CC_BY_SA_4,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wall_Street,_Stockade_Historic_District,_Kingston,_New_York_-_20200907_-_03.jpg',
        width: 1600,
        height: 960,
      },
      {
        src: '/images/hudson-valley/kingston-rondout.webp',
        alt: 'The Rondout Creek waterfront in Kingston',
        credit: 'Andre Carrotflower',
        license: 'CC BY-SA 4.0',
        licenseUrl: CC_BY_SA_4,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kingston_Rondout_20191130_-_09.jpg',
        width: 1600,
        height: 1200,
      },
    ],
    faqs: [
      {
        question: 'Is Kingston a good place to move from NYC?',
        answer:
          "It's a strong first look if you want a real town with errands, restaurants and housing choice close by, at a lower price than most of the Hudson Valley towns people ask about. The median sold price was $425K for the three months ending November 2026 (Redfin, ZIP 12401). The trade-off is that it's a small city, not a quiet village, and there's no Metro-North station.",
      },
      {
        question: 'How do you get from Kingston to Manhattan?',
        answer:
          "There's a direct bus to Port Authority, from about 1 hour 45 minutes, or about a 2-hour drive to Midtown without heavy traffic. Friday evenings take longer, so time the trip you'd actually make.",
      },
      {
        question: 'How much does a house cost in Kingston, NY?',
        answer:
          'The median sold price was $425K, with a median of 48 days on market, for the three months ending November 2026 (Redfin, ZIP 12401, all home types). Half of homes sold for less, usually smaller, older or needing work; a finished, move-in-ready home can cost more.',
      },
      {
        question: 'How does Kingston compare with Poughkeepsie?',
        answer:
          'They had the same median sold price, $425K. Poughkeepsie has a direct Metro-North train to Grand Central; Kingston has a direct bus to Port Authority, plus Woodstock, Rhinebeck and the Catskills close by.',
      },
      {
        question: 'What should I know before buying in Kingston?',
        answer:
          'Visit Uptown, Midtown and the Rondout before you choose a house, because each one feels different. Then ask for the full tax bill, and if the home will be a second home, remember STAR savings only apply to a primary residence.',
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  {
    slug: 'saugerties',
    name: 'Saugerties',
    county: 'Ulster',
    status: 'published',
    tagline: 'A real village, with room to breathe around it',
    summary:
      "Saugerties is an Ulster County village surrounded by rural land, about a 2-hour drive from Midtown with no train station. Its median sold price was $475K for the three months ending November 2026 (Redfin), well below Rhinebeck or Beacon.",
    livingThere:
      'The village gives you restaurants, cafés, shops and older homes. A few minutes out, it turns rural, with larger lots, woods and more privacy.',
    housing:
      'Older homes in and near the village; larger lots, woods and more privacy a few minutes outside it.',
    weekends:
      'Quiet without feeling cut off. The Esopus Creek, the Hudson and the Catskills are close, and dinner is in the village.',
    fullTime: 'Kingston is an easy drive for bigger errands, and the median price is well below Rhinebeck or Beacon.',
    tradeOff: "You'll rely on a car. There's no Metro-North station, so the trip to the city is a drive.",
    startHereIf: "You want a village nearby, more land for the money, and you're happy to drive.",
    howToTest:
      "Walk the village first, then drive ten minutes in any direction. The gap between those two is the decision you're making here.",
    thingsToDo: ['Restaurants, cafés and shops in the village', 'The Saugerties Lighthouse on the Hudson'],
    outdoors: ['The Esopus Creek', 'The Hudson River', 'The Catskills, close by'],
    ownership: OWNERSHIP_COMMON,
    stats: {
      medianSoldPrice: 475000,
      medianDaysOnMarket: 61,
      zip: '12477',
      driveToMidtown: 'About 2h',
      withoutCar: 'Plan to drive; no train station in town',
      residents: '19,223 (whole town)',
    },
    schoolDistrict: {
      name: 'Saugerties Central School District',
      nicheUrl: 'https://www.niche.com/k12/d/saugerties-central-school-district-ny/',
    },
    compareWith: [
      { slug: 'rhinebeck', why: 'Both are real villages with open land minutes away; Rhinebeck costs more and has Amtrak nearby.' },
      { slug: 'woodstock', why: 'Both turn rural just outside the village.' },
    ],
    lifestyles: ['acreage', 'mountain-views', 'near-the-water', 'weekend-homes'],
    photos: [
      {
        src: '/images/hudson-valley/saugerties-river.webp',
        alt: 'Saugerties seen from the Hudson River, with the Catskill Mountains behind',
        credit: 'Pfoshea',
        license: 'CC BY-SA 4.0',
        licenseUrl: CC_BY_SA_4,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saugerties_from_the_river.jpg',
        width: 1600,
        height: 1143,
      },
      {
        src: '/images/hudson-valley/saugerties-lighthouse.webp',
        alt: 'The Saugerties Lighthouse at the mouth of the Esopus Creek',
        credit: 'Khürt Williams',
        license: 'CC BY-SA 4.0',
        licenseUrl: CC_BY_SA_4,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saugerties_Lighthouse,_Saugerties,_New_York_NIKON_D5100_20160729_2638.jpg',
        width: 1600,
        height: 1058,
      },
    ],
    faqs: [
      {
        question: 'Is there a train from Saugerties to NYC?',
        answer:
          "No. There's no Metro-North station in Saugerties, so plan to drive: about 2 hours to Midtown without heavy traffic. If a train matters, compare Rhinebeck (Amtrak from nearby Rhinecliff) or Poughkeepsie (Metro-North).",
      },
      {
        question: 'How much does a house cost in Saugerties, NY?',
        answer:
          'The median sold price was $475K, with a median of 61 days on market, for the three months ending November 2026 (Redfin, ZIP 12477, all home types).',
      },
      {
        question: 'Can you get more land for the money in Saugerties?',
        answer:
          'Often, yes, compared with Rhinebeck or Beacon. A few minutes outside the village it turns rural, with larger lots and woods. With land usually comes a well, a septic system and a longer driveway to plow, so budget for those.',
      },
      {
        question: 'How does Saugerties compare with Woodstock?',
        answer:
          "Both turn rural just outside the center. Saugerties had a lower median sold price ($475K vs. $680K) and a village with more everyday restaurants and shops; Woodstock is more wooded, with an arts scene, and it's one of the longer trips to the city.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  {
    slug: 'woodstock',
    name: 'Woodstock',
    county: 'Ulster',
    status: 'published',
    tagline: 'Creative, wooded and a little less conventional',
    summary:
      'Woodstock is a compact, arts-focused Ulster County town that turns rural quickly, about 2 hours 15 minutes from Midtown by car. Its median sold price was $680K for the three months ending November 2026 (Redfin, small sample of 15 sales).',
    livingThere:
      'The center is compact and full of personality, with cafés, galleries and shops around Tinker Street. Outside it, the land gets rural fast.',
    housing: 'Older cottages and cabins through to contemporary houses in the woods.',
    weekends: 'You get woods, mountains and somewhere to go for dinner. Ask about winter access before you fall for a long driveway.',
    fullTime: 'Plan on driving to Kingston for bigger errands. Try an ordinary week here in winter before you commit.',
    tradeOff:
      "It's one of the longer trips in this guide, and the median price sits well above Kingston and Saugerties next door.",
    startHereIf: 'Privacy, woods and an arts scene matter more to you than a quick trip to the city.',
    howToTest:
      "Spend the afternoon on Tinker Street, then drive the back roads after dark. If the quiet feels good and not lonely, that's your answer.",
    thingsToDo: ['Cafés, galleries and shops around Tinker Street'],
    outdoors: ['Woods and mountains on every side of town'],
    ownership: [
      'Ask how the road and driveway are maintained in winter before you make an offer.',
      ...OWNERSHIP_COMMON,
    ],
    stats: {
      medianSoldPrice: 680000,
      medianSoldPriceNote: 'Small sample (15 sales), so the median can swing',
      medianDaysOnMarket: 78,
      zip: '12498',
      driveToMidtown: 'About 2h 15m',
      withoutCar: 'Bus to Port Authority, 2h 40m or more',
      residents: '6,258',
    },
    schoolDistrict: {
      name: 'Onteora Central School District',
      nicheUrl: 'https://www.niche.com/k12/d/onteora-central-school-district-ny/',
    },
    compareWith: [{ slug: 'saugerties', why: 'Both turn rural just outside the village; Saugerties costs less.' }],
    lifestyles: ['acreage', 'mountain-views', 'weekend-homes'],
    photos: [
      {
        src: '/images/hudson-valley/woodstock-center.webp',
        alt: 'Shops in the center of Woodstock, New York',
        credit: 'ajay_suresh',
        license: 'CC BY 2.0',
        licenseUrl: CC_BY_2,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Woodstock,_New_York_(51172414535).jpg',
        width: 1600,
        height: 900,
      },
    ],
    faqs: [
      {
        question: 'How far is Woodstock, NY from New York City?',
        answer:
          "About 2 hours 15 minutes by car to Midtown without heavy traffic, or 2 hours 40 minutes or more by bus to Port Authority. It's one of the longer trips of the towns people usually compare.",
      },
      {
        question: 'How much does a house cost in Woodstock, NY?',
        answer:
          'The median sold price was $680K, with a median of 78 days on market, for the three months ending November 2026 (Redfin, ZIP 12498). That is a small sample of 15 sales, so the median can swing from month to month.',
      },
      {
        question: 'What should I check before buying a house in the woods near Woodstock?',
        answer:
          'Winter access first: who maintains the road and how the driveway gets plowed. Then the well and septic, heating costs, and what happens in a long power outage.',
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  {
    slug: 'rhinebeck',
    name: 'Rhinebeck',
    county: 'Dutchess',
    status: 'published',
    tagline: 'A polished village with farmland at the edges',
    summary:
      'Rhinebeck is a walkable, historic Dutchess County village with Amtrak service from nearby Rhinecliff (about 1 hour 45 minutes to Penn Station). It had the highest median sold price of the seven towns in this guide: $739K for the three months ending November 2026 (Redfin).',
    livingThere:
      'You can walk to cafés, restaurants and shops, and the architecture gives the village an established, traditional feel. Beyond the center you will find country roads, farmland and larger properties.',
    housing: 'Established, traditional architecture in the village; larger properties along the country roads beyond it.',
    weekends:
      "Amtrak to Rhinecliff lets you skip the Friday drive, and guests can too. You'll still want a car for the last few miles.",
    fullTime: 'Kingston and Red Hook are close for errands. Buy in the village and you can walk to dinner.',
    tradeOff: 'It has the highest median price of the seven, and fewer everyday conveniences than a small city like Kingston.',
    startHereIf: 'You want a walkable, historic village with country around it, and the budget stretches.',
    howToTest:
      "Come up by Amtrak to Rhinecliff. You'll test the train and the village in one day, and see how you'd handle the last few miles.",
    thingsToDo: ['Cafés, restaurants and shops in the village', 'The Beekman Arms, a historic inn in the village center'],
    outdoors: ['Country roads and farmland', 'The Ferncliff Forest fire tower, with views to the Catskills'],
    ownership: OWNERSHIP_COMMON,
    stats: {
      medianSoldPrice: 739000,
      medianDaysOnMarket: 47,
      zip: '12572',
      driveToMidtown: 'About 2h 10m',
      withoutCar: 'Amtrak, Rhinecliff to Penn Station, about 1h 45m',
      residents: '7,610 (whole town)',
    },
    schoolDistrict: {
      name: 'Rhinebeck Central School District',
      nicheUrl: 'https://www.niche.com/k12/d/rhinebeck-central-school-district-ny/',
    },
    compareWith: [
      { slug: 'saugerties', why: 'A real village with open land minutes away, at a lower median price.' },
      { slug: 'kingston', why: 'More everyday conveniences and housing choice, for less.' },
    ],
    lifestyles: ['historic', 'walkable', 'train', 'acreage'],
    photos: [
      {
        src: '/images/hudson-valley/rhinebeck-beekman.webp',
        alt: 'The Beekman Arms inn in the center of Rhinebeck',
        credit: 'Adam Jones',
        license: 'CC BY-SA 2.0',
        licenseUrl: CC_BY_SA_2,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Beekman_Arms_Inn_-_Oldest_Inn_in_the_United_States_(1766)_-_Rhinebeck_-_New_York_-_USA_(6964023762).jpg',
        width: 1600,
        height: 1200,
      },
      {
        src: '/images/hudson-valley/rhinebeck-ferncliff.webp',
        alt: 'View of the Catskill escarpment and the Kingston-Rhinecliff Bridge from the Ferncliff Forest fire tower',
        credit: 'Daniel Case',
        license: 'CC BY-SA 3.0',
        licenseUrl: CC_BY_SA_3,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Catskill_Escarpment_and_Kingston-Rhinecliff_Bridge_from_Ferncliff_Forest_firetower.jpg',
        width: 1600,
        height: 863,
      },
    ],
    faqs: [
      {
        question: 'Can you take the train from NYC to Rhinebeck?',
        answer:
          "Yes. Amtrak runs from Penn Station to Rhinecliff, next to Rhinebeck, in about 1 hour 45 minutes. You'll still want a car, or a ride, for the last few miles.",
      },
      {
        question: 'How much does a house cost in Rhinebeck, NY?',
        answer:
          'The median sold price was $739K, with a median of 47 days on market, for the three months ending November 2026 (Redfin, ZIP 12572), the highest of the seven towns in this guide.',
      },
      {
        question: 'Is Rhinebeck or Kingston better for a weekend home?',
        answer:
          'It depends on what you want the weekend to be. Rhinebeck is a polished, walkable village with Amtrak nearby; Kingston costs less and has more everyday conveniences and housing choice. Many buyers look at both.',
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  {
    slug: 'poughkeepsie',
    name: 'Poughkeepsie',
    county: 'Dutchess',
    status: 'published',
    tagline: 'A river city at the end of the train line',
    summary:
      'Poughkeepsie is the largest place in this guide, a Dutchess County river city at the end of the Metro-North Hudson Line (about 1 hour 55 minutes to Grand Central). Its median sold price was $425K for the three months ending November 2026 (Redfin), tied with Kingston for the lowest of the seven towns.',
    livingThere:
      'This is the biggest place in the guide, with a downtown along Main Street and a Little Italy beside the Walkway Over the Hudson, a 1.28-mile footbridge over the river.',
    housing: 'As the largest place in the guide, it has city neighborhoods near the station and downtown. Confirm the school district for any specific address, since some Poughkeepsie addresses fall in other districts.',
    weekends:
      "Metro-North ends here, so you can come up without a car. Upper Landing Park, on the river, is a few minutes' walk from the station.",
    fullTime: 'You get a direct train to Grand Central, with a median price well below Beacon or Cold Spring.',
    tradeOff:
      "It's a busy city, not a village, and the train ride is longer than from Beacon or Cold Spring. Try the whole trip before you count on it.",
    startHereIf: "You want a train to the city for less, and a longer ride doesn't bother you.",
    howToTest:
      "Ride Metro-North to the last stop. Walk the Walkway, have dinner in town, then take the train home. You'll know if the ride works for you.",
    thingsToDo: ['Main Street downtown', 'Little Italy, beside the Walkway', 'Upper Landing Park on the river'],
    outdoors: ['The Walkway Over the Hudson, a 1.28-mile footbridge', 'The Hudson riverfront'],
    ownership: [
      'Some Poughkeepsie addresses are in school districts other than the Poughkeepsie City School District, so confirm the district for any specific address.',
      ...OWNERSHIP_COMMON,
    ],
    stats: {
      medianSoldPrice: 425000,
      medianDaysOnMarket: 50,
      zip: '12601',
      driveToMidtown: 'About 1h 50m',
      withoutCar: 'Metro-North to Grand Central, about 1h 55m',
      residents: '32,622 (city only)',
    },
    schoolDistrict: {
      name: 'Poughkeepsie City School District (some addresses are in other districts)',
      nicheUrl: 'https://www.niche.com/k12/d/poughkeepsie-city-school-district-ny/',
    },
    compareWith: [
      { slug: 'beacon', why: 'Both have Metro-North; Beacon is closer, Poughkeepsie costs less.' },
      { slug: 'kingston', why: 'The same median price, with a bus instead of a train.' },
    ],
    lifestyles: ['train', 'near-the-water', 'moving-from-nyc'],
    photos: [
      {
        src: '/images/hudson-valley/poughkeepsie-walkway.webp',
        alt: 'The Poughkeepsie riverbank and the Walkway Over the Hudson',
        credit: 'Adam Jones',
        license: 'CC BY-SA 2.0',
        licenseUrl: CC_BY_SA_2,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:View_over_Riverbank_with_Walkway_over_the_Hudson_-_Poughkeepsie_-_New_York_-_USA_(7078586729).jpg',
        width: 1600,
        height: 1200,
      },
      {
        src: '/images/hudson-valley/poughkeepsie-city.webp',
        alt: 'The City of Poughkeepsie seen from the Walkway Over the Hudson',
        credit: 'Christian Herman',
        license: 'CC BY-SA 3.0',
        licenseUrl: CC_BY_SA_3,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:City_of_Poughkeepsie_from_Walkway.jpg',
        width: 1600,
        height: 1067,
      },
    ],
    faqs: [
      {
        question: 'How long is the train from Poughkeepsie to Grand Central?',
        answer:
          'About 1 hour 55 minutes on Metro-North, which ends at Poughkeepsie. That is longer than from Beacon (about 1h 40m) or Cold Spring (about 1h 30m), so try the whole trip before you count on it.',
      },
      {
        question: 'How much does a house cost in Poughkeepsie, NY?',
        answer:
          'The median sold price was $425K, with a median of 50 days on market, for the three months ending November 2026 (Redfin, ZIP 12601, all home types). ZIP codes can reach past city lines.',
      },
      {
        question: 'Poughkeepsie or Beacon: which is better for commuting to NYC?',
        answer:
          'Both have a direct Metro-North train. Beacon is closer (about 1h 40m to Grand Central) and its median was $610K; Poughkeepsie is farther (about 1h 55m) and its median was $425K. The trade is time for money.',
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  {
    slug: 'beacon',
    name: 'Beacon',
    county: 'Dutchess',
    status: 'published',
    tagline: 'A lively Main Street with a train to Grand Central',
    summary:
      'Beacon is a small Dutchess County city with a lively Main Street, Dia Beacon and Metro-North service to Grand Central in about 1 hour 40 minutes. Its median sold price was $610K for the three months ending November 2026 (Redfin).',
    livingThere:
      'Main Street is lined with cafés, restaurants, galleries and shops, and Dia Beacon anchors a strong arts scene. Mount Beacon, nearby trails and the riverfront cover the outdoors.',
    housing: 'Homes near Main Street, where weekends can work without a car, and homes farther out, where you will want one.',
    weekends: 'Near Main Street, this can work without a car. Metro-North runs to Grand Central, so friends can come up for the day.',
    fullTime: "If you'll still commute some days, time the whole trip from door to door, not just the train ride.",
    tradeOff: "You're paying for the train and the Main Street. If land and privacy top your list, look farther north.",
    startHereIf: 'You want restaurants, art, trails and a train, all in one place.',
    howToTest:
      "Take Metro-North up and don't rent a car. Walk Main Street end to end. You'll find out fast how much you'd lean on a car here.",
    thingsToDo: ['Main Street cafés, restaurants, galleries and shops', 'Dia Beacon'],
    outdoors: ['Mount Beacon', 'Nearby trails', 'The riverfront'],
    ownership: OWNERSHIP_COMMON,
    stats: {
      medianSoldPrice: 610000,
      medianDaysOnMarket: 43,
      zip: '12508',
      driveToMidtown: 'About 1h 25m',
      withoutCar: 'Metro-North to Grand Central, about 1h 40m',
      residents: '15,356',
    },
    schoolDistrict: {
      name: 'Beacon City School District',
      nicheUrl: 'https://www.niche.com/k12/d/beacon-city-school-district-ny/',
    },
    compareWith: [
      { slug: 'poughkeepsie', why: 'Also on Metro-North, farther out and for less.' },
      { slug: 'cold-spring', why: 'The two shortest drives to Midtown; Cold Spring is a tiny village.' },
    ],
    lifestyles: ['train', 'walkable', 'mountain-views', 'moving-from-nyc', 'weekend-homes'],
    photos: [
      {
        src: '/images/hudson-valley/beacon-main.webp',
        alt: 'Main Street in Beacon, New York',
        credit: 'ajay_suresh',
        license: 'CC BY 4.0',
        licenseUrl: CC_BY_4,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Beacon,_NY_(55194236052).jpg',
        width: 1600,
        height: 1067,
      },
      {
        src: '/images/hudson-valley/beacon-mount.webp',
        alt: 'View of the Hudson Highlands from Mount Beacon',
        credit: 'Copperhead7',
        license: 'CC BY 3.0',
        licenseUrl: CC_BY_3,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hudson_Highlands-_Mt._Beacon_-_panoramio.jpg',
        width: 1600,
        height: 1200,
      },
    ],
    faqs: [
      {
        question: 'Can you live in Beacon without a car?',
        answer:
          'Near Main Street, many people can, especially on weekends: Metro-North runs to Grand Central in about 1 hour 40 minutes, and Main Street has the restaurants and shops. Farther from Main Street, plan on a car.',
      },
      {
        question: 'How much does a house cost in Beacon, NY?',
        answer:
          'The median sold price was $610K, with a median of 43 days on market, for the three months ending November 2026 (Redfin, ZIP 12508, all home types).',
      },
      {
        question: 'How does Beacon compare with Cold Spring?',
        answer:
          "They're the two shortest trips to Midtown. Beacon (median $610K) is a small city with a longer Main Street and more restaurants; Cold Spring (median $700K, small sample) is a tiny village where few homes come up.",
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  {
    slug: 'cold-spring',
    name: 'Cold Spring',
    county: 'Putnam',
    status: 'published',
    tagline: 'River, mountains and a very walkable village',
    summary:
      'Cold Spring is a small, walkable Putnam County village on the Hudson, the shortest trip to Midtown of the seven towns in this guide (Metro-North to Grand Central in about 1 hour 30 minutes). Its median sold price was $700K for the three months ending November 2026 (Redfin, small sample of 14 sales).',
    livingThere:
      'Cafés, antique shops and historic buildings lead down Main Street to the waterfront, with mountains rising across the river. Hudson Highlands State Park is right outside the village.',
    housing: 'Historic village homes within walking distance of Main Street and the train. The village is tiny, so few homes come up.',
    weekends: "It's the shortest trip of the seven, which makes a Friday night arrival easier.",
    fullTime: 'Metro-North makes a part-time commute possible. Expect fewer restaurants and shops than in Beacon.',
    tradeOff: 'The village is tiny, so few homes come up. Be ready before the right one does.',
    startHereIf: 'You want the shortest trip, river views and a true small village.',
    howToTest: 'Take the train up and walk to the water.',
    thingsToDo: ['Cafés, antique shops and historic buildings along Main Street', 'The Hudson waterfront'],
    outdoors: [
      'Hudson Highlands State Park, right outside the village',
      'Breakneck Ridge is closed until about mid-2027, so check the New York State Parks page before you go',
    ],
    ownership: OWNERSHIP_COMMON,
    stats: {
      medianSoldPrice: 700000,
      medianSoldPriceNote: 'Small sample (14 sales), so the median can swing',
      medianDaysOnMarket: 34,
      zip: '10516',
      driveToMidtown: 'About 1h 15m',
      withoutCar: 'Metro-North to Grand Central, about 1h 30m',
      residents: '1,900 (village only)',
    },
    schoolDistrict: {
      name: 'Haldane Central School District',
      nicheUrl: 'https://www.niche.com/k12/d/haldane-central-school-district-ny/',
    },
    compareWith: [{ slug: 'beacon', why: 'The other short trip to Midtown, with more restaurants and more homes for sale.' }],
    lifestyles: ['train', 'walkable', 'historic', 'near-the-water', 'mountain-views', 'weekend-homes'],
    photos: [
      {
        src: '/images/hudson-valley/coldspring-river.webp',
        alt: 'The Hudson River at Cold Spring, with the Hudson Highlands across the water',
        credit: 'minka6',
        license: 'CC BY 2.0',
        licenseUrl: CC_BY_2,
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cold_Spring_-_Flickr_-_minka6.jpg',
        width: 1600,
        height: 1064,
      },
    ],
    faqs: [
      {
        question: 'How long does it take to get from Cold Spring to NYC?',
        answer:
          'About 1 hour 30 minutes on Metro-North to Grand Central, or about 1 hour 15 minutes by car to Midtown without heavy traffic. It is the shortest trip of the seven towns in this guide.',
      },
      {
        question: 'How much does a house cost in Cold Spring, NY?',
        answer:
          'The median sold price was $700K, with a median of 34 days on market, for the three months ending November 2026 (Redfin, ZIP 10516). That is a small sample of 14 sales, so the median can swing.',
      },
      {
        question: 'Why are there so few homes for sale in Cold Spring?',
        answer:
          'The village itself is tiny, about 1,900 residents, so only a few homes come up at a time. Get pre-approved and know your must-haves before the right one does.',
      },
    ],
    lastReviewed: LAST_REVIEWED,
  },
  // Planned: shown as "guide in progress", no page until every field is sourced
  { slug: 'port-ewen', name: 'Port Ewen', county: 'Ulster', status: 'planned' },
  { slug: 'esopus', name: 'Esopus', county: 'Ulster', status: 'planned' },
  { slug: 'hurley', name: 'Hurley', county: 'Ulster', status: 'planned' },
  { slug: 'new-paltz', name: 'New Paltz', county: 'Ulster', status: 'planned' },
  { slug: 'stone-ridge', name: 'Stone Ridge', county: 'Ulster', status: 'planned' },
  { slug: 'high-falls', name: 'High Falls', county: 'Ulster', status: 'planned' },
  { slug: 'accord', name: 'Accord', county: 'Ulster', status: 'planned' },
  { slug: 'red-hook', name: 'Red Hook', county: 'Dutchess', status: 'planned' },
  { slug: 'newburgh', name: 'Newburgh', county: 'Orange', status: 'planned' },
]

export const publishedTowns = towns.filter((t) => t.status === 'published')
export const plannedTowns = towns.filter((t) => t.status === 'planned')
export const getTown = (slug: string) => publishedTowns.find((t) => t.slug === slug)

export const lifestyleInfo: Record<Lifestyle, { title: string; blurb: string }> = {
  'moving-from-nyc': {
    title: 'Moving from NYC',
    blurb: 'Small cities with errands, restaurants and housing choice close by.',
  },
  'weekend-homes': {
    title: 'Weekend and second homes',
    blurb: 'Shorter trips, or a village worth the drive. Start with how often you would really come.',
  },
  acreage: { title: 'Homes with land', blurb: 'Towns that turn rural a few minutes outside the center.' },
  'mountain-views': { title: 'Mountain views', blurb: 'The Catskills, Mount Beacon and the Hudson Highlands.' },
  'near-the-water': { title: 'Near the water', blurb: 'River towns, creeks and waterfront neighborhoods.' },
  historic: { title: 'Historic homes', blurb: 'Old streets, old houses and established villages.' },
  walkable: { title: 'Walkable towns', blurb: 'Places where you can walk to coffee and dinner.' },
  train: { title: 'Near a train', blurb: 'Metro-North or Amtrak, so the city is a ride, not a drive.' },
}

export const formatPrice = (n: number) => `$${Math.round(n / 1000)}K`
