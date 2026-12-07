'use client'

import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { META } from '@/lib/data'

export function ContactCinematic() {
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])
  const y = useTransform(scrollYProgress, [0, 0.4], [80, 0])

  function copyEmail() {
    navigator.clipboard.writeText(META.email).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <footer ref={ref} id="contact" className="contact-cinematic" aria-label="Contact and footer">
      <motion.div className="contact-inner" style={{ opacity, y }}>
        <div className="about-eyebrow" style={{ justifyContent: 'center' }}>
          <span className="about-eyebrow-line" />
          <span>06 / Contact</span>
        </div>

        <h2 className="contact-heading">
          Let&apos;s build something<br />interrogatable.
        </h2>

        <p className="contact-sub">
          Because a model nobody can check is a model nobody will use.
        </p>

        <div className="contact-grid">
          <div className="contact-card">
            <span className="contact-card-label">Email</span>
            <span className="contact-card-value">{META.email}</span>
            <div className="contact-card-actions">
              <button onClick={copyEmail} className="contact-card-btn">
                {copied ? '✓ Copied' : 'Copy'}
              </button>
              <a href={`mailto:${META.email}`} className="contact-card-btn">
                Mail
              </a>
            </div>
          </div>

          <a href={META.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card contact-card-link">
            <span className="contact-card-label">LinkedIn</span>
            <span className="contact-card-value">in/jainparshvi</span>
            <span className="contact-card-arrow" aria-hidden>↗</span>
          </a>

          <a href={META.github} target="_blank" rel="noopener noreferrer" className="contact-card contact-card-link">
            <span className="contact-card-label">GitHub</span>
            <span className="contact-card-value">parshvi1508</span>
            <span className="contact-card-arrow" aria-hidden>↗</span>
          </a>

          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="contact-card contact-card-link">
            <span className="contact-card-label">Resume</span>
            <span className="contact-card-value">Download PDF</span>
            <span className="contact-card-arrow" aria-hidden>↗</span>
          </a>
        </div>

        <a href={META.calUrl} target="_blank" rel="noopener noreferrer" className="contact-cta">
          Book a call <span aria-hidden>→</span>
        </a>

        <div className="contact-footer">
          <span>Parshvi Jain &copy; 2026</span>
        </div>
      </motion.div>
    </footer>
  )
}
