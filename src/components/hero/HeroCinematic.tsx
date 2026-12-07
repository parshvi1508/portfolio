'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function HeroCinematic() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const videoOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0.3])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const nameOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.8, 0])

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [])

  return (
    <section ref={sectionRef} className="hero-cinematic" id="hero" aria-labelledby="hero-heading">
      <motion.video
        ref={videoRef}
        className="hero-video-bg"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        style={{ opacity: videoOpacity }}
      />

      <motion.div
        className="hero-name-bg"
        aria-hidden
        style={{ scale: nameScale, opacity: nameOpacity }}
      >
        PARSHVI<br /><span className="hero-name-jain">JAIN</span>
      </motion.div>

      <picture>
        <source srcSet="/hero-portrait.webp" type="image/webp" />
        <img
          src="/hero-portrait.png"
          alt=""
          className="hero-portrait"
          loading="eager"
        />
      </picture>

      <div className="hero-gradient-overlay" aria-hidden />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{ y: contentY }}
      >
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          01 / Applied AI & Backend Engineer
        </motion.div>

        <motion.p
          className="hero-statement"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          Understanding<br />beyond<br />prediction.
        </motion.p>
      </motion.div>

      <h1 id="hero-heading" className="sr-only">Parshvi Jain, Applied AI and Backend Engineer</h1>
    </section>
  )
}
