# Edge Functions Documentation

## Funzioni Disponibili

### 1. generate-content
**Percorso:** `supabase/functions/generate-content/index.ts`

**Scopo:** Genera contenuti tramite AI (attualmente disabilitata nell'admin)

**Secrets richiesti:**
- `LOVABLE_API_KEY` (configurato automaticamente)

---

### 2. invite-user
**Percorso:** `supabase/functions/invite-user/index.ts`

**Scopo:** Invita nuovi utenti via email, crea automaticamente il profilo

**Secrets richiesti:**
- `SUPABASE_SERVICE_ROLE_KEY` (configurato automaticamente)

**Payload:**
```json
{
  "email": "user@example.com",
  "first_name": "Mario",
  "last_name": "Rossi",
  "role": "editor"
}
```

---

### 3. reset-user-password
**Percorso:** `supabase/functions/reset-user-password/index.ts`

**Scopo:** Reset password utente (genera password temporanea)

**Secrets richiesti:**
- `SUPABASE_SERVICE_ROLE_KEY` (configurato automaticamente)

**Payload:**
```json
{
  "user_id": "uuid-utente"
}
```

---

## Note sul Deployment

Le edge functions vengono deployate automaticamente quando:
1. Crei un nuovo progetto Lovable con Cloud abilitato
2. Modifichi i file nella cartella `supabase/functions/`

Non è necessario alcun deployment manuale.

## Struttura File

```
supabase/
├── config.toml          # Configurazione Supabase (auto-generato)
└── functions/
    ├── generate-content/
    │   └── index.ts
    ├── invite-user/
    │   └── index.ts
    └── reset-user-password/
        └── index.ts
```
