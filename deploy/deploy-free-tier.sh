#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
DEPLOY_DIR="$ROOT_DIR/deploy"

if [[ ! -f "$DEPLOY_DIR/.env" ]]; then
  echo "Missing deploy/.env"
  exit 1
fi

"$DEPLOY_DIR/check-env.sh" "$DEPLOY_DIR/.env"

cd "$DEPLOY_DIR"
docker compose -f docker-compose.prod.yml --env-file .env up -d --build

echo "Waiting for API health check..."
healthy=0
for i in {1..30}; do
  if curl -fsS "http://localhost:8080/health" >/dev/null; then
    healthy=1
    break
  fi
  sleep 3
done

if [[ "$healthy" -ne 1 ]]; then
  echo "API health check failed"
  exit 1
fi

echo "Deployment complete"
echo "Web URL: http://localhost"
echo "API URL: http://localhost:8080"
