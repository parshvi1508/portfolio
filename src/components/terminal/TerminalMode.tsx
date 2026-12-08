'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { executeCommand } from './commands'

interface Line {
  id: number
  input?: string
  output?: string
}

export function TerminalMode({ onExit }: { onExit: () => void }) {
  const [lines, setLines] = useState<Line[]>([
    { id: 0, output: "Welcome to parshvi.sh v1.0\nType 'help' for available commands.\n" },
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(1)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [lines])

  const handleSubmit = useCallback(() => {
    const trimmed = input.trim()
    if (!trimmed) return

    const result = executeCommand(trimmed)
    setHistory((h) => [...h, trimmed])
    setHistIdx(-1)

    if (result === '__CLEAR__') {
      setLines([])
      setInput('')
      return
    }
    if (result === '__EXIT__') {
      onExit()
      return
    }

    setLines((prev) => [
      ...prev,
      { id: idRef.current++, input: trimmed, output: result },
    ])
    setInput('')
  }, [input, onExit])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = histIdx === -1 ? history.length - 1 : Math.max(0, histIdx - 1)
      setHistIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIdx === -1) return
      const next = histIdx + 1
      if (next >= history.length) {
        setHistIdx(-1)
        setInput('')
      } else {
        setHistIdx(next)
        setInput(history[next])
      }
    } else if (e.key === 'Escape') {
      onExit()
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.95)' }}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-3xl h-[80vh] rounded-2xl border overflow-hidden flex flex-col"
          style={{
            background: '#0a0e1a',
            borderColor: 'rgba(157,123,255,0.3)',
            fontFamily: 'var(--font-mono), "JetBrains Mono", monospace',
          }}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: 'rgba(157,123,255,0.15)' }}>
            <div className="flex gap-1.5">
              <button onClick={onExit} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors" aria-label="Close terminal" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-xs text-muted ml-2">parshvi.sh</span>
            <span className="text-[10px] text-muted ml-auto">ESC to exit</span>
          </div>

          {/* Output */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-2" style={{ scrollbarWidth: 'none' }}>
            {lines.map((line) => (
              <div key={line.id}>
                {line.input && (
                  <div className="flex gap-2">
                    <span style={{ color: '#2ee6a6' }}>$</span>
                    <span className="text-sm" style={{ color: 'var(--lavender-white)' }}>{line.input}</span>
                  </div>
                )}
                {line.output && (
                  <pre className="text-sm whitespace-pre-wrap mt-1" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    {line.output}
                  </pre>
                )}
              </div>
            ))}

            {/* Input line */}
            <div className="flex gap-2 items-center">
              <span style={{ color: '#2ee6a6' }}>$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent outline-none text-sm caret-accent"
                style={{ color: 'var(--lavender-white)' }}
                autoComplete="off"
                spellCheck={false}
                aria-label="Terminal input"
              />
            </div>
          </div>

          {/* ASCII Mochi */}
          <div className="px-4 py-2 border-t text-[10px] leading-tight" style={{ borderColor: 'rgba(157,123,255,0.1)', color: 'rgba(157,123,255,0.3)' }}>
            {'(=^.^=) mochi says: type help'}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
