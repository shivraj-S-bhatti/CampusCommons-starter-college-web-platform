export interface ForumPostContract {
  id: string
  title: string
  body: string
  authorId: string
  createdAt: string
}

export interface ForumCommentContract {
  id: string
  postId: string
  body: string
  authorId: string
  createdAt: string
}
