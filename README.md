# Memory – TypeScript-Projekt

Memory-Spiel für zwei Spieler, gebaut mit Vite, TypeScript und SCSS.

## Starten

```bash
npm install
npm run dev
```

Build für die Abgabe:

```bash
npm run build
```

Für die lokale Kontrolle des Builds: `npm run preview`. Für FileZilla den Inhalt von `dist/` hochladen.

## Ablauf

1. Startseite mit Controller-Hover und Play-Button
2. Settings: Theme, Spieler (Blau / Orange), Spielfeld (16 / 24 / 36 Karten). Start geht erst, wenn alles gewählt ist.
3. Spielfeld: Punktestand, aktueller Spieler, Exit-Button mit Bestätigungs-Popup
4. Game over mit Endstand, danach Gewinner- oder Unentschieden-Screen

Regeln: Wer ein Paar findet, bekommt einen Punkt und ist nochmal dran. Sonst wechselt der Spieler.
Der gewählte Spieler beginnt.

## Ordner

- `src/script.ts` – Ablauf der Seiten (Start, Settings, Spiel, Ergebnis)
- `src/types.ts` – Union Types (Theme, Spieler, Spielfeldgröße)
- `src/interfaces.ts` – Interfaces (Einstellungen, Theme, Karte, Spielstand)
- `src/themes.ts` – Daten der 4 Themes
- `src/templates.ts` – Exports für die HTML-Templates in `src/templates/`
- `src/game.ts` – Spielablauf; Karten, DOM und Spiellogik in `src/game/`
- `scss/abstract/` – Variablen, Maps, Mixins, Funktionen
- `scss/base/` – Reset, Hilfsklassen, Theme-Variablen (per `@each` aus der Map)
- `scss/components/` – eine Datei pro Bereich, Klassen nach BEM
- `public/img/` – Bilder, `public/img/cards/<theme>/` mit 01.svg bis 18.svg

## Extras

- 4 Themes statt 2 (Code vibes, Gaming, DA Projects, Foods), jedes mit eigener Schrift, Farbe und Motiven
- Live-Vorschau des Themes in den Settings
- Animierte Auswahl in den Settings
- Unentschieden-Screen
- Widescreen-Layout ab 1440px (Inhalt zentriert, Hintergrund volle Breite)
- Responsive bis Handy-Größe

## Bonus features

- Player vs. Player remains available; Player vs. Computer adds Easy, Medium and Hard.
- Choose your colour and enter player names in Settings. Empty names use the existing colour labels.
- A move is one completed attempt (two flipped cards); total moves include both players.
- The clock starts when the board is rendered and stops when the last pair is found.
- Highscores are local to the current browser and website origin. Only completed games are saved.
- Rankings contain the best five completed games for each board size and game mode/difficulty. Fewer moves rank first; time breaks ties. Both player names are shown because the move count measures the whole game.
- Highscores can be opened from the start screen or the final result screen. The computer uses only previously revealed cards; Easy remembers roughly 25%, Medium 65%, Hard 100% of revealed cards.
- No joker functionality.

New code is organised in `src/bonus/` and `scss/components/_bonus.scss`. The existing themes, motifs and result flow are retained.

### Local verification

Run `npm install`, `npm run dev`, then `npm run build` and `npm run preview`. Check each difficulty, both player colours, all card sizes, score persistence after reload, draw and winner screens, and exit during a computer turn. The source passed TypeScript 5.8.3 strict checking and simulated game logic tests; the exact locked Vite/Sass build and browser rendering still need local verification because dependencies were not available in the authoring environment.
