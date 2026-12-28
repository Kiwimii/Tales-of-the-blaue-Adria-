# 3D-Spiel und Speicherformat v1

Der Haupteinstieg und die früheren Varianten führen nach /third-person/. Die beiden lokalen Schlüssel tales-blaue-adria-third-person-progress-v1 und tales-blaue-adria-third-person-state-v1 bleiben erhalten. Die Platzrunde ist optional. Bei älteren Spielständen beginnt sie erst auf Wunsch am Lagerfeuer.

## Aufbau

- sitePlan.ts definiert die 3D-Karte. Gelände, Minikarte, Wegnetz, Zäune und Questziele teilen dieselben Koordinaten. Die Draufsicht ist nach Norden ausgerichtet. Der Detailplan ergänzt die Übersicht anhand von Rezeption, Sanitärgebäuden und Rundweg.
- worldModel.ts überträgt die Karte in die Spielwelt. Die Kollisionsprüfung verwendet die Uferpolygone und die einzelnen Zaunabschnitte. Nur die Schranke am Büro öffnet sich nach dem Gespräch.
- Ändert sich die Kartengeometrie grundlegend, muss auch SITE_ID wechseln. Beim Laden wird dann nur die alte Position verworfen. Die beiden Speicherstände und Trainingsrekorde bleiben erhalten.
- navigation.ts berechnet die erreichbaren Standorte rund um das Ziel und sucht rückwärts bis zu den begehbaren Zellen. Die Wegpunkte werden nur bei ausreichendem Platz für den Spieler zusammengefasst. GuidedWalk läuft die Route mit derselben Kollisionsprüfung wie die Handsteuerung ab. Das Öffnen eines Menüs oder eine eigene Bewegung beendet den automatischen Lauf.
- landscape.ts fasst starre Geometrie in räumlichen Gruppen zusammen. Die Kamera prüft weiterhin die ursprünglichen Hindernisse. camper.ts gruppiert Körper und Gliedmaßen separat, damit Schultern und Hüften beweglich bleiben.
- input.ts trennt die Zeiger für Stick und Kamera. Die Titelszene und das Spiel nutzen dieselbe Drehgeste. shell.ts und ui.ts stellen Ziele, Rucksack und Platzplan dar.
- grove.ts erzeugt die Baumgruppen und Schilf am Ufer. campingModels.ts enthält die Modelle für Kuppelzelte, Wohnwagen und Autos.
- world.ts und equipment.ts zeigen Ankunft, Lager und Tageslicht. pong.ts berechnet die Flugbahn des Balls und den Abstand zur Bechermitte. Unter `src/third-person/games/` trennt round.ts Regeln und Wertung von den 3D-Szenen in arena.ts und set.ts. controls.ts erfasst Gesten und Tastaturbewegungen. arena.ts projiziert die Zeigerposition in die 3D-Szene. duel.ts verwaltet Ronnys Dialogverzweigungen. arcade.ts verwaltet Pausen, Ergebnisse und Trainingsrekorde. Die Szenen teilen sich den WebGL-Renderer der Spielwelt und geben ihre Ressourcen beim Verlassen frei.
- progression.ts verwaltet neun Ankunftsschritte, fünf Begegnungen, Lagerfeuer, Bestwerte und Siegerehrung.

In hedge.ts kontrollieren Olli und Gundula die Zelthecke. In masl.ts hält Masl den Joint zwischen den kleinen Fingern und bietet das Loch zwischen seinen Händen an. results.ts übernimmt die Wirkung abgeschlossener Versuche auf Blase und Rauschzustand in der Spielwelt.

Die Trainingsauswahl verwendet den eigenen Schlüssel tales-adria-3d-training-v1. Nur abgeschlossene Versuche an den Stationen in der Welt aktualisieren die Kampagne. Die Regeln, Fehlversuche, Punktgrenzen und Bewegungsabläufe prüft tests/third-person-minigames.test.ts.

## Kontrolle

Die Tests in tests/third-person-routes.test.ts prüfen Erreichbarkeit mit der Bewegungslogik und verfolgen die vorgeschlagenen Wege. scripts/smoke-third-person-browser.mjs startet den echten 3D-Build in einem temporären Browserprofil. Nur mit dem URL-Parameter smoke=1 wird die Teststeuerung eingeblendet. quality=low und quality=high überschreiben die automatische Grafikstufe.
