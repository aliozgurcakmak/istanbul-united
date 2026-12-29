# Test report

## v9.1, 30 December 2026
All earlier checks repeated at 1280, 1000, 768, 390 and 320 pixels wide. Added: the sound starts on links and arrow keys, stays silent when switched off and the choice is remembered; the browser's Back button; links in a new tab.

Not tested: Safari/iOS and a real phone.

## v9.0, 30 December 2026
Tested in Chromium at 1280, 1000, 768, 390 and 320 pixels wide. All earlier checks were repeated on the 28 pages (27 numbered pages and 404.html), and these were added:
- A day in Istanbul: every stop reached with the keyboard, every place opened, all journeys there and back, the end of the day, continuing after a reload.
- Arrow keys: in the three matches after a click beside the court, in the photo viewer, in the crossword before a square is selected, and for turning pages.
- "Change side" on the front page no longer touches the headline, checked for each club at 14 widths from 320 to 2560 pixels.

Not tested: Safari/iOS and a real phone.

## v8.2, 29 December 2026
- `index.html` compared at the published address, in the extracted folder and alone without the other files. Alone it now leads to the published site; without a connection it explains what to do.
- All earlier checks repeated at 1280, 1000, 768, 390 and 320 pixels wide.

## v8.1, 29 December 2026
The checks for v8.0 were repeated at 1280, 1000, 768, 390 and 320 pixels wide after the three Wordle games were changed to English. One game per club was won and one was lost with the keys on the page.

## v8.0, 27 December 2026
Tested in Chromium at 1280, 1000, 768, 390 and 320 pixels wide. All earlier checks were repeated on the 27 pages (26 numbered pages and 404.html), and these were added:
- Club question: each answer changes the headline and the order of the clubs and is remembered.
- Days in a row: first day, third day, a day at risk and a lost run.
- Stickers: reading to the end, five map places, the story, a Wordle, the draft, Blind XI and a run of three days; removing the album.
- Story: all eight parts by its own links.
- Damaged saved data does not break the pages.

Corrected in this version:
- Fenerbahçe changed to yellow and navy in 1909; the club page said 1910 and the quiz 1909.
- Two stories used the same photo, and one used a small emblem that looked blurred.
- Old Turkish addresses such as harita.html ended on an empty error page.
- Headings skipped a level on four pages, some buttons mixed capital letters, "4-3-3" broke over two lines on phones, and a map place appeared twice under almost the same name.
- The footer listed only three of the main pages.

Not tested: Safari/iOS, a real phone and external links.

## v7.0, 26 December 2026
Tested in Chromium at 1280, 1000, 768, 390 and 320 pixels wide. All earlier checks were repeated on the 25 pages, and these were added:
- Derbies: wins and draws add up to the number of matches in each headline and to the total.
- Weather: a sample answer in the format of the service is shown for the three districts; without a connection the note appears instead.
- Letters: a letter is printed, kept after a reload, shown as plain text and removed again.
- Columns: five members with the right club. Page numbers run from 1 to 25 and match the front page.
- Map: district names change with the zoom.

Not tested: the live weather service from the published address, Safari/iOS, a real phone, the live GitHub Pages address and external links.

## v6.0 and v6.1, 26 December 2026
Tested in Chromium at 1280, 1000, 768, 390 and 320 pixels wide. The v5.0 checks below were repeated on all 23 pages, and these were added:
- Map: 44 places, every details button, club filter and the row of extra photos.
- Crossword: nine puzzles in a row were all different and no clue was cut off; typing, checking, a hint and the solution work.
- Wordle: a Turkish guess with the letters of the Turkish keyboard.
- Trophies: the number on every shelf equals its figures and the table adds up; each club button and club link works.
- Members’ page: five members with the right club.

Not tested: Safari/iOS, a real phone, the live GitHub Pages address and external links.

## v5.0, 26 December 2026
Tested in Chromium over a local HTTP server at 1280, 1000, 768, 390 and 320 pixels wide:
- All 20 pages open without JavaScript errors or horizontal overflow; each has one H1 and no duplicate IDs.
- All internal links, in-page targets and local image files exist; nothing links to the removed Scores page.
- Gallery: 83 photos, club filter, links from club pages, colour switch, photo viewer with keyboard arrows and Escape.
- Map and story filters, map details and zoom, mobile menu, one Wordle guess, a full Blind XI squad, a 15-question quiz.
- Football, basketball and volleyball: team selection by hand, no player on both sides, pause and continue, and full matches played to the end by a test script with the keyboard at 1280 and 390 pixels; the touch pad and buttons at 390 pixels.
- Fantasy draft: 44 different players in four full teams, league table adds up, final always has a winner. In 4,000 simulated matches the strongest possible team beat an average team about 75% of the time.

Not tested: Safari/iOS, a real phone, the live GitHub Pages address, external links, and the Eagle Statue photo, which loads from Wikimedia.

## v3.0 — English version, 22 December 2026
Tested in Chromium over a local HTTP server at 1280, 390 and 320 pixels wide:
- All 16 pages open without JavaScript errors or horizontal overflow; each has one H1 and no duplicate IDs.
- All internal links and in-page targets work.
- Three Wordle games won, an 11-player squad completed and a 15-question quiz finished at each width.
- Map and story filters work from the club page links.
- Gallery: 20 places per club, 7 photos and 13 slots each. A test photo saved as `photo-08.jpg` appeared in its slot.

Not tested: Safari/iOS, the live GitHub Pages address, external links, and the Eagle Statue photo, which loads from Wikimedia.

`fonts/AvantGardeMdBT.ttf` and the empty photo slots show as 404 in the browser console. This is expected until the files are added.

## v1.0 — 12 December 2026
- Node.js `--check`: JavaScript syntax passed.
- Static HTML: no duplicate IDs; all in-page link targets exist.
- Static assets: local paths checked in the HTML/CSS and map data exist.
- Chromium DOM tests at 1280, 390 and 320 pixels: three club filters, 15 place cards, details panel, three Wordle wins, completing and resetting an 11-player squad, a 15-question quiz and the mobile menu.
- Horizontal overflow of the Blind XI panel at 320 px was found and fixed with CSS. No overflow or JS exception was seen on retest.
- Scores ran with a mock of localStorage.

Limits: network navigation was blocked in that test environment, so the tests ran on a DOM with inlined HTML/CSS/JS and scripted clicks. Real HTTP loading, storage after reopening the browser, visual loading of all media and GitHub Pages were not verified. Safari/iOS devices and external sources were not tested. Image licences and the requirement for original team photos remain open.

## v1.1
Branding and football-focused content were edited. The browser test above belongs to v1.0.

## v2.0 — static checks
- 16 HTML pages, unique IDs within each page and one H1 per page.
- HTML links and in-page targets checked statically.
- JS syntax and the counts of 40 quiz questions, 57 players, 10 stories and 15 places checked.

## v2.1 — Beyza's revisions
- Wordle cells are created on first load; active-row updates and reduced mobile animation added. Performance on real devices was not measured.
- Map zoom controls, centre keeping and mouse dragging added.
