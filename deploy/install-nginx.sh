#!/usr/bin/env bash
# Add ONE nginx site for moonstarplastics.online on a droplet that already
# serves other hosts (Maxlive / Xani / Laravel / etc).
#
# Same contract as maxlive2 backend-services/dev/install-nginx.sh:
#   - never apt-installs nginx or certbot
#   - never enables UFW
#   - never deletes default or any other vhost
#   - nginx -t must pass or this site is removed and nothing is reloaded
#
#   sudo bash /opt/moonstarplastics/deploy/install-nginx.sh
#   sudo bash /opt/moonstarplastics/deploy/deploy.sh   # if index.html is missing
set -euo pipefail

if [ "$(id -u)" -ne 0 ]; then
  echo "run: sudo bash $0" >&2
  exit 1
fi

DOMAIN="${DOMAIN:-moonstarplastics.online}"
WWW_DOMAIN="${WWW_DOMAIN:-www.${DOMAIN}}"
APP_DIR="${APP_DIR:-/opt/moonstarplastics}"
WEB_ROOT="${WEB_ROOT:-/var/www/${DOMAIN}}"
SRC="${APP_DIR}/deploy/nginx.conf"
CONF="/etc/nginx/sites-available/${DOMAIN}"
LINK="/etc/nginx/sites-enabled/${DOMAIN}"
SKIP_CERTBOT="${SKIP_CERTBOT:-0}"
CERTBOT_EMAIL="${CERTBOT_EMAIL:-supportwavetech@gmail.com}"

if ! command -v nginx >/dev/null 2>&1; then
  echo "ERROR: nginx is not on PATH. This script will not install it." >&2
  exit 1
fi

if [ ! -f "$SRC" ]; then
  echo "ERROR: missing $SRC — git pull in ${APP_DIR} first." >&2
  exit 1
fi

mkdir -p "$WEB_ROOT"
if [ ! -f "${WEB_ROOT}/index.html" ]; then
  echo "==> site files missing; running deploy.sh first"
  bash "${APP_DIR}/deploy/deploy.sh"
fi

# Fail if another enabled site already claims this hostname (our own file is ok).
if grep -R --include='*.conf' -n "server_name.*${DOMAIN}" \
     /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null \
   | grep -v "/${DOMAIN}" | grep -q .; then
  echo "ERROR: ${DOMAIN} is already a server_name in another nginx site. Not adding a duplicate." >&2
  grep -R --include='*.conf' -n "server_name.*${DOMAIN}" /etc/nginx/sites-enabled /etc/nginx/conf.d || true
  exit 1
fi

echo "==> nginx site ${DOMAIN} (other sites untouched)"
cp "$SRC" "$CONF"
ln -sfn "$CONF" "$LINK"

if ! nginx -t; then
  rm -f "$LINK"
  echo "ERROR: nginx -t failed. New site not enabled. Existing sites unchanged." >&2
  nginx -t >&2 || true
  exit 1
fi

systemctl reload nginx
echo "    nginx reloaded → http://${DOMAIN}/"
echo "    added only: $CONF"
echo "    other sites in /etc/nginx/sites-enabled were not modified."

THIS_IP="$(curl -4 -fsS --max-time 8 https://ifconfig.me || true)"
echo
echo "This droplet IPv4: ${THIS_IP:-unknown}"
echo "Public DNS A for ${DOMAIN} must be THAT address or Certbot will fail."
echo "Right now GoDaddy still parks this domain (ns23.domaincontrol.com)."
echo

CERTBOT=""
if command -v certbot >/dev/null 2>&1; then
  CERTBOT="certbot"
elif python3 -m certbot --help >/dev/null 2>&1; then
  CERTBOT="python3 -m certbot"
fi

if [ "$SKIP_CERTBOT" = "1" ]; then
  echo "SKIP_CERTBOT=1 — issue TLS yourself:"
  echo "  sudo ${CERTBOT:-certbot} --nginx -d ${DOMAIN} -d ${WWW_DOMAIN}"
  exit 0
fi

if [ -z "$CERTBOT" ]; then
  echo "WARN: certbot not found. Site is on HTTP only." >&2
  echo "  sudo certbot --nginx -d ${DOMAIN} -d ${WWW_DOMAIN}" >&2
  exit 0
fi

echo "==> certbot --nginx -d ${DOMAIN} -d ${WWW_DOMAIN}"
CERTBOT_ARGS=(--nginx -d "$DOMAIN" -d "$WWW_DOMAIN" --non-interactive --agree-tos --redirect)
if [ -n "${CERTBOT_EMAIL:-}" ]; then
  CERTBOT_ARGS+=(--email "$CERTBOT_EMAIL")
else
  CERTBOT_ARGS+=(--register-unsafely-without-email)
fi

# Certbot edits only this vhost's server blocks. Other certificates stay as they are.
$CERTBOT "${CERTBOT_ARGS[@]}" || {
  echo "WARN: certbot failed. Point the A records at ${THIS_IP:-this droplet}, wait 2 minutes, retry:" >&2
  echo "  sudo ${CERTBOT} --nginx -d ${DOMAIN} -d ${WWW_DOMAIN}" >&2
  exit 1
}

echo
echo "OK  https://${DOMAIN}/"
