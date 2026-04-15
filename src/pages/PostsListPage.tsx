import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { fetchPosts } from '../api'

export function PostsListPage() {
  const postsQuery = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  })

  if (postsQuery.isError) {
    return <p>Failed to load posts.</p>
  }

  return (
    <section className="page">
      <div className="page-title">
        <h2>Posts</h2>
        <Link to="/posts/new">+ New post</Link>
      </div>

      <ul className="post-list">
        {postsQuery.data?.map((post) => (
          <li key={post.id} className="card">
            <Link to={`/posts/${post.id}`}>
              <h3>{post.title}</h3>
            </Link>
            <p className="meta">Author ID: {post.authorId}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
