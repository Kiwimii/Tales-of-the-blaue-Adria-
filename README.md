# Tales of the Blaue Adria

Ein Wochenende am See in 3D. Öffne am Parkplatz den Kofferraum, finde die Reservierung und überzeuge Gundula und Uli an der Schranke. Am Taucherplatz baust du das Lager auf und sammelst fünf Freunde ein.

Am Feuer entscheidest du, ob du den Platz frei erkundest oder sechs Spiele angehst. Ab 58 Punkten gilt eine Station als geschafft. Die Reihenfolge ist frei. Bereits erreichte Bestwerte zählen mit. Komm für die Siegerehrung zurück ans Feuer.

## Der Platz

Du startest im Nordosten bei der Rezeption. Hinter der Schranke führt der Rundweg links auf der Karte zum Taucherplatz. Das Strandtor verbindet das Camp mit der Blauen Adria. Am südlichen Ende des Strands liegt der Kiosk. Wenn du dich verläufst, tippe auf die Karte oder drücke M. Die große Karte zeigt die Ortsnamen.

Die Karte orientiert sich am Luftbild, am Wegeplan und an der Stellplatzskizze. Abstände und einzelne Parzellen sind für das Spiel angenähert. Beim ersten Laden eines älteren Spielstands wird die Figur am Parkplatz oder bei bereits geöffneter Schranke am Taucherplatz abgesetzt. Aufgaben, Freunde und Bestwerte bleiben erhalten.

## Steuerung

| Aktion | Tastatur und Maus | Touch |
| --- | --- | --- |
| Gehen | WASD | Linker Stick |
| Sprint | Umschalt halten | Sprint halten |
| Drehen und neigen | Maus ziehen oder Pfeiltasten | Auf der freien Spielfläche wischen |
| Zoom | Mausrad | Zwei Finger auseinander- oder zusammenziehen |
| Aktion | E oder Eingabe | Aktion antippen |
| Aktion wechseln | R | Wechseln |
| Weg anzeigen | F | Entfernung antippen |
| Karte vergrößern | M oder Karte anklicken | Karte antippen |
| Rucksack und Körperwerte | B | Rucksack antippen |
| Pause | Esc | Menü oben rechts |

Schon auf dem Startbild kannst du die Kamera durch Ziehen um den Zeltplatz drehen. Im Spiel kannst du die Kamera mit dem rechten Daumen drehen, während du links läufst.

„Zum Ziel laufen“ folgt dem goldenen Weg, bis die nächste Aktion in Reichweite ist. Du kannst jederzeit anhalten oder selbst die Steuerung übernehmen. Auch beim automatischen Laufen kannst du dich umsehen. Gespräche und Aktionen startest du selbst. Auf der Karte sind offene Spiele türkis markiert. Goldene Haken zeigen, welche Stationen du bereits gewonnen hast.

## Die sechs Minispiele

Über **Minispiele** auf dem Titelbild oder **Minispiele trainieren** im Pausenmenü erreichst du alle Stationen sofort. Dort kannst du Trainingsrekorde und Bestwerte vom Platz vergleichen. Für die Siegerehrung zählt, was du an den Stationen in der Spielwelt erreichst.

| Station | So spielst du |
| --- | --- |
| Flip Cup | Wische vom Becher mit der Markierung „Start“ zum Zielring. Lass los, sobald der Ring grün wird. Mit der Tastatur stellst du den Wurf per Pfeiltasten ein und flippst mit der Leertaste. |
| Beer Pong | Tippe auf den markierten Becher. Bei Wind zeigt das weiße Fadenkreuz, wo der Ball landen würde. Ziehe in Pfeilrichtung, bis „✓ Passt“ erscheint. Mit „Aufsetzer“ oder B kannst du über die Tischplatte spielen. Bestätige mit „Werfen“ oder der Leertaste. |
| Flunkyball | Tippe auf die markierte Flasche. Wird der Rahmen grün, tippe auf „Werfen“. Nach dem Treffer lenkst du Jule durch drei Lücken zwischen den Kühlboxen. Ziehe quer über den Strand oder steuere mit A und D. Mindestens zwei Tore zählen für einen Sieg. |
| In die Hecke brunsen | Halte auf die goldenen Blätter und lenke den Strahl seitlich zum nächsten Ziel. Lass bei Gelb los, bevor Olli oder Gundula herschaut. Wirst du beim Pinkeln erwischt, ist der Versuch vorbei. |
| Komm ans Loch | Masl formt mit seinen Händen ein Loch. Der Joint steckt zwischen seinen kleinen Fingern. Halte den Ring und folge seinen Händen. Außerhalb steigt der Hustenreiz. Du kannst einen Zug unterbrechen und wieder aufnehmen. |
| Ronnys Frustduell | Antworte mit einer der drei Gesprächsoptionen oder den Ziffern 1 bis 3. Deine Entscheidungen beeinflussen Ronnys nächste Behauptung und beide Frustwerte. Nach drei Wortwechseln gewinnt, wer weniger Frust hat. Bei Gleichstand ist die Station noch offen. |

Du kannst mit Leertaste oder E starten und Aktionen ausführen. Pfeiltasten und WASD bewegen Visier, Strahl und Cursor. Halte an der Hecke und bei Masl dabei die Leertaste. P pausiert die Runde, Esc verlässt sie. Nach dem Ergebnis startet R eine Revanche. Ein abgebrochener Versuch zählt nicht. Fertige Ergebnisse werden sofort gespeichert. Bronze gibt es ab 58, Silber ab 73 und Gold ab 86 Punkten.

## Starten und testen

Das Projekt verwendet Node.js ab Version 24. Nach `npm ci` startet `npm run dev` das 3D-Spiel. Öffne die von Vite ausgegebene Adresse mit einem WebGL-2-fähigen Browser.

- `npm run check` prüft die Typen, führt die Tests aus, baut die Webversion und startet den Browsertest. Der Test benötigt Chrome, Chromium oder Edge. Ein abweichender Pfad kann über `CHROME_BIN` gesetzt werden.
- `npm run build:standalone` erzeugt `dist/Tales-of-the-Blaue-Adria-3D.html`. Die Datei lässt sich direkt im Browser öffnen.
- `npm run preview` zeigt den gebauten Webstand. Der Webserver muss den Pfad aus `vite.third-person.config.ts` bedienen.

Die Webfassung liegt in `docs/third-person/`. Der Haupteinstieg und frühere Spieladressen leiten dorthin weiter. Der Build lädt keine 2D-Kampagne. Die aktuelle Spielkarte liegt in `src/third-person/sitePlan.ts`. Die gemeinsame Spiellogik liegt in `src/game/`. Ältere Quellen und Entwicklungsnotizen können noch frühere Versionen beschreiben.

Spielstände bleiben im jeweiligen Browser. Die Offline-Datei und die Website teilen keinen Speicher. Alte 3D-Spielstände werden beim Laden ergänzt. Ein Neustart über „Von vorn beginnen“ löscht nach Bestätigung nur die beiden Speicherstände der 3D-Kampagne. Deine Trainingsrekorde bleiben erhalten.

[Technische Hinweise](docs/THIRD-PERSON-V1.md) · [Quellen und Lizenzen](THIRD_PARTY_ASSETS.md)
