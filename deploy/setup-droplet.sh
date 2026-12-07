#!/usr/bin/env bash
# CallingServer already has nginx, certbot, and other vhosts.
# This file must not apt-get, enable UFW, or remove default.
# Use install-nginx.sh — it adds only moonstarplastics.online.
set -euo pipefail

echo "nginx is already on this droplet. Adding only moonstarplastics.online:"
echo
echo "  cd /opt/moonstarplastics && git pull --ff-only origin main"
echo "  sudo bash /opt/moonstarplastics/deploy/install-nginx.sh"
echo
exec bash "$(cd "$(dirname "$0")" && pwd)/install-nginx.sh"
