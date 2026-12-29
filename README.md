# Istanbul United — v9.1 · Newspaper edition

Istanbul football culture, history and games. Final project for the Işık University MISY2213 Web Design and Programming course.

## Running locally
Extract the ZIP and open `index.html` in Chrome or Edge.
Only HTML, CSS and vanilla JavaScript are used: no runtime, package, API key or backend.
A local HTTP server such as VS Code Live Server can be used to test browser storage; it is not a dependency.

## The gallery
89 photos: Beşiktaş 34, Galatasaray 23, Fenerbahçe 32. They print in black and white with a light halftone; the "Print in colour" button switches the page, and a selected photo opens large in colour.

To add a photo:
1. Save a large copy (about 1600 px on the long side) in `images/<club>/photos/` and a small one (720 px wide) in `images/<club>/thumbs/`, with the same name.
2. In `gallery.html`, copy a `<figure>` and change the two paths, the `alt` text and the caption. Add `class="day"` to the image if it is a bright daylight photo.
3. The number of photos in a block decides its layout: `two`, `three`, `four`, `five` (one large, four small) or `nine`. Change the class of the `<article>` if the number changes.
4. Update the photo counts in the text and add the photo to `SOURCES.md`.

## Leagues, matches and the draft
- `leagues.html`: standings copied by hand on 26 December 2026. To update them, change the numbers, the text and the date in this file and the small table in `index.html`.
- `players.js`: all players with club, positions and power (60 to 92). The power values are our own estimates; change the last number of a row to change a player.
- `play.js`: team selection, canvas, keyboard and touch controls shared by the three matches.
- `play-football.js`, `play-basketball.js`, `play-volleyball.js`: the rules of each match.
- `fantasy.js`: the draft of four teams, the league, the final and the simulation.

## Crossword and columns
- `crossword.js`: Turkish words with English clues, the photo words and the code that builds a new puzzle on every visit. To add a word, copy a row at the top of the file.
- `columns.html`: one column for each team member. The texts are drafts in the first person; each member must read and change their own. Portraits are in `images/team/`.

## Trophy exhibition
`trophies.html` has one figure for each trophy. After a new win, copy an `<li>` on the right shelf, change the year, and raise the number of the shelf and the two totals in the table. `trophies.js` only shows one club or all three.

## Derby supplement, weather and letters
- `derbies.html`: figures copied by hand on 26 December 2026. After a derby, change the wins or draws (the number and the `fr` value of the bar), the goals, the number of matches in the headline, the last match and the total of 1,133 matches, which is also on the front page.
- `weather.js`: asks Open-Meteo.com for Beşiktaş, Beyoğlu and Kadıköy when the front page opens. It needs no key and is free for non-commercial use with a link to the source. A forecast is used again for 30 minutes. Without internet the box shows a short note.
- `letters.js`: letters are kept in localStorage of the visitor's own browser. There is no server, so nobody else can read them.
- The page numbers at the top of each page are written by hand in the HTML. If a page is added, change the numbers after it and the "Inside today" list in `index.html`.

## A day in Istanbul
`trip.js` draws the trip on a canvas. The list `DISTRICTS` at the top of the file holds the places: `x` is the position on the street, `photos` are paths inside `images/`, `ride` starts a journey to another part of the city. Journeys and their stops are in `RIDES`. The buses follow the real lines: DT2 from Beşiktaş up to Taksim, DT1 from Taksim down to Beşiktaş. The streets are shortened and the clock is a rough guess.

## The reader's own copy
`reader.js` runs on every page and keeps the reader's club, days in a row, pages opened today and stickers in localStorage. The four ideas behind it are explained in `HCI-NOTES.md`.
- Front page texts for each club: `editions` at the top of the file. The lines about the derbies repeat numbers from `derbies.html`; change both after a derby.
- Stickers: the list `stickers`. A game reports its end with `finishGame({ sticker, headline, won })`.
- The story "Matchday": the parts are in the `<section id="matchday">` of eight pages and appear when a reader follows the link from the part before.

## After a change
When `style.css` or a `.js` file changes, raise the number after `?v=` on all pages. Otherwise returning visitors may see the new page with the old file for some minutes.

## GitHub Pages
1. Confirm image rights, AI usage permission and team contributions (checklist below).
2. Use a public repository named `istanbul-united` for free GitHub Pages.
3. Upload the files and folders to the repository root. `index.html`, `style.css`, `script.js`, `images/`, `fonts/` and `.nojekyll` must be on the same level.
   GitHub accepts up to 100 files per upload in the browser, so upload the `images` subfolders one at a time (or use GitHub Desktop).
4. If an earlier version is in the repository, delete its `fonts/` folder first. If it is the Turkish version, also delete the old files listed under "Renamed files".
5. Settings → Pages → Build and deployment → Source: Deploy from a branch. Branch: `main`, Folder: `/(root)` → Save.
6. Open the link shown by GitHub. Expected format: `https://USERNAME.github.io/istanbul-united/`.
7. On the live address, check the images, map, three Wordle games, the crossword, Blind XI, quiz, the three matches and the fantasy draft.

Official guide: https://docs.github.com/en/pages/quickstart

## Pages
- `index.html`: Home
- `clubs.html`: Clubs
- `galatasaray.html`, `fenerbahce.html`, `besiktas.html`: club pages
- `gallery.html`: Gallery
- `map.html`: Map
- `stories.html`: Stories
- `games.html`: Games
- `gs-wordle.html`, `fb-wordle.html`, `bjk-wordle.html`: Wordle games
- `crossword.html`: Turkish crossword (çengel bulmaca) with English clues
- `blind-xi.html`: Blind XI
- `quiz.html`: Quiz
- `leagues.html`: Leagues
- `play-football.html`, `play-basketball.html`, `play-volleyball.html`: matches
- `fantasy-draft.html`: Fantasy draft
- `trophies.html`: The trophy exhibition
- `derbies.html`: The Derby, a supplement about the three derbies
- `columns.html`: Columns by the five members
- `letters.html`: Letters to the editor and small ads
- `album.html`: The sticker album
- `trip.html`: A day in Istanbul, the interactive trip
- `404.html`: shown by GitHub Pages for unknown addresses; sends old Turkish addresses to the new pages
- `about.html`: About

## Other files
- `style.css`: newspaper layout, colours, photo treatment, pitch, small screens.
- `page-turn.js`: page-turning sound, movement and arrow keys; the sound is `page-turn.mp3`.
- `script.js`: map, Wordle, Blind XI, quiz, stories, mobile menu, edition date, gallery filter and photo viewer.
- `images/`: local images. Only the Eagle Statue photo on the map is loaded from Wikimedia Commons.
- [SOURCES.md](SOURCES.md): source links and image inventory.
- [TEST.md](TEST.md): tests and their scope.
- [UI-DESIGN-DECISIONS.md](UI-DESIGN-DECISIONS.md): design decisions.
- [SITE-CONTENT.md](SITE-CONTENT.md): full content inventory, including game answers.
- [IMAGE-NOTES.txt](IMAGE-NOTES.txt): image history.

## Game rules and technical limits
- Wordle: 3 clubs, 25 English words each, English keyboard, 6 tries, 100–50 points. There is no full dictionary; only five-letter input is checked.
- Crossword: a new puzzle on every visit, 13 rows and 11 columns with a photo clue. The words and clues are our own list. Puzzles are not stored.
- Blind XI: fixed selection of 57 players, a balanced random deck that fits a 4-3-3, 110 points maximum. The dice is visual. Positions are simplified.
- Quiz: 15 questions drawn evenly from 40, 10 points per correct answer.
- Results: shown at the end of a game and not stored.
- Map: 44 places, approximate markers, grouping on small screens, zoom from 100% to 1000%. It is not a GPS map.

## Team and contributions
Özgür — project management, home page, map, GitHub and integration.
Yiğit — design, HTML, GS Wordle.
Görkem — historic places, CSS, BJK Wordle.
Beyza — UI/UX, mini game design.
Doğu — historical stories, JS, FB Wordle.

This is the planned division of work; the team must confirm actual contributions.

## Checklist before publishing and submitting
- [ ] Confirm the instructor's rules on AI use; review and understand the AI-assisted code and texts as a team.
- [x] Gallery filled: 89 photos, no empty slots.
- [ ] Confirm that the photos, especially of the stadiums, were taken by the team and that all media and logos may be published; replace or remove them if not.
- [x] Eagle Statue image added (İskele Square, replacing the earlier Köyiçi stop). Source and licence: SOURCES.md.
- [ ] Papazın Çayırı and the current FB stadium belong to the same historical area. If five separate physical locations are required, replace one, for example with Moda, the founding neighbourhood, and add a real photo and source.
- [ ] Verify historical sources and photo captions as a team; not every external link has been tested.
- [ ] Test the live GitHub Pages link.

AI assistance was used. The site is an independent student project and not the official website of any club.

## Version history
- **v1.1**: Scope limited to football history, stadiums, city culture and games. New emblem added.
- **v2.0**: Multi-page structure with a separate URL and title for each page. Wordle rounds in sessionStorage, shared scores in localStorage.
- **v2.1**: Beyza's UI/UX revisions: shared gold buttons, permanent Wordle colour guide, map zoom.
- **12 December 2026**: Bosphorus and Galatasaray Island photos replaced. Photographer and usage rights await confirmation.
- **15 December 2026**: Texts and code simplified.
- **v3.0, 22 December 2026**: Whole site translated into English. Wordle uses English words and an English keyboard. Gallery extended to 60 places with 39 empty slots.
- **v4.0, 26 December 2026**: Newspaper design for all 16 pages, 72 new photos, photo viewer, tables for clubs, scores and team. New local fonts.
- **v5.0, 26 December 2026**: Scores page removed. New Leagues page, three playable matches (football, basketball, volleyball) and a fantasy draft with a cup simulation. Ten photos removed.
- **v6.0, 26 December 2026**: 29 new places on the map with our own photos, longer club pages, Turkish Wordle games, a crossword with Turkish answers and the fans’ supplement.
- **v6.1, 26 December 2026**: Trophy exhibition: football, basketball and volleyball, one small figure for every trophy.
- **v6.2, 26 December 2026**: The crossword page and its clues are in English; the answers are still Turkish.
- **v7.0, 26 December 2026**: Derby supplement, columns instead of the fans’ supplement, letters to the editor, small ads, page numbers, a weather box for the three districts and a redrawn map with district names. The home district of Galatasaray is now given as Beyoğlu.
- **v8.0, 27 December 2026**: Front page for the reader's club, days in a row, pages not opened yet, sticker album, extra edition after a win, the story Matchday, a page for old addresses. Corrections: see `TEST.md`.
- **v8.1, 29 December 2026**: The three Wordle games are in English: page, keyboard and words. The crossword answers are still Turkish.
- **v8.2, 29 December 2026**: `index.html` opened from inside the zip leads to the published site. Pages ask for `style.css?v=8.2`, so browsers do not mix old and new files.
- **v9.0, 30 December 2026**: A day in Istanbul, an interactive trip from the campus in Şile to Kadıköy, Beşiktaş and Beyoğlu. Six new Galatasaray photos, a page turner on every page, arrow keys that work everywhere in the games and the gallery.
- **v9.1, 30 December 2026**: A paper sound and a short movement when a page is turned. The button at the foot of every page switches the sound off.

## Renamed files
| Turkish version | English version |
| --- | --- |
| `kulupler.html` | `clubs.html` |
| `galeri.html` | `gallery.html` |
| `harita.html` | `map.html` |
| `hikayeler.html` | `stories.html` |
| `oyunlar.html` | `games.html` |
| `skorlar.html` | removed in v5.0 |
| `hakkimizda.html` | `about.html` |
| `kor-11.html` | `blind-xi.html` |
| `SITE-ICERIGI.md` | `SITE-CONTENT.md` |
| `UI-TASARIM-KARARLARI.md` | `UI-DESIGN-DECISIONS.md` |
| `GORSEL-NOTLARI.txt` | `IMAGE-NOTES.txt` |
