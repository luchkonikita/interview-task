import { useQuery } from '@tanstack/react-query'
import { Navigate, Route, Routes } from 'react-router-dom'
import { fetchCurrentUser } from './api'
import './App.css'
import { Layout } from './components/Layout'
import { PostDetailsPage } from './pages/PostDetailsPage'
import { PostFormPage } from './pages/PostFormPage'
import { PostsListPage } from './pages/PostsListPage'

function App() {
  const currentUserQuery = useQuery({
    queryKey: ['currentUser'],
    queryFn: fetchCurrentUser,
    retry: false,
  })

  if (currentUserQuery.isLoading) {
    return <div className="bootstrap-state">Loading user profile...</div>
  }

  if (currentUserQuery.isError || !currentUserQuery.data) {
    return <div className="bootstrap-state">Could not load user.</div>
  }

  return (
    <Layout currentUser={currentUserQuery.data}>
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<PostsListPage />} />
        <Route path="/posts/new" element={<PostFormPage mode="create" />} />
        <Route path="/posts/:postId" element={<PostDetailsPage />} />
        <Route path="/posts/:postId/edit" element={<PostFormPage mode="edit" />} />
      </Routes>
    </Layout>
  )
}

export default App
