import fs from 'fs'
import path from 'path'

export interface PostMeta {
  slug: string
  title: string
  date: string
  description: string
  tags: string[]
}

const POSTS_DIR = path.join(process.cwd(), 'src/content/posts')

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return []

  const dirs = fs.readdirSync(POSTS_DIR).filter((d) => {
    const metaPath = path.join(POSTS_DIR, d, 'meta.json')
    return fs.existsSync(metaPath)
  })

  return dirs
    .map((slug) => {
      const meta = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, slug, 'meta.json'), 'utf-8'))
      return { slug, ...meta } as PostMeta
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPost(slug: string): { meta: PostMeta; content: string } | null {
  const dir = path.join(POSTS_DIR, slug)
  const metaPath = path.join(dir, 'meta.json')
  const contentPath = path.join(dir, 'content.md')

  if (!fs.existsSync(metaPath) || !fs.existsSync(contentPath)) return null

  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'))
  const content = fs.readFileSync(contentPath, 'utf-8')

  return { meta: { slug, ...meta }, content }
}
