# Decisions for our User Interface Designer — Beyza

**Project:** Istanbul United · MISY2213  
**Owner:** Beyza (UI/UX and game design)  
**Technical limits:** HTML, CSS, vanilla JavaScript. No external framework, backend or paid service.  
**Goal:** A football archive and games site that represents the three clubs equally, with high-quality photos, and is accessible, simple and easy to explain in a presentation.

For each row, write the **decision, a short reason and the page it applies to**. Send the chosen values to Özgür. Decisions that change how functions behave must be approved by the team.

## Direction chosen in v4.0: a modern newspaper
- **Paper and ink:** grey newsprint `#e9e8e3`, ink `#17181a`. The only other colours are the clubs: Galatasaray `#9b1c2e`, Fenerbahçe `#14376f`, Beşiktaş black.
- **Type:** blackletter name on top (Grenze Gotisch), heavy condensed serif headlines (Roboto Serif), book serif text (Newsreader), narrow sans for labels (Archivo Narrow).
- **Structure:** rules and columns in place of boxes and shadows. Clubs appear in order of foundation, with the same template and size.
- **Photos:** colour on the front page and club pages, black-and-white halftone in the gallery.

The table below is the original list of questions, kept for reference.

| # | Decision area | What Beyza decides | Limit / check |
|---|---|---|---|
| 1 | Overall visual identity | Editorial football archive / modern sports site / simple museum | Beyza chooses; equal visual weight for the three clubs |
| 2 | Colours | Background, surface, text, accent, border, three club colours; HEX values | Aim for WCAG AA contrast; scores and Wordle meanings must not rely on colour alone |
| 3 | Logo | Header size, black/white background, wordmark, footer position; favicon crop | Keep the supplied emblem; confirm permission to use it |
| 4 | Typography | Heading and body fonts, H1–H3 sizes, line height, weight | Turkish characters in names and mobile readability; an external font is not required |
| 5 | Grid and spacing | Maximum width, 4/8 px spacing scale, card radius, number of columns | 320 px mobile, 768 px tablet, 1280 px desktop |
| 6 | Menu | Order, active page highlight, hamburger look, fixed or not | Normal HTML links; at most 8 main menu items |
| 7 | Home page | Image crop, text and image layout, main button, shortcuts | Short and clear; do not put the whole site on one page |
| 8 | Club list page | Card structure, logo, founding year, photo, link | Same size and hierarchy for all three clubs |
| 9 | Club details | Position of the stadium photo, timeline, gallery and map links | Same template for all three clubs |
| 10 | Photo gallery | Order of exterior/interior/celebration, crop, ratio, caption, photo credit | Do not distort the original photo; state ownership |
| 11 | Map | Marker size, colour/label, filters, details panel and mobile list | Schematic map; approximate locations; keep the card alternative |
| 12 | Stories | Cards or editorial list; title, date, category, source, expandable text | Keep stories and sources clearly separate |
| 13 | Games menu | Order, icons and descriptions of the five game cards | Blind XI, Quiz and three Wordle games on separate pages |
| 14 | Wordle | Cell size, green/yellow/grey, keyboard layout, rules panel, result, play again | 6×5; English keyboard; accessible descriptions beyond colour |
| 15 | Blind XI | Pitch size, formation, player card, dice, position labels, score panel | 4-3-3; selected players are locked; no overflow on mobile |
| 16 | Quiz | Question area, options, right/wrong, progress and result screen | 15 questions; 10 points per correct answer |
| 17 | Scores | Ranking style, bar chart, reset and confirmation | No claim of a global ranking; local data |
| 18 | Team and copyright | Name/role cards, source list, image permission notes, AI statement, privacy and footer | © 2026; do not claim third-party rights |
| 19 | Interaction states | Normal, hover, focus, active, disabled, error, success, empty | Visible feedback for important actions |
| 20 | Motion | Dice and Wordle animation times, transitions | Decorative scroll effects off; keep reduced motion support |
| 21 | Accessibility | Contrast, keyboard, focus ring, touch area, alternative text | 44 px target; nothing should work on hover only |
| 22 | Mobile and tablet | 320/390/768 px breakpoints; menu, pitch and keyboard | No horizontal overflow or tiny text |
| 23 | Language | English headings, button labels, tone and error messages | Reduce generic slogans; keep Turkish spelling in names |
| 24 | Delivery criteria | Desktop and mobile draft of every page; colour/font/spacing tokens | Send decisions with reasons to Özgür |

## Expected delivery
- [ ] Overall design direction and 3–5 references.
- [ ] Colour palette (HEX), font and size table, spacing and radii.
- [ ] Drafts for home, clubs, club detail, gallery, map, stories, games, Wordle, Blind XI, quiz, scores and about. The three club pages and three Wordle pages may share a template.
- [ ] Examples at 390 px mobile and 1280 px desktop; check at 320 px.
- [ ] Component states and HCI reasons.
- [ ] Team approval and an actionable list of revisions.

## What must not change
English content, neutral football-focused storytelling, equal space for each club, 15 historic stops, 3 Wordle games, Blind XI, quiz, local scores, and the image/copyright and AI statements. Image ownership and usage rights have not been verified yet.
