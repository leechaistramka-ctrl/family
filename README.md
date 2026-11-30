# LEEWAY Familienboard

Das Familienboard als eigene Webseite: Tablet als Startbildschirm, Handys der Erwachsenen synchron. Änderungen erscheinen auf allen Geräten nach etwa einer Sekunde.

- Reine statische Seite (`index.html`), kein Build-Schritt. Der Static Host liefert einfach den Ordner aus.
- Daten liegen in einer Supabase-Datenbank in Frankfurt (EU). Im Repo selbst stehen keine Familiendaten.
- Zugang nur mit dem Familien-Passwort. Jedes Gerät meldet sich einmal an und bleibt angemeldet.
- Schriften und die Supabase-Bibliothek liegen im Repo, die Seite lädt nichts von Google oder US-CDNs.
- Ohne eingetragene Zugangsdaten läuft die Seite im Vorschau-Modus (Daten nur auf dem jeweiligen Gerät).

## Einrichtung (einmalig, ca. 10 Minuten)

1. Auf [supabase.com](https://supabase.com) ein kostenloses Konto anlegen (Anmeldung mit GitHub geht).
2. **New project** anlegen. Name z. B. `familienboard`, Region **Central EU (Frankfurt)**. Das Datenbank-Passwort einfach generieren lassen und irgendwo ablegen, es wird später nicht gebraucht.
3. Links **SQL Editor** öffnen, den kompletten Inhalt von [`supabase/schema.sql`](supabase/schema.sql) einfügen und auf **Run** klicken.
4. Links **Authentication → Users → Add user → Create new user**. Eine E-Mail-Adresse und ein gutes Familien-Passwort eintragen, Haken bei **Auto Confirm User** setzen. Dieses Passwort tippt ihr später auf jedem Gerät einmal ein.
5. Unter **Authentication → Sign In / Providers** den Schalter **Allow new users to sign up** ausschalten und speichern. So kann sich niemand sonst ein Konto anlegen.
6. Unter **Project Settings → API Keys** (bzw. **Data API**) die **Project URL** und den **anon / public**-Schlüssel kopieren und in [`config.js`](config.js) eintragen. Die E-Mail aus Schritt 4 wird beim Anmelden eingetippt und muss nicht ins Repo.

Wichtig: Der `anon`-Schlüssel darf öffentlich sein. Den `service_role`- bzw. `secret`-Schlüssel niemals eintragen oder weitergeben.

Hinweis: Das Repo ist öffentlich. Deshalb steht die E-Mail des Familien-Kontos nicht in `config.js`, sondern wird beim ersten Anmelden auf jedem Gerät zusammen mit dem Passwort eingetippt. Der Browser merkt sich beides.

## Geräte einrichten

- **Tablet:** Seite öffnen, anmelden, im Browser-Menü „Zum Home-Bildschirm“ wählen. Mit „🔆 Bildschirm an“ bleibt das Display wach.
- **Handys:** Dieselbe Adresse öffnen, einmal anmelden, ebenfalls zum Home-Bildschirm hinzufügen.
- **Abmelden:** Im Bereich „Familie“ unten „Dieses Gerät abmelden“.
- **Passwort ändern:** In Supabase unter Authentication → Users beim Familien-Konto. Bereits angemeldete Geräte bleiben dabei unter Umständen angemeldet.
- **Gerät verloren:** Familien-Konto in Supabase löschen und neu anlegen (Board-Daten bleiben erhalten), dann alle Geräte neu anmelden.
- **Wichtig:** „Allow new users to sign up“ muss ausgeschaltet bleiben, sonst könnte sich jemand ein eigenes Konto anlegen.

## Dateien

- `index.html` – das Board
- `sync.js` – Anbindung an Supabase (Laden, Speichern, Live-Updates, Anmeldung)
- `config.js` – Projekt-URL, öffentlicher Schlüssel, Konto-E-Mail
- `supabase/schema.sql` – Tabelle, Zugriffsregeln und Live-Updates
- `vendor/`, `fonts/` – lokal gehostete Bibliothek und Schriften
