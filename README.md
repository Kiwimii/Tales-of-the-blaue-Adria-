# Tales of the Blaue Adria

Ein Wochenende am See in 3D. Öffne am Parkplatz den Kofferraum, finde die Reservierung und überzeuge Gundula und Uli an der Schranke. Am Taucherplatz baust du das Lager auf und sammelst fünf Freunde ein.

Am Feuer entscheidest du, ob du den Platz frei erkundest oder sechs Spiele angehst. Ab 58 Punkten gilt eine Station als geschafft. Die Reihenfolge ist frei. Bereits erreichte Bestwerte zählen mit. Komm für die Siegerehrung zurück ans Feuer.

## Steuerung

| Aktion | Tastatur und Maus | Touch |
| --- | --- | --- |
| Gehen | WASD oder Pfeiltasten | Linker Stick |
| Sprint | Umschalt halten | Sprint halten |
| Kamera | Ziehen und Mausrad | Rechts wischen |
| Aktion | E oder Eingabe | Aktion antippen |
| Aktion wechseln | R | Wechseln |
| Weg anzeigen | F | Entfernung antippen |
| Karte vergrößern | M oder Karte anklicken | Karte antippen |
| Pause | Esc | Menü oben rechts |

Der goldene Weg führt zu einer erreichbaren Stelle am Ziel. Die Karte zeigt die Route, Gebäude und nach Öffnung der Schranke die Spiele in Türkis. Beim Beer Pong bestimmst du erst die Richtung und dann die Wurfstärke. Der Ring zeigt den Punkt, an dem der Ball die Höhe des Becherrands erreicht.

## Starten und testen

Das Projekt verwendet Node.js ab Version 24. Nach `npm ci` startet `npm run dev` das 3D-Spiel. Öffne die von Vite ausgegebene Adresse mit einem WebGL-2-fähigen Browser.

- `npm run check` prüft die Typen, führt die Tests aus, baut die Webversion und startet den Browsertest. Der Test benötigt Chrome, Chromium oder Edge. Ein abweichender Pfad kann über `CHROME_BIN` gesetzt werden.
- `npm run build:standalone` erzeugt `dist/Tales-of-the-Blaue-Adria-3D.html`. Die Datei lässt sich direkt im Browser öffnen.
- `npm run preview` zeigt den gebauten Webstand. Der Webserver muss den Pfad aus `vite.third-person.config.ts` bedienen.

Die Webfassung liegt in `docs/third-person/`. Der Haupteinstieg und frühere Spieladressen leiten dorthin weiter. Der Build lädt keine 2D-Kampagne. Gemeinsame Spielregeln und Kartendaten liegen in `src/game/`. Ältere Quellen und Entwicklungsnotizen können noch frühere Versionen beschreiben.

Spielstände bleiben im jeweiligen Browser. Die Offline-Datei und die Website teilen keinen Speicher. Alte 3D-Spielstände werden beim Laden ergänzt. Ein Neustart über „Von vorn beginnen“ löscht nach Bestätigung nur die beiden Speicherstände der 3D-Fassung.

[Technische Hinweise](docs/THIRD-PERSON-V1.md) · [Quellen und Lizenzen](THIRD_PARTY_ASSETS.md)
