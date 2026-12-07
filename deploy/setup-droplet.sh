#!/usr/bin/env bash
# First-time DigitalOcean Ubuntu droplet setup for moonstarplastics.online
# Run as root:  sudo bash setup-droplet.sh
#
# Do this BEFORE running Certbot:
#   DigitalOcean → Networking → Domains → moonstarplastics.online
#   Add A  @    → this droplet's IPv4
#   Add A  www  → this droplet's IPv4
set -euo pipefail

DOMAIN="${DOMAIN:-moonstarplastics.online}"
REPO="${REPO:-https://github.com/saqibmalik09/moonstarplastics.git}"
APP_DIR="${APP_DIR:-/opt/moonstarplastics}"
WEB_ROOT="${WEB_ROOT:-/var/www/${DOMAIN}}"
BRANCH="${BRANCH:-main}"
CERTBOT_EMAIL="${CERTBOT_EMAIL:-supportwavetech@gmail.com}"

if [[ "${EUID}" -ne 0 ]]; then
  echo "Run as root: sudo bash $0" >&2
  exit 1
fi

export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y nginx git rsync curl ca-certificates ufw certbot python3-certbot-nginx

if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi

mkdir -p "${WEB_ROOT}" "${APP_DIR}"

if [[ ! -d "${APP_DIR}/.git" ]]; then
  git clone --branch "${BRANCH}" "${REPO}" "${APP_DIR}"
fi

cp "${APP_DIR}/.env.example" "${APP_DIR}/.env.production"
sed -i "s|^NEXT_PUBLIC_SITE_URL=.*|NEXT_PUBLIC_SITE_URL=https://${DOMAIN}|" "${APP_DIR}/.env.production"

cp "${APP_DIR}/deploy/nginx.conf" "/etc/nginx/sites-available/${DOMAIN}"
ln -sfn "/etc/nginx/sites-available/${DOMAIN}" "/etc/nginx/sites-enabled/${DOMAIN}"
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable --now nginx
systemctl reload nginx

bash "${APP_DIR}/deploy/deploy.sh"

ufw allow OpenSSH
ufw allow "Nginx Full"
ufw --force enable

if certbot --nginx -d "${DOMAIN}" -d "www.${DOMAIN}" \
    --non-interactive --agree-tos --redirect -m "${CERTBOT_EMAIL}"; then
  echo "HTTPS is live at https://${DOMAIN}"
else
  echo "Certbot could not issue a certificate yet."
  echo "Add the A records for @ and www to this droplet's IPv4, wait 2–5 minutes, then run:"
  echo "  certbot --nginx -d ${DOMAIN} -d www.${DOMAIN}"
fi

echo
echo "Later deploys:  sudo bash ${APP_DIR}/deploy/deploy.sh"
