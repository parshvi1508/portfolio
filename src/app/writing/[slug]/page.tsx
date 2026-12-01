import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Nav } from '@/components/nav/Nav'
import { Contact } from '@/components/contact/Contact'
import { getAllPosts, getPost } from '@/lib/blog'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost(params.slug)
  if (!post) return { title: 'Not Found' }
  return { title: post.meta.title, description: post.meta.description }
}

export default function PostPage({ params }: Props) {
  const post = getPost(params.slug)
  if (!post) notFound()

  return (
    <>
      <Nav />
      <main className="py-24 px-6">
        <article className="mx-auto max-w-[680px]">
          <header className="mb-10">
            <p className="font-mono text-xs text-muted mb-3">{post.meta.date}</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-primary tracking-[-0.02em] mb-3">
              {post.meta.title}
            </h1>
            <p className="text-secondary">{post.meta.description}</p>
            <div className="flex gap-2 mt-4">
              {post.meta.tags.map((tag) => (
                <span key={tag} className="text-xs font-mono px-2 py-0.5 rounded-md border border-border text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </header>
          <div className="prose prose-invert prose-sm max-w-none text-secondary leading-relaxed [&_h2]:text-primary [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-primary [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_code]:text-accent2 [&_code]:bg-sunken [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs [&_pre]:bg-sunken [&_pre]:rounded-xl [&_pre]:p-4 [&_a]:text-accent2 [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:border-l-2 [&_blockquote]:border-accent/30 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted">
            {post.content.split('\n').map((line, i) => {
              if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>
              if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>
              if (line.startsWith('> ')) return <blockquote key={i}><p>{line.slice(2)}</p></blockquote>
              if (line.startsWith('```')) return null
              if (line.trim() === '') return <br key={i} />
              return <p key={i}>{line}</p>
            })}
          </div>
        </article>
      </main>
      <Contact />
    </>
  )
}
