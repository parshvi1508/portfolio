'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const STAGES = [
  { label: 'Input Text', color: '#9d7bff', desc: 'User sentence' },
  { label: 'LIME Perturbation', color: '#b197fc', desc: '300 samples, local linear model' },
  { label: 'Token Attributions', color: '#c4a3ff', desc: 'Per-token importance scores' },
  { label: 'Counterfactual', color: '#2ee6a6', desc: 'Greedy token removal → flip detection' },
  { label: 'Dual-Model Compare', color: '#f0c0f8', desc: 'DistilBERT vs Twitter-RoBERTa' },
  { label: 'Divergence Score', color: '#f5c542', desc: 'Calibrated uncertainty signal' },
]

export function XAIPipeline() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <div ref={ref} className="rounded-2xl border border-border bg-elevated p-5">
      <p className="font-mono text-[10px] tracking-widest uppercase text-muted mb-4">XAI Pipeline</p>
      <div className="space-y-3">
        {STAGES.map((stage, i) => (
          <motion.div
            key={stage.label}
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.3, delay: i * 0.12 }}
            className="flex items-start gap-3"
          >
            <div className="flex flex-col items-center shrink-0">
              <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: stage.color, background: `${stage.color}33` }} />
              {i < STAGES.length - 1 && (
                <div className="w-px h-6" style={{ background: `${stage.color}44` }} />
              )}
            </div>
            <div className="-mt-0.5">
              <p className="text-xs font-semibold" style={{ color: stage.color }}>{stage.label}</p>
              <p className="text-[11px] text-muted leading-snug">{stage.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
