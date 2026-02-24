import test from 'node:test'
import assert from 'node:assert/strict'

import { IMAGE_COMPRESSION_CONSTRAINTS } from './imageCompression.ts'
import { distanceKm, getBounds } from './locationUtils.ts'
import { parseMessagePayload, sortThreadsByRecency } from './chatUtils.ts'
import { normalizeTags, sortPosts } from './forumUtils.ts'
import { isAllowedHost, sanitizeLink } from './sanitizeLink.ts'

test('image constraints expose deterministic defaults', () => {
  assert.equal(IMAGE_COMPRESSION_CONSTRAINTS.maxSizeKB, 80)
  assert.equal(IMAGE_COMPRESSION_CONSTRAINTS.minQuality, 0.1)
})

test('distance and bounds helpers are stable', () => {
  const d = distanceKm({ lat: 42.39, lng: -72.53 }, { lat: 42.40, lng: -72.52 })
  assert.ok(d > 0)

  const bounds = getBounds([
    { lat: 42.39, lng: -72.53 },
    { lat: 42.40, lng: -72.50 },
  ])

  assert.deepEqual(bounds, {
    minLat: 42.39,
    maxLat: 42.4,
    minLng: -72.53,
    maxLng: -72.5,
  })
})

test('chat helpers parse and sort', () => {
  const parsed = parseMessagePayload(
    JSON.stringify({
      threadId: 't-1',
      senderId: 'u-1',
      content: 'hello',
      createdAt: '2026-01-01T00:00:00Z',
    }),
  )

  assert.equal(parsed?.threadId, 't-1')
  assert.equal(parseMessagePayload('{invalid-json'), null)

  const sorted = sortThreadsByRecency([
    { id: 'a', participants: ['u'], lastMessageAt: '2026-01-01T00:00:00Z' },
    { id: 'b', participants: ['u'], lastMessageAt: '2026-02-01T00:00:00Z' },
  ])
  assert.equal(sorted[0].id, 'b')
})

test('forum helpers normalize tags and sort by score', () => {
  assert.deepEqual(normalizeTags([' Campus ', 'campus', 'books']), ['campus', 'books'])

  const posts = sortPosts([
    { id: '1', title: 'A', body: 'A', createdAt: '2026-01-01T00:00:00Z', score: 1 },
    { id: '2', title: 'B', body: 'B', createdAt: '2026-01-02T00:00:00Z', score: 2 },
  ])

  assert.equal(posts[0].id, '2')
})

test('link sanitizer blocks unsafe protocols and enforces host allowlist', () => {
  assert.equal(sanitizeLink('javascript:alert(1)'), null)

  const safe = sanitizeLink('https://example.edu/path#section')
  assert.equal(safe, 'https://example.edu/path')

  assert.equal(isAllowedHost('https://example.edu/page', ['example.edu']), true)
  assert.equal(isAllowedHost('https://evil.com', ['example.edu']), false)
})
