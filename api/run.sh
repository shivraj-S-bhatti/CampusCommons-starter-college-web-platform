#!/usr/bin/env bash
# Run the API with optional env vars from .env.
# If GOOGLE keys are omitted, local no-key dev mode auto-enables (ALLOW_DEV_BYPASS=true).
# Usage: ./run.sh   (from api/ directory)
set -e
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"
if [ -f .env ]; then
  set -a
  source .env
  set +a
fi

if [ -z "${SPRING_PROFILES_ACTIVE:-}" ]; then
  export SPRING_PROFILES_ACTIVE=h2
fi

exec mvn spring-boot:run
