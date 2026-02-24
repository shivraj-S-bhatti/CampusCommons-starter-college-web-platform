export interface ForumPost {
  id: string
  title: string
  body: string
  tags?: string[]
  score?: number
  createdAt: string
}

export function normalizeTags(tags: string[] = []): string[] {
  return [...new Set(tags.map((t) => t.trim().toLowerCase()).filter(Boolean))]
}

export function sortPosts(posts: ForumPost[]): ForumPost[] {
  return [...posts].sort((a, b) => {
    const scoreDelta = (b.score || 0) - (a.score || 0)
    if (scoreDelta !== 0) return scoreDelta
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}
