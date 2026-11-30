// Zugangsdaten für die Live-Synchronisation (Supabase).
// Diese Werte sind öffentlich gedacht: Ohne Familien-Passwort kommt niemand an die Daten.
// Bleiben sie leer, läuft das Board im Vorschau-Modus (Daten nur auf diesem Gerät).
window.FAMILY_CONFIG = {
  supabaseUrl: "https://qrhmzjfjintnzfmuotlq.supabase.co",
  supabaseAnonKey: "sb_publishable_abZxagjXqHfquvlTt1cEWQ_rU986qbz",  // öffentlicher "publishable" Schlüssel
  familyEmail: ""       // optional. Leer lassen = E-Mail wird beim Anmelden eingetippt und steht nicht im öffentlichen Repo.
};
