import content from '../../data/content.json'
import SectionHeading from './SectionHeading'
import OrgLogo, { logoOf } from './OrgLogo'

type Publication = {
  title: string
  authors: string
  venue: string
  year: number
  doi?: string
  arxiv?: string
  url?: string
  type: PubType
}

type PubType = 'preprint' | 'journal' | 'conference'

const typeColor: Record<PubType, string> = { preprint: '#f97316', journal: '#22c55e', conference: '#3b82f6' }
const typeLabel: Record<PubType, string> = { preprint: 'Preprint', journal: 'Journal', conference: 'Conference' }

/** Preprints first (newest work), then the peer-reviewed record. */
const GROUPS: { title: string; match: (p: Publication) => boolean }[] = [
  { title: 'Preprints', match: (p) => p.type === 'preprint' },
  { title: 'Peer-reviewed', match: (p) => p.type !== 'preprint' },
]

/** arXiv id or DOI, as both the visible identifier and the link target. */
function identifier(pub: Publication): { label: string; href: string } {
  if (pub.arxiv) return { label: `arXiv:${pub.arxiv}`, href: pub.url ?? `https://arxiv.org/abs/${pub.arxiv}` }
  return { label: `doi:${pub.doi}`, href: pub.url ?? `https://doi.org/${pub.doi}` }
}

function Authors({ text }: { text: string }) {
  const parts = text.split(/(N\. Lobandi)/)
  return (
    <>
      {parts.map((part, i) =>
        part === 'N. Lobandi' ? (
          <span key={i} className="text-accent font-semibold">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  )
}

export default function Publications() {
  const pubs = content.publications as unknown as Publication[]
  const preprintCount = pubs.filter((p) => p.type === 'preprint').length
  const reviewedCount = pubs.length - preprintCount

  return (
    <section id="publications" className="bg-surface py-12 md:py-16 px-6 border-t border-edge-subtle scroll-mt-20">
      <div className="max-w-6xl mx-auto">

        <SectionHeading
          eyebrow="Research output"
          title="Publications"
          note={`${reviewedCount} peer-reviewed papers in IEEE, Elsevier and AIP Publishing venues, plus ${preprintCount} recent arXiv preprints.`}
        />

        {GROUPS.map((group) => {
          const items = pubs.filter(group.match)
          if (items.length === 0) return null
          return (
        <div key={group.title} className="mb-10 last:mb-0">
          <h3 className="text-fg text-lg font-semibold mb-4">
            {group.title} <span className="text-fg-subtle font-normal">({items.length})</span>
          </h3>
        <div className="space-y-4">
          {items.map((pub, i) => {
            const color = typeColor[pub.type]
            const { label: idLabel, href } = identifier(pub)
            return (
              <article
                key={pub.title}
                data-reveal="up"
                style={{ '--reveal-delay': `${i * 80}ms` } as React.CSSProperties}
                className="card group flex gap-5 rounded-2xl p-6"
              >
                {/* Venue logo */}
                <div className="mt-0.5 shrink-0">
                  <OrgLogo src={logoOf(pub)} name={pub.venue} size={44} />
                </div>

                <div className="flex-1 min-w-0">
                  {/* Type badge + year */}
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                      style={{ color, background: `${color}1a` }}
                    >
                      {typeLabel[pub.type]}
                    </span>
                    <span className="text-fg-faint text-xs">{pub.year}</span>
                  </div>

                  {/* Title */}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-fg font-semibold text-base leading-snug hover:text-accent transition-colors duration-200 block mb-2"
                  >
                    {pub.title}
                    <span className="ml-1 text-accent/60 group-hover:text-accent transition-colors">↗</span>
                  </a>

                  {/* Authors */}
                  <p className="text-fg-muted text-sm leading-relaxed mb-3">
                    <Authors text={pub.authors} />
                  </p>

                  {/* Venue + DOI */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="text-fg-subtle text-xs italic">{pub.venue}</span>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-fg-subtle hover:text-accent transition-colors"
                    >
                      {idLabel}
                    </a>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
        </div>
          )
        })}

        {/* Scholar link */}
        <div
          data-reveal
          style={{ '--reveal-delay': '350ms' } as React.CSSProperties}
          className="text-center mt-10"
        >
          <a
            href="https://scholar.google.com/citations?user=YZKf2ngAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-accent transition-colors"
          >
            View on Google Scholar ↗
          </a>
        </div>

      </div>
    </section>
  )
}
