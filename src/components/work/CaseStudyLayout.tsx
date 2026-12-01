import Link from 'next/link'
import { Nav } from '@/components/nav/Nav'
import { Tag } from '@/components/ui/Tag'
import { Contact } from '@/components/contact/Contact'

interface Decision {
  readonly title: string
  readonly content: string
}

interface CaseStudyData {
  name: string
  tagline: string
  problem: string
  approach: string
  decisions: readonly Decision[]
  results: readonly string[]
  wouldDoDifferently: readonly string[]
  stack: readonly string[]
  github?: string
  demo?: string
  paper?: string
}

interface CaseStudyLayoutProps {
  data: CaseStudyData
  sidebar?: React.ReactNode
}

export function CaseStudyLayout({ data, sidebar }: CaseStudyLayoutProps) {
  return (
    <>
      <Nav />
      <main className="px-6 pb-24">
        <div className="mx-auto max-w-content pt-16">
          {/* Back link */}
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary font-mono transition-colors mb-10"
          >
            <span aria-hidden>&larr;</span>
            All work
          </Link>

          {/* Header */}
          <div className="mb-12">
            <div className="flex flex-wrap gap-1.5 mb-4">
              {data.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-[-0.02em] leading-tight mb-4">
              {data.name}
            </h1>
            <p className="text-lg text-secondary leading-snug">{data.tagline}</p>

            <div className="flex flex-wrap gap-4 mt-6">
              {data.github && (
                <a href={data.github} target="_blank" rel="noopener noreferrer"
                  className="text-sm font-mono text-accent hover:text-accent2 transition-colors">
                  GitHub &#8599;
                </a>
              )}
              {data.demo && (
                <a href={data.demo} className="text-sm font-mono text-accent hover:text-accent2 transition-colors">
                  Live demo &#8599;
                </a>
              )}
              {data.paper && (
                <a href={data.paper} target="_blank" rel="noopener noreferrer"
                  className="text-sm font-mono text-accent hover:text-accent2 transition-colors">
                  Paper &#8599;
                </a>
              )}
            </div>
          </div>

          {/* Two-column layout on desktop */}
          <div className={sidebar ? 'lg:grid lg:grid-cols-[1fr_320px] lg:gap-12' : ''}>
            <div>
              <Section label="Problem">
                <p className="text-base text-secondary leading-relaxed">{data.problem}</p>
              </Section>

              <Section label="Approach">
                <p className="text-base text-secondary leading-relaxed">{data.approach}</p>
              </Section>

              <Section label="Decisions I would defend">
                <div className="space-y-5">
                  {data.decisions.map((d, i) => (
                    <div key={i} className="p-5 rounded-xl border border-border bg-elevated">
                      <h3 className="text-sm font-semibold text-primary mb-2">
                        <span className="text-accent font-mono mr-2">{i + 1}.</span>
                        {d.title}
                      </h3>
                      <p className="text-sm text-secondary leading-relaxed">{d.content}</p>
                    </div>
                  ))}
                </div>
              </Section>

              <Section label="Results">
                <ul className="space-y-2">
                  {data.results.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-secondary">
                      <span className="text-success font-mono mt-0.5 shrink-0">+</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </Section>

              <Section label="What I would do differently">
                <ul className="space-y-2">
                  {data.wouldDoDifferently.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-secondary">
                      <span className="text-muted font-mono mt-0.5 shrink-0">{i + 1}.</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </Section>
            </div>

            {sidebar && (
              <aside className="hidden lg:block">
                <div className="sticky top-24 space-y-6">
                  {sidebar}
                </div>
              </aside>
            )}
          </div>
        </div>
      </main>
      <Contact />
    </>
  )
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-4">
        {label}
      </span>
      {children}
    </div>
  )
}
