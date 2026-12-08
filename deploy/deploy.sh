#!/usr/bin/env bash
# Pull main, rebuild the static site, publish to Nginx.
# Run on the droplet:  sudo bash /opt/moonstarplastics/deploy/deploy.sh
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/moonstarplastics}"
WEB_ROOT="${WEB_ROOT:-/var/www/moonstarplastics.online}"
BRANCH="${BRANCH:-main}"
export NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://moonstarplastics.online}"

if [[ -f "${APP_DIR}/.env.production" ]]; then
  set -a
  # shellcheck disable=SC1091
  source "${APP_DIR}/.env.production"
  set +a
fi

cd "${APP_DIR}"
# `npm run build` regenerates src/config/image-manifest.json with a new
# timestamp, which leaves the checkout dirty and aborts the next pull.
# Discard it before fetch/pull. (This deploy machine should never edit that file.)
git restore --worktree --staged --source=HEAD -- src/config/image-manifest.json 2>/dev/null \
  || git checkout HEAD -- src/config/image-manifest.json 2>/dev/null \
  || true
git fetch origin
git checkout "${BRANCH}"
# If a previous build left the tree dirty again, force-clean only that path,
# then fast-forward. Never use reset --hard here — other local files may matter.
if ! git pull --ff-only origin "${BRANCH}"; then
  git restore --worktree --staged --source=HEAD -- src/config/image-manifest.json 2>/dev/null \
    || git checkout HEAD -- src/config/image-manifest.json
  git pull --ff-only origin "${BRANCH}"
fi

npm ci
npm run build

if [[ ! -d out ]]; then
  echo "Build did not produce out/. Aborting." >&2
  exit 1
fi

mkdir -p "${WEB_ROOT}"
rsync -a --delete out/ "${WEB_ROOT}/"

echo "Published ${NEXT_PUBLIC_SITE_URL} from $(git rev-parse --short HEAD)"
