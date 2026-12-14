# Elektro Peter Anliker AG · Website-Entwurf von Bleron Mustafa

## Analyse der alten Website (elektro-anliker.ch)
- Feste Desktop-Breite, auf dem Handy winzig; Startseite besteht nur aus Slogan, «24 Stunden Service» und einem Button
- Alle Menülinks zeigen auf `http://` statt `https://`
- Google Analytics wird ohne Einwilligung geladen, Schriften extern
- Kein Impressum, keine Datenschutzerklärung (`/impressum.html` = 404)
- Zwei verschiedene Mailadressen (bluewin.ch / bluemail.ch), kaputtes Bild auf der Starkstrom-Seite
- Telefonnummer nur klein im Footer, nicht anklickbar
- Gut und übernommen: Kabelfoto (Gelb/Violett) als Markenbild, die beiden Porträts, die Fachtexte zu SiNa und NIV

## Konzept (Version 4, «Kabelbeschriftung»)
Frühere Versionen: V1 zu sehr KI-Template, V2 zu ruhig, V3 mit Aufklapp-Liste, die nach KI aussah. V4 ist eine neue Richtung:

- Farben aus dem Kabelfoto: Violett #2C1F3D als Hauptfarbe, Hellgrau #ECEBE5, Text #1D1726, Grau #5F5868, Kabelgelb #D9DF3C nur als Akzent
- Schriften: Archivo sehr schmal, fett, in Grossbuchstaben für Titel (wie die Aufschrift auf einem Kabel); Newsreader (Serif) für den Fliesstext
  - https://fontsource.org/fonts/archivo · https://fontsource.org/fonts/newsreader (SIL OFL, Lizenzen in `fonts/`)
- Hero: Foto oben, violettes Band unten mit «ANLIKER» über die volle Breite; die Buchstaben kommen einzeln hoch
- Leistungen als versetztes Verzeichnis in vier Spalten
- Sicherheitskontrolle auf Violett mit grossem «SiNa» in Gelb
- Schwarz-weisse Porträts, farbig beim Darüberfahren
- Telefonnummer als grösstes Element im Kontakt; Anrufleiste auf dem Handy
- Abweichung vom Masterprompt: Navigation auf hellem Balken statt transparent, weil sie über dem dunklen Kabel unlesbar war

## Dateien
`index.html`, `impressum.html`, `datenschutz.html`, `css/style.css`, `js/boot.js`, `js/main.js`, `fonts/`, `img/`, `_headers` (Netlify), `.htaccess` (Apache).
Lokal: `index.html` öffnen. Netlify liest `_headers`, Apache liest `.htaccess` (mod_headers nötig). HSTS erst setzen, wenn HTTPS dauerhaft aktiv ist.

## Bildquellen
Alle Bilder stammen von der bestehenden Website, nur für die Präsentation des Entwurfs. Vor einer Veröffentlichung Freigabe einholen.
- `img/hero-*.webp` · https://www.elektro-anliker.ch/assets/images/kabel_gelb.png
- `img/peter-anliker.webp` · https://www.elektro-anliker.ch/assets/images/csm_Anliker_Peter_00606d0142.jpg
- `img/andreas-anliker.webp` · https://www.elektro-anliker.ch/assets/images/andreas_anliker_portrait2023.jpg

## Offene Platzhalter
UID, vertretungsberechtigte Person, MWST-Nummer (Impressum); Hosting-Anbieter und Log-Frist (Datenschutz).

### Karten (Kontakt)
- `img/karte-zuerich.webp`, `img/karte-flaach.webp`: aus Kacheln von OpenStreetMap zusammengesetzt (Zoom 16). Kartendaten © OpenStreetMap-Mitwirkende, Lizenz ODbL, https://www.openstreetmap.org/copyright. Die Bilder liegen lokal; ein Klick öffnet Google Maps (nur ein Link, kein Einbau).

### Änderungen
- Leistungen: alle vier Spalten auf einer Linie (Titel, Text, Liste jeweils auf gleicher Höhe).
- Mehr Licht: Hintergrund #F7F6F1, Sicherheitskontrolle auf Kabelgelb, Porträts in Farbe.

