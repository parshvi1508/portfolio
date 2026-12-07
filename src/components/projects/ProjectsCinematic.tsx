'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PROJECTS } from '@/lib/data'
import type { Project } from '@/lib/data'

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <motion.div ref={ref} className="project-row" style={{ y, opacity }}>
      <div className="project-row-number">
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="project-row-content">
        <h3 className="project-row-name">{project.name}</h3>
        <p className="project-row-tagline">{project.tagline.replace(/&apos;/g, "'")}</p>

        <div className="project-row-stack">
          {project.stack.slice(0, 4).map((s) => (
            <span key={s} className="project-row-tag">{s}</span>
          ))}
          {project.stack.length > 4 && (
            <span className="project-row-tag project-row-tag-more">+{project.stack.length - 4}</span>
          )}
        </div>

        {project.metric && (
          <div className="project-row-metric">{project.metric}</div>
        )}
      </div>

      <div className="project-row-links">
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-row-link">
            GitHub <span aria-hidden>↗</span>
          </a>
        )}
        {(project.demo || project.vercelDemo) && (
          <a href={project.demo || project.vercelDemo} target="_blank" rel="noopener noreferrer" className="project-row-link project-row-link-accent">
            Live <span aria-hidden>↗</span>
          </a>
        )}
      </div>
    </motion.div>
  )
}

export function ProjectsCinematic() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={ref} id="work" className="projects-cinematic" aria-labelledby="work-heading">
      <div className="projects-transition">
        <motion.div className="projects-transition-line" style={{ scaleY: lineScale }} />
      </div>

      <div className="projects-header">
        <div className="about-eyebrow">
          <span className="about-eyebrow-line" />
          <span>05 / Selected Work</span>
        </div>
        <h2 id="work-heading" className="projects-title">
          Things I built.
        </h2>
      </div>

      <div className="projects-list">
        {PROJECTS.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
