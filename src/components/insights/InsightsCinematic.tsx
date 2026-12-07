'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import Image from 'next/image'

/* ── Utility components ─────────────────── */

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1200
    const start = performance.now()
    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setVal(Math.round(target * ease * 10) / 10)
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target])

  return <span ref={ref}>{val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}{suffix}</span>
}

function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const words = text.split(' ')

  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="insight-word"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {w}{' '}
        </motion.span>
      ))}
    </span>
  )
}

function FadeUp({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function LineReveal({ className, delay = 0 }: { className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      className={`insight-line-reveal ${className || ''}`}
      initial={{ scaleX: 0 }}
      animate={inView ? { scaleX: 1 } : {}}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    />
  )
}

/* ── Spread 01: Renewable Energy Publication ─── */

function SpreadRenewable() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const imgScale = useTransform(scrollYProgress, [0.1, 0.5], [1.1, 1])

  return (
    <div ref={ref} className="insight-spread insight-s1">
      <div className="insight-spread-inner">
        <div className="insight-s1-layout">
          <div className="insight-s1-left">
            <FadeUp>
              <div className="insight-eyebrow">
                <span className="insight-eyebrow-line" />
                <span>INSIGHTS / 01 &mdash; PUBLICATION</span>
              </div>
            </FadeUp>

            <h3 className="insight-s1-title">
              <WordReveal text="Forecasting Renewable Energy and Energy Demand in India" />
              <em className="insight-italic"> Using AI.</em>
            </h3>

            <FadeUp delay={0.3}>
              <p className="insight-s1-pub">
                TAYLOR &amp; FRANCIS &middot; BOOK CHAPTER &middot; 2026
              </p>
            </FadeUp>

            <FadeUp delay={0.4}>
              <p className="insight-s1-intro">
                India&apos;s energy transition presents a forecasting challenge. Renewable generation
                and electricity demand must be understood together to support more informed energy planning.
              </p>
            </FadeUp>

            <FadeUp delay={0.5}>
              <div className="insight-s1-sidebar">
                <div className="insight-sidebar-block">
                  <span className="insight-sidebar-label">DOMAIN</span>
                  <span className="insight-sidebar-value">Energy Forecasting</span>
                  <span className="insight-sidebar-value">Sustainability</span>
                  <span className="insight-sidebar-value">Time Series</span>
                </div>
                <div className="insight-sidebar-block">
                  <span className="insight-sidebar-label">METHODS</span>
                  <span className="insight-sidebar-value">LSTM</span>
                  <span className="insight-sidebar-value">Unified Model</span>
                  <span className="insight-sidebar-value">28 Indian States</span>
                </div>
                <div className="insight-sidebar-block">
                  <span className="insight-sidebar-label">KEY RESULT</span>
                  <span className="insight-sidebar-value">2.2% MAPE</span>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="insight-s1-right">
            <FadeUp delay={0.2}>
              <p className="insight-s1-desc">
                This chapter explores the application of artificial intelligence to renewable energy
                and electricity demand forecasting in India. It also outlines directions for future
                research in this evolving area.
              </p>
            </FadeUp>

            <FadeUp delay={0.35}>
              <div className="insight-s1-metrics">
                <div className="insight-metric">
                  <span className="insight-metric-num"><CountUp target={28} /></span>
                  <span className="insight-metric-label">States</span>
                </div>
                <div className="insight-metric">
                  <span className="insight-metric-num">LSTM</span>
                  <span className="insight-metric-label">Unified Model</span>
                </div>
                <div className="insight-metric">
                  <span className="insight-metric-num"><CountUp target={2.2} suffix="%" /></span>
                  <span className="insight-metric-label">MAPE</span>
                </div>
                <div className="insight-metric">
                  <span className="insight-metric-num">Future</span>
                  <span className="insight-metric-label">Research Roadmap</span>
                </div>
              </div>
            </FadeUp>

            <LineReveal delay={0.4} />

            <FadeUp delay={0.5}>
              <div className="insight-s1-questions">
                <span className="insight-sidebar-label">RESEARCH QUESTIONS</span>
                <ul className="insight-question-list">
                  <li>How can AI support renewable energy forecasting?</li>
                  <li>How should changing energy demand be accounted for?</li>
                  <li>What directions can strengthen future forecasting research?</li>
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>

        <motion.div className="insight-s1-image" style={{ y: imgY }}>
          <motion.div style={{ scale: imgScale }} className="insight-s1-image-inner">
            <Image
              src="/projects/renewable-forecasting-hero.png"
              alt="Renewable energy forecasting visualization"
              fill
              sizes="100vw"
              className="insight-hero-img"
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="insight-spread-footer">
        <span className="insight-page-num">48</span>
        <span className="insight-page-title">Insights &mdash; Renewable Energy Forecasting</span>
        <a
          href="https://www.taylorfrancis.com/chapters/oa-edit/10.1201/9781042029907-45/forecasting-renewable-energy-energy-demand-india-using-ai-roadmap-future-research-parshvi-jain-aashutosh-jha"
          target="_blank"
          rel="noopener noreferrer"
          className="insight-read-link"
        >
          READ PUBLICATION <span aria-hidden>↗</span>
        </a>
        <span className="insight-page-num">49</span>
      </div>
    </div>
  )
}

/* ── Spread 02: XAI Flip Rate ──────────────── */

function SpreadXAI() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const textX = useTransform(scrollYProgress, [0.1, 0.4], ['-3%', '0%'])
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <div ref={ref} className="insight-spread insight-s2">
      <div className="insight-spread-inner">
        <div className="insight-s2-layout">
          <div className="insight-s2-left">
            <FadeUp>
              <div className="insight-eyebrow">
                <span className="insight-eyebrow-line" />
                <span>INSIGHTS / 02 &mdash; EXPLAINABLE AI</span>
              </div>
            </FadeUp>

            <motion.h3 className="insight-s2-title" style={{ x: textX }}>
              <WordReveal text="Flip Rate Lies When the Model Saturates." />
            </motion.h3>

            <FadeUp delay={0.25}>
              <p className="insight-s2-sub">
                A Confidence-Stratified Methodology for Deletion-Based XAI Evaluation.
              </p>
            </FadeUp>

            <FadeUp delay={0.35}>
              <p className="insight-s2-body">
                What happens when an explanation identifies an important feature, but removing that
                feature barely changes the model&apos;s prediction? I investigated how confidence levels
                and input categories affect deletion-based evaluation, and why a single aggregate
                flip rate can hide very different model behaviours.
              </p>
            </FadeUp>

            <FadeUp delay={0.5}>
              <div className="insight-s2-setup">
                <span className="insight-sidebar-label">SETUP</span>
                <div className="insight-s2-setup-row">
                  <div className="insight-metric">
                    <span className="insight-metric-num"><CountUp target={30} /></span>
                    <span className="insight-metric-label">Inputs</span>
                  </div>
                  <div className="insight-metric">
                    <span className="insight-metric-num"><CountUp target={5} /></span>
                    <span className="insight-metric-label">Random Seeds</span>
                  </div>
                  <div className="insight-metric">
                    <span className="insight-metric-num"><CountUp target={6} /></span>
                    <span className="insight-metric-label">Input Categories</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="insight-s2-right">
            <div className="insight-s2-image-block">
              <motion.div className="insight-s2-image-inner" style={{ y: imgY }}>
                <Image
                  src="/projects/xai-forensics-hero.png"
                  alt="XAI forensics analysis"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="insight-hero-img"
                />
              </motion.div>
              <div className="insight-s2-image-overlay" />
            </div>

            <FadeUp delay={0.2}>
              <div className="insight-s2-findings">
                <span className="insight-sidebar-label">KEY FINDINGS</span>
                <ul className="insight-finding-list">
                  <li>89.3% directional correctness</li>
                  <li>Flip rate varies sharply across confidence bands</li>
                  <li>Aggregate metrics can hide heterogeneity</li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.35}>
              <div className="insight-s2-stack">
                <span className="insight-sidebar-label">TECH STACK</span>
                <div className="insight-tag-row">
                  <span className="insight-tag">LIME</span>
                  <span className="insight-tag">DistilBERT</span>
                  <span className="insight-tag">Python</span>
                  <span className="insight-tag">Evaluation</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      <div className="insight-spread-footer">
        <span className="insight-page-num">52</span>
        <span className="insight-page-title">Insights &mdash; Deletion-based XAI Evaluation</span>
        <a
          href="https://dev.to/parshvi1508/flip-rate-lies-when-the-model-saturates-a-confidence-stratified-methodology-for-deletion-based-xai-4g7o"
          target="_blank"
          rel="noopener noreferrer"
          className="insight-read-link"
        >
          READ INVESTIGATION <span aria-hidden>↗</span>
        </a>
        <span className="insight-page-num">53</span>
      </div>
    </div>
  )
}

/* ── Spread 03: RAG ────────────────────────── */

function SpreadRAG() {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} className="insight-spread insight-s3">
      <div className="insight-spread-inner">
        <div className="insight-s3-layout">
          <div className="insight-s3-left">
            <FadeUp>
              <div className="insight-eyebrow">
                <span className="insight-eyebrow-line" />
                <span>INSIGHTS / 03 &mdash; RETRIEVAL &amp; EVIDENCE</span>
              </div>
            </FadeUp>

            <h3 className="insight-s3-title">
              <WordReveal text="When RAG Starts Getting Things Wrong." />
            </h3>

            <FadeUp delay={0.2}>
              <p className="insight-s3-sub">Looking Beyond the Final Answer.</p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="insight-s3-body">
                A generated answer can sound convincing without being supported by its retrieved
                evidence. I explored how Natural Language Inference can help distinguish between
                claims that are supported, claims that contradict the context, and claims that
                the evidence simply does not establish.
              </p>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="insight-s3-method">
                <span className="insight-sidebar-label">METHOD</span>
                <ol className="insight-method-list">
                  <li>Decompose the answer into atomic claims.</li>
                  <li>Verify each claim against retrieved context using NLI.</li>
                  <li>Analyse patterns and failure cases.</li>
                </ol>
              </div>
            </FadeUp>
          </div>

          <div className="insight-s3-center">
            <FadeUp delay={0.3}>
              <div className="insight-s3-diagram">
                <div className="insight-s3-diagram-title">Three relationships. One retrieved context.</div>

                <div className="insight-claim-row">
                  <span className="insight-claim-label">Generated Answer</span>
                  <div className="insight-claim-arrow" />
                </div>

                <div className="insight-claim-card insight-claim-entail">
                  <span className="insight-claim-id">Claim 01</span>
                  <span className="insight-claim-check">&#10003;</span>
                  <span className="insight-claim-type">Entailment</span>
                </div>

                <div className="insight-claim-card insight-claim-contra">
                  <span className="insight-claim-id">Claim 02</span>
                  <span className="insight-claim-x">&times;</span>
                  <span className="insight-claim-type">Contradiction</span>
                </div>

                <div className="insight-claim-card insight-claim-neutral">
                  <span className="insight-claim-id">Claim 03</span>
                  <span className="insight-claim-tilde">~</span>
                  <span className="insight-claim-type">Neutral</span>
                </div>

                <div className="insight-claim-row">
                  <div className="insight-claim-arrow" />
                  <span className="insight-claim-label">Retrieved Context</span>
                </div>
              </div>
            </FadeUp>
          </div>

          <div className="insight-s3-right">
            <FadeUp delay={0.2}>
              <div className="insight-s3-experiment">
                <span className="insight-sidebar-label">EXPERIMENT</span>
                <p className="insight-s3-exp-text">RAGTruth-Enhance: 158 claim-context inference calls</p>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="insight-s3-observations">
                <span className="insight-sidebar-label">OBSERVATIONS</span>
                <ul className="insight-finding-list">
                  <li>Not all errors are hallucinations.</li>
                  <li>Contradictions often arise from partial context.</li>
                  <li>Tokenizer truncation can change outcomes.</li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="insight-s3-stack-tags">
                <span className="insight-sidebar-label">TECH STACK</span>
                <div className="insight-tag-row">
                  <span className="insight-tag">RAG</span>
                  <span className="insight-tag">NLI</span>
                  <span className="insight-tag">DeBERTa</span>
                  <span className="insight-tag">Evaluation</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      <div className="insight-spread-footer">
        <span className="insight-page-num">56</span>
        <span className="insight-page-title">Insights &mdash; RAG Evaluation</span>
        <a
          href="https://medium.com/building-for-fun/when-rag-starts-getting-things-wrong-looking-beyond-the-final-answer-71625db67a86"
          target="_blank"
          rel="noopener noreferrer"
          className="insight-read-link"
        >
          READ INVESTIGATION <span aria-hidden>↗</span>
        </a>
        <span className="insight-page-num">57</span>
      </div>
    </div>
  )
}

/* ── Spread 04: LIME Audit ─────────────────── */

function SpreadLIME() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const typoX = useTransform(scrollYProgress, [0.1, 0.5], ['2%', '-1%'])

  return (
    <div ref={ref} className="insight-spread insight-s4">
      <div className="insight-spread-inner">
        <div className="insight-s4-layout">
          <div className="insight-s4-left">
            <FadeUp>
              <div className="insight-eyebrow">
                <span className="insight-eyebrow-line" />
                <span>INSIGHTS / 04 &mdash; MODEL INTERPRETABILITY</span>
              </div>
            </FadeUp>

            <h3 className="insight-s4-title">
              <WordReveal text="I Audited LIME on 30 Inputs" />
              <br />
              <span className="insight-s4-title-cont">and Found It Fails on the Easiest Ones.</span>
            </h3>

            <FadeUp delay={0.3}>
              <p className="insight-s4-body">
                Does an explainability method produce the same explanation when we run it again?
                I tested LIME across different sentiment inputs and random seeds, examining both
                explanation stability and whether removing the most important token actually
                changed the model&apos;s prediction.
              </p>
            </FadeUp>

            <FadeUp delay={0.45}>
              <div className="insight-s4-setup">
                <span className="insight-sidebar-label">EXPERIMENT SETUP</span>
                <div className="insight-s2-setup-row">
                  <div className="insight-metric">
                    <span className="insight-metric-num"><CountUp target={30} /></span>
                    <span className="insight-metric-label">Inputs</span>
                  </div>
                  <div className="insight-metric">
                    <span className="insight-metric-num"><CountUp target={5} /></span>
                    <span className="insight-metric-label">Seeds</span>
                  </div>
                  <div className="insight-metric">
                    <span className="insight-metric-num">95%</span>
                    <span className="insight-metric-label">Bootstrap CI</span>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          <motion.div className="insight-s4-center" style={{ x: typoX }}>
            <div className="insight-s4-typo" aria-hidden>
              <span className="insight-typo-big">explanation</span>
              <span className="insight-typo-frag">ex</span>
              <span className="insight-typo-frag insight-typo-mid">plan</span>
              <span className="insight-typo-frag">ation</span>
            </div>
            <p className="insight-s4-typo-cap">same input &middot; different seeds &middot; changing rankings</p>
          </motion.div>

          <div className="insight-s4-right">
            <FadeUp delay={0.2}>
              <div className="insight-s4-results">
                <span className="insight-sidebar-label">KEY RESULTS</span>
                <ul className="insight-finding-list">
                  <li>Mean Jaccard stability: 0.81</li>
                  <li>Fails more often on simple inputs</li>
                  <li>Tokenisation mismatch introduces instability</li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="insight-s4-takeaway">
                <span className="insight-sidebar-label">TAKEAWAY</span>
                <p className="insight-s4-takeaway-text">
                  LIME can be directionally useful, but its reliability is highly input-dependent
                  and should be evaluated with care.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="insight-s4-stack-tags">
                <span className="insight-sidebar-label">TECH STACK</span>
                <div className="insight-tag-row">
                  <span className="insight-tag">LIME</span>
                  <span className="insight-tag">DistilBERT</span>
                  <span className="insight-tag">Python</span>
                  <span className="insight-tag">Statistics</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>

      <div className="insight-spread-footer">
        <span className="insight-page-num">60</span>
        <span className="insight-page-title">Insights &mdash; LIME Audit</span>
        <a
          href="https://medium.com/building-for-fun/i-audited-lime-on-30-inputs-and-found-it-fails-on-the-easiest-ones-20f3bf370274"
          target="_blank"
          rel="noopener noreferrer"
          className="insight-read-link"
        >
          READ AUDIT <span aria-hidden>↗</span>
        </a>
        <span className="insight-page-num">61</span>
      </div>
    </div>
  )
}

/* ── Main Insights Section ─────────────────── */

export function InsightsCinematic() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={ref} id="insights" className="insights-cinematic" aria-labelledby="insights-heading">
      <video
        className="section-video-bg section-video-bg--light"
        src="/insights-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      <div className="section-video-overlay section-video-overlay--light" aria-hidden />
      <div className="insights-transition">
        <motion.div className="insights-transition-line" style={{ scaleY: lineScale }} />
      </div>

      <div className="insights-header">
        <FadeUp>
          <div className="insight-eyebrow">
            <span className="insight-eyebrow-line" />
            <span>06 / Research &amp; Writing</span>
          </div>
        </FadeUp>
        <h2 id="insights-heading" className="insights-title">
          <WordReveal text="INSIGHTS" />
        </h2>
        <FadeUp delay={0.3}>
          <p className="insights-intro">
            Published research, independent investigations, and technical deep-dives&mdash;each
            asking a question the documentation didn&apos;t answer.
          </p>
        </FadeUp>
      </div>

      <div className="insights-spreads">
        <SpreadRenewable />
        <SpreadXAI />
        <SpreadRAG />
        <SpreadLIME />
      </div>
    </section>
  )
}
