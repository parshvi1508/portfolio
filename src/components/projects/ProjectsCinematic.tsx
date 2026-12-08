'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { PROJECTS } from '@/lib/data'
import type { Project } from '@/lib/data'

function ProjectSpread({ project, index, total }: { project: Project; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)
  const isEven = index % 2 === 0
  const isLast = index === total - 1

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Page-turn reveal: clip mask lifts like a page turning
  const pageReveal = useTransform(scrollYProgress, [0, 0.15, 0.35], [100, 100, 0])
  const spreadOpacity = useTransform(scrollYProgress, [0, 0.1, 0.25], [0, 0, 1])

  // Spread enters from opposite side
  const slideX = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35],
    isEven ? ['-6%', '-3%', '0%'] : ['6%', '3%', '0%']
  )

  // Image parallax
  const imgScale = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [1.12, 1.0, 1.04])
  const imgY = useTransform(scrollYProgress, [0.1, 0.9], ['-5%', '5%'])

  // Typography shift on scroll
  const titleY = useTransform(scrollYProgress, [0.15, 0.4], [30, 0])
  const titleOpacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1])

  // Exit: spread moves out
  const exitX = useTransform(
    scrollYProgress,
    [0.7, 0.95],
    ['0%', isEven ? '-4%' : '4%']
  )
  const exitOpacity = useTransform(scrollYProgress, [0.75, 0.95], [1, 0])

  const midOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.25, 0.75, 0.95],
    [0, 0, 1, 1, 0]
  )

  // Terracotta connector line
  const lineWidth = useTransform(scrollYProgress, [0.2, 0.5], ['0%', '100%'])
  const lineOpacity = useTransform(scrollYProgress, [0.15, 0.3, 0.8, 0.95], [0, 1, 1, 0])

  return (
    <motion.div
      ref={ref}
      className="project-spread"
      style={{
        opacity: isLast ? spreadOpacity : midOpacity,
      }}
    >
      {/* Terracotta connector line */}
      <motion.div
        className="project-connector"
        style={{ width: lineWidth, opacity: lineOpacity }}
        aria-hidden
      />

      <motion.div
        className={`project-spread-inner ${isEven ? 'spread-left' : 'spread-right'}`}
        style={{ x: useTransform(scrollYProgress, (v) => {
          if (v < 0.35) {
            const enter = isEven ? -6 + v * (6 / 0.35) : 6 - v * (6 / 0.35)
            return `${Math.max(isEven ? -6 : 0, Math.min(isEven ? 0 : 6, enter))}%`
          }
          if (v > 0.7) {
            const exit = ((v - 0.7) / 0.25) * (isEven ? -4 : 4)
            return `${exit}%`
          }
          return '0%'
        })}}
      >
        {/* Image panel with page-turn clip */}
        <motion.div
          className="spread-image-panel"
          style={{
            clipPath: useTransform(pageReveal, (v) =>
              isEven
                ? `inset(0 ${v}% 0 0)`
                : `inset(0 0 0 ${v}%)`
            ),
          }}
        >
          <motion.div
            className="spread-image-inner"
            style={{ scale: imgScale, y: imgY }}
          >
            <Image
              src={project.image}
              alt={project.name}
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              className="spread-img"
              priority={index < 2}
            />
          </motion.div>

          {/* Page-turn fold shadow */}
          <motion.div
            className="spread-page-fold"
            style={{
              opacity: useTransform(pageReveal, (v) => Math.min(v / 100, 0.6)),
              [isEven ? 'right' : 'left']: useTransform(pageReveal, (v) => `${100 - v}%`),
            }}
            aria-hidden
          />

          {/* Number overlay */}
          <div className="spread-image-number" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </div>
        </motion.div>

        {/* Content panel */}
        <div className="spread-content-panel">
          <motion.div
            className="spread-content-inner"
            style={{ y: titleY, opacity: titleOpacity }}
          >
            <div className="spread-eyebrow">
              <span className="spread-eyebrow-num">
                {String(index + 1).padStart(2, '0')} /
              </span>
            </div>

            <h3 className="spread-name">{project.name}</h3>
            <p className="spread-tagline">{project.tagline}</p>

            <div className="spread-skills">
              {project.skills.map((s) => (
                <span key={s} className="spread-skill">{s}</span>
              ))}
            </div>

            <div className="spread-stack">
              {project.stack.map((s) => (
                <span key={s} className="spread-tech">{s}</span>
              ))}
            </div>

            <button
              className="spread-toggle"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              {expanded ? 'Less' : 'Key highlights'}{' '}
              <span aria-hidden>{expanded ? '−' : '+'}</span>
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.ul
                  className="spread-bullets"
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

            <div className="spread-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="spread-link">
                  GitHub <span aria-hidden>↗</span>
                </a>
              )}
              {(project.demo || project.vercelDemo) && (
                <a href={project.demo || project.vercelDemo} target="_blank" rel="noopener noreferrer" className="spread-link spread-link-accent">
                  Live Demo <span aria-hidden>↗</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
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

  // Master terracotta line that traces through all projects
  const masterLineWidth = useTransform(scrollYProgress, [0, 0.15], ['0%', '60px'])

  return (
    <section ref={ref} id="work" className="projects-cinematic" aria-labelledby="work-heading">
      <video
        className="section-video-bg section-video-bg--light"
        src="/projects-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      <div className="section-video-overlay section-video-overlay--light" aria-hidden />
      <div className="projects-transition">
        <motion.div className="projects-transition-line" style={{ scaleY: lineScale }} />
      </div>

      <div className="projects-header">
        <div className="about-eyebrow" style={{ justifyContent: 'flex-start' }}>
          <motion.span
            className="about-eyebrow-line"
            style={{ background: 'var(--accent)', width: masterLineWidth }}
          />
          <span style={{ color: 'var(--text-muted)' }}>05 / Selected Work</span>
        </div>
        <h2 id="work-heading" className="projects-title-editorial">
          PROJECTS<br />
          <span className="projects-title-sub">I ENJOY</span>
        </h2>
      </div>

      <div className="projects-spreads">
        {PROJECTS.map((project, i) => (
          <ProjectSpread
            key={project.slug}
            project={project}
            index={i}
            total={PROJECTS.length}
          />
        ))}
      </div>
    </section>
  )
}
