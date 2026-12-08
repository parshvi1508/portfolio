'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const LAYERS = [
  { label: 'API Gateway', items: ['JWT Auth', 'Rate Limiting', 'RBAC DI'], color: '#9d7bff' },
  { label: 'Business Logic', items: ['20 Modules', '50+ Endpoints', 'ML Ranker'], color: '#b197fc' },
  { label: 'Data Layer', items: ['PostgreSQL', 'Redis Cache', 'Alembic'], color: '#2ee6a6' },
  { label: 'External', items: ['Razorpay HMAC', 'XML.Agency', 'Azure CI/CD'], color: '#f5c542' },
]

export function ArchDiagram() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20px' })

  return (
    <div ref={ref} className="rounded-2xl border border-border bg-elevated p-5">
      <p className="font-mono text-[10px] tracking-widest uppercase text-muted mb-4">Architecture</p>
      <div className="space-y-3">
        {LAYERS.map((layer, i) => (
          <motion.div
            key={layer.label}
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.3, delay: i * 0.12 }}
            className="rounded-xl border p-3"
            style={{ borderColor: `${layer.color}33`, background: `${layer.color}08` }}
          >
            <p className="text-xs font-semibold mb-1.5" style={{ color: layer.color }}>{layer.label}</p>
            <div className="flex flex-wrap gap-1">
              {layer.items.map((item) => (
                <span key={item} className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                  style={{ background: `${layer.color}15`, color: `${layer.color}cc` }}>
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
