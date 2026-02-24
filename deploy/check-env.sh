#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="${1:-.env}"
if [[ ! -f "$ENV_FILE" ]]; then
  echo "Missing env file: $ENV_FILE"
  exit 1
fi

required=(
  GOOGLE_CLIENT_ID
  GOOGLE_CLIENT_SECRET
  ALLOWED_EMAIL_DOMAINS
  FRONTEND_URL
  JWT_SECRET
  AWS_REGION
  AWS_S3_BUCKET_NAME
  AWS_ACCESS_KEY_ID
  AWS_SECRET_ACCESS_KEY
)

missing=0
for key in "${required[@]}"; do
  value="$(grep -E "^${key}=" "$ENV_FILE" | tail -n 1 | cut -d'=' -f2- || true)"
  if [[ -z "$value" ]]; then
    echo "Missing or empty env var: $key"
    missing=1
  fi
done

has_database_url="$(grep -E '^DATABASE_URL=' "$ENV_FILE" | cut -d'=' -f2- || true)"
has_prod_db_url="$(grep -E '^PROD_DB_URL=' "$ENV_FILE" | cut -d'=' -f2- || true)"
has_prod_db_user="$(grep -E '^PROD_DB_USER=' "$ENV_FILE" | cut -d'=' -f2- || true)"
has_prod_db_password="$(grep -E '^PROD_DB_PASSWORD=' "$ENV_FILE" | cut -d'=' -f2- || true)"

if [[ -z "$has_database_url" ]]; then
  if [[ -z "$has_prod_db_url" || -z "$has_prod_db_user" || -z "$has_prod_db_password" ]]; then
    echo "Missing DB config: provide DATABASE_URL or all of PROD_DB_URL/PROD_DB_USER/PROD_DB_PASSWORD"
    missing=1
  fi
fi

if [[ "$missing" -ne 0 ]]; then
  exit 1
fi

echo "Environment validation passed"
