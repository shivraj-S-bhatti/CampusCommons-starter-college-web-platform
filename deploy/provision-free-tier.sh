#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DEPLOY_DIR="$ROOT_DIR/deploy"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required"
  exit 1
fi

if ! docker compose version >/dev/null 2>&1; then
  echo "Docker Compose plugin is required (docker compose)"
  exit 1
fi

if [[ ! -f "$DEPLOY_DIR/.env" ]]; then
  echo "Create deploy/.env from deploy/env.prod.example before provisioning"
  exit 1
fi

"$DEPLOY_DIR/check-env.sh" "$DEPLOY_DIR/.env"

echo "Provision checks complete"
echo "Guardrails: keep single EC2, no NAT Gateway, no ALB by default"
