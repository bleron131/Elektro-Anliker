# Elektro Peter Anliker AG · Website-Entwurf von Bleron Mustafa

## Analyse der alten Website (elektro-anliker.ch)
- Feste Desktop-Breite, auf dem Handy winzig; Startseite besteht nur aus Slogan, «24 Stunden Service» und einem Button
- Alle Menülinks zeigen auf `http://` statt `https://`
- Google Analytics wird ohne Einwilligung geladen, Schriften extern
- Kein Impressum, keine Datenschutzerklärung (`/impressum.html` = 404)
- Zwei verschiedene Mailadressen (bluewin.ch / bluemail.ch), kaputtes Bild auf der Starkstrom-Seite
- Telefonnummer nur klein im Footer, nicht anklickbar
- Gut und übernommen: Kabelfoto (Gelb/Violett) als Markenbild, die beiden Porträts, die Fachtexte zu SiNa und NIV

## Konzept (Version 5)
Vorbild war die Wirkung der drei-A-Architekten-Seite: ruhig, viel Weissraum, grosse Satzschreibung, feine Linien.
- **Hero:** bildschirmfüllend, das eigene Kabelfoto violett abgedunkelt (fest ins Bild gerechnet), transparente Navigation, ein Titel «Installieren, prüfen, instand halten.», unten rechts «Elektriker in Zürich und Flaach».
- **Navigation:** transparent auf dem Bild, nach dem Hero hell; Unterstrich für den aktuellen Abschnitt; Telefonnummer rechts nach einer feinen Trennlinie.
- **Abschnitte:** Intro (Label links, Text rechts), Leistungen als Zeilen (Name, Text, Liste), Sicherheitskontrolle auf Steingrau mit Faktentabelle, Vater und Sohn asymmetrisch mit Zitat, Kontakt dunkel mit Karten.
- **Schrift:** nur Archivo (lokal, SIL OFL). **Farben:** #F7F6F1, #1D1726, #2C1F3D, #ECEBE5, Akzent #D9DF3C.
- **Bewegung:** Titelzeilen steigen hoch, Bild zoomt leicht, Porträts werden aufgedeckt, Inhalte blenden beim Scrollen ein; alles aus bei reduzierter Bewegung.

## Dateien
`index.html`, `impressum.html`, `datenschutz.html`, `css/style.css`, `js/boot.js`, `js/main.js`, `fonts/`, `img/`, `_headers` (Netlify), `.htaccess` (Apache).
Lokal: `index.html` öffnen. Netlify liest `_headers`, Apache liest `.htaccess` (mod_headers nötig). HSTS erst setzen, wenn HTTPS dauerhaft aktiv ist.

## Bildquellen
Alle Bilder stammen von der bestehenden Website, nur für die Präsentation des Entwurfs. Vor einer Veröffentlichung Freigabe einholen.
- `img/hero-v-*.webp` · https://www.elektro-anliker.ch/assets/images/kabel_gelb.png (violett abgedunkelt)
- `img/peter-anliker.webp` · https://www.elektro-anliker.ch/assets/images/csm_Anliker_Peter_00606d0142.jpg
- `img/andreas-anliker.webp` · https://www.elektro-anliker.ch/assets/images/andreas_anliker_portrait2023.jpg

## Offene Platzhalter
UID, vertretungsberechtigte Person, MWST-Nummer (Impressum); Hosting-Anbieter und Log-Frist (Datenschutz).

### Karten (Kontakt)
- `img/karte-zuerich.webp`, `img/karte-flaach.webp`: aus Kacheln von OpenStreetMap zusammengesetzt (Zoom 16). Kartendaten © OpenStreetMap-Mitwirkende, Lizenz ODbL, https://www.openstreetmap.org/copyright. Die Bilder liegen lokal; ein Klick öffnet Google Maps (nur ein Link, kein Einbau).

### Änderungen
- Leistungen: alle vier Spalten auf einer Linie (Titel, Text, Liste jeweils auf gleicher Höhe).
- Mehr Licht: Hintergrund #F7F6F1, Sicherheitskontrolle auf Kabelgelb, Porträts in Farbe.

