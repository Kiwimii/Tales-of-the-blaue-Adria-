# 3D-Spiel und Speicherformat v1

Der Haupteinstieg und die früheren Varianten führen nach /third-person/. Die beiden lokalen Schlüssel tales-blaue-adria-third-person-progress-v1 und tales-blaue-adria-third-person-state-v1 bleiben erhalten. Die Platzrunde ist optional. Bei älteren Spielständen beginnt sie erst auf Wunsch am Lagerfeuer.

## Aufbau

- worldModel.ts übernimmt die Kartenkoordinaten, setzt einzelne 3D-Requisiten abseits der Wege und leitet Kollisionsflächen ab.
- navigation.ts berechnet die erreichbaren Standorte rund um das Ziel und sucht rückwärts bis zu den begehbaren Zellen. Die Wegpunkte werden nur bei ausreichendem Platz für den Spieler zusammengefasst.
- landscape.ts fasst starre Geometrie in räumlichen Gruppen zusammen. Die Kamera prüft weiterhin die ursprünglichen Hindernisse. camper.ts gruppiert Körper und Gliedmaßen separat, damit Schultern und Hüften beweglich bleiben.
- world.ts und equipment.ts zeigen Ankunft, Lager und Tageslicht. pong.ts berechnet die Flugbahn des Balls und den Abstand zur Bechermitte. Die übrigen fünf Stationen sind kurze Timing-Spiele.
- progression.ts verwaltet neun Ankunftsschritte, fünf Begegnungen, Lagerfeuer, Bestwerte und Siegerehrung.

## Kontrolle

Die Tests in tests/third-person-routes.test.ts prüfen Erreichbarkeit mit der Bewegungslogik und verfolgen die vorgeschlagenen Wege. scripts/smoke-third-person-browser.mjs startet den echten 3D-Build in einem temporären Browserprofil. Nur mit dem URL-Parameter smoke=1 wird die Teststeuerung eingeblendet. quality=low und quality=high überschreiben die automatische Grafikstufe.
