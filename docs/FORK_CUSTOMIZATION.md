# Fork Customization Guide

## Required first edits
1. `deploy/.env` values (OAuth, domain allowlist, DB, AWS keys).
2. `web/src/index.css` token values (brand color and ramps if desired).
3. Campus naming in env (`CAMPUS_NAME`, `SUPPORT_EMAIL`).

## Safe extension points
1. Add marketplace categories.
2. Add custom listing moderation policies.
3. Enable optional modules (`modules/optional-chat`, `modules/optional-forum`) when ready.

## Avoid in starter branch
1. Adding complex infra by default.
2. Shipping campus-specific hardcoded content.
3. Enabling optional modules without tests and docs updates.
