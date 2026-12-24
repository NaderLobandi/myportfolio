import content from '../../data/content.json'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-edge-subtle py-6 px-6 text-center">
      <nav aria-label="Profiles" className="mb-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
        {content.profiles.map(({ label, url }) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="me noopener noreferrer"
            className="text-fg-subtle text-xs hover:text-accent transition-colors"
          >
            {label}
          </a>
        ))}
      </nav>
      <p className="text-fg-faint text-xs">
        © {new Date().getFullYear()} Nader Lobandi · naderlobandi.com
      </p>
    </footer>
  )
}
