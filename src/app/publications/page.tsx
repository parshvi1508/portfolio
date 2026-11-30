import { Metadata } from 'next'
import { Nav } from '@/components/nav/Nav'
import { Contact } from '@/components/contact/Contact'
import { PUBLICATIONS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Publications',
  description: 'Published research by Parshvi Jain.',
}

export default function PublicationsPage() {
  return (
    <>
      <Nav />
      <main className="py-24 px-6">
        <div className="mx-auto max-w-content">
          <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-[-0.02em] mb-2">
            Publications
          </h1>
          <p className="text-secondary text-sm mb-12 max-w-lg">
            Peer-reviewed research. Each entry links to the official DOI.
          </p>

          <div className="space-y-8">
            {PUBLICATIONS.map((pub, i) => (
              <article
                key={i}
                className="rounded-2xl border border-border bg-elevated p-6 sm:p-8 space-y-4"
              >
                <div>
                  <h2 className="text-lg font-semibold text-primary leading-snug mb-1">
                    {pub.title}
                  </h2>
                  <p className="text-sm text-secondary">{pub.authors}</p>
                  <p className="text-sm text-muted font-mono mt-1">
                    {pub.venue}, {pub.year}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {pub.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2 py-0.5 rounded-md border border-border text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <details className="group">
                  <summary className="text-sm text-accent2 cursor-pointer hover:text-primary transition-colors">
                    Abstract
                  </summary>
                  <p className="mt-3 text-sm text-secondary leading-relaxed">
                    {pub.abstract}
                  </p>
                </details>

                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-mono text-accent2 hover:text-primary transition-colors"
                >
                  DOI: {pub.doi}
                  <span aria-hidden className="text-xs">&#8599;</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Contact />
    </>
  )
}
