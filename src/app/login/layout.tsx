import type { Metadata } from 'next'

/** Private page: keep it out of search results. robots.txt must allow
 *  crawling here, or Google never sees this noindex. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function NoIndexLayout({ children }: { children: React.ReactNode }) {
  return children
}
