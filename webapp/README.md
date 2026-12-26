# Victory Boogie Woogie · v1.0

**Deutsch** · [English](README.en.md) · [Nederlands](README.nl.md)

Erkunde Piet Mondrians Gemälde als begehbares Relief oder betrachte die Museumsaufnahme in voller Auflösung. Für die 3D-Ansichten brauchst du einen Browser mit WebGL 2.

## Sprache

Die App wählt aus den Browsersprachen die erste unterstützte Sprache aus. Zur Wahl stehen Deutsch, Englisch und Niederländisch. Ist keine davon hinterlegt, startet die App auf Englisch. Über das Sprachmenü oben rechts kannst du jederzeit wechseln. Die Auswahl bleibt bei erlaubtem Browserspeicher erhalten. **Automatisch** folgt wieder den Browsereinstellungen.

## Deployment

Die Webapp wird ausschließlich als Inhalt von `dist/` ausgeliefert. Lade diesen Ordnerinhalt mit unveränderter Verzeichnisstruktur auf den Webserver. Die Startseite `index.html`, das Stylesheet `style.css` und die Verzeichnisse `assets/` und `js/` liegen auf derselben Ebene.

## Impressum und Datenschutz

Unter der Bedienleiste öffnen **Impressum** und **Datenschutz** die Texte in der gewählten Sprache. Die Direktlinks enden auf `#impressum` und `#datenschutz`. Mit **Esc** kehrst du zur aktuellen Ansicht zurück.

Für die Veröffentlichung bearbeitest du den JSON-Block `legal-details` oben in [dist/index.html](dist/index.html). Ein Eintrag gilt für alle drei Sprachen. Unvollständige Angaben erscheinen in eckigen Klammern. Der Entwurfshinweis verschwindet, sobald die benötigten Felder ausgefüllt sind.

| Feld | Inhalt |
| --- | --- |
| `street`, `postalCode` | Straße mit Hausnummer und Postleitzahl der Berliner Geschäftsanschrift |
| `email`, `phone`, `otherContact` | E-Mail und Telefon oder eine weitere Kontaktmöglichkeit als Text |
| `register`, `vatId`, `businessId` | Register mit Nummer, USt-IdNr. und W-IdNr., soweit vorhanden. Leere Felder bleiben ausgeblendet. |
| `hosting.provider`, `hosting.serverLocation` | Name und Anschrift des Hosters sowie Standort des Servers |
| `hosting.logFields` | Nur tatsächlich protokollierte Daten als Liste, etwa `["ip", "time", "request", "status"]`. Weitere unterstützte Werte sind `"bytes"`, `"referrer"` und `"userAgent"`. |
| `hosting.retentionDays` | Speicherdauer in ganzen Tagen als Zahl. `0` steht für keine Zugriffsprotokolle, `null` für noch ungeklärt. |
| `hosting.thirdCountryTransfer` | `false` bei bestätigtem Verzicht auf Datenübermittlungen außerhalb des EWR. Andernfalls Angaben zu Zielländern und Garantien im Sprachformat von `notes` eintragen. `null` bedeutet ungeklärt. |
| `hosting.notes` | Optionale Ergänzungen für `de`, `en` und `nl`, etwa zur Kürzung von IP-Adressen |

Prüfe vor der Veröffentlichung, ob die Texte zu den tatsächlichen Abläufen bei Hosting, Protokollierung und Kontaktanfragen passen. Den Wortlaut findest du in [dist/js/legal.js](dist/js/legal.js).

## Hintergrundmusik

Über die Musiknote oben rechts startest du eine der beiden Fassungen von **Boogie Woogie in the Sun** von **maruberlin**. Ein erneuter Klick auf die laufende Fassung pausiert die Wiedergabe. Mit **M** kannst du die Musik auch bei geschlossenem Player starten oder pausieren.

Die beiden Fassungen wechseln sich automatisch ab. Beim Wechsel der Ansicht läuft die Musik weiter. Im Player kannst du im Stück springen, die Lautstärke regeln und den Ton stummschalten. Auf manchen Mobilgeräten regelst du die Lautstärke direkt am Gerät.

## Bedienung

| Funktion | Bedienung |
| --- | --- |
| Draufsicht | 1 oder Esc |
| Bildgröße | Mausrad, zwei Finger oder Plus und Minus. Zum Verschieben ziehen. |
| Originalgröße | 1:1 ordnet jedem Bildpixel einen physischen Bildschirmpixel zu. Erneut drücken, um alles zu sehen. |
| Relief | 2, mit Ziehen drehen, mit dem Mausrad oder zwei Fingern zoomen |
| Gehen | 3, WASD, Pfeiltasten oder Stick. Zum Umsehen ziehen. |
| Fliegen | 4, mit E steigen und Q sinken. Auf Touchgeräten die beiden Höhentasten benutzen. |
| Gehen und Fliegen wechseln | Leertaste |
| Schneller bewegen | Umschalttaste halten |
| Höhe der Farbflächen | Schieberegler in allen 3D-Ansichten |
| Ausgangspunkt | R |
| Vollbild | V, sofern vom Browser unterstützt |
| Bedienelemente ein- und ausblenden | H |
| Hilfe | ? |

Wer in den Systemeinstellungen reduzierte Bewegungen bevorzugt, wechselt direkt zwischen den Ansichten.

## Verbindliche Bildvorlage

[Piet Mondrian, Victory Boogie Woogie, 1942–1944](https://www.kunstmuseum.nl/nl/collectie/victory-boogie-woogie), Kunstmuseum Den Haag, Inventarnummer 0810747. [Fotografie des Gemeentemuseums Den Haag auf Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Piet_Mondriaan_Victory_Boogie_Woogie.jpg), [JPEG in voller Auflösung](https://upload.wikimedia.org/wikipedia/commons/8/87/Piet_Mondriaan_Victory_Boogie_Woogie.jpg).

Die unveränderte JPEG-Datei hat 4.724 × 4.724 Pixel, 13.191.652 Bytes und ein eingebettetes Adobe-RGB-Profil. Der SHA-256-Prüfwert lautet `4f595ebcf5571ea68427e7945680d258373643c386b05bcb67563f3b493c5a5d`.

Die Draufsicht zeigt diese Datei direkt als Bild, einschließlich aller Ränder und des fotografierten Schattens. Die App wendet keine Farbkorrektur, keine Filter und keine geometrische Rekonstruktion auf die Draufsicht an. Das Einpassen in ein Fenster erfordert Skalierung durch den Browser. Für die Kontrolle der Quelldetails gibt es 1:1. Unterschiede zwischen einer Fotografie und dem physischen Gemälde sowie die Farbwiedergabe verschiedener Bildschirme liegen außerhalb des Pixelvergleichs.

## Wie das Relief entsteht

`tools/extract.cjs` ermittelt zusammenhängende Farbflächen aus einer Arbeitskopie der Aufnahme. Kleine Störungen werden beim Bilden der Grundrisse geglättet. Die 384 Grundrisse in `dist/js/footprints.js` dienen dem Aufbau der Körper und der Kollisionsprüfung. Ihre Konturen sind angenähert, ihre Höhen sind künstlerische Entscheidungen. Für den Boden und die Oberseiten verwendet `dist/js/scene.js` die passenden Bildkoordinaten der Fotografie. Die Seitenflächen sind neu konstruiert. Es gibt keine ergänzten Straßen oder farblich festgelegten Wege.

## Prüfungen und optionale Werkzeuge

Die Browsertests benötigen die HTTP- oder HTTPS-Adresse der veröffentlichten Webapp in der Umgebungsvariable `APP`. Die Testwerkzeuge und die Bildauswertung verwenden die Entwicklungspakete aus `package.json` und wurden mit Node.js 24 geprüft.

- `npm test` prüft die JPEG-Prüfsumme, Grundrisse, Kollisionen, Bewegung und Kamera.
- `npm run test:languages` prüft in Microsoft Edge die Spracherkennung, den manuellen Wechsel, die Speicherung und die Darstellung auf verschiedenen Bildschirmgrößen.
- `npm run test:legal` prüft beide Rechtstexte, Direktlinks, Platzhalter und ausgefüllte Angaben in allen drei Sprachen unter denselben Bedingungen wie der Sprachtest.
- `npm run test:pixels` setzt Microsoft Edge voraus. Eine separate Seite zeigt nur das Referenzbild. Bei identischem Bildmaßstab und gleicher Platzierung vergleicht der Test die RGBA-Pixel der beiden Browseraufnahmen nach dem Laden, nach der Rückkehr aus 3D und in voller Auflösung. Der Test verwendet Software-Rasterung, um unterschiedliche Rundungen von Grafiktreibern auszuschließen. Bei jeder Abweichung schlägt er fehl.
- `npm run test:music` prüft in Microsoft Edge beide MP3s, Wiedergabe, Pause, Lautstärke, Positionswechsel und die automatische Wiederholung.
- `npm run extract` erzeugt die Grundrisse neu. Die JPEG-Datei wird nur gelesen.

## Lizenz

© 2026 kotori web solutions Maren Arnhold, Berlin · [CC BY-NC 4.0 International](https://creativecommons.org/licenses/by-nc/4.0/deed.de)

Die [Projektlizenz](LICENSE.md) gilt für die eigenen Beiträge zur Webapp und ihrer Dokumentation. Das Gemälde, die Museumsaufnahme, Three.js und DM Sans sind davon ausgenommen.

Die Lizenzen für [Three.js](dist/assets/three.LICENSE.txt) und [DM Sans](dist/assets/dm-sans.LICENSE.txt) liegen in `dist/assets/`.
