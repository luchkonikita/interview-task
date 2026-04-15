import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { PostsListPage } from './PostsListPage'

vi.mock('../api', () => ({
  fetchPosts: vi.fn().mockResolvedValue([
    {
      id: 'p-1',
      title: 'Testing post',
      body: 'Body',
      authorId: 'u-1',
      createdAt: new Date().toISOString(),
    },
  ]),
}))

describe('PostsListPage', () => {
  it('renders fetched posts', async () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter>
          <PostsListPage />
        </MemoryRouter>
      </QueryClientProvider>,
    )

    expect(await screen.findByText('Testing post')).toBeInTheDocument()
  })
})
