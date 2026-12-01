'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const MODELS = [
  { label: 'Linear Regression', mape: 6.1, color: '#666' },
  { label: 'Exp. Smoothing', mape: 5.3, color: '#888' },
  { label: 'ARIMA', mape: 4.8, color: '#aaa' },
  { label: 'LSTM (ours)', mape: 2.2, color: '#2ee6a6' },
]

const MAX_MAPE = 7

export function MAPEChart() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <div ref={ref} className="rounded-2xl border border-border bg-elevated p-5">
      <p className="font-mono text-[10px] tracking-widest uppercase text-muted mb-1">MAPE Comparison</p>
      <p className="text-[11px] text-muted mb-4">96,360 hourly records, 40+ states</p>
      <div className="space-y-3">
        {MODELS.map((m, i) => (
          <div key={m.label}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs" style={{ color: m.color === '#2ee6a6' ? m.color : 'var(--text-muted)' }}>
                {m.label}
              </span>
              <span className="font-mono text-xs font-semibold" style={{ color: m.color }}>
                {m.mape}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-sunken overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: m.color }}
                initial={{ width: 0 }}
                animate={inView ? { width: `${(m.mape / MAX_MAPE) * 100}%` } : { width: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-muted mt-3 font-mono">Lower is better</p>
    </div>
  )
}
