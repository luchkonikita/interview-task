import type { Post, User } from '../types'

export const users: User[] = [
  { id: 'u-1', name: 'Alice Admin', role: 'admin' },
  { id: 'u-2', name: 'Eddie Editor', role: 'editor' },
]

export const currentUser = users[1]

export let posts: Post[] = [
  {
    id: 'p-1',
    title: 'Welcome post',
    body: 'This is a starter post for the interview task.',
    authorId: 'u-1',
    createdAt: new Date('2026-01-12').toISOString(),
  },
  {
    id: 'p-2',
    title: 'MSW in frontend projects',
    body: 'Mocking APIs helps keep development independent from backend readiness.',
    authorId: 'u-2',
    createdAt: new Date('2026-02-02').toISOString(),
  },
]

export function upsertPost(nextPost: Post) {
  posts = posts.map((post) => (post.id === nextPost.id ? nextPost : post))
}

export function addPost(nextPost: Post) {
  posts = [nextPost, ...posts]
}

export function removePost(postId: string) {
  posts = posts.filter((post) => post.id !== postId)
}
