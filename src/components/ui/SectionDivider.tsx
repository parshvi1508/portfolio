'use client'

export function SectionDivider() {
  return (
    <div className="relative py-12 overflow-hidden" aria-hidden>
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className="w-full h-8 opacity-20"
      >
        <defs>
          <linearGradient id="divider-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 30 Q300 0 600 30 Q900 60 1200 30"
          fill="none"
          stroke="url(#divider-grad)"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
