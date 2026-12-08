'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const BLOB_PATHS = [
  [
    'M44.5,22C44.5,34.7,34.7,44.5,22,44.5S-0.5,34.7-0.5,22S9.3-0.5,22-0.5S44.5,9.3,44.5,22Z',
    'M38.2,28.1C34.4,40.2,28.1,42.8,18.5,38.2C8.9,33.6,-1.2,27.4,0.3,18.5C1.8,9.6,12.4,-1.2,22,0.3C31.6,1.8,42,16,38.2,28.1Z',
    'M42.1,18.5C44.2,30.4,37.8,41.2,26.5,42.1C15.2,43,4.2,34.6,1.2,24.5C-1.8,14.4,5.6,2.6,16.2,0.5C26.8,-1.6,40,6.6,42.1,18.5Z',
  ],
  [
    'M44.5,22C44.5,34.7,34.7,44.5,22,44.5S-0.5,34.7-0.5,22S9.3-0.5,22-0.5S44.5,9.3,44.5,22Z',
    'M40.8,16.2C44.6,27.8,38.4,40.8,27.2,42.4C16,44,3.6,36.4,0.8,26.2C-2,16,6.4,3.2,17.2,0.8C28,1.6,37,4.6,40.8,16.2Z',
    'M36.5,30.2C31.2,41.8,22.4,44.2,14.2,38.5C6,32.8,-0.8,22.4,0.5,14.2C1.8,6,12.8,-0.8,22.5,0.5C32.2,1.8,41.8,18.6,36.5,30.2Z',
  ],
  [
    'M44.5,22C44.5,34.7,34.7,44.5,22,44.5S-0.5,34.7-0.5,22S9.3-0.5,22-0.5S44.5,9.3,44.5,22Z',
    'M42.4,25.5C40.2,37.8,32.4,44.6,22.5,42.4C12.6,40.2,3.4,30.8,1.2,21.5C-1,12.2,8.2,3.4,18.5,1.2C28.8,-1,44.6,13.2,42.4,25.5Z',
    'M37.8,19.2C41.4,30.6,36.2,40.8,26.8,42.8C17.4,44.8,5.8,36.2,2.2,25.8C-1.4,15.4,4.6,3.2,14.8,0.8C25,-1.6,34.2,7.8,37.8,19.2Z',
  ],
]

const BLOB_CONFIG = [
  { cx: '15%', cy: '20%', size: 400, color: 'var(--accent)', delay: 0 },
  { cx: '70%', cy: '40%', size: 350, color: 'var(--lavender-pink)', delay: 10 },
  { cx: '40%', cy: '75%', size: 300, color: 'var(--success)', delay: 20 },
]

function MorphBlob({
  paths,
  config,
}: {
  paths: string[]
  config: (typeof BLOB_CONFIG)[0]
}) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 3000], [0, config.cy === '20%' ? -60 : 60])

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: config.cx,
        top: config.cy,
        width: config.size,
        height: config.size,
        y,
        filter: `blur(100px)`,
        opacity: 0.07,
        pointerEvents: 'none',
      }}
    >
      <svg
        viewBox="0 0 44 44"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <motion.path
          fill={config.color}
          animate={{
            d: paths,
          }}
          transition={{
            duration: 30 + config.delay,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
      </svg>
    </motion.div>
  )
}

export function AmbientBlobs() {
  const prefersReducedMotion = useRef(false)

  useEffect(() => {
    prefersReducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {BLOB_PATHS.map((paths, i) => (
        <MorphBlob key={i} paths={paths} config={BLOB_CONFIG[i]} />
      ))}
    </div>
  )
}
