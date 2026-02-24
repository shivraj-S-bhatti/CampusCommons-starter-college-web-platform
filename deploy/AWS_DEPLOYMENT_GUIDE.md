# AWS Free-Tier Deployment Guide

This guide targets a beginner-friendly single-node deployment:
- 1 EC2 instance
- Docker Compose
- Postgres container
- Spring API container
- React web container

## Cost guardrails (important)
- Do not add NAT Gateway by default.
- Do not add ALB by default.
- Use one public IPv4 only.
- Set AWS budget alarms before launch.

## Required prerequisites
- AWS account (free-tier eligible)
- EC2 key pair
- Docker and Docker Compose on the target host
- Google OAuth client configured

## Deploy flow
1. Launch EC2 (t3.micro or t2.micro).
2. Clone repo on EC2.
3. Copy `deploy/env.prod.example` to `deploy/.env` and fill keys.
4. Run:
```bash
./deploy/provision-free-tier.sh
./deploy/deploy-free-tier.sh
```
5. Validate:
- `http://<host>:8080/health`
- `http://<host>` for web app

## OAuth reminder
Make sure Google OAuth redirect URIs match your deployed API callback path:
- `http(s)://<your-host>/login/oauth2/code/google`

## Security baseline
- Restrict SSH to your IP.
- Keep secrets in `deploy/.env` only on server.
- Prefer IAM role over long-lived AWS access keys.
