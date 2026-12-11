# Portfolio – Gabriele Lerch

Persönliche Portfolio-Website als Software-Entwicklerin (Frontend & KI-Automatisierung).
Live: https://gabriele-lerch.dev

## Technik

### Framework und Architektur

- **Angular 22** mit Standalone-Komponenten, ohne NgModules
- **Signals** für den Zustand der Oberfläche (aktiver Projekt-Tab, Sendestatus und Rückmeldung im Kontaktformular)
- **Angular Router** für Startseite, Impressum (`/impressum`), Datenschutz (`/datenschutz`) und die Seite „Bald verfügbar“ (`/in-arbeit`), Anker-Scrolling zu den Abschnitten
- **Inhalte als Daten:** Projekte, Skills, Links und Referenzen liegen getrennt vom Markup in `src/app/data/`. Ein neues Projekt wird dort ergänzt, nicht im HTML. Über einen `show`-Schalter lassen sich Projekte ausblenden, die Referenzen-Sektion über `SHOW_REFERENCES`.

### Mehrsprachigkeit

- Deutsch und Englisch mit **ngx-translate**, alle Texte in `public/i18n/de.json` und `en.json`
- Die gewählte Sprache wird gespeichert, beim ersten Besuch richtet sie sich nach der Browsersprache

### Styling und Responsive Design

- **SCSS** mit zentralen Design-Tokens in `src/styles/_tokens.scss`: Farben, Schriften und Breakpoints aus dem Figma-Design
- Breakpoint-Mixins `tablet` (bis 1024 px) und `mobile` (bis 600 px)
- Einheitliche Inhaltsbreite von maximal 1440 px mit gemeinsamem Seitenabstand (`$page-gutter`), damit Navigation, Inhalte und Footer auf einer Linie liegen
- Der Hero-Bereich skaliert über eine eigene CSS-Einheit (`--u`) proportional zur Fensterbreite und -höhe, ebenso das Skills-Raster zwischen 600 und 860 px
- Schriften Anta und Josefin Sans über Fontsource lokal eingebunden, keine Anfragen an Google-Server

### Kontaktformular

- **Reactive Forms** mit Validierung beim Verlassen eines Felds und gesperrtem Senden-Button, solange das Formular ungültig ist
- Name: 2–50 Zeichen, nur Buchstaben (inkl. Umlaute, Bindestrich, Apostroph), keine Zahlen
- E-Mail: max. 254 Zeichen, Formatprüfung per regulärem Ausdruck
- Nachricht: 10–1000 Zeichen
- Versand über **Netlify Forms** per HTTP-Request ohne Neuladen der Seite, mit Honeypot-Feld gegen Spam. Die Formulardefinition liegt in `public/__forms.html`, die gleichzeitig als kleines Ziel für den Request dient.
- Rückmeldung zu Erfolg oder Fehler erscheint für 7 Sekunden neben dem Button, ohne das Layout zu verschieben
- Auf dem lokalen Entwicklungsserver wird der Versand nur simuliert

### Barrierefreiheit

- Semantisches HTML (`main`, `section`, `nav`, `article`, `footer`)
- Projekt-Tabs nach ARIA-Muster (`tablist`, `tab`, `tabpanel`), umschaltbar mit den Pfeiltasten
- Fehlermeldungen sind über `aria-describedby` und `aria-live` mit den Feldern verbunden
- Alternativtexte für inhaltliche Bilder, dekorative Bilder mit leerem `alt`

### Hosting und Deployment

- **Netlify** baut bei jedem Push auf `main` automatisch neu (`netlify.toml`)
- Eigene Domain `gabriele-lerch.dev` mit HTTPS. `gabriele-lerch.de` und die `www`-Varianten leiten dauerhaft weiter
- SPA-Fallback, damit Unterseiten auch beim Neuladen funktionieren
- Sicherheits-Header (HSTS, `X-Content-Type-Options`, `Referrer-Policy`)
- Bilder im WebP-Format

### Code-Qualität

- TypeScript mit strengen Compiler-Prüfungen (z. B. `noImplicitReturns`, `noImplicitOverride`)
- Formatierung mit Prettier (`.prettierrc`)
- Kurze englische JSDoc-Kommentare, Funktionen mit höchstens 14 Zeilen, Dateien mit höchstens 400 Zeilen

## Lokal starten

Voraussetzung: Node.js 24

```bash
npm install
npm start
```

Dann http://localhost:4200 öffnen.

Produktions-Build:

```bash
npm run build
```

Das Ergebnis liegt in `dist/portfolio/browser`.

## Struktur

```
src/
  index.html              Einstiegsseite
  styles/_tokens.scss     Farben, Schriften, Breakpoints und Abstände aus Figma
  app/
    app.routes.ts         Routen
    language.service.ts   Sprachumschaltung DE/EN (wird gespeichert)
    data/                 Projekte, Skills, Links, Referenzen
    shared/               Header, Footer, Logo, Social-Links
    pages/
      home/               Startseite mit Hero, Warum ich, Skills, Projekte, Referenzen, Kontakt
      legal-notice/       Impressum
      privacy-policy/     Datenschutzerklärung
      coming-soon/        Seite „Bald verfügbar“ für Projekte in Arbeit
public/
  i18n/de.json, en.json   Alle Texte der Seite
  __forms.html            Netlify-Formulardefinition
  icons/, img/            Icons und Bilder
```
