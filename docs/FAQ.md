# CampusCommons FAQ

## Why Java/Spring Boot if people say it's boring?
Because boring is a feature for a starter baseline.

Spring Boot gives:
- A mature ecosystem and strong security defaults.
- Clear layered architecture for maintainability.
- Reliable test ergonomics for TDD.
- Predictable coding-agent loops: controller -> service -> repository tests are straightforward to scaffold and verify.

For first-time product owners, predictability beats novelty.

## Why not serverless first?
Serverless is powerful, but not the easiest first operating model.

Starter goals are simple debugging and simple ownership:
- One box (EC2) + one compose file + one DB service.
- Fewer moving parts for auth/network troubleshooting.
- Lower mental overhead for student teams.

You can move to serverless after you have stable usage patterns.

## How cheap can this be on AWS free tier?
If you stay inside free-tier boundaries, baseline can be near $0.

Main cost traps:
- NAT Gateway
- ALB by default
- idle non-free resources
- unmanaged public IPv4 after free-tier window

This repo defaults to single EC2 + Docker Compose and documents guardrails to avoid those traps.

## How do I adapt this for my campus quickly?
Fast path:
1. Set `ALLOWED_EMAIL_DOMAINS`.
2. Set `CAMPUS_NAME` and branding tokens.
3. Configure Google OAuth redirect URLs.
4. Seed a few real listings.
5. Run launch checklist in `docs/CAMPUS_SETUP_CHECKLIST.md`.

## How do agents use this repo effectively?
Start in `llm.txt`.

Agent workflow:
1. Read architecture map and file index.
2. Respect API/env/module contracts.
3. Run acceptance checks before PR.
4. Keep starter baseline simple unless ADR updates scope.
