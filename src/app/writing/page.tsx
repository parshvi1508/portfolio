import { Metadata } from 'next'
import Link from 'next/link'
import { Nav } from '@/components/nav/Nav'
import { Contact } from '@/components/contact/Contact'
import { getAllPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Technical writing by Parshvi Jain.',
}

export default function WritingPage() {
  const posts = getAllPosts()

  return (
    <>
      <Nav />
      <main className="py-24 px-6">
        <div className="mx-auto max-w-content">
          <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-[-0.02em] mb-2">
            Writing
          </h1>
          <p className="text-secondary text-sm mb-12 max-w-lg">
            Technical posts on AI/ML, system design, and product thinking.
          </p>

          {posts.length === 0 ? (
            <div className="rounded-2xl border border-border bg-elevated p-8 text-center">
              <p className="text-muted font-mono text-sm">No posts yet. Check back soon.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/writing/${post.slug}`}
                  className="block rounded-2xl border border-border bg-elevated p-6 hover:border-accent/40 transition-colors group"
                >
                  <p className="font-mono text-xs text-muted mb-2">{post.date}</p>
                  <h2 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-secondary mt-2">{post.description}</p>
                  <div className="flex gap-2 mt-3">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs font-mono px-2 py-0.5 rounded-md border border-border text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Contact />
    </>
  )
}
