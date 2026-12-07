'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { META, DEMO_PREFILL } from '@/lib/data'
import { LinkButton } from '@/components/ui/Button'
import { Button } from '@/components/ui/Button'
import type { XAIResponse, XAIDemoState, XAIError } from '@/types/xai'
import { analyzeText, checkHealth } from '@/lib/xai-api'
import { TokenAttributions } from '@/components/demo/TokenAttributions'
import { Counterfactual } from '@/components/demo/Counterfactual'
import { ModelDivergence } from '@/components/demo/ModelDivergence'
import { SkeletonLoader } from '@/components/demo/SkeletonLoader'
import { TypewriterTagline } from './TypewriterTagline'

export function HeroLab() {
  const [text, setText] = useState(DEMO_PREFILL)
  const [state, setState] = useState<XAIDemoState>('idle')
  const [result, setResult] = useState<XAIResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isOnline, setIsOnline] = useState<boolean | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const autoTriggered = useRef(false)

  useEffect(() => {
    checkHealth().then((online) => {
      setIsOnline(online)
      if (online && !autoTriggered.current) {
        autoTriggered.current = true
        setTimeout(() => handleAnalyze(), 800)
      }
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleAnalyze() {
    if (!text.trim() || state === 'loading') return
    setState('loading')
    setResult(null)
    setError(null)

    try {
      const data = await analyzeText(text.trim())
      setResult(data)
      setState('success')
    } catch (err) {
      const xaiErr = err as XAIError
      setError(xaiErr.message ?? 'Something went wrong.')
      setState(xaiErr.type === 'timeout' ? 'timeout' : 'error')
    }
  }

  function handleInputChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setText(e.target.value)
    if (state !== 'idle') {
      setState('idle')
      setResult(null)
      setError(null)
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-[80vh] flex flex-col pt-20 pb-16 px-6 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(157,123,255,0.18) 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-content w-full">
        {/* Identity bar */}
        <div className="flex items-center gap-4 mb-8">
          <div className="relative shrink-0">
            <div
              className="absolute inset-0 rounded-full"
              style={{ boxShadow: '0 0 40px rgba(157,123,255,0.4)' }}
              aria-hidden
            />
            <Image
              src="/photo.jpeg"
              alt="Parshvi Jain"
              width={56}
              height={56}
              className="rounded-full border-2 relative z-10 object-cover"
              style={{ borderColor: 'var(--accent)', aspectRatio: '1 / 1' }}
              priority
            />
          </div>
          <div className="min-w-0">
            <h1
              id="hero-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-primary"
            >
              Parshvi Jain
            </h1>
            <TypewriterTagline />
          </div>
          <div className="hidden sm:flex items-center gap-3 ml-auto">
            <LinkButton href="#experience" variant="outline" size="sm">
              See the work <span aria-hidden>{'↓'}</span>
            </LinkButton>
            <LinkButton
              href={META.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              size="sm"
            >
              Book a call
            </LinkButton>
          </div>
        </div>

        {/* Live XAI Demo */}
        <div className="rounded-2xl border border-border bg-elevated p-5 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold text-primary tracking-[-0.01em]">
                XAI Forensics &mdash; Live
              </h2>
              <span
                className={[
                  'inline-flex items-center gap-1.5 font-mono text-xs px-2 py-0.5 rounded border',
                  isOnline === null
                    ? 'text-muted border-border'
                    : isOnline
                    ? 'text-success border-success/30 bg-success/10'
                    : 'text-muted border-border bg-elevated',
                ].join(' ')}
                aria-live="polite"
              >
                <span
                  className={[
                    'w-1.5 h-1.5 rounded-full',
                    isOnline === null ? 'bg-muted' : isOnline ? 'bg-success animate-pulse' : 'bg-muted',
                  ].join(' ')}
                  aria-hidden
                />
                {isOnline === null ? 'checking' : isOnline ? 'online' : 'offline'}
              </span>
            </div>
            <a
              href="https://github.com/parshvi1508/xai-forensics"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-secondary hover:text-primary transition-colors font-mono"
            >
              View source
            </a>
          </div>

          <div className="space-y-3">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={handleInputChange}
              rows={2}
              placeholder="Type a sentence to analyze..."
              className="w-full bg-sunken border border-border rounded-xl px-4 py-3 text-sm text-primary placeholder:text-muted font-mono resize-none focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-all"
              aria-label="Text to analyze with XAI Forensics"
            />
            <div className="flex items-center justify-between">
              <Button
                onClick={handleAnalyze}
                disabled={!text.trim() || state === 'loading'}
                variant="accent"
                size="md"
              >
                {state === 'loading' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" aria-hidden />
                    Analyzing...
                  </>
                ) : (
                  'Analyze'
                )}
              </Button>
              {state === 'success' && result && (
                <span className="font-mono text-xs text-muted">
                  <span className="text-accent2">{result.latencyMs}ms</span>
                </span>
              )}
            </div>
          </div>

          {state === 'loading' && <SkeletonLoader />}

          {(state === 'error' || state === 'timeout') && error && (
            <div className="p-4 rounded-xl border border-danger/30 bg-danger/10 text-sm text-danger font-mono" role="alert">
              {error}
            </div>
          )}

          {state === 'success' && result && (
            <div className="space-y-4">
              <TokenAttributions
                attributions={result.attributions}
                prediction={result.prediction}
                confidence={result.confidence}
              />
              <Counterfactual result={result.counterfactual} />
              <ModelDivergence divergence={result.divergence} />
            </div>
          )}

          {state === 'idle' && !result && isOnline === false && (
            <div className="p-4 rounded-xl border border-border bg-sunken text-sm text-muted font-mono text-center">
              XAI API is offline. Try again later or view the{' '}
              <a href="/work/xai-forensics" className="text-accent2 underline underline-offset-2">case study</a>.
            </div>
          )}
        </div>

        <p className="mt-4 text-xs text-muted font-mono text-center">
          LIME perturbation + counterfactual removal + cross-model divergence. Not attention weights.
        </p>

        {/* Mobile CTAs */}
        <div className="flex sm:hidden items-center justify-center gap-3 mt-6">
          <LinkButton href="#experience" variant="outline" size="sm">
            See the work
          </LinkButton>
          <LinkButton
            href={META.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="accent"
            size="sm"
          >
            Book a call
          </LinkButton>
        </div>
      </div>
    </section>
  )
}
