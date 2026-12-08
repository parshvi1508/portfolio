'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import { EXPERIENCE, PROJECTS, ACHIEVEMENTS, META } from '@/lib/data'

const TerminalMode = dynamic(
  () => import('@/components/terminal/TerminalMode').then((m) => m.TerminalMode),
  { ssr: false }
)

interface CommandItem {
  id: string
  label: string
  category: string
  action: () => void
}

function buildIndex(): CommandItem[] {
  const items: CommandItem[] = []

  const sections = [
    { id: 'hero', label: 'Go to top' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'now', label: 'What I\'m doing now' },
    { id: 'education', label: 'Education' },
    { id: 'positions', label: 'Positions' },
    { id: 'contact', label: 'Contact' },
  ]

  sections.forEach((s) => {
    items.push({
      id: `nav-${s.id}`,
      label: s.label,
      category: 'Navigate',
      action: () => {
        document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })
      },
    })
  })

  EXPERIENCE.forEach((exp) => {
    items.push({
      id: `exp-${exp.company}`,
      label: `${exp.role} at ${exp.company}`,
      category: 'Experience',
      action: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
      },
    })
  })

  PROJECTS.forEach((proj) => {
    items.push({
      id: `proj-${proj.slug}`,
      label: proj.name,
      category: 'Projects',
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
      },
    })
  })

  ACHIEVEMENTS.forEach((ach, i) => {
    items.push({
      id: `ach-${i}`,
      label: ach.label,
      category: 'Achievements',
      action: () => {
        document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })
      },
    })
  })

  items.push({
    id: 'action-resume',
    label: 'Download resume',
    category: 'Actions',
    action: () => window.open('/resume.pdf', '_blank'),
  })

  items.push({
    id: 'action-call',
    label: 'Book a call',
    category: 'Actions',
    action: () => window.open(META.calUrl, '_blank'),
  })

  items.push({
    id: 'action-chat',
    label: 'Chat with Mochi',
    category: 'Actions',
    action: () => {
      const mascotBtn = document.querySelector('[aria-label="Chat with Mochi"]') as HTMLButtonElement
      mascotBtn?.click()
    },
  })

  items.push({
    id: 'action-terminal',
    label: 'Terminal mode',
    category: 'Easter egg',
    action: () => {
      window.dispatchEvent(new CustomEvent('open-terminal'))
    },
  })

  return items
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const allItems = useMemo(() => buildIndex(), [])

  const filtered = useMemo(() => {
    if (!query.trim()) return allItems
    const q = query.toLowerCase()
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
  }, [query, allItems])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    function onCustomOpen() {
      setOpen(true)
    }
    function onTerminal() {
      setOpen(false)
      setTerminalOpen(true)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-command-palette', onCustomOpen)
    window.addEventListener('open-terminal', onTerminal)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-command-palette', onCustomOpen)
      window.removeEventListener('open-terminal', onTerminal)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
    if (query === '~') {
      setOpen(false)
      setTerminalOpen(true)
      setQuery('')
    }
  }, [query])

  function execute(item: CommandItem) {
    setOpen(false)
    item.action()
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      execute(filtered[selectedIndex])
    }
  }

  useEffect(() => {
    const el = listRef.current?.children[selectedIndex] as HTMLElement | undefined
    el?.scrollIntoView({ block: 'nearest' })
  }, [selectedIndex])

  return (
    <>
    {terminalOpen && <TerminalMode onExit={() => setTerminalOpen(false)} />}
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed z-[61] top-[20%] left-1/2 -translate-x-1/2 w-[min(520px,calc(100vw-2rem))] rounded-2xl border overflow-hidden shadow-2xl"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted shrink-0">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search projects, sections, actions..."
                className="flex-1 bg-transparent text-sm text-primary placeholder:text-muted focus:outline-none font-sans"
              />
              <kbd className="hidden sm:inline text-[10px] font-mono text-muted px-1.5 py-0.5 rounded border" style={{ borderColor: 'var(--border)' }}>
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-[320px] overflow-y-auto py-2">
              {filtered.length === 0 && (
                <div className="px-4 py-8 text-center text-sm text-muted">No results</div>
              )}
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => execute(item)}
                  onMouseEnter={() => setSelectedIndex(i)}
                  className={[
                    'w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 transition-colors',
                    i === selectedIndex ? 'bg-accent/10' : 'hover:bg-elevated',
                  ].join(' ')}
                >
                  <span className="text-sm text-primary truncate">{item.label}</span>
                  <span className="text-[11px] font-mono text-muted shrink-0">{item.category}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
    </>
  )
}
