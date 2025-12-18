# Pacchetto Clone Sito EastSide

Questo pacchetto contiene tutto il necessario per clonare il sito su un nuovo progetto Lovable.

## Passi per Clonare il Sito

### 1. Crea un nuovo progetto Lovable
- Vai su [lovable.dev](https://lovable.dev)
- Crea un nuovo progetto vuoto

### 2. Abilita Lovable Cloud
- Vai su Settings → Cloud
- Abilita Lovable Cloud (questo crea automaticamente il database)

### 3. Esegui lo Script SQL
- Vai su Settings → Cloud → Database
- Copia e incolla il contenuto di `database-schema.sql` nella console SQL
- Esegui lo script

### 4. Configura lo Storage
- Vai su Settings → Cloud → Storage
- Crea un bucket chiamato `site-images` con accesso pubblico

### 5. Configura l'Autenticazione
- Vai su Settings → Cloud → Auth
- Abilita "Auto-confirm email signups"

### 6. Copia il Codice
- Copia tutti i file della cartella `src/` dal progetto originale
- Copia `tailwind.config.ts`, `index.html`, `vite.config.ts`

### 7. Crea il Primo Utente Super Admin
Dopo aver creato un account via signup, esegui questa query per promuoverlo a super_admin:

```sql
INSERT INTO user_roles (user_id, role)
SELECT id, 'super_admin'
FROM auth.users
WHERE email = 'TUA_EMAIL@esempio.com';
```

### 8. Dati Iniziali
Esegui lo script `initial-data.sql` per popolare le impostazioni base.

---

## File Inclusi

- `database-schema.sql` - Schema completo del database
- `initial-data.sql` - Dati iniziali (impostazioni, menu, footer)
- `edge-functions.md` - Documentazione edge functions

## Edge Functions

Le edge functions vengono copiate automaticamente dalla cartella `supabase/functions/`.

### Funzioni disponibili:
1. **generate-content** - Generazione contenuti AI (richiede LOVABLE_API_KEY)
2. **invite-user** - Invito utenti via email
3. **reset-user-password** - Reset password utenti

## Secrets Necessari

I seguenti secrets sono configurati automaticamente da Lovable Cloud:
- SUPABASE_URL
- SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- LOVABLE_API_KEY (per funzionalità AI)

## Note Importanti

- Le pagine "sviluppo-web" e "marketing-digitale" sono ibride: il layout è nel codice React, solo immagine hero e SEO vengono dal database
- La homepage usa lo stesso approccio ibrido
- Il sistema supporta 4 lingue: IT, EN, FR, ES
