#!/bin/bash
# Installazione (una volta sola) di eastside.agency sul server Hetzner. Rilanciabile senza danni.
# Uso: bash <(curl -fsSL https://raw.githubusercontent.com/eastsidemalta-sketch/eastsideltd/main/deploy/install.sh)
set -euo pipefail
REPO_URL=https://github.com/eastsidemalta-sketch/eastsideltd.git
BASE=/opt/eastside; REPO=$BASE/repo; WEB=/var/www/eastside.agency

echo "== 1. controlli"
command -v docker >/dev/null || { echo "ERRORE: docker non installato"; exit 1; }
command -v nginx  >/dev/null || { echo "ERRORE: nginx non installato"; exit 1; }
if grep -rqs "server_name[^;]*eastside\.agency" /etc/nginx/sites-enabled/ && [ ! -e /etc/nginx/sites-enabled/eastside ]; then
  echo "ERRORE: c'è già un altro sito nginx per eastside.agency:"; grep -rl "eastside\.agency" /etc/nginx/sites-enabled/; exit 1
fi

echo "== 2. codice da GitHub"
mkdir -p "$BASE" "$WEB"
[ -d "$REPO/.git" ] || git clone -q "$REPO_URL" "$REPO"

echo "== 3. prima compilazione (qualche minuto la prima volta)"
bash "$REPO/deploy/deploy.sh" --force

echo "== 4. nginx"
if [ ! -f /etc/nginx/sites-available/eastside ]; then
  cp "$REPO/deploy/nginx-eastside.conf" /etc/nginx/sites-available/eastside
  ln -sf /etc/nginx/sites-available/eastside /etc/nginx/sites-enabled/eastside
fi
nginx -t && systemctl reload nginx

echo "== 5. aggiornamento automatico da GitHub ogni 2 minuti"
cat > /etc/cron.d/eastside <<CRON
*/2 * * * * root bash $REPO/deploy/deploy.sh >> $BASE/deploy.log 2>&1
CRON

echo "== 6. prova locale"
if curl -s -H "Host: eastside.agency" http://127.0.0.1/ | grep -q "<title>East Side"; then
  echo "FATTO: il sito risponde sul server."
else
  echo "ATTENZIONE: nginx non serve ancora il sito. Diagnosi:"
  curl -sI -H "Host: eastside.agency" http://127.0.0.1/ | head -3
  ls -la $WEB/current/ | head -5
  tail -3 /var/log/nginx/error.log
  exit 1
fi
echo "Prossimo passo: puntare il DNS su Cloudflare, poi il certificato HTTPS."
