/**
 * SCHEMA MARKUP GENERATORS
 *
 * Reusable functions to generate JSON-LD schema markup for various content types.
 * These improve AI visibility and structured data understanding.
 *
 * Used for: SEO, Featured Snippets, Google Rich Results, LLM training data
 */

import { companyInfo } from '@/data/company-info'
import { BASE_URL } from '@/lib/metadata-factory'

// ============================================================================
// ORGANIZATION SCHEMA (Global - Add to Layout)
// ============================================================================

export const getOrganizationSchema = (config?: {
  aggregateRating?: {
    ratingValue: number
    reviewCount: number
  }
}) => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "RealEstateAgent"],
  "@id": `${BASE_URL}/`,
  "name": companyInfo.name,
  "alternateName": "Invest with Saad",
  "description": "I help multifamily investors think through buy, sell, and hold decisions while my team handles the execution. Off-market deals, rigorous analysis, portfolio strategy.",
  "url": `${BASE_URL}/`,
  "logo": {
    "@type": "ImageObject",
    "url": `${BASE_URL}/logo.png`,
    "width": 603,
    "height": 607
  },
  "telephone": companyInfo.contact.phone,
  "email": companyInfo.contact.email,
  "address": {
    "@type": "PostalAddress",
    "addressLocality": companyInfo.contact.address.city,
    "addressRegion": companyInfo.contact.address.state,
    "addressCountry": companyInfo.contact.address.country
  },
  "areaServed": [
    "New York",
    "Albany",
    "Schenectady",
    "Troy",
    "Hudson Valley"
  ],
  "founder": {
    "@type": "Person",
    "name": "Saad Tai",
    "jobTitle": "Multifamily Investment Advisor",
    "url": `${BASE_URL}/`,
    "description": "NY License #10401373295 | FL License #SL3651394"
  },
  "knowsAbout": [
    "Multifamily Investing",
    "Small Multifamily Properties",
    "Cap Rate Analysis",
    "Cash Flow Analysis",
    "1031 Exchange Strategy",
    "Investment Property Analysis",
    "Portfolio Strategy",
    "Real Estate Market Analysis",
    "Off-Market Deal Sourcing",
    "Investment Property Valuation"
  ],
  "sameAs": [
    "https://www.facebook.com/profile.php?id=61577367974508",
    "https://www.instagram.com/saadtherealtor/",
    "https://www.linkedin.com/in/saad-haroon-tai/"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Multifamily Investment Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Buying Guidance & Deal Analysis",
        "description": "Think through acquisition decisions with rigorous underwriting. Find off-market deals and close with confidence.",
        "url": `${BASE_URL}/buying`
      },
      {
        "@type": "Offer",
        "name": "Strategic Selling & Exit Planning",
        "description": "Plan your exit with clarity. Maximize proceeds and sell at or above asking price with professional execution.",
        "url": `${BASE_URL}/selling`
      },
      {
        "@type": "Offer",
        "name": "Investment Education & Resources",
        "description": "Learn multifamily fundamentals: cap rate analysis, deal evaluation, market strategy, and more.",
        "url": `${BASE_URL}/blog`
      }
    ]
  },
  ...(config?.aggregateRating && {
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": config.aggregateRating.ratingValue,
      "reviewCount": config.aggregateRating.reviewCount
    }
  })
})

/**
 * Site-wide identity: one Person (Saad Tai) and one RealEstateAgent business
 * covering both business lines, linked by @id so every page can reference
 * them. Only verified facts: name, license, brokerage, phone, profiles.
 * No rating is included (Google ignores self-published review markup).
 */
export const getIdentitySchemas = () => [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    "name": "Saad Tai",
    "jobTitle": "Licensed Real Estate Salesperson",
    "url": `${BASE_URL}/about`,
    "image": `${BASE_URL}/saad.png`,
    "telephone": companyInfo.contact.phone,
    "worksFor": { "@type": "RealEstateAgent", "name": "Real Broker NY LLC" },
    "hasCredential": [
      { "@type": "EducationalOccupationalCredential", "credentialCategory": "license", "name": "New York Real Estate Salesperson License", "identifier": "10401373295", "recognizedBy": { "@type": "GovernmentOrganization", "name": "New York Department of State" } },
      { "@type": "EducationalOccupationalCredential", "credentialCategory": "license", "name": "Florida Real Estate License", "identifier": "SL3651394" }
    ],
    "knowsAbout": [
      "Hudson Valley real estate",
      "Relocating from New York City to the Hudson Valley",
      "Second and weekend homes",
      "Kingston, NY",
      "Small multifamily investing",
      "Capital Region multifamily",
      "Cap rate and cash flow analysis",
      "1031 exchanges"
    ],
    "sameAs": [
      "https://www.instagram.com/saadtherealtor/",
      "https://www.facebook.com/profile.php?id=61577367974508",
      "https://www.linkedin.com/in/saad-haroon-tai/"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${BASE_URL}/#business`,
    "name": "Saad Tai, Real Broker NY LLC",
    "alternateName": ["Saad The Realtor", "Invest with Saad"],
    "url": `${BASE_URL}/`,
    "logo": `${BASE_URL}/logo.png`,
    "image": `${BASE_URL}/saad.png`,
    "telephone": companyInfo.contact.phone,
    "founder": { "@id": `${BASE_URL}/#person` },
    "employee": { "@id": `${BASE_URL}/#person` },
    "parentOrganization": { "@type": "RealEstateAgent", "name": "Real Broker NY LLC" },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Ulster County, New York" },
      { "@type": "AdministrativeArea", "name": "Dutchess County, New York" },
      { "@type": "AdministrativeArea", "name": "Putnam County, New York" },
      { "@type": "City", "name": "Kingston, New York" },
      { "@type": "City", "name": "Albany, New York" },
      { "@type": "City", "name": "Schenectady, New York" },
      { "@type": "City", "name": "Troy, New York" }
    ],
    "makesOffer": [
      { "@type": "Offer", "name": "Hudson Valley home buying and relocation", "url": `${BASE_URL}/hudson-valley` },
      { "@type": "Offer", "name": "Home selling", "url": `${BASE_URL}/selling` },
      { "@type": "Offer", "name": "Home buying and selling in Florida (Florida license #SL3651394)", "areaServed": { "@type": "State", "name": "Florida" } },
      { "@type": "Offer", "name": "Multifamily investment guidance", "url": `${BASE_URL}/investing` }
    ],
    "sameAs": [
      "https://www.instagram.com/saadtherealtor/",
      "https://www.facebook.com/profile.php?id=61577367974508"
    ]
  }
]

// ============================================================================
// ARTICLE/BLOG POST SCHEMA
// ============================================================================

export const getArticleSchema = (article: {
  headline: string
  description: string
  image?: string
  datePublished: string
  dateModified?: string
  author?: {
    name: string
    url?: string
  }
  content: string
  keywords?: string[]
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": article.headline,
  "description": article.description,
  ...(article.image && { "image": article.image }),
  "datePublished": article.datePublished,
  "dateModified": article.dateModified || article.datePublished,
  "author": {
    "@type": "Person",
    "name": article.author?.name || "Invest with Saad",
    ...(article.author?.url && { "url": article.author.url })
  },
  "publisher": {
    "@type": "Organization",
    "name": "Invest with Saad",
    "logo": {
      "@type": "ImageObject",
      "url": `${BASE_URL}/logo.png`,
      "width": 603,
      "height": 607
    }
  },
  "articleBody": article.content,
  ...(article.keywords && article.keywords.length > 0 && { "keywords": article.keywords.join(", ") })
})

// ============================================================================
// BREADCRUMB SCHEMA (Navigation Context)
// ============================================================================

export const getBreadcrumbSchema = (items: Array<{
  name: string
  url: string
}>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    // Google allows omitting "item" on the last crumb (the current page)
    ...(item.url ? { "item": item.url } : {})
  }))
})

// ============================================================================
// PERSON SCHEMA (Founder/Team)
// ============================================================================

export const getPersonSchema = (person: {
  name: string
  jobTitle: string
  description: string
  linkedinUrl?: string
  image?: string
  education?: {
    school: string
    degree: string
  }
}) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "name": person.name,
  "jobTitle": person.jobTitle,
  "description": person.description,
  ...(person.image && { "image": person.image }),
  ...(person.linkedinUrl && { "sameAs": person.linkedinUrl }),
  ...(person.education && {
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": person.education.school,
      "educationalCredentialAwarded": person.education.degree
    }
  })
})

// ============================================================================
// HOW-TO SCHEMA (Process Steps)
// ============================================================================

export const getHowToSchema = (howTo: {
  name: string
  description: string
  image?: string
  steps: Array<{
    name: string
    description: string
    image?: string
  }>
}) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": howTo.name,
  "description": howTo.description,
  ...(howTo.image && { "image": howTo.image }),
  "steps": howTo.steps.map((step, index) => ({
    "@type": "HowToStep",
    "position": index + 1,
    "name": step.name,
    "text": step.description,
    ...(step.image && { "image": step.image })
  }))
})

// ============================================================================
// REVIEW SCHEMA (For testimonials/reviews)
// ============================================================================

export const getReviewSchema = (review: {
  reviewRating: number
  reviewBody: string
  author: string
  datePublished?: string
}) => ({
  "@context": "https://schema.org",
  "@type": "Review",
  "itemReviewed": {
    "@type": "Organization",
    "name": "Invest with Saad"
  },
  "reviewRating": {
    "@type": "Rating",
    "ratingValue": review.reviewRating,
    "bestRating": 5,
    "worstRating": 1
  },
  "reviewBody": review.reviewBody,
  "author": {
    "@type": "Person",
    "name": review.author
  },
  ...(review.datePublished && { "datePublished": review.datePublished })
})

// ============================================================================
// WEBSITE SCHEMA (For sitelinks and search actions)
// ============================================================================

export const getWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  "url": `${BASE_URL}/`,
  "name": "Saad Tai Real Estate",
  "alternateName": ["Saad The Realtor", "Invest with Saad"],
  "description": "Hudson Valley homes and relocation from NYC, plus small multifamily investing in upstate New York, with Saad Tai of Real Broker NY LLC.",
  "publisher": { "@id": `${BASE_URL}/#person` }
})

// ============================================================================
// COMPARISON SCHEMA (For comparison tables)
// ============================================================================

export const getComparisonSchema = (comparison: {
  title: string
  description: string
  items: Array<{
    name: string
    pros: string[]
    cons: string[]
  }>
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": comparison.title,
  "description": comparison.description,
  "articleBody": `Comparison of: ${comparison.items.map(i => i.name).join(", ")}`
})

// ============================================================================
// HELPER: Create Full Page Schema Bundle
// ============================================================================

export const getFullPageSchemaBundle = (config: {
  organizationData: any
  pageSchemas: any[]
  breadcrumbs?: any
}) => [
  config.organizationData,
  ...(config.breadcrumbs ? [config.breadcrumbs] : []),
  ...config.pageSchemas
]

// ============================================================================
// IMPLEMENTATION HELPERS
// ============================================================================

/**
 * Convert schema object to JSON string for script tag
 * Use in: <script dangerouslySetInnerHTML={{__html: schemaToScript(schema)}} />
 */
export const schemaToScript = (schema: any): string => {
  return JSON.stringify(schema, null, 2)
}

/**
 * Create script tag component data
 */
export const createSchemaScript = (schema: any) => ({
  type: "application/ld+json",
  dangerouslySetInnerHTML: {
    __html: schemaToScript(schema)
  }
})

export default {
  getOrganizationSchema,
  getWebsiteSchema,
  getArticleSchema,
  getBreadcrumbSchema,
  getPersonSchema,
  getHowToSchema,
  getComparisonSchema,
  getFullPageSchemaBundle,
  schemaToScript,
  createSchemaScript
}
