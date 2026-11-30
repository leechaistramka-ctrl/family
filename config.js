// Zugangsdaten für die Live-Synchronisation (Supabase).
// Diese Werte sind öffentlich gedacht: Ohne Familien-Passwort kommt niemand an die Daten.
// Bleiben sie leer, läuft das Board im Vorschau-Modus (Daten nur auf diesem Gerät).
window.FAMILY_CONFIG = {
  supabaseUrl: "",      // z. B. "https://abcdefghijkl.supabase.co"
  supabaseAnonKey: "",  // der "anon public" / "publishable" Schlüssel
  familyEmail: ""       // die E-Mail des Familien-Kontos aus Supabase (Schritt 4 der Anleitung)
};
