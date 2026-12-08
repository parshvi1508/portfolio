'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { DECISIONS } from '@/lib/data'
import type { Decision } from '@/lib/data'

const ALL_TAGS = ['all', 'ml-methodology', 'architecture', 'infrastructure'] as const

const TAG_LABELS: Record<string, string> = {
  all: 'All',
  'ml-methodology': 'ML Methodology',
  architecture: 'Architecture',
  infrastructure: 'Infrastructure',
}

function DecisionCard({ decision, index }: { decision: Decision; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      className="flex flex-col gap-3 p-5 rounded-2xl border group"
      style={{
        background: 'var(--bg-elevated)',
        borderColor: 'rgba(177,151,252,0.2)',
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-sm leading-snug text-primary">
          {decision.title}
        </h3>
        <span className="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded text-muted border border-border">
          {decision.project}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-secondary flex-1">
        {decision.content}
      </p>

      <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'rgba(177,151,252,0.1)' }}>
        <div className="flex gap-1.5">
          {decision.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-1.5 py-0.5 rounded"
              style={{ background: 'rgba(157,123,255,0.1)', color: 'var(--accent)', border: '1px solid rgba(157,123,255,0.2)' }}
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          href={decision.caseStudyUrl}
          className="text-xs font-mono text-accent2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Full context →
        </Link>
      </div>
    </motion.div>
  )
}

export function DecisionGrid() {
  const [filter, setFilter] = useState<string>('all')

  const filtered = filter === 'all'
    ? DECISIONS
    : DECISIONS.filter((d) => d.tags.includes(filter))

  return (
    <section id="decisions" className="py-20 px-6" aria-labelledby="decisions-heading">
      <div className="mx-auto max-w-content">
        <div className="mb-8">
          <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--lavender-pink)' }}>
            Decisions
          </span>
          <h2
            id="decisions-heading"
            className="mt-2 font-script text-4xl sm:text-5xl"
            style={{ color: 'var(--lavender-purple)' }}
          >
            Decisions I would defend.
          </h2>
          <p className="mt-3 text-sm text-secondary max-w-lg">
            Technical decisions extracted from real projects. Each links to its full case study context.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className="font-mono text-xs px-3 py-1.5 rounded-lg border transition-all"
              style={{
                background: filter === tag ? 'rgba(157,123,255,0.15)' : 'transparent',
                borderColor: filter === tag ? 'rgba(157,123,255,0.4)' : 'var(--border)',
                color: filter === tag ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              {TAG_LABELS[tag]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((d, i) => (
            <DecisionCard key={d.title} decision={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
