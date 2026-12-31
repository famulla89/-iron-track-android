# IRON TRACK: Road to Budapest 2.0
Standalone Android app, 20-day challenge (default 01–20 January 2027, editable), local offline tracking. Contains no personal data. Install separately from the original app (package de.irontrack.fitness.budapest). Import existing v1 JSON backups in More > Backup. Local backups include private photos; challenge sharing excludes private body data.
Features: 12 planned workout days, editable 20-day plan, exercises, weighted/bodyweight/timed sets, ladders, drop/superset labels, cardio intervals and level/velocity distinction, interval/pause timers, histories, records, charts, daily and seven-day comparisons, local body check-ins, device photos, CSV/JSON text export/import. No account or cloud sync.
Run node tests/logic.cjs for logic checks; install dependencies and Playwright Chromium for npm run test:browser. GitHub Actions builds and verifies the debug-signed APK. No permanent signing key is configured; backup before reinstalling future versions. This edition uses a new package ID to leave v1 data untouched. Timers are intended for foreground use. Generated editorial photography is included for offline use.

## 2.1: Eisen-Konto und eigene Trainingstage
21 kumulative Eisen-Level (100 kg bis 1 Mrd. kg), 16 Bonus-Medaillen plus 8 Mini-Missionen mit Live-Sprüchen (100 insgesamt mit 55 Muskelgruppen-Medaillen und zusätzlichen individuellen Übungsleveln). Erfolge werden chronologisch aus den tatsächlichen Trainings- und Check-in-Daten ermittelt, bei Änderungen neu berechnet und per Text, CSV oder JSON exportiert. Android-Dateifreigabe nutzt Capacitor Filesystem + Share; vollständige JSON-Sicherung enthält Trainingstage, Vorlagen und alle zugrunde liegenden Einträge. Eigene Tage mit Datum, Namen, Reihenfolge, Wiederholungen/Sätzen oder Dauer können als Vorlage gespeichert, in der Challenge geöffnet und direkt trainiert werden. Geplante Tage ohne Einträge zählen nicht als absolviert. Version 2.0 Backups werden automatisch erweitert. Das langfristige Milliardenziel ist rein spielerisch, nicht als Trainingsvorgabe gedacht. Bei Installationskonflikten zuerst Daten sichern; temporäre Debug-Signatur kann ein direktes Update verhindern.

Surprise mode: unearned achievement names, criteria and joke messages are not shown in the UI. Coaching appears only after a training entry is saved; earned awards and exercise levels remain visible.

## 2.2 – Wundertüte und unbegrenzte Fortsetzung
- 100 geheime Tageskarten (20 Tier-Fakten mit Quellen, 80 Sprüche), eine je tatsächlich dokumentiertem Trainingstag oder freiwilligem Check-in; Pausen bleiben erlaubt. Keine Pflicht, alle Karten in einer Runde zu entdecken.
- Nach 20 Tagen eine neue Runde starten; frühere Runden werden mit ihren Datumsbereichen und Plänen archiviert. Training, Eisen-Konto, Medaillen, Vorlagen und Karten bleiben erhalten. Freies Training ist jederzeit möglich.
- Karten-Sammlung als Text teilen; vollständiges JSON-Backup enthält auch Karten und Runden. Vor Installation einer anders signierten APK unbedingt Backup exportieren.

## 2.3 – Muskelgruppen und eigene Übungen
- Training beginnt mit einer Muskelgruppen-Auswahl. Rücken, Brust, Schulter, Arme (Bizeps/Trizeps), Beine, Bauch, Ganzkörper und optional Alle; Cardio bleibt separat.
- 23 zusätzliche Standardübungen mit stabilen IDs, darunter Kreuzheben, Rudervarianten und Brustpresse. Bestehende Übungen, logische Zuordnungen, Verlauf und individuelle Vorlagen bleiben unverändert. Neue Standardübungen werden erst bei der ersten Datenmigration ergänzt; eine bereits vorhandene gleichnamige Übung wird nicht dupliziert.
- Eigene Übungen direkt aus der gewählten Gruppe hinzufügen. Die Gruppe ist vorausgewählt, kann aber geändert werden. Auch Trainingsplanung und Übungsbibliothek haben Gruppenfilter.
- Die ausgelieferte lokale 2.3-APK verwendet dieselbe Signatur wie die ausgelieferte lokale 2.2-APK. Sicherungen vor Updates bleiben empfohlen.

## 2.4 – Level-Verlauf & Tagesmissionen
- 179 kumulative Eisen-Level (einschließlich der 21 bisherigen Meilensteine); 100 ursprüngliche Medaillen bleiben separat. Zwischen 100.000 und 250.000 kg erscheint alle 10.000 kg ein Rang. Freischaltungen werden aus allen vorhandenen Einträgen mit Datum berechnet. Nur erreichte Rangtitel sind sichtbar. Unter Analyse wird der Gesamt-Level unabhängig vom Zeitraum angezeigt.
- Level-Verlauf nach Eisen, Muskelgruppen und einzelnen Übungen; erreichte Eisen-Level sind im Erfolgsbericht (Text / CSV / JSON) enthalten.
- 40 freiwillige Tagesmissionen (zwei unterschiedliche 20-Tage-Runden); zukünftige Aufgaben bleiben geheim, Notizen sind optional und privat. Eine Mission pro Kalendertag der Runde, ohne Pflicht oder Nachteile bei ausgelassenen Aufgaben. Ab der dritten Runde wiederholt sich der Aufgabenpool. Missionen und Notizen sind im vollständigen JSON-Backup enthalten, nicht im öffentlichen Erfolgsbericht.
- Die lokale 2.4-APK aktualisiert 2.3 mit derselben Signatur. Vor dem Update trotzdem vollständiges JSON-Backup sichern.
