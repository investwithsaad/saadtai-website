import type { Metadata } from 'next'

// The event took place on Jan 30, 2026. Keep the page reachable for past
// registrants but out of search results.
export const metadata: Metadata = {
  title: 'Master Prospecting Event (Jan 2026) | Saad Tai',
  robots: { index: false, follow: true },
}

export default function EventLayout({ children }: { children: React.ReactNode }) {
  return children
}
