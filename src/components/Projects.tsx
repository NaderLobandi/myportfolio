import Link from 'next/link'
import content from '../../data/content.json'
import SectionHeading from './SectionHeading'
import ProjectVisual from './ProjectVisual'
import ReadMore from './ReadMore'

export default function Projects() {
  const { projects } = content

  return (
    <section id="projects" className="bg-surface py-12 md:py-16 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">

        <SectionHeading
          eyebrow="Selected work"
          title="Projects"
          action={
            <Link
              href="/game-night"
              className="text-accent text-sm font-medium whitespace-nowrap hover:text-accent-hi transition-colors"
            >
              My iPhone game →
            </Link>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project, i) => (
            <div
              key={project.name}
              data-reveal="up"
              style={{ '--reveal-delay': `${(i % 2) * 100}ms` } as React.CSSProperties}
              className="card flex flex-col rounded-2xl p-6"
            >
              <ProjectVisual
                project={project}
                sizes="(max-width: 640px) 100vw, 480px"
                className="-mx-6 -mt-6 mb-5 rounded-t-2xl"
              />
              <div className="mb-4">
                {'tag' in project && project.tag && (
                  <span className="inline-block text-xs font-medium text-fg-muted bg-overlay border border-edge rounded-full px-3 py-1 mb-3 mr-2">
                    {project.tag}
                  </span>
                )}
                {'award' in project && project.award && (
                  <span className="inline-block text-xs font-medium text-accent bg-accent/10 border border-accent/20 rounded-full px-3 py-1 mb-3">
                    {project.award}
                  </span>
                )}
                <h3 className="text-fg font-semibold text-base leading-snug">
                  {project.name}
                </h3>
              </div>

              <div className="flex-1">
                <p className="text-fg-muted text-sm md:text-[15px] leading-relaxed">{project.tldr}</p>
                <ReadMore>
                  <p className="text-fg-muted text-sm leading-relaxed">{project.description}</p>
                </ReadMore>
              </div>

              <div className="flex flex-wrap gap-x-5">
              {'paper' in project && project.paper && (
                <a
                  href={project.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2 text-sm font-medium text-accent hover:text-accent-hi transition-colors"
                >
                  Read the paper ↗
                </a>
              )}
              {'link' in project && project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2 text-sm font-medium text-accent hover:text-accent-hi transition-colors"
                >
                  View on GitHub ↗
                </a>
              )}
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-accent/10 px-2.5 py-1 text-xs text-accent/80 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
