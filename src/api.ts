import type { Post, PostInput, User } from './types'

const API_BASE = '/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...init,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || 'Request failed')
  }

  return response.json() as Promise<T>
}

export function fetchCurrentUser() {
  return request<User>('/me')
}

export function fetchPosts() {
  return request<Post[]>('/posts')
}

export function fetchPost(postId: string) {
  return request<Post>(`/posts/${postId}`)
}

export function createPost(input: PostInput) {
  return request<Post>('/posts', {
    method: 'POST',
    body: JSON.stringify(input),
  })
}

export function updatePost(postId: string, input: PostInput) {
  return request<Post>(`/posts/${postId}`, {
    method: 'PUT',
    body: JSON.stringify(input),
  })
}

export function deletePost(postId: string) {
  return request<{ success: boolean }>(`/posts/${postId}`, {
    method: 'DELETE',
  })
}
