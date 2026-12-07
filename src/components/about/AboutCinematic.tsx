'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/* ── Screen 1: Introduction ─────────────────────────────────────────
   Full-bleed portrait overlapping large "ABOUT" watermark.
   Text floats over darkened video with staggered reveal.
   ──────────────────────────────────────────────────────────────────── */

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

/* ── Screen 2: Education ────────────────────────────────────────────
   Large typographic university names as design elements.
   Portrait anchored left. Education details reveal progressively.
   ──────────────────────────────────────────────────────────────────── */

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
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

/* ── Screen 3: Experience & Research ────────────────────────────────
   Clean timeline. Portrait on right. Research as separate element.
   ──────────────────────────────────────────────────────────────────── */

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

            <div className="about-s3-role">
              <span className="about-s3-role-period">2026 / Present</span>
              <span className="about-s3-role-title">Product Owner</span>
              <span className="about-s3-role-company">OneBanc</span>
            </div>

            <div className="about-s3-role">
              <span className="about-s3-role-period">2025 / Present</span>
              <span className="about-s3-role-title">AI/ML Research Trainee</span>
              <span className="about-s3-role-company">Acadence</span>
            </div>

            <div className="about-s3-role">
              <span className="about-s3-role-period">2025 / 2026</span>
              <span className="about-s3-role-title">Backend Developer</span>
              <span className="about-s3-role-company">Trurism</span>
            </div>

            <div className="about-s3-role">
              <span className="about-s3-role-period">2025</span>
              <span className="about-s3-role-title">Backend Developer</span>
              <span className="about-s3-role-company">MedEvidences AI</span>
            </div>
          </div>

          <div className="about-s3-research">
            <span className="about-s3-research-label">Research & Publications</span>
            <div className="about-s3-research-item">
              <span className="about-s3-research-title">AI in Digital Forensics</span>
              <span className="about-s3-research-pub">CRC Press / Book Chapter</span>
            </div>
            <div className="about-s3-research-item">
              <span className="about-s3-research-title">Renewable Energy Forecasting</span>
              <span className="about-s3-research-pub">IETE ICADIS 2025 / Accepted</span>
            </div>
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

/* ── Main About Section ─────────────────────────────────────────── */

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
