import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { PostFormPage } from './PostFormPage'

describe('PostFormPage', () => {
  it('renders create form', () => {
    const client = new QueryClient()

    render(
      <QueryClientProvider client={client}>
        <MemoryRouter initialEntries={['/posts/new']}>
          <Routes>
            <Route path="/posts/new" element={<PostFormPage mode="create" />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>,
    )

    expect(screen.getByRole('heading', { name: 'Create post' })).toBeInTheDocument()
    expect(screen.getByText('Nothing to preview yet.')).toBeInTheDocument()
  })
})
