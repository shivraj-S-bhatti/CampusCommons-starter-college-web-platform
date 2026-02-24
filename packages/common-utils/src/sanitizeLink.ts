const SAFE_PROTOCOLS = ['http:', 'https:']

export function sanitizeLink(input: string): string | null {
  try {
    const normalized = input.trim()
    const url = new URL(normalized)
    if (!SAFE_PROTOCOLS.includes(url.protocol)) return null
    url.hash = ''
    return url.toString()
  } catch {
    return null
  }
}

export function isAllowedHost(url: string, allowlist: string[]): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase()
    return allowlist.map((v) => v.toLowerCase()).includes(host)
  } catch {
    return false
  }
}
