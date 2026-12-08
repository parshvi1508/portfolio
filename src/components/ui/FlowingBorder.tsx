'use client'

import { ReactNode } from 'react'

export function FlowingBorder({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative group ${className}`}>
      <div
        className="absolute -inset-[1px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'conic-gradient(from var(--border-angle, 0deg), var(--accent), var(--lavender-pink), var(--success), var(--accent))',
          animation: 'spin-border 8s linear infinite',
        }}
        aria-hidden
      />
      <div className="relative rounded-2xl bg-elevated">
        {children}
      </div>
    </div>
  )
}
