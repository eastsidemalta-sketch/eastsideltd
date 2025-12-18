// Versione del sito - aggiorna questo numero ad ogni modifica importante
export const SITE_VERSION = "1.0.0";

// Changelog delle versioni
export const VERSION_HISTORY = [
  {
    version: "1.0.0",
    date: "2025-01-01",
    changes: [
      "Versione iniziale del sito",
      "Sistema multi-lingua (IT, EN, FR, ES)",
      "Pagine ibride (Home, Web Dev, Marketing)",
      "Admin panel completo"
    ]
  }
];

// Usa questa funzione per mostrare la versione nel footer o admin
export const getVersionInfo = () => ({
  version: SITE_VERSION,
  lastUpdate: VERSION_HISTORY[0]?.date || "N/A"
});
