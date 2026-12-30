import { Fragment } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PROJECTS, PROJECT_GROUPS, SIM_RACING_STATS } from '../data/content'
import { fadeUp } from '../lib/motion'

function cardTarget(project) {
  if (project.liveUrl) {
    return { href: project.liveUrl, external: true }
  }
  if (project.caseStudy) {
    return { to: `/projects/${project.slug}`, external: false }
  }
  if (project.repoUrl) {
    return { href: project.repoUrl, external: true }
  }
  return { to: `/projects/${project.slug}`, external: false }
}

function UrlBar({ label }) {
  return (
    <div className="w-full border border-white/25 bg-page/90 p-2.5 preview-frame">
      <div className="flex gap-1 mb-2" aria-hidden="true">
        <span className="w-1.5 h-1.5 rounded-full bg-line" />
        <span className="w-1.5 h-1.5 rounded-full bg-line" />
        <span className="w-1.5 h-1.5 rounded-full bg-line" />
      </div>
      <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-navy">
        {label}
      </p>
    </div>
  )
}

function PreviewBlock({ project }) {
  if (project.previewImage) {
    return (
      <div className="aspect-[16/9] overflow-hidden border border-line bg-raised">
        <img
          src={project.previewImage}
          alt={`${project.title} website preview`}
          loading="lazy"
          decoding="async"
          className="project-thumb h-full w-full object-cover object-top"
        />
      </div>
    )
  }

  if (project.previewKind === 'text-first') {
    return (
      <div className="preview-hatch aspect-[16/9] flex items-center justify-center px-3">
        <span className="inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
          No screenshot · text first
        </span>
      </div>
    )
  }

  if (project.previewKind === 'grid') {
    return (
      <div className="aspect-[16/9] bg-navy p-3 md:p-4 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-1.5 w-full max-w-[180px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[4/3] border border-foam/25 bg-page/10"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="preview-ocean aspect-[16/9] p-3 md:p-4 flex items-end">
      <UrlBar label={project.previewLabel} />
    </div>
  )
}

function ProjectCard({ project, wide = false }) {
  const target = cardTarget(project)
  const className = `project-card${wide ? ' project-card--wide' : ''} group block h-full p-2.5 md:p-3 transition-colors`
  const inner = (
    <>
      <div className="overflow-hidden">
        <PreviewBlock project={project} />
      </div>
      <div className="project-card-body px-0.5 pt-2.5 pb-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-mono text-[15px] md:text-base font-semibold text-ink">
            {project.title}
          </h3>
          <span className="flex shrink-0 items-center gap-1.5 self-center text-dim transition-colors group-hover:text-ink">
            {project.previewLabel && (
              <span className="hidden lg:inline font-mono text-[11px] lowercase">
                {project.previewLabel}
              </span>
            )}
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
            </svg>
          </span>
        </div>
        <p className="mt-1.5 font-mono text-[11px] md:text-xs leading-snug text-muted">
          {project.desc}
        </p>
        {project.stack && (
          <p className="mt-2 font-mono text-[11px] tracking-[0.04em] text-dim">
            {project.stack.map((tech, i) => (
              <Fragment key={tech}>
                {i > 0 && <span className="timeline-sep">/</span>}
                {tech}
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </>
  )

  if (target.external) {
    return (
      <a
        href={target.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        data-project={project.slug}
      >
        {inner}
      </a>
    )
  }

  return (
    <Link to={target.to} className={className} data-project={project.slug}>
      {inner}
    </Link>
  )
}

export function SimRacingTeaser() {
  return (
    <section id="sim-racing-teaser" className="pt-9 md:pt-[52px] pb-[68px] md:pb-[92px]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="w-full">
          <motion.div {...fadeUp(0)}>
            <Link to="/sim-racing" className="sim-teaser group">
              <div className="min-w-0">
                <h2 className="font-dot font-black text-[17px] tracking-[0.14em] uppercase text-muted">
                  Sim racing
                </h2>
                <p className="mt-2 max-w-[36rem] font-mono text-sm leading-relaxed text-muted">
                  Racing since 2012, from the ENASCAR Coca-Cola Series to representing CSU Fullerton in
                  the collegiate championship.
                </p>
                <p className="mt-3 font-mono text-sm text-accent transition-colors group-hover:text-ink">
                  More <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                </p>
              </div>
              <dl className="sim-teaser-stats">
                {SIM_RACING_STATS.map((stat) => (
                  <div key={stat.label} className="sim-teaser-stat">
                    <dt className="sim-teaser-label">{stat.label}</dt>
                    <dd className="sim-teaser-value">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="w-full">
          <motion.h2
            {...fadeUp(0)}
            className="font-dot font-black text-[17px] tracking-[0.14em] uppercase text-muted mb-6"
          >
            Projects
          </motion.h2>

          {PROJECT_GROUPS.map((group, groupIndex) => {
            const items = PROJECTS.filter((project) => project.group === group.id)

            return (
              <div key={group.id} className={groupIndex > 0 ? 'mt-10 md:mt-12' : ''}>
                <motion.div
                  {...fadeUp(0.04 + groupIndex * 0.05)}
                  className="project-group-head"
                >
                  <h3 className="project-group-name">{group.label}</h3>
                  {group.note && <p className="project-group-note">{group.note}</p>}
                </motion.div>

                {items.length === 0 ? (
                  <motion.p {...fadeUp(0.08 + groupIndex * 0.05)} className="project-group-empty">
                    {group.empty}
                  </motion.p>
                ) : (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {items.map((project, index) => {
                      // An odd last card would sit alone beside a gap, so it takes the whole row.
                      const fillsRow = items.length % 2 === 1 && index === items.length - 1

                      return (
                        <motion.div
                          key={project.slug}
                          className={fillsRow ? 'sm:col-span-2' : undefined}
                          {...fadeUp(0.08 + groupIndex * 0.05 + index * 0.06)}
                        >
                          <ProjectCard project={project} wide={fillsRow} />
                        </motion.div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
