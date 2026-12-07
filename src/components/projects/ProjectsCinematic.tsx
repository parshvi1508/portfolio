'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { PROJECTS } from '@/lib/data'
import type { Project } from '@/lib/data'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const clipReveal = useTransform(scrollYProgress, [0, 0.25, 0.4], [100, 100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.3], [0, 0, 1])
  const y = useTransform(scrollYProgress, [0, 0.25, 0.4], [80, 40, 0])

  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className={`project-card ${isEven ? 'project-card-left' : 'project-card-right'}`}
      style={{ opacity, y }}
    >
      <motion.div
        className="project-card-image-wrap"
        style={{
          clipPath: useTransform(clipReveal, (v) =>
            isEven
              ? `inset(0 ${v}% 0 0)`
              : `inset(0 0 0 ${v}%)`
          ),
        }}
      >
        <div className="project-card-image-inner">
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="project-card-img"
          />
          <div className="project-card-image-overlay" />
        </div>
      </motion.div>

      <div className="project-card-info">
        <div className="project-card-number">
          {String(index + 1).padStart(2, '0')} /
        </div>

        <h3 className="project-card-name">{project.name}</h3>
        <p className="project-card-tagline">{project.tagline}</p>

        <div className="project-card-skills">
          {project.skills.map((s) => (
            <span key={s} className="project-card-skill">{s}</span>
          ))}
        </div>

        <div className="project-card-stack">
          {project.stack.map((s) => (
            <span key={s} className="project-row-tag">{s}</span>
          ))}
        </div>

        <button
          className="project-card-toggle"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? 'Less' : 'Key highlights'} <span aria-hidden>{expanded ? '−' : '+'}</span>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.ul
              className="project-card-bullets"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {project.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <div className="project-card-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card-link">
              GitHub <span aria-hidden>↗</span>
            </a>
          )}
          {(project.demo || project.vercelDemo) && (
            <a href={project.demo || project.vercelDemo} target="_blank" rel="noopener noreferrer" className="project-card-link project-card-link-accent">
              Live Demo <span aria-hidden>↗</span>
            </a>
          )}
        </div>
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
        <div className="about-eyebrow" style={{ justifyContent: 'flex-start' }}>
          <span className="about-eyebrow-line" style={{ background: 'var(--accent)' }} />
          <span style={{ color: 'var(--text-muted)' }}>05 / Selected Work</span>
        </div>
        <h2 id="work-heading" className="projects-title-editorial">
          PROJECTS<br />
          <span className="projects-title-sub">SELECTED WORK</span>
        </h2>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
