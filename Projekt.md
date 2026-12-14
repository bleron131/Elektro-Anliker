# Elektro Peter Anliker AG · Website-Entwurf von Bleron Mustafa

## Analyse der alten Website (elektro-anliker.ch)
- Feste Desktop-Breite, auf dem Handy winzig; Startseite besteht nur aus Slogan, «24 Stunden Service» und einem Button
- Alle Menülinks zeigen auf `http://` statt `https://`
- Google Analytics wird ohne Einwilligung geladen, Schriften extern
- Kein Impressum, keine Datenschutzerklärung (`/impressum.html` = 404)
- Zwei verschiedene Mailadressen (bluewin.ch / bluemail.ch), kaputtes Bild auf der Starkstrom-Seite
- Telefonnummer nur klein im Footer, nicht anklickbar
- Gut und übernommen: Kabelfoto (Gelb/Violett) als Markenbild, die beiden Porträts, die Fachtexte zu SiNa und NIV

## Konzept (Version 2)
Version 1 wirkte zu sehr nach KI-Template (Riesentitel mit Farbpunkt, nummerierte Mono-Labels, Slogans im Stil «X. Y.», Neongelb überall, Riesenzahlen). Version 2 ist ruhig und wie eine gedruckte Firmenbroschüre aufgebaut:

- Schweizer Raster: Abschnittstitel klein links, Inhalt rechts, feine Linien als Gliederung
- Hero: das Kabelfoto in seinen echten Farben, ohne Grauschleier; Titel und 24-h-Nummer auf einer dunklen Fläche unten
- Texte möglichst nah am Original, Peter und Andreas sprechen in ihren eigenen Worten
- Farben: Ink #1B1820, Papier #F4F3EF, Grau #5D5963, Kabelgelb #D9DF3C nur für die Nummer im Hero
- Schrift: nur Archivo, normale Breite, Gewichte 400–600 (https://fontsource.org/fonts/archivo, SIL OFL, Lizenz in `fonts/`)
- Handy: dunkle Anrufleiste unten, sobald der Hero verlassen ist

## Version 3: mehr Wirkung
Inspiration: Emendor (https://www.awwwards.com/sites/emendor), Schweizer Architektur-Websites auf Awwwards (https://www.awwwards.com/inspiration_search/architecture/). Eigenständig umgesetzt:
- Hero-Titel baut sich Wort für Wort auf, das Kabelfoto zoomt beim Scrollen leicht
- Betriebstext «leuchtet» beim Scrollen Wort für Wort auf, wie Strom, der fliesst
- Leistungen als Verzeichnis: links laufen die vier Bereiche gross mit und zeigen beim Scrollen den aktuellen, rechts steht alles offen (kein Aufklappen)
- Prüfung dunkel: Frage bleibt stehen, die drei Schritte schalten beim Scrollen ein
- Porträts mit Vorhang-Enthüllung
- Kontakt dunkel mit Live-Uhrzeit Zürich und grosser Nummer
- Zweites Kabelbild entfernt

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
