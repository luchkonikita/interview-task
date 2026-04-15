import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { deletePost, fetchPost } from '../api'
import { PostActions } from '../components/PostActions'

export function PostDetailsPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const params = useParams()
  const postId = params.postId ?? ''

  const postQuery = useQuery({
    queryKey: ['post', postId],
    queryFn: () => fetchPost(postId),
    enabled: Boolean(postId),
  })

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['posts'] })
      navigate('/posts')
    },
    onError: () => {},
  })

  if (postQuery.isLoading) {
    return <p>Loading post...</p>
  }

  if (postQuery.isError || !postQuery.data) {
    return <p>Post was not found.</p>
  }

  return (
    <section className="page">
      <h2>{postQuery.data.title}</h2>
      <p className="meta">{new Date(postQuery.data.createdAt).toLocaleDateString()}</p>
      <p>{postQuery.data.body}</p>
      <PostActions onDelete={(id) => deleteMutation.mutate(id)} />
    </section>
  )
}
