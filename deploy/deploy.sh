#!/usr/bin/env bash
set -euo pipefail

echo "deploy.sh is kept for compatibility. Running deploy-free-tier.sh..."
"$(cd "$(dirname "$0")" && pwd)/deploy-free-tier.sh"
