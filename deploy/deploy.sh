#!/bin/bash
# Aggiorna il sito eastside.agency dal repository GitHub e lo pubblica.
# Uso:  bash /opt/eastside/repo/deploy/deploy.sh          (pubblica solo se ci sono novità)
#       bash /opt/eastside/repo/deploy/deploy.sh --force  (ricompila comunque)
# Lanciato anche dal cron ogni 2 minuti: se GitHub non è cambiato non fa nulla.
set -euo pipefail
REPO=/opt/eastside/repo
WEB=/var/www/eastside.agency
LOCK=/opt/eastside/deploy.lock
BRANCH=main

exec 9>"$LOCK"; flock -n 9 || { echo "deploy già in corso"; exit 0; }

cd "$REPO"
git fetch -q origin "$BRANCH"
LOCAL=$(git rev-parse HEAD); REMOTE=$(git rev-parse "origin/$BRANCH")
if [ "$LOCAL" = "$REMOTE" ] && [ "${1:-}" != "--force" ] && [ -L "$WEB/current" ]; then
  exit 0
fi
git reset -q --hard "origin/$BRANCH"
REV=$(git rev-parse --short HEAD)
echo "$(date '+%F %T') build $REV"

# Compila dentro Docker: sul server non serve Node.
docker run --rm -v "$REPO":/app -w /app node:20-alpine \
  sh -c "npm ci --no-audit --no-fund --loglevel=error && npm run build" >/opt/eastside/last-build.log 2>&1 \
  || { echo "ERRORE build $REV: vedi /opt/eastside/last-build.log (il sito online NON è stato toccato)"; exit 1; }
[ -f "$REPO/dist/index.html" ] || { echo "ERRORE: dist/index.html mancante"; exit 1; }

# Pubblicazione atomica: nuova cartella, poi si sposta il link 'current'.
TS=$(date +%Y%m%d-%H%M%S)
mkdir -p "$WEB/releases"
cp -a "$REPO/dist" "$WEB/releases/$TS-$REV"
ln -sfn "$WEB/releases/$TS-$REV" "$WEB/current.tmp" && mv -T "$WEB/current.tmp" "$WEB/current"
# Tiene le ultime 5 versioni per tornare indietro al volo.
ls -1dt "$WEB"/releases/* | tail -n +6 | xargs -r rm -rf
echo "$(date '+%F %T') Pubblicato $REV"
