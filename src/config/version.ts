// Versione del sito - aggiorna questo numero ad ogni modifica importante
export const SITE_VERSION = "1.2.5";

// Tipo per la storia delle versioni
export interface VersionEntry {
  version: string;
  date: string;
  changes: string[];
  files?: string[];
  sql?: string;
}

// Changelog delle versioni
export const VERSION_HISTORY: VersionEntry[] = [
  {
    version: "1.2.5",
    date: "2025-12-19",
    changes: [
      "Pagina Chi Siamo: ridotto zoom infografica da 150% a 120%",
      "Footer: rimossi link Terms & Conditions e Privacy Policy dalla sezione inferiore"
    ],
    files: [
      "src/pages/AboutPage.tsx",
      "src/components/layout/Footer.tsx"
    ]
  },
  {
    version: "1.2.4",
    date: "2025-12-19",
    changes: [
      "Fix: Rimosso cerchio rosso (focus ring) quando si clicca sulle bandiere delle lingue",
      "Pannello Admin: selettore lingua ora usa bandiere invece del menu classico",
      "Fix: Pagina Contatti ora carica correttamente le informazioni di contatto (RLS policy aggiunta)"
    ],
    files: [
      "src/components/layout/Header.tsx",
      "src/components/layout/AdminLayout.tsx"
    ],
    sql: "CREATE POLICY 'Anyone can view contact settings' ON contact_settings FOR SELECT USING (true);"
  },
  {
    version: "1.2.3",
    date: "2025-12-18",
    changes: [
      "Fix: Scroll automatico in cima alla pagina quando si naviga tra le pagine"
    ],
    files: [
      "src/components/layout/FrontendLayout.tsx"
    ]
  },
  {
    version: "1.2.2",
    date: "2025-12-18",
    changes: [
      "Fix: Admin Footer ora mostra tutte le colonne create, non solo quelle visibili sul sito",
      "Aggiunto indicatore visivo per colonne non visibili sul frontend (basato su impostazione Numero Colonne)"
    ],
    files: [
      "src/pages/admin/AdminFooter.tsx"
    ]
  },
  {
    version: "1.2.1",
    date: "2025-12-18",
    changes: [
      "Aggiornate pagine Privacy e Condizioni Generali con dati aziendali reali",
      "Favicon aggiornato con logo PNG trasparente",
      "Immagini hero abbassate su pagine Sviluppo Web e Marketing Digitale",
      "Sicurezza: FORCE ROW LEVEL SECURITY abilitato su profiles e contact_submissions"
    ],
    files: [
      "index.html",
      "public/favicon.png",
      "src/pages/WebDevelopmentPage.tsx",
      "src/pages/DigitalMarketingPage.tsx"
    ],
    sql: "UPDATE pages SET content_* WHERE slug IN ('privacy', 'condizioni-generali'); ALTER TABLE profiles FORCE ROW LEVEL SECURITY; ALTER TABLE contact_submissions FORCE ROW LEVEL SECURITY;"
  },
  {
    version: "1.2.0",
    date: "2025-12-18",
    changes: [
      "Favicon personalizzato con logo EastSide",
      "Informazioni contatto gestibili da admin (email, telefono, indirizzo, CAP, città, paese)",
      "Campo Cognome aggiunto al modulo contatti",
      "Miglioramento sicurezza: policy RLS profiles separate per utenti e admin"
    ],
    files: [
      "index.html",
      "public/favicon.jpg",
      "src/pages/admin/AdminContactSettings.tsx",
      "src/pages/ContactPage.tsx"
    ],
    sql: "ALTER TABLE contact_settings ADD COLUMN display_email, display_phone, display_address_line1, display_address_line2, display_postal_code, display_city, display_country; ALTER TABLE contact_settings ADD COLUMN show_lastname_field; ALTER TABLE contact_submissions ADD COLUMN last_name; DROP POLICY + CREATE POLICY profiles (separate user/admin SELECT);"
  },
  {
    version: "1.1.1",
    date: "2025-01-18",
    changes: [
      "Aggiunta pagina Storico Modifiche visibile solo a super_admin",
      "Sistema di tracking modifiche completo con file e SQL"
    ],
    files: [
      "src/pages/admin/AdminChangelog.tsx",
      "src/config/version.ts",
      "src/App.tsx",
      "src/components/layout/AdminLayout.tsx"
    ]
  },
  {
    version: "1.1.0",
    date: "2025-01-18",
    changes: [
      "Aggiunto sistema di versioning del sito",
      "Pagine Web Development e Marketing Digitale convertite a ibride (immagine hero da DB)",
      "Corretto pulsante Anteprima per pagine con route dedicate",
      "Migliorato ContentEditor: modalità Visual ora supporta correttamente Enter per nuove righe",
      "Creato pacchetto clone completo (docs/)"
    ],
    files: [
      "src/config/version.ts",
      "src/pages/WebDevelopmentPage.tsx",
      "src/pages/DigitalMarketingPage.tsx",
      "src/pages/admin/AdminPages.tsx",
      "src/pages/admin/AdminDashboard.tsx",
      "src/components/admin/ContentEditor.tsx",
      "docs/CLONE_PACKAGE.md",
      "docs/database-schema.sql",
      "docs/initial-data.sql",
      "docs/edge-functions.md"
    ]
  },
  {
    version: "1.0.0",
    date: "2025-01-01",
    changes: [
      "Versione iniziale del sito",
      "Sistema multi-lingua (IT, EN, FR, ES)",
      "Homepage ibrida (layout React + SEO da DB)",
      "Admin panel completo con gestione pagine, utenti, contatti",
      "Sistema ruoli: super_admin, admin, editor, viewer",
      "Gestione header e footer dinamica",
      "Cookie consent GDPR compliant",
      "Maintenance mode",
      "Sistema di versioning pagine (solo super_admin)",
      "Impersonation utenti (solo super_admin)"
    ]
  }
];

// Usa questa funzione per mostrare la versione nel footer o admin
export const getVersionInfo = () => ({
  version: SITE_VERSION,
  lastUpdate: VERSION_HISTORY[0]?.date || "N/A",
  changes: VERSION_HISTORY[0]?.changes || []
});
