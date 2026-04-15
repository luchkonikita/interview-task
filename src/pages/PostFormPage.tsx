import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { FormEvent, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { createPost, fetchPost, updatePost } from '../api'

interface PostFormPageProps {
  mode: 'create' | 'edit'
}

export function PostFormPage({ mode }: PostFormPageProps) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const params = useParams()
  const postId = params.postId ?? ''
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [isDirty, setIsDirty] = useState(false)
  const [preview, setPreview] = useState('')

  const postQuery = useQuery({
    queryKey: ['post', postId],
    queryFn: () => fetchPost(postId),
    enabled: mode === 'edit' && Boolean(postId),
  })

  useEffect(() => {
    if (mode !== 'edit' || !postQuery.data) {
      return
    }

    setTitle(postQuery.data.title)
    setBody(postQuery.data.body)
  }, [mode, postQuery.data])

  useEffect(() => {
    setPreview(`${title}\n\n${body}`.trim())
  }, [title, body])

  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['posts'] })
      navigate('/posts')
    },
  })

  const updateMutation = useMutation({
    mutationFn: (payload: { id: string; title: string; body: string }) =>
      updatePost(payload.id, { title: payload.title, body: payload.body }),
    onSuccess: async (updatedPost) => {
      await queryClient.invalidateQueries({ queryKey: ['post', updatedPost.id] })
      navigate(`/posts/${updatedPost.id}`)
    },
  })

  const isLoadingExisting = mode === 'edit' && postQuery.isLoading
  const submitMutation = mode === 'edit' ? updateMutation : createMutation

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || !body.trim()) {
      return
    }

    if (mode === 'edit') {
      updateMutation.mutate({ id: postId, title: title.trim(), body: body.trim() })
      return
    }

    createMutation.mutate({ title: title.trim(), body: body.trim() })
  }

  return (
    <section className="page">
      <h2>{mode === 'edit' ? 'Edit post' : 'Create post'}</h2>
      {isLoadingExisting ? <p>Loading post...</p> : null}

      <form onSubmit={handleSubmit} className="post-form">
        <label>
          Title
          <input
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              setIsDirty(true)
            }}
          />
        </label>

        <label>
          Body
          <textarea
            rows={10}
            value={body}
            onChange={(event) => {
              setBody(event.target.value)
              setIsDirty(true)
            }}
          />
        </label>

        <div className="actions-row">
          <button type="submit" disabled={submitMutation.isPending}>
            {mode === 'edit' ? 'Save changes' : 'Create post'}
          </button>
          <button type="button" className="secondary-button" onClick={() => navigate('/posts')}>
            Cancel
          </button>
          {isDirty ? <span className="meta">Unsaved changes</span> : null}
        </div>
      </form>

      <section className="preview">
        <h3>Preview</h3>
        <pre>{preview || 'Nothing to preview yet.'}</pre>
      </section>
    </section>
  )
}
