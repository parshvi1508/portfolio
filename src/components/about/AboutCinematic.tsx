'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'

/* ── Screen 1: Introduction ─────────────────── */

function ScreenIntro() {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
  const imgY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -60])
  const imgScale = useTransform(scrollYProgress, [0, 0.4, 1], [1.08, 1, 0.97])
  const textY = useTransform(scrollYProgress, [0, 0.3, 1], [80, 0, -40])
  const watermarkX = useTransform(scrollYProgress, [0, 0.5, 1], ['-5%', '0%', '3%'])

  useEffect(() => { videoRef.current?.play().catch(() => {}) }, [])

  return (
    <motion.div ref={ref} className="about-s1" style={{ opacity }}>
      <motion.video
        ref={videoRef}
        className="about-s1-video"
        src="/about-video-1.mp4"
        autoPlay muted loop playsInline preload="auto" aria-hidden
      />
      <div className="about-s1-darken" aria-hidden />

      <motion.div className="about-s1-watermark" aria-hidden style={{ x: watermarkX }}>
        ABOUT
      </motion.div>

      <div className="about-s1-grid">
        <motion.div className="about-s1-text" style={{ y: textY }}>
          <div className="about-eyebrow">
            <span className="about-eyebrow-line" />
            <span>02 / About</span>
          </div>

          <p className="about-s1-lead">
            I'm Parshvi Jain, an engineer working across applied AI, backend engineering and research.
          </p>

          <p className="about-s1-body">
            I enjoy exploring unfamiliar problems, understanding how things work and building solutions from the ground up. My interests sit somewhere between engineering and experimentation, where an idea is not just explored but developed into something functional, reliable and useful.
          </p>

          <p className="about-s1-body">
            For me, engineering is as much about asking the right questions as it is about finding the right answers.
          </p>
        </motion.div>

        <motion.div className="about-s1-portrait" style={{ y: imgY, scale: imgScale }}>
          <img src="/about-1.png" alt="" loading="eager" />
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ── Screen 2: Education ────────────────────── */

function ScreenEducation() {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
  const imgY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40])
  const textY = useTransform(scrollYProgress, [0, 0.3, 1], [50, 0, -25])
  const uniSlide = useTransform(scrollYProgress, [0, 0.4, 1], ['4%', '0%', '-2%'])

  useEffect(() => { videoRef.current?.play().catch(() => {}) }, [])

  return (
    <motion.div ref={ref} className="about-s2" style={{ opacity }}>
      <motion.video
        ref={videoRef}
        className="about-s2-video"
        src="/about-video-2.mp4"
        autoPlay muted loop playsInline preload="auto" aria-hidden
      />
      <div className="about-s2-darken" aria-hidden />

      <div className="about-s2-layout">
        <motion.div className="about-s2-portrait" style={{ y: imgY }}>
          <img src="/about-2.png" alt="" loading="lazy" />
        </motion.div>

        <motion.div className="about-s2-content" style={{ y: textY }}>
          <div className="about-eyebrow">
            <span className="about-eyebrow-line" />
            <span>03 / Education</span>
          </div>

          <div className="about-s2-unis">
            <motion.div className="about-s2-uni" style={{ x: uniSlide }}>
              <span className="about-s2-uni-name">ABES Engineering College</span>
              <span className="about-s2-uni-detail">B.Tech, Computer Science</span>
              <span className="about-s2-uni-period">2023 / 2027</span>
            </motion.div>

            <div className="about-s2-uni-divider" />

            <motion.div className="about-s2-uni" style={{ x: uniSlide }}>
              <span className="about-s2-uni-name">IIT Madras</span>
              <span className="about-s2-uni-detail">BS, Data Science and Applications</span>
              <span className="about-s2-uni-period">2024 / 2028</span>
            </motion.div>
          </div>

          <p className="about-s2-body">
            Studying these two programmes has let me explore computing from different angles. Computer science strengthened my understanding of software engineering, algorithms and systems. Data science introduced me to statistical thinking, machine learning and mathematical approaches to problem-solving.
          </p>

          <div className="about-s2-extras">
            <div className="about-s2-extra">
              <span className="about-s2-extra-label">Certifications</span>
              <span className="about-s2-extra-value">Microsoft Fabric Data Engineer Associate</span>
              <span className="about-s2-extra-value">Amazon ML Summer School 2026</span>
            </div>
            <div className="about-s2-extra">
              <span className="about-s2-extra-label">Competitive</span>
              <span className="about-s2-extra-value">CodeChef 4-star (1904)</span>
              <span className="about-s2-extra-value">Switch Case 2024: Top 20 worldwide</span>
              <span className="about-s2-extra-value">ACM-W Vice-Chair: Most Active Chapter, ACM India Region 2</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ── Experience Role Card (hover to expand) ─── */

const ROLES = [
  {
    period: '2026 / Present',
    title: 'Product Owner',
    company: 'OneBanc',
    bullets: [
      'Own Forward Proxy: CSV-based config system for partner API integrations',
      'Automated marketing email workflow end-to-end: campaign scheduling, pipeline ownership',
      'Improved design team efficiency 40% through automation of QC process',
    ],
  },
  {
    period: '2025 / Present',
    title: 'AI/ML Research Trainee',
    company: 'Acadence',
    bullets: [
      'Built bimodal fusion layers (text, audio/video) for sentiment classification on CMU-MOSI and CMU-MOSEI',
      'Ran ablation across 3 fusion architectures; encoder fine-tuning lifted Macro-F1 by 7.4pp',
    ],
  },
  {
    period: '2025 / 2026',
    title: 'Backend Developer',
    company: 'Trurism',
    bullets: [
      'Shipped 22-module FastAPI backend with JWT/RBAC auth, Redis caching, rate limiting',
      'Designed hold-confirm split-payment flow with pessimistic row locks and webhook idempotency',
    ],
  },
  {
    period: '2025',
    title: 'Backend Developer',
    company: 'MedEvidences AI',
    bullets: [
      'Migrated healthcare AI platform from Flask to async FastAPI; rebuilt 30+ REST APIs',
      'Led zero-downtime PostgreSQL migration (Azure to AWS RDS) using async SQLAlchemy',
    ],
  },
]

function RoleCard({ role }: { role: typeof ROLES[0] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="about-s3-role"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="about-s3-role-header">
        <span className="about-s3-role-period">{role.period}</span>
        <span className="about-s3-role-title">{role.title}</span>
        <span className="about-s3-role-company">{role.company}</span>
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            className="about-s3-role-expand"
            initial={{ opacity: 0, height: 0, scale: 0.97 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="about-s3-role-bullets">
              {role.bullets.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.3 }}
                >
                  {b}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── Screen 3: Experience & Research ────────── */

function ScreenExperience() {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
  const imgY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -50])
  const timelineY = useTransform(scrollYProgress, [0, 0.3, 1], [60, 0, -30])
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.6], ['0%', '100%'])

  useEffect(() => { videoRef.current?.play().catch(() => {}) }, [])

  return (
    <motion.div ref={ref} className="about-s3" style={{ opacity }}>
      <motion.video
        ref={videoRef}
        className="about-s3-video"
        src="/about-video-3.mp4"
        autoPlay muted loop playsInline preload="auto" aria-hidden
      />
      <div className="about-s3-darken" aria-hidden />

      <div className="about-s3-layout">
        <motion.div className="about-s3-left" style={{ y: timelineY }}>
          <div className="about-eyebrow">
            <span className="about-eyebrow-line" />
            <span>04 / Experience & Research</span>
          </div>

          <p className="about-s3-intro">
            I move between research and implementation, understanding a problem at a deeper level and translating that understanding into working systems.
          </p>

          <div className="about-s3-timeline">
            <motion.div className="about-s3-timeline-line" style={{ height: lineHeight }} />
            {ROLES.map((role, i) => (
              <RoleCard key={i} role={role} />
            ))}
          </div>

          <div className="about-s3-research">
            <span className="about-s3-research-label">Research & Publications</span>
            <a
              href="https://www.taylorfrancis.com/chapters/oa-edit/10.1201/9781042029907-45/forecasting-renewable-energy-energy-demand-india-using-ai-roadmap-future-research-parshvi-jain-aashutosh-jha"
              target="_blank"
              rel="noopener noreferrer"
              className="about-s3-research-item about-s3-research-link"
            >
              <span className="about-s3-research-title">Forecasting Renewable Energy & Energy Demand in India Using AI</span>
              <span className="about-s3-research-pub">IETE ICADIS 2025 / Taylor & Francis / DOI</span>
            </a>
            <div className="about-s3-research-item">
              <span className="about-s3-research-title">AI Interpretation & Explainability</span>
              <span className="about-s3-research-pub">NIT Agartala 2026 / First Author</span>
            </div>
          </div>
        </motion.div>

        <motion.div className="about-s3-portrait" style={{ y: imgY }}>
          <img src="/about-3.png" alt="" loading="lazy" />
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ── Main About Section ─────────────────────── */

export function AboutCinematic() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  })

  return (
    <section ref={sectionRef} id="about" className="about-cinematic" aria-label="About">
      <div className="about-transition">
        <motion.div className="about-transition-line" style={{ scaleY: scrollYProgress }} />
      </div>

      <ScreenIntro />
      <ScreenEducation />
      <ScreenExperience />
    </section>
  )
}
