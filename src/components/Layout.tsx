import { Link } from 'react-router-dom'
import type { PropsWithChildren } from 'react'
import type { User } from '../types'

interface LayoutProps extends PropsWithChildren {
  currentUser: User
}

export function Layout({ currentUser, children }: LayoutProps) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>CMS</h1>
        </div>
        <div className="user-chip">
          {currentUser.name} ({currentUser.role})
        </div>
      </header>

      <nav className="app-nav">
        <Link to="/posts">All Posts</Link>
        <Link to="/posts/new">Create Post</Link>
      </nav>

      <main>{children}</main>
    </div>
  )
}
