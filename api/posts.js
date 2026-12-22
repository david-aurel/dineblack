export async function getPosts() {
  const key = process.env.GHOST_CONTENT_API_KEY
  if (!key) return []
  const url = new URL('/ghost/api/v3/content/posts/', process.env.GHOST_URL || 'http://localhost:2368')
  url.searchParams.set('key', key)
  url.searchParams.set('limit', 'all')
  const response = await fetch(url)
  if (!response.ok) throw new Error('Unable to load posts')
  return (await response.json()).posts
}
