#!/bin/bash
# BACKUP DEL SITO EAST SIDE (eastside.agency) — sistema di backup unico, vedi LEGGIMI.md
# Installato da setup-backup-eastside.sh in ops/backup-unico (gli indirizzi di iDrive li mette l'installazione).
# Contiene: codice dal repository GitHub (senza node_modules/dist), le versioni pubblicate del sito,
# configurazione nginx, certificato HTTPS, programmazione dell'aggiornamento automatico.
# NON contiene i dati in Supabase (contenuti e utenti dell'area admin): stanno nel cloud di Supabase.
# 1) archivio  2) prova di ripristino  3) cifratura age  4) iDrive (daily/eastside/)
set -uo pipefail
export AWS_PROFILE=lock PATH=/usr/local/sbin:/usr/local/bin:$PATH
E=__IDRIVE_ENDPOINT__; B=__IDRIVE_BUCKET__
REPO=/opt/eastside/repo; WEB=/var/www/eastside.agency
NGX=/etc/nginx/sites-available/eastside; CRON=/etc/cron.d/eastside; LE=/etc/letsencrypt
DEST=/opt/preventivi-dev/backup-destinatario.txt
D=$(date +%Y%m%d); DATE=$(date +%Y%m%d-%H%M)
L=/root/backups-local/eastside; ST=/root/backups-local/status; mkdir -p "$L" "$ST"; chmod 700 "$L"
F="$L/eastside-$DATE.tar.gz"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
fallito() {
  echo "ERR|$*" > "$ST/restore-eastside-$D.txt"; echo "ERRORE: $*"; rm -f "$F" "$F.age"
  ( . /root/.backup-unico.env 2>/dev/null && curl -s -m 20 -o /dev/null "https://api.telegram.org/bot$TG_TOKEN/sendMessage" \
      --data-urlencode "chat_id=$TG_CHAT" --data-urlencode "text=⚠️ Backup sito East Side FALLITO ($DATE): $*" )
  exit 1
}

# 0) niente pubblicazioni durante il backup: si prende lo stesso lucchetto di deploy.sh (che gira ogni 2 minuti
#    e, se lo trova occupato, salta il giro). Senza questo, tar puo' leggere file che cambiano e fallire.
exec 8>/opt/eastside/deploy.lock
flock -w 900 8 || fallito "una pubblicazione del sito e' in corso da oltre 15 minuti"

# 1) archivio
LIVE=$(readlink -f "$WEB/current") && [ -f "$LIVE/index.html" ] || fallito "sito pubblicato non trovato in $WEB/current"
tar czf "$F" -C / --exclude=opt/eastside/repo/node_modules --exclude=opt/eastside/repo/dist \
    opt/eastside/repo "${WEB#/}" "${NGX#/}" "${CRON#/}" \
    etc/letsencrypt/live/eastside.agency etc/letsencrypt/archive/eastside.agency \
    etc/letsencrypt/renewal/eastside.agency.conf 2>"$TMP/tar.err" \
  || fallito "creazione archivio: $(grep -v 'Removing leading' "$TMP/tar.err" | tail -2 | tr '\n' ' ')"
chmod 600 "$F"

# 2) prova di ripristino: si estrae altrove e si confronta con quello in uso
mkdir -p "$TMP/r" && tar xzf "$F" -C "$TMP/r" 2>/dev/null || fallito "archivio non si estrae"
R="$TMP/r"
[ "$(git -C "$R$REPO" rev-parse HEAD 2>/dev/null)" = "$(git -C "$REPO" rev-parse HEAD)" ] || fallito "codice: versione GitHub diversa da quella in uso"
REV=$(git -C "$REPO" rev-parse --short HEAD)
[ -f "$R$REPO/package.json" ] && [ -f "$R$REPO/deploy/deploy.sh" ] || fallito "codice incompleto"
RL="$R$LIVE"; [ -f "$RL/index.html" ] || fallito "versione pubblicata assente nel backup"
NF=$(find "$LIVE" -type f | wc -l); NFR=$(find "$RL" -type f | wc -l)
[ "$NF" = "$NFR" ] || fallito "sito pubblicato: $NFR file nel backup, $NF in uso"
cmp -s "$RL/index.html" "$LIVE/index.html" || fallito "index.html diverso da quello in uso"
cmp -s "$R$NGX" "$NGX" || fallito "configurazione nginx assente o diversa"
cmp -s "$R$CRON" "$CRON" || fallito "programmazione (cron) assente o diversa"
cmp -s "$R$LE/live/eastside.agency/fullchain.pem" "$LE/live/eastside.agency/fullchain.pem" \
  && cmp -s "$R$LE/live/eastside.agency/privkey.pem" "$LE/live/eastside.agency/privkey.pem" || fallito "certificato HTTPS assente o diverso"
NR=$(ls -1d "$R$WEB"/releases/* 2>/dev/null | wc -l)

# 3) cifratura
[ -s "$DEST" ] && command -v age >/dev/null || fallito "cifratura non disponibile (manca age o la chiave pubblica)"
age -R "$DEST" -o "$F.age" "$F" 2>/dev/null && [ "$(head -c 21 "$F.age")" = "age-encryption.org/v1" ] || fallito "cifratura"

# 4) iDrive
aws s3 cp "$F.age" "s3://$B/daily/eastside/eastside-$DATE.tar.gz.age" --endpoint-url "$E" >/dev/null 2>&1 \
  || fallito "caricamento su iDrive"
rm -f "$F.age"
find "$L" -name 'eastside-*.tar.gz' -mtime +7 -delete
echo "OK|codice ($REV), sito pubblicato ($NF file, $NR versioni), nginx, certificato e cron verificati (eastside-$DATE)" > "$ST/restore-eastside-$D.txt"
echo "OK upload eastside/eastside-$DATE.tar.gz.age ($(du -h "$F" | cut -f1))"
