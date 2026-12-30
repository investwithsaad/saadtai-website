import type { NextConfig } from "next";
import withBundleAnalyzer from '@next/bundle-analyzer'

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
  // Modern output for better performance
  output: 'standalone',

  // Blog posts and guides are read from disk at request time; make sure they ship with the server bundle
  outputFileTracingIncludes: {
    '/**': ['./posts/**/*', './guides/**/*'],
  },

  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', 'recharts'],
  },

  turbopack: {},
  
  // Optimize images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 90],
    minimumCacheTTL: 31536000, // 1 year
  },
  
  // Enable compression
  compress: true,
  
  // Production optimizations
  productionBrowserSourceMaps: false,
  
  // Reduce initial JavaScript payload
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.optimization.minimize = true
    }
    return config
  },
  
  // Configure headers for caching and security
  async headers() {
    return [
      // Security headers for all routes
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups'
          },
          
        ],
      },
      // The guide PDF is for people who asked for it: keep it out of search results
      {
        source: '/guides/:file*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      // Static asset caching
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Old Hudson Valley guide link sent in Instagram DMs (Sep-Oct 2026).
      // Now goes to the on-site guide page, where the guide PDF is given after
      // the visitor's name and email are accepted. Query strings (utm_*) carry over.
      // Florida investing content removed Dec 2026 (Saad now invests and advises in NY only)
      {
        source: "/investing/jacksonville-multifamily-investing",
        destination: "/investing/best-multifamily-markets-2026",
        permanent: true,
      },
      {
        source: "/investing/kissimmee-multifamily-investment-guide",
        destination: "/investing/best-multifamily-markets-2026",
        permanent: true,
      },
      {
        source: "/blog/capital-region-vs-jacksonville-multifamily",
        destination: "/investing/best-multifamily-markets-2026",
        permanent: true,
      },
      {
        source: "/blog/epic-universe-kissimmee-real-estate-impact",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog/kissimmee-long-term-vs-short-term-rental",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/hv-guide",
        destination: "/hudson-valley/relocation-guide",
        // Temporary until the live site is verified; switch to permanent after launch
        permanent: false,
      },
      // Short URL from the site architecture; /selling stays canonical (indexed)
      {
        source: "/sell",
        destination: "/selling",
        permanent: true,
      },
      // WordPress legacy redirects
      {
        source: "/frequently-asked-questions-faq",
        destination: "/faq",
        permanent: true, // 301 redirect for SEO
      },
      {
        source: "/sample-page",
        destination: "/",
        permanent: true, // 301 redirect to home
      },
      // Old WordPress category/blog pages to new blog
      {
        source: "/category/uncategorized",
        destination: "/blog",
        permanent: true, // 301 redirect for SEO
      },
      {
        source: "/category/:category",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blogs",
        destination: "/blog",
        permanent: true, // 301 redirect for SEO
      },
      {
        source: "/home-valuation",
        destination: "/selling",
        permanent: true,
      },
      {
        source: "/home-sale-calculator",
        destination: "/selling",
        permanent: true,
      },
      // Additional WordPress pages not consolidated into main routes
      {
        source: "/just-listed",
        destination: "/listings",
        permanent: true,
      },
      {
        source: "/just-listed-2",
        destination: "/listings",
        permanent: true,
      },
      {
        source: "/get-your-free-seller-guide",
        destination: "/selling",
        permanent: true,
      },
      {
        source: "/active-listings",
        destination: "/listings",
        permanent: true,
      },
      // Point straight at the final URL, avoiding a two-hop chain through /contact-us
      {
        source: "/property-inquiry-form",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/property-inquiry/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/niskayuna-homes-for-sale",
        destination: "/listings",
        permanent: true,
      },
      {
        source: "/relocating-to-niskayuna",
        destination: "/buying",
        permanent: true,
      },
      {
        source: "/albany-multi-family-properties",
        destination: "/listings",
        permanent: true,
      },
      {
        source: "/search",
        destination: "/listings",
        permanent: true,
      },
      {
        source: "/neighborhoods-tab",
        destination: "/listings",
        permanent: true,
      },
      {
        source: "/blog-post",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/blog-posts-archive",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/mortgage-calculator",
        destination: "/buying",
        permanent: true,
      },
      {
        source: "/affordability-calculator",
        destination: "/buying",
        permanent: true,
      },
      // Redirect old /buyer and /seller routes to new intent-based naming
      {
        source: "/buyer",
        destination: "/buying",
        permanent: true,
      },
      {
        source: "/seller",
        destination: "/selling",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/buy-sell",
        destination: "/",
        permanent: true,
      },
      {
        source: "/buyer-seller-tips",
        destination: "/",
        permanent: true,
      },
      {
        source: "/hello-world",
        destination: "/blog",
        permanent: true,
      },
      // How-to guide redirects
      {
        source: "/first-time-buyer-guide",
        destination: "/investing/first-time-homebuyer",
        permanent: true,
      },
      {
        source: "/first-time-homebuyer",
        destination: "/investing/first-time-homebuyer",
        permanent: true,
      },
      {
        source: "/1031-exchange-multifamily-strategy",
        destination: "/investing/1031-exchange-multifamily-strategy",
        permanent: true,
      },
      {
        source: "/best-multifamily-markets-2026",
        destination: "/investing/best-multifamily-markets-2026",
        permanent: true,
      },
      {
        source: "/negative-cash-flow-warning-signs",
        destination: "/investing/negative-cash-flow-warning-signs",
        permanent: true,
      },
      {
        source: "/cap-rate-vs-cash-flow",
        destination: "/investing/cap-rate-vs-cash-flow",
        permanent: true,
      },
      {
        source: "/evaluate-multifamily-deals-capital-region",
        destination: "/investing/evaluate-multifamily-deals-capital-region",
        permanent: true,
      },
      // Root-level guide URLs removed in Feb 2026 without redirects (Search Console 404s)
      {
        source: "/cap-rate-guide",
        destination: "/investing/cap-rate-guide",
        permanent: true,
      },
      {
        source: "/multifamily-investment-guide",
        destination: "/investing/multifamily-investment-guide",
        permanent: true,
      },
      {
        source: "/albany-multifamily-investing",
        destination: "/investing/albany-multifamily-investing",
        permanent: true,
      },
      {
        source: "/schenectady-multifamily-investing",
        destination: "/investing/schenectady-multifamily-investing",
        permanent: true,
      },
      {
        source: "/troy-multifamily-investing",
        destination: "/investing/troy-multifamily-investing",
        permanent: true,
      },
      // Old how-to routes consolidated to /investing/[guide-id]
      {
        source: "/how-to/:guide",
        destination: "/investing/:guide",
        permanent: true,
      },
      // Redirect /how-to to /investing where how-to guides are displayed
      {
        source: "/how-to",
        destination: "/investing",
        permanent: true,
      },
      // Old FAQ route consolidation to main /faq page with hash anchors
      {
        source: "/investing/capital-region-faq",
        destination: "/faq#capital-region-market",
        permanent: true,
      },
      {
        source: "/investing/financial-fundamentals",
        destination: "/faq#financial-fundamentals",
        permanent: true,
      },
      {
        source: "/investing/first-time-investor-faq",
        destination: "/faq#first-time-investor",
        permanent: true,
      },
    ];
  },
};

export default bundleAnalyzer(nextConfig);
