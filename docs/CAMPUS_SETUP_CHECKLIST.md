# Campus Setup Checklist

## Identity + auth
- [ ] Create Google OAuth app and set redirect URI (`/login/oauth2/code/google`)
- [ ] Set `GOOGLE_CLIENT_ID`
- [ ] Set `GOOGLE_CLIENT_SECRET`
- [ ] Set `ALLOWED_EMAIL_DOMAINS` with exact campus domains

## Campus branding
- [ ] Set `CAMPUS_NAME`
- [ ] Set `CAMPUS_BRAND_COLOR`
- [ ] Set `SUPPORT_EMAIL`

## Deploy config
- [ ] Copy `deploy/env.prod.example` to `deploy/.env`
- [ ] Fill DB vars (`PROD_DB_URL`, `PROD_DB_USER`, `PROD_DB_PASSWORD`) or equivalent
- [ ] Fill AWS S3 vars

## Validation
- [ ] Run `./deploy/provision-free-tier.sh`
- [ ] Run `./deploy/deploy-free-tier.sh`
- [ ] Verify `GET /health`
- [ ] Verify listing CRUD from web UI

## Cost guardrails
- [ ] No NAT Gateway
- [ ] No ALB by default
- [ ] Budget alarm configured
