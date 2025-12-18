# Istruzioni per aggiornamenti

## Versioning Automatico
Quando fai modifiche significative al sito, ricorda di aggiornare il file `src/config/version.ts`:
- Incrementa SITE_VERSION
- Aggiungi entry in VERSION_HISTORY con data e lista cambiamenti

## Regole versioni
- **x.x.1** → Fix bug, correzioni minori
- **x.1.x** → Nuove funzionalità
- **1.x.x** → Cambiamenti strutturali importanti

## Quando aggiornare
- Nuove pagine o componenti
- Modifiche al database
- Fix importanti
- Nuove funzionalità

NON aggiornare per:
- Modifiche solo ai contenuti (testi, immagini)
- Correzioni typo
