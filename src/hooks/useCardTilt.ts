'use client'

import { useCallback, useRef, useState, useEffect, CSSProperties } from 'react'

interface TiltConfig {
  maxTilt?: number
  scale?: number
  speed?: number
}

export function useCardTilt<T extends HTMLElement = HTMLDivElement>(config?: TiltConfig) {
  const { maxTilt = 6, scale = 1.02, speed = 300 } = config ?? {}
  const ref = useRef<T>(null)
  const [isTouch, setIsTouch] = useState(false)
  const [style, setStyle] = useState<CSSProperties>({
    transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
    transition: `transform ${speed}ms ease-out`,
  })

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches)
  }, [])

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouch || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      const rotateX = -y * maxTilt * 2
      const rotateY = x * maxTilt * 2

      setStyle({
        transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
        transition: 'transform 100ms ease-out',
        boxShadow: `${-rotateY * 0.5}px ${rotateX * 0.5}px 20px rgba(0,0,0,0.15)`,
      })
    },
    [isTouch, maxTilt, scale]
  )

  const onMouseLeave = useCallback(() => {
    setStyle({
      transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)',
      transition: `transform ${speed}ms ease-out`,
      boxShadow: 'none',
    })
  }, [speed])

  if (isTouch) {
    return { ref, style: {} as CSSProperties, onMouseMove: undefined, onMouseLeave: undefined }
  }

  return { ref, style, onMouseMove, onMouseLeave }
}
