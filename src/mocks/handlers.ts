import { delay, http, HttpResponse } from 'msw'
import { addPost, currentUser, posts, removePost, upsertPost } from './data'

export const handlers = [
  http.get('/api/me', async () => {
    await delay(450)
    return HttpResponse.json(currentUser)
  }),

  http.get('/api/posts', async () => {
    await delay(350)
    return HttpResponse.json(posts)
  }),

  http.get('/api/posts/:postId', async ({ params }) => {
    await delay(300)
    const post = posts.find((item) => item.id === params.postId)

    if (!post) {
      return new HttpResponse('Post not found', { status: 404 })
    }

    return HttpResponse.json(post)
  }),

  http.post('/api/posts', async ({ request }) => {
    await delay(250)
    const body = (await request.json()) as { title?: string; body?: string }

    if (!body.title || !body.body) {
      return new HttpResponse('Title and body are required', { status: 400 })
    }

    const newPost = {
      id: crypto.randomUUID(),
      title: body.title,
      body: body.body,
      authorId: currentUser.id,
      createdAt: new Date().toISOString(),
    }
    addPost(newPost)

    return HttpResponse.json(newPost, { status: 201 })
  }),

  http.put('/api/posts/:postId', async ({ params, request }) => {
    await delay(280)
    const post = posts.find((item) => item.id === params.postId)
    const body = (await request.json()) as { title?: string; body?: string }

    if (!post) {
      return new HttpResponse('Post not found', { status: 404 })
    }

    const nextPost = {
      ...post,
      title: body.title ?? post.title,
      body: body.body ?? post.body,
    }
    upsertPost(nextPost)

    return HttpResponse.json(nextPost)
  }),

  http.delete('/api/posts/:postId', async ({ params }) => {
    await delay(200)
    const post = posts.find((item) => item.id === params.postId)

    if (!post) {
      return new HttpResponse('Post not found', { status: 404 })
    }

    removePost(post.id)
    return HttpResponse.json({ success: true })
  }),
]
