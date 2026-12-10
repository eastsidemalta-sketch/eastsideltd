#!/bin/bash
# Aggiunge il sito East Side al sistema di backup unico. Rilanciabile senza danni.
# Uso (sul server): bash /opt/eastside/repo/deploy/backup/setup-backup-eastside.sh
set -euo pipefail
OPS=/opt/preventivi-dev/quotations/ops/backup-unico
SRC="$(cd "$(dirname "$0")" && pwd)"
TS=$(date +%Y%m%d-%H%M)
say(){ printf '\n\033[1;32m==> %s\033[0m\n' "$*"; }
[ -d "$OPS" ] || { echo "Cartella $OPS non trovata"; exit 1; }

say "Script di backup"
# indirizzi di iDrive presi dallo script delle automazioni gia' in uso (cosi' non stanno su GitHub)
E=$(sed -n 's/^E=\([^;]*\);.*/\1/p' "$OPS/backup-automazioni.sh" | head -1)
B=$(sed -n 's/.*; *B=\([^ ]*\)$/\1/p' "$OPS/backup-automazioni.sh" | head -1)
[ -n "$E" ] && [ -n "$B" ] || { echo "Indirizzi iDrive non trovati in backup-automazioni.sh"; exit 1; }
sed -e "s|__IDRIVE_ENDPOINT__|$E|" -e "s|__IDRIVE_BUCKET__|$B|" "$SRC/backup-eastside.sh" > "$OPS/backup-eastside.sh"
chmod 700 "$OPS/backup-eastside.sh"; bash -n "$OPS/backup-eastside.sh"
ls -l "$OPS/backup-eastside.sh"; echo "bucket: $B"

say "Manifest notturno (manifest.sh)"
if grep -q '^eastside|' "$OPS/manifest.sh"; then echo "gia' presente"; else
  cp -p "$OPS/manifest.sh" "$OPS/manifest.sh.bak-$TS"
  python3 - "$OPS/manifest.sh" <<'PY'
import sys; p=sys.argv[1]; s=open(p).read()
for old in ("doyoudeco|doyoudeco/|doyoudeco-|'", "automazioni|automazioni/|automazioni-|'"):
    if old in s:
        s=s.replace(old, old[:-1]+"\neastside|eastside/|eastside-|'", 1); break
else: raise SystemExit("ultima riga dei progetti non trovata nel manifest")
open(p,'w').write(s)
PY
  bash -n "$OPS/manifest.sh"; echo "aggiunto"; fi
grep -n -A1 -B1 '^eastside|' "$OPS/manifest.sh"

say "Controllo del mattino (controllo.sh)"
if grep -q '^riga EastSide' "$OPS/controllo.sh"; then echo "gia' presente"; else
  cp -p "$OPS/controllo.sh" "$OPS/controllo.sh.bak-$TS"
  ULT=$(grep -n '^riga ' "$OPS/controllo.sh" | tail -1 | cut -d: -f1)
  sed -i "${ULT}a riga EastSide   eastside   eastside" "$OPS/controllo.sh"
  bash -n "$OPS/controllo.sh"; echo "aggiunto"; fi
grep -n '^riga ' "$OPS/controllo.sh"

say "Programmazione (cron 03:40 UTC)"
if grep -q 'backup-eastside.sh' /etc/cron.d/backup-unico; then echo "gia' presente"; else
  cp -p /etc/cron.d/backup-unico "/root/backup-unico.cron.bak-$TS"
  sed -i "/backup-automazioni.sh/a 40 3 * * * root $OPS/backup-eastside.sh >> /var/log/backup-eastside.log 2>&1" /etc/cron.d/backup-unico
  echo "aggiunto"; fi
cat /etc/cron.d/backup-unico

say "Prima esecuzione"
"$OPS/backup-eastside.sh" | tee -a /var/log/backup-eastside.log
cat /root/backups-local/status/restore-eastside-$(date +%Y%m%d).txt

say "Su iDrive"
AWS_PROFILE=lock aws s3 ls "s3://$B/daily/eastside/" --endpoint-url "$E" | tail -3
