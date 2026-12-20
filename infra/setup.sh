#!/usr/bin/env bash
# Prepares a new Ubuntu 24.04 server (Amazon Lightsail) for the website. Safe to run again.
# See "Put it on AWS Lightsail" in README.md.
set -euo pipefail

ROOT=/srv/vanaprastha
[ "$(id -u)" = 0 ] || { echo "Please run this with sudo." >&2; exit 1; }
[ -f "$ROOT/repo/infra/setup.sh" ] || { echo "Clone the repository to $ROOT/repo first, see README.md." >&2; exit 1; }
export DEBIAN_FRONTEND=noninteractive

apt-get update -q
apt-get install -qy ca-certificates curl git gnupg unattended-upgrades

# Node.js 24 and Caddy, from their makers' own package lists.
install -d -m 755 /etc/apt/keyrings
curl -fsSL https://deb.nodesource.com/gpgkey/nodesource.gpg.key | gpg --dearmor --yes -o /etc/apt/keyrings/nodesource.gpg
echo 'deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_24.x nodistro main' > /etc/apt/sources.list.d/nodesource.list
curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/gpg.key | gpg --dearmor --yes -o /etc/apt/keyrings/caddy.gpg
echo 'deb [signed-by=/etc/apt/keyrings/caddy.gpg] https://dl.cloudsmith.io/public/caddy/stable/deb/debian any-version main' > /etc/apt/sources.list.d/caddy.list
apt-get update -q
apt-get install -qy nodejs caddy

# Security updates install themselves every day, also for Node.js and Caddy. If one needs a
# restart of the server, it happens at 21:30 UTC, which is 3 am in India.
cat > /etc/apt/apt.conf.d/52vanaprastha <<'APT'
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
Unattended-Upgrade::Origins-Pattern { "site=deb.nodesource.com"; "site=dl.cloudsmith.io"; };
Unattended-Upgrade::Automatic-Reboot "true";
Unattended-Upgrade::Automatic-Reboot-Time "21:30";
APT

# Building needs more memory than the small servers have.
if [ "$(awk '/^(MemTotal|SwapTotal)/ {sum += $2} END {print int(sum / 1024)}' /proc/meminfo)" -lt 3500 ] && [ ! -f /swapfile ]; then
  fallocate -l 3G /swapfile
  chmod 600 /swapfile
  mkswap /swapfile > /dev/null
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

# One user runs the website, another builds it. Neither can log in.
id vanaprastha > /dev/null 2>&1 || useradd --system --user-group --no-create-home --shell /usr/sbin/nologin vanaprastha
id vanaprastha-build > /dev/null 2>&1 || useradd --system --user-group --no-create-home --shell /usr/sbin/nologin vanaprastha-build
install -d -o vanaprastha-build -g vanaprastha-build "$ROOT/build-home"
install -d "$ROOT/releases"
chown -R vanaprastha-build:vanaprastha-build "$ROOT/repo"

if [ ! -f /etc/vanaprastha.env ]; then
  install -m 600 "$ROOT/repo/infra/vanaprastha.env.example" /etc/vanaprastha.env
fi
install -m 644 "$ROOT/repo/infra/vanaprastha.service" /etc/systemd/system/vanaprastha.service
install -m 755 "$ROOT/repo/infra/vanaprastha.sh" /usr/local/bin/vanaprastha
systemctl daemon-reload
systemctl enable --quiet vanaprastha caddy

cat <<'DONE'

The server is ready. Two steps are left:
  1. sudo nano /etc/vanaprastha.env    fill in the settings, then save
  2. sudo vanaprastha update           build the website and put it live
DONE
