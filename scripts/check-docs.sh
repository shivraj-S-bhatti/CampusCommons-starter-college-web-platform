#!/usr/bin/env bash
set -euo pipefail

required=(
  "docs/FAQ.md"
  "docs/LAUNCH_KIT.md"
  "llm.txt"
  "deploy/env.prod.example"
  "deploy/provision-free-tier.sh"
  "deploy/deploy-free-tier.sh"
  "deploy/check-env.sh"
)

for file in "${required[@]}"; do
  if [[ ! -f "$file" ]]; then
    echo "Missing required starter file: $file"
    exit 1
  fi
done

echo "Starter docs/integrity check passed"
