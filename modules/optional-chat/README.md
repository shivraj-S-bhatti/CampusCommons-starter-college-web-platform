# Optional Chat Module (Stub)

This module is intentionally disabled in starter `main`.

## Goal
Provide a pluggable chat runtime later, while keeping starter complexity low.

## Contract
- Input: listing ID + authenticated campus user
- Output: thread list + message timeline + send API
- Dependencies: JWT auth, listing ownership/participant checks

## Enablement
1. Add runtime API endpoints in `api`.
2. Wire websocket or long-poll transport.
3. Add module route in `web/src/app/App.tsx`.
