// Versione del sito - aggiorna questo numero ad ogni modifica importante
export const SITE_VERSION = "1.1.0";

// Changelog delle versioni
export const VERSION_HISTORY = [
  {
    version: "1.1.0",
    date: "2025-01-18",
    changes: [
      "Aggiunto sistema di versioning del sito",
      "Pagine Web Development e Marketing Digitale convertite a ibride (immagine hero da DB)",
      "Corretto pulsante Anteprima per pagine con route dedicate",
      "Migliorato ContentEditor: modalità Visual ora supporta correttamente Enter per nuove righe",
      "Creato pacchetto clone completo (docs/)"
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
