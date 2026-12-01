'use client'

import { useEffect, useRef } from 'react'

const SECTION_COLORS: Record<string, string> = {
  hero: 'rgba(157,123,255,0.4)',
  experience: 'rgba(177,151,252,0.35)',
  work: 'rgba(196,163,255,0.35)',
  achievements: 'rgba(46,230,166,0.3)',
  now: 'rgba(157,123,255,0.35)',
  education: 'rgba(240,192,248,0.3)',
  positions: 'rgba(177,151,252,0.3)',
  contact: 'rgba(157,123,255,0.35)',
}

export function GlowCursor() {
  const glowRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const mouse = useRef({ x: -100, y: -100 })
  const smooth = useRef({ x: -100, y: -100 })
  const trail = useRef({ x: -100, y: -100 })
  const colorRef = useRef('rgba(157,123,255,0.4)')
  const scaleRef = useRef(1)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }

      const target = e.target as HTMLElement
      const interactive = target.closest('a, button, [role="button"], input, textarea, select')
      scaleRef.current = interactive ? 1.6 : 1

      const section = target.closest('section[id]')
      if (section) {
        const id = section.id
        colorRef.current = SECTION_COLORS[id] ?? 'rgba(157,123,255,0.4)'
      }
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const tick = () => {
      smooth.current.x = lerp(smooth.current.x, mouse.current.x, 0.25)
      smooth.current.y = lerp(smooth.current.y, mouse.current.y, 0.25)
      trail.current.x = lerp(trail.current.x, mouse.current.x, 0.08)
      trail.current.y = lerp(trail.current.y, mouse.current.y, 0.08)

      if (glowRef.current) {
        const s = scaleRef.current
        glowRef.current.style.transform = `translate(${smooth.current.x - 20}px, ${smooth.current.y - 20}px) scale(${s})`
        glowRef.current.style.background = colorRef.current
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate(${trail.current.x - 30}px, ${trail.current.y - 30}px)`
        trailRef.current.style.background = colorRef.current
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div
        ref={trailRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full hidden sm:block"
        style={{
          width: 60,
          height: 60,
          opacity: 0.15,
          filter: 'blur(20px)',
          willChange: 'transform',
          transition: 'background 0.6s ease',
        }}
      />
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full hidden sm:block"
        style={{
          width: 40,
          height: 40,
          opacity: 0.35,
          filter: 'blur(12px)',
          willChange: 'transform',
          transition: 'background 0.4s ease, transform 0.15s ease',
        }}
      />
    </>
  )
}
