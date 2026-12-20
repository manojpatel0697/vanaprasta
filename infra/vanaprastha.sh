#!/usr/bin/env bash
# Looks after the website on its server. infra/setup.sh installs it as the command "vanaprastha".
#   sudo vanaprastha update          fetch the latest version, build it and put it live
#   sudo vanaprastha leads           show the saved copies of enquiries
#   sudo vanaprastha forget NUMBER   delete the saved enquiries with this mobile number
#   sudo vanaprastha logs            show what the website has reported lately
set -euo pipefail

ROOT=/srv/vanaprastha
SETTINGS=/etc/vanaprastha.env
LEADS=/var/lib/vanaprastha/leads.jsonl

[ "$(id -u)" = 0 ] || { echo "Please run this with sudo." >&2; exit 1; }

setting() { sed -n "s/^$1=//p" "$SETTINGS" | tail -n 1 | tr -d "\"' \r"; }

healthy() {
  for _ in $(seq 30); do
    # Not /api/health, which also reports an email that could not be sent.
    if curl -fs -o /dev/null http://127.0.0.1:3000/robots.txt; then return 0; fi
    sleep 1
  done
  return 1
}

switch_to() {
  ln -sfn "$1" "$ROOT/current.new"
  mv -T "$ROOT/current.new" "$ROOT/current"
  systemctl restart vanaprastha
}

write_caddyfile() {
  local domain=$1 next=/etc/caddy/Caddyfile.next
  if [ -n "$domain" ]; then
    sed "s/__SITE__/$domain/g" "$ROOT/repo/infra/Caddyfile" > "$next"
    printf '\nwww.%s {\n\tredir https://%s{uri} permanent\n}\n' "$domain" "$domain" >> "$next"
  else
    sed "s/__SITE__/:80/g" "$ROOT/repo/infra/Caddyfile" > "$next" # by IP address, for trying it out
  fi
  caddy validate --adapter caddyfile --config "$next" > /dev/null 2>&1 || { echo "The Caddyfile is not valid. The earlier one stays in use." >&2; exit 1; }
  mv "$next" /etc/caddy/Caddyfile
  systemctl reload-or-restart caddy
}

update() {
  exec 9> /run/vanaprastha-update.lock
  flock -n 9 || { echo "Another update is already running." >&2; exit 1; }

  local domain; domain=$(setting DOMAIN)
  if [ -n "$domain" ] && ! [[ "$domain" =~ ^[a-z0-9-]+(\.[a-z0-9-]+)+$ && "$domain" != www.* ]]; then
    echo "DOMAIN in $SETTINGS should look like vanaprastha.life, without https:// or www." >&2; exit 1
  fi

  # The build runs as its own user, which can read neither the settings nor the enquiries.
  local as_builder=(runuser -u vanaprastha-build -- env HOME="$ROOT/build-home" NEXT_TELEMETRY_DISABLED=1)
  cd "$ROOT/repo"
  "${as_builder[@]}" git fetch --quiet --prune
  "${as_builder[@]}" git reset --quiet --hard '@{upstream}'
  "${as_builder[@]}" npm ci --no-audit --no-fund
  "${as_builder[@]}" env \
    SITE_URL="${domain:+https://$domain}" \
    NEXT_PUBLIC_META_PIXEL_ID="$(setting META_PIXEL_ID)" \
    NEXT_PUBLIC_GA_ID="$(setting GOOGLE_ANALYTICS_ID)" \
    META_DOMAIN_VERIFICATION="$(setting META_DOMAIN_VERIFICATION)" \
    npm run package

  local release previous
  release="$ROOT/releases/$(date +%Y%m%d-%H%M%S)"
  previous=$(readlink "$ROOT/current" || true)
  cp -r .next/standalone "$release"
  chown -R root:root "$release"
  install -m 644 infra/vanaprastha.service /etc/systemd/system/vanaprastha.service
  systemctl daemon-reload

  switch_to "$release"
  if ! healthy; then
    echo "The new version did not start. See: sudo vanaprastha logs" >&2
    if [ -n "$previous" ]; then switch_to "$previous"; echo "The earlier version is live again." >&2; fi
    rm -rf "$release"
    exit 1
  fi
  write_caddyfile "$domain"

  # Keep this version and the two before it.
  find "$ROOT/releases" -mindepth 1 -maxdepth 1 -type d | sort -r | tail -n +4 | xargs -r rm -rf
  install -m 755 infra/vanaprastha.sh /usr/local/bin/vanaprastha.new
  mv /usr/local/bin/vanaprastha.new /usr/local/bin/vanaprastha
  echo "Live: $("${as_builder[@]}" git log -1 --format='%h %s')"
}

forget() {
  [ -n "${1:-}" ] || { echo "Give the mobile number, for example: sudo vanaprastha forget 9876543210" >&2; exit 1; }
  trap 'systemctl start vanaprastha' EXIT
  systemctl stop vanaprastha # so that no enquiry arrives while the file is rewritten
  runuser -u vanaprastha -- node "$ROOT/repo/scripts/forget-lead.mjs" "$LEADS" "$1"
}

case "${1:-}" in
  update) update ;;
  leads) if [ -f "$LEADS" ]; then cat "$LEADS"; else echo "No enquiries yet."; fi ;;
  forget) forget "${2:-}" ;;
  logs) journalctl -u vanaprastha --since '7 days ago' --no-pager ;;
  *) sed -n '2,6s/^# \{0,1\}//p' "$0"; exit 1 ;;
esac
