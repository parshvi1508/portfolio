'use client'

import { useCardTilt } from '@/hooks/useCardTilt'

interface TiltCardProps {
  children: React.ReactNode
  className?: string
}

export function TiltCard({ children, className }: TiltCardProps) {
  const { ref, style, onMouseMove, onMouseLeave } = useCardTilt({ maxTilt: 5, scale: 1.015 })

  return (
    <div
      ref={ref}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={className}
    >
      {children}
    </div>
  )
}
