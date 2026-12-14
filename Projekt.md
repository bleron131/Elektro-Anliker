# Elektro Peter Anliker AG · Website-Entwurf von Bleron Mustafa

## Analyse der alten Website (elektro-anliker.ch)
- Feste Desktop-Breite, auf dem Handy winzig; Startseite besteht nur aus Slogan, «24 Stunden Service» und einem Button
- Alle Menülinks zeigen auf `http://` statt `https://`
- Google Analytics wird ohne Einwilligung geladen, Schriften extern
- Kein Impressum, keine Datenschutzerklärung (`/impressum.html` = 404)
- Zwei verschiedene Mailadressen (bluewin.ch / bluemail.ch), kaputtes Bild auf der Starkstrom-Seite
- Telefonnummer nur klein im Footer, nicht anklickbar
- Gut und übernommen: Kabelfoto (Gelb/Violett) als Markenbild, die beiden Porträts, die Fachtexte zu SiNa und NIV

## Konzept
Stil: technisch, ruhig, präzise. Idee «Verteiler»: Die vier Gewerke sind als Leitungsschutzschalter (-F1 bis -F4) auf einer Hutschiene gezeichnet; ein Klick legt den Hebel um und zeigt den Bereich. Die Prüfung ist als Stromkreis mit drei Knoten dargestellt, die Kontrollperioden (1/5/10/20 Jahre) als Massstab. Peter Anliker unterrichtet Fachzeichnen, daher die Sprache des Elektroschemas.

- Farben aus dem eigenen Kabelfoto: Ink #1A1620, Papier #F1F0EA, Kabelgelb #DCE23A, Grau #58535F
- Schriften: Archivo (variabel, breite Schnitte für Titel, normal für Text) und IBM Plex Mono für Bezeichnungen
  - https://fontsource.org/fonts/archivo · https://fontsource.org/fonts/ibm-plex-mono (SIL OFL, Lizenzen in `fonts/`)
- Hero: Kabelfoto bildschirmfüllend, ein Titel «Sauber verdrahtet.», 24-h-Nummer als einzige Handlung
- Handy: Anrufleiste unten, sobald der Hero verlassen ist

## Dateien
`index.html`, `impressum.html`, `datenschutz.html`, `css/style.css`, `js/boot.js`, `js/main.js`, `fonts/`, `img/`, `_headers` (Netlify), `.htaccess` (Apache).
Lokal: `index.html` öffnen. Netlify liest `_headers`, Apache liest `.htaccess` (mod_headers nötig). HSTS erst setzen, wenn HTTPS dauerhaft aktiv ist.

## Bildquellen
Alle Bilder stammen von der bestehenden Website, nur für die Präsentation des Entwurfs. Vor einer Veröffentlichung Freigabe einholen.
- `img/hero-*.webp`, `img/kabel-detail.webp` · https://www.elektro-anliker.ch/assets/images/kabel_gelb.png
- `img/peter-anliker.webp` · https://www.elektro-anliker.ch/assets/images/csm_Anliker_Peter_00606d0142.jpg
- `img/andreas-anliker.webp` · https://www.elektro-anliker.ch/assets/images/andreas_anliker_portrait2023.jpg

## Offene Platzhalter
UID, vertretungsberechtigte Person, MWST-Nummer (Impressum); Hosting-Anbieter und Log-Frist (Datenschutz).
