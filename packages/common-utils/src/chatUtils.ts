export interface ChatThread {
  id: string
  listingId?: string
  participants: string[]
  lastMessageAt?: string
}

export interface ParsedChatMessage {
  threadId: string
  senderId: string
  content: string
  createdAt: string
}

export function sortThreadsByRecency(threads: ChatThread[]): ChatThread[] {
  return [...threads].sort((a, b) => {
    const aTs = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0
    const bTs = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0
    return bTs - aTs
  })
}

export function getThreadKey(thread: Pick<ChatThread, 'id' | 'listingId'>): string {
  return thread.listingId ? `${thread.id}:${thread.listingId}` : thread.id
}

export function normalizeThread(raw: Partial<ChatThread>): ChatThread {
  return {
    id: String(raw.id || ''),
    listingId: raw.listingId,
    participants: Array.isArray(raw.participants) ? raw.participants.filter(Boolean) : [],
    lastMessageAt: raw.lastMessageAt,
  }
}

export function parseMessagePayload(payload: string): ParsedChatMessage | null {
  try {
    const raw = JSON.parse(payload) as Partial<ParsedChatMessage>
    if (!raw.threadId || !raw.senderId || !raw.content || !raw.createdAt) return null
    return {
      threadId: String(raw.threadId),
      senderId: String(raw.senderId),
      content: String(raw.content),
      createdAt: String(raw.createdAt),
    }
  } catch {
    return null
  }
}
