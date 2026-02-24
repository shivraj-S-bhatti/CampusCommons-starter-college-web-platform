export interface ChatMessageContract {
  id: string
  threadId: string
  senderId: string
  content: string
  createdAt: string
}

export interface ChatThreadContract {
  id: string
  listingId?: string
  participantIds: string[]
  latestMessageAt?: string
}
