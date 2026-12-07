'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function HeroCinematic() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [])

  return (
    <section className="hero-cinematic" id="hero" aria-labelledby="hero-heading">
      <video
        ref={videoRef}
        className="hero-video-bg"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />

      {/* Name text — behind portrait, in front of video */}
      <div className="hero-name-bg" aria-hidden>
        PARSHVI<br />JAIN
      </div>

      {/* Portrait — in front of name text */}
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
      >
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          01 &mdash; Applied AI &amp; Backend Engineer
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

      {/* Hidden h1 for a11y */}
      <h1 id="hero-heading" className="sr-only">Parshvi Jain — Applied AI &amp; Backend Engineer</h1>
    </section>
  )
}
