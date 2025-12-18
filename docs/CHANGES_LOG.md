# Log Modifiche Sito

Ogni modifica viene registrata qui con data, versione e dettagli.

---

## v1.1.1 (2025-01-18)

### Modifiche:
- ✅ Aggiunta pagina "Storico Modifiche" visibile solo a super_admin
- ✅ Sistema di tracking modifiche completo con file e SQL
- ✅ Aggiunta voce nel menu admin sidebar

### File Modificati:
- `src/pages/admin/AdminChangelog.tsx` (nuovo)
- `src/config/version.ts`
- `src/App.tsx`
- `src/components/layout/AdminLayout.tsx`

---

## v1.1.0 (2025-01-18)

### Modifiche:
- ✅ Aggiunto sistema di versioning del sito
- ✅ Pagine Web Development e Marketing Digitale convertite a ibride (immagine hero da DB)
- ✅ Corretto pulsante Anteprima per pagine con route dedicate
- ✅ Migliorato ContentEditor: modalità Visual ora supporta Enter per nuove righe
- ✅ Creato pacchetto clone completo (docs/)
- ✅ Aggiunta visualizzazione versione in Dashboard Admin

### File Modificati:
- `src/config/version.ts` (nuovo)
- `src/pages/WebDevelopmentPage.tsx`
- `src/pages/DigitalMarketingPage.tsx`
- `src/pages/admin/AdminPages.tsx`
- `src/pages/admin/AdminDashboard.tsx`
- `src/components/admin/ContentEditor.tsx`
- `docs/CLONE_PACKAGE.md` (nuovo)
- `docs/database-schema.sql` (nuovo)
- `docs/initial-data.sql` (nuovo)
- `docs/edge-functions.md` (nuovo)
- `docs/CHANGELOG.md` (nuovo)
- `docs/VERSIONING_RULES.md` (nuovo)
- `docs/CHANGES_LOG.md` (nuovo)

---

## v1.0.0 (2025-01-01)

### Modifiche:
- ✅ Versione iniziale del sito
- ✅ Sistema multi-lingua (IT, EN, FR, ES)
- ✅ Homepage ibrida (layout React + SEO da DB)
- ✅ Admin panel completo con gestione pagine, utenti, contatti
- ✅ Sistema ruoli: super_admin, admin, editor, viewer
- ✅ Gestione header e footer dinamica
- ✅ Cookie consent GDPR compliant
- ✅ Maintenance mode
- ✅ Sistema di versioning pagine (solo super_admin)
- ✅ Impersonation utenti (solo super_admin)

### File Principali:
- Tutto il contenuto di `src/`

---

<!-- TEMPLATE PER NUOVE MODIFICHE - COPIA SOTTO -->
<!--
## v1.1.2 (DATA)

### Modifiche:
- ✅ Descrizione modifica 1
- ✅ Descrizione modifica 2

### File Modificati:
- `percorso/file.tsx`
- `percorso/altro-file.tsx`

### SQL (se necessario):
```sql
-- Query da eseguire sui siti clonati
```

---
-->
