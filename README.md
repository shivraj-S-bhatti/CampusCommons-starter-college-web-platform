# CampusCommons Starter: College Web Platform

CampusCommons is a fork-first starter app for college students to own and ship a campus product end-to-end.

## What ships in `main`
- React + Vite web app (`web/`)
- Spring Boot API (`api/`)
- Shared utility package (`packages/common-utils/`)
- Optional chat/forum module stubs (`modules/optional-chat`, `modules/optional-forum`)
- Two-step AWS free-tier deploy flow (`deploy/`)
- Agent map file (`llm.txt`)

## Starter scope (intentionally small)
- Google OAuth login only
- Domain allowlist enforcement (`ALLOWED_EMAIL_DOMAINS`)
- Marketplace listing CRUD
- Basic profile lookup (`/api/users/me`)
- Shared helpers for image compression, maps, chat/forum parsing, link sanitization

## Explicitly out of starter runtime
- Full chat runtime
- Full forum runtime
- Cart/reviews complexity
- Campus-specific branding content

## Monorepo structure
- `api/` Spring Boot backend
- `web/` React frontend
- `packages/common-utils/` shared utilities
- `modules/optional-chat/` optional contracts
- `modules/optional-forum/` optional contracts
- `deploy/` scripts + compose + env templates
- `docs/` onboarding + FAQ + launch kit
- `llm.txt` source map for humans/agents

## Quickstart (local)
1. Install prerequisites: Java 21+, Node 18+, Docker.
2. Optional: leave `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` unset for local no-key dev mode.
   In that mode, auth is auto-bypassed and a local dev user is injected so all routes and CRUD can be tested.
3. Frontend:
```bash
cd web
npm install
npm run dev
```
4. API:
```bash
cd api
mvn -q -DskipTests compile
./run.sh
```
`./run.sh` defaults to `SPRING_PROFILES_ACTIVE=h2` when not set, so no local Postgres is required for quick testing.

5. Open [http://localhost:5173](http://localhost:5173).

## Environment contract
Required keys are documented in [deploy/env.prod.example](deploy/env.prod.example). Core keys:
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `ALLOWED_EMAIL_DOMAINS`
- `FRONTEND_URL`
- `JWT_SECRET`
- `DATABASE_URL` or compose equivalents (`PROD_DB_URL`, `PROD_DB_USER`, `PROD_DB_PASSWORD`)
- `AWS_REGION`
- `AWS_S3_BUCKET_NAME`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

Local dev extras:
- `ALLOW_DEV_BYPASS` (default `true` in non-prod when Google keys are missing)
- `DEV_USER_EMAIL` (default `dev@campuscommons.local`)
- `DEV_USER_NAME` (default `CampusCommons Dev User`)

## Free-tier deployment (two-step)
```bash
cp deploy/env.prod.example deploy/.env
# edit deploy/.env
./deploy/provision-free-tier.sh
./deploy/deploy-free-tier.sh
```

## CI expectations
- API build + tests
- Web lint + build
- Compose smoke config
- Starter docs/integrity checks

## Docs
- [docs/FAQ.md](docs/FAQ.md)
- [docs/LAUNCH_KIT.md](docs/LAUNCH_KIT.md)
- [docs/CAMPUS_SETUP_CHECKLIST.md](docs/CAMPUS_SETUP_CHECKLIST.md)
- [docs/FORK_CUSTOMIZATION.md](docs/FORK_CUSTOMIZATION.md)
- [llm.txt](llm.txt)
