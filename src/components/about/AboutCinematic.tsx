'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const SCREENS = [
  {
    num: '02',
    label: 'A little about me',
    video: '/about-video-1.mp4',
    image: '/about-1.png',
    heading: 'Engineer.\nResearcher.\nBuilder.',
    body: `I'm Parshvi — an engineer working across applied AI, backend systems, and research. I build things that sit at the intersection of rigorous engineering and human-centered thinking: from scalable APIs serving real users, to ML pipelines that surface meaning from noise.`,
    body2: `What drives me isn't just building — it's understanding. Every system I touch, I want to know why it works, not just that it does.`,
    imagePosition: 'right' as const,
  },
  {
    num: '03',
    label: 'Beyond the screen',
    video: '/about-video-2.mp4',
    image: '/about-2.png',
    heading: 'Curiosity\nas a craft.',
    body: `My research lives where AI meets trust — explainability, forensic applications, and the systems that make models accountable. I've published with CRC Press on AI in digital forensics, and I keep returning to the question: how do we build intelligence we can actually explain?`,
    body2: `Outside the terminal, I'm drawn to design thinking, editorial photography, and the quiet architecture of well-made things.`,
    imagePosition: 'left' as const,
  },
  {
    num: '04',
    label: 'From ideas to implementation',
    video: '/about-video-3.mp4',
    image: '/about-3.png',
    heading: 'Two degrees.\nOne direction.',
    body: `B.Tech in Computer Science from ABES Engineering College, and a parallel BS in Data Science & Applications from IIT Madras — because one lens was never enough.`,
    body2: `From owning the product at OneBanc to architecting 20-module backends at Trurism, from rebuilding healthcare AI platforms at MedEvidences to publishing research — every role sharpened a different edge of the same blade.`,
    imagePosition: 'right' as const,
  },
]

function AboutScreen({ screen, index }: { screen: typeof SCREENS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05])
  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -40])
  const textY = useTransform(scrollYProgress, [0, 0.3, 1], [60, 0, -30])

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [])

  return (
    <motion.div ref={ref} className="about-screen" style={{ opacity }}>
      <motion.video
        ref={videoRef}
        className="about-screen-video"
        src={screen.video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        style={{ scale: videoScale }}
      />
      <div className="about-screen-overlay" aria-hidden />

      <div className={`about-screen-content ${screen.imagePosition === 'left' ? 'about-content-reversed' : ''}`}>
        <motion.div className="about-screen-text" style={{ y: textY }}>
          <div className="about-screen-num">
            <span className="about-num-line" />
            <span className="about-num-label">{screen.num} — {screen.label}</span>
          </div>

          <h2 className="about-screen-heading">{screen.heading}</h2>

          <div className="about-screen-body">
            <p>{screen.body}</p>
            <p>{screen.body2}</p>
          </div>

          {index === 2 && (
            <div className="about-credentials">
              <div className="about-credential">
                <span className="about-credential-label">Education</span>
                <span className="about-credential-value">B.Tech CS — ABES Engineering College</span>
                <span className="about-credential-value">BS Data Science — IIT Madras</span>
              </div>
              <div className="about-credential">
                <span className="about-credential-label">Current</span>
                <span className="about-credential-value">Product Owner — OneBanc</span>
              </div>
              <div className="about-credential">
                <span className="about-credential-label">Published</span>
                <span className="about-credential-value">AI in Digital Forensics — CRC Press</span>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div className="about-screen-image-wrap" style={{ y: imageY }}>
          <img
            src={screen.image}
            alt=""
            className="about-screen-image"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export function AboutCinematic() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  })

  const heroFade = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <section ref={sectionRef} id="about" className="about-cinematic" aria-label="About">
      <div className="about-transition">
        <motion.div className="about-transition-line" style={{ scaleY: scrollYProgress }} />
        <motion.span className="about-transition-label" style={{ opacity: scrollYProgress }}>
          02
        </motion.span>
      </div>

      {SCREENS.map((screen, i) => (
        <AboutScreen key={i} screen={screen} index={i} />
      ))}
    </section>
  )
}
