import { Link, useParams } from 'react-router-dom'

interface PostActionsProps {
  onDelete: (postId: string) => void
}

export function PostActions({ onDelete }: PostActionsProps) {
  const params = useParams()
  const postId = params.postId ?? ''

  return (
    <div className="actions-row">
      <Link to={`/posts/${postId}/edit`} className="secondary-button">
        Edit
      </Link>
      <button type="button" onClick={() => onDelete(postId)}>
        Delete
      </button>
    </div>
  )
}
