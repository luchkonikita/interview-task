export type Role = 'admin' | 'editor'

export interface User {
  id: string
  name: string
  role: Role
}

export interface Post {
  id: string
  title: string
  body: string
  authorId: string
  createdAt: string
}

export interface PostInput {
  title: string
  body: string
}
