// The reader's own copy of the newspaper: club, days in a row, pages read today and stickers.
// Everything stays in localStorage of this browser. Nothing is sent anywhere.
const readerKey = 'istanbul-united-reader';
const pageName = location.pathname.split('/').pop().replace('.html', '') || 'index';
const today = dayNumber(new Date());

// Front page texts for each club
const editions = {
    bjk: {
        name: 'Beşiktaş',
        headline: 'Nobody could beat us',
        text: 'Thirty matches, 23 wins, seven draws. The season of 1991–92 is still the only unbeaten one in the league, and it still walks with you down Ağaçlı Yol to the stadium.',
        derby: 'Six wins behind Fenerbahçe. Does it hurt?'
    },
    gs: {
        name: 'Galatasaray',
        headline: 'We took Europe home',
        text: 'On 17 May 2000 the UEFA Cup came from Copenhagen to Istanbul. No other Turkish club has won it. The cup stands behind glass at the stadium, and it is still yours.',
        derby: 'Eighteen wins behind Fenerbahçe. Does it hurt?'
    },
    fb: {
        name: 'Fenerbahçe',
        headline: 'Kadıköy is waiting',
        text: 'The ferry, the Bull, the creek, and then the lights of the stadium. Football has been played on this corner since 1908, and your walk still ends at the same place.',
        derby: 'Only six wins ahead of Beşiktaş. Will it last?'
    },
    all: { name: 'City' }
};

// id, name, photo, how to get it, page
const stickers = [
    ['besiktas', 'The Eagle', 'besiktas/thumbs/eagle-square.webp', 'Read the Beşiktaş page to the end.', 'besiktas.html'],
    ['galatasaray', 'The Tram', 'galatasaray/thumbs/nostalgic-tram.webp', 'Read the Galatasaray page to the end.', 'galatasaray.html'],
    ['fenerbahce', 'The Lighthouse', 'fenerbahce/thumbs/lighthouse.webp', 'Read the Fenerbahçe page to the end.', 'fenerbahce.html'],
    ['derbies', 'The Underpass', 'fenerbahce/thumbs/stadium-underpass.webp', 'Read the derby supplement to the end.', 'derbies.html'],
    ['map', 'The Walker', 'galatasaray/thumbs/galata-tower-street.webp', 'Open five places on the map.', 'map.html'],
    ['matchday', 'Matchday', 'besiktas/thumbs/tupras-stadium-road.webp', 'Follow our story from the front page to its last part.', 'index.html'],
    ['wordle', 'The Boot', 'fenerbahce/thumbs/boot-phone-box.webp', 'Solve a Wordle.', 'games.html'],
    ['crossword', 'The Street Sign', 'besiktas/thumbs/sair-nedim-street-sign.webp', 'Finish a crossword without the solution.', 'crossword.html'],
    ['quiz', 'The Museum Door', 'besiktas/thumbs/museum-sign.webp', 'Answer ten quiz questions correctly.', 'quiz.html'],
    ['blind', 'The Mural', 'fenerbahce/thumbs/legends-mural.webp', 'Place all eleven players in Blind XI.', 'blind-xi.html'],
    ['football', 'The Tunnel', 'galatasaray/thumbs/rams-park-tunnel.webp', 'Win a football match.', 'play-football.html'],
    ['basketball', 'Can Bartu', 'fenerbahce/thumbs/can-bartu-statue.webp', 'Win a basketball match.', 'play-basketball.html'],
    ['volleyball', 'Eda Erdem', 'fenerbahce/thumbs/eda-erdem-statue.webp', 'Win a volleyball match.', 'play-volleyball.html'],
    ['cup', 'The UEFA Cup', 'galatasaray/thumbs/uefa-cup.webp', 'Play a fantasy draft cup to the final.', 'fantasy-draft.html'],
    ['trip', 'The Shop Window', 'galatasaray/thumbs/gs-store-window.webp', 'See Kadıköy, Beşiktaş and Beyoğlu in one day and come home.', 'trip.html'],
    ['letter', 'The Café', 'besiktas/thumbs/cafe-1903.webp', 'Print a letter to the editor.', 'letters.html'],
    ['streak', 'The Shore', 'fenerbahce/thumbs/kadikoy-shore.webp', 'Play on three days in a row.', 'games.html']
].map(([id, name, photo, hint, href]) => ({ id, name, photo: 'images/' + photo, hint, href }));

let reader = loadReader();

function emptyReader() {
    return { club: '', run: 0, best: 0, days: [], readOn: 0, read: [], stickers: {}, places: [], parts: [] };
}

function loadReader() {
    try {
        const saved = JSON.parse(localStorage.getItem(readerKey));
        const copy = emptyReader();
        // take over only values of the expected kind, in case the saved text was damaged
        Object.keys(copy).forEach(key => {
            const value = saved?.[key];
            if (typeof value === typeof copy[key] && value !== null && Array.isArray(value) === Array.isArray(copy[key])) copy[key] = value;
        });
        return copy;
    } catch (error) {
        return emptyReader();
    }
}

function saveReader() {
    try { localStorage.setItem(readerKey, JSON.stringify(reader)); } catch (error) { /* storage is off: the copy lasts until the page closes */ }
}

// Whole days since 1970 by the reader's own calendar, so that summer time makes no difference
function dayNumber(date) {
    return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

function days(number) {
    return number === 1 ? '1 day' : number + ' days';
}

function lastDay() {
    return reader.days[reader.days.length - 1] || 0;
}

// The run is alive if the reader played today or yesterday
function currentRun() {
    return lastDay() >= today - 1 ? reader.run : 0;
}

function make(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}

/* ---- stickers and the extra edition ---- */

function stickerCount() {
    return stickers.filter(sticker => reader.stickers[sticker.id]).length;
}

function giveSticker(id) {
    if (reader.stickers[id]) return null;
    reader.stickers[id] = today;
    saveReader();
    return stickers.find(sticker => sticker.id === id);
}

// A small note at the bottom of the page, for stickers that come while reading
function showNote(sticker) {
    document.querySelector('.sticker-note')?.remove();
    const note = make('div', 'sticker-note');
    note.setAttribute('role', 'status');
    const photo = make('img');
    photo.src = sticker.photo;
    photo.alt = '';
    const text = make('p');
    text.append(make('b', '', 'New sticker: ' + sticker.name), ' Number ' + stickerCount() + ' of ' + stickers.length + ' in ');
    const link = make('a', 'text-link', 'your album');
    link.href = 'album.html';
    text.append(link, '.');
    const close = make('button', 'btn secondary-btn', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => note.remove());
    note.append(photo, text, close);
    document.body.append(note);
}

function showExtra(headline, sticker) {
    document.querySelector('.extra')?.remove();
    const dialog = make('dialog', 'extra ' + (reader.club === 'all' ? '' : reader.club));
    dialog.setAttribute('aria-labelledby', 'extra-headline');
    const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    const title = make('h2', '', headline);
    title.id = 'extra-headline';
    const body = make('div', 'extra-body');
    if (sticker) {
        const photo = make('img');
        photo.src = sticker.photo;
        photo.alt = 'Sticker: ' + sticker.name;
        body.append(photo);
    }
    const text = make('div');
    const count = stickerCount();
    const missing = stickers.length - count;
    if (sticker) text.append(make('p', '', `“${sticker.name}” goes into your album. ${missing ? `${count} ${count === 1 ? 'sticker is' : 'stickers are'} in, ${missing} ${missing === 1 ? 'is' : 'are'} still missing.` : 'That was the last one. Your album is full.'}`));
    if (currentRun()) text.append(make('p', '', currentRun() === 1 ? 'Your run starts today. Play again tomorrow and it becomes two days.' : `You have played on ${days(currentRun())} in a row. Miss tomorrow and the run starts again from nothing.`));
    body.append(text);
    const actions = make('div', 'page-actions');
    const again = make('button', 'btn', 'Keep going');
    again.type = 'button';
    again.addEventListener('click', () => dialog.close());
    const album = make('a', 'text-link', 'Open the album');
    album.href = 'album.html';
    actions.append(again, album);
    dialog.append(make('p', 'extra-line', 'Special edition, ' + date), make('p', 'extra-name', 'Extra! Extra!'), title, body, actions);
    document.body.append(dialog);
    dialog.addEventListener('close', () => dialog.remove());
    dialog.showModal();
}

// Called by every game when it ends. A win brings the extra edition, a defeat only counts for the run.
function finishGame({ sticker, headline, won, wait = 0 }) {
    if (lastDay() !== today) {
        reader.run = currentRun() + 1;
        reader.best = Math.max(reader.best, reader.run);
        reader.days = [...reader.days, today].slice(-7);
        saveReader();
    }
    const runSticker = reader.run >= 3 ? giveSticker('streak') : null;
    const gameSticker = won ? giveSticker(sticker) : null;
    if (won) setTimeout(() => showExtra(headline, gameSticker || runSticker), wait);
    else if (runSticker) showNote(runSticker);
}

function openPlace(id) {
    if (reader.places.includes(id)) return;
    reader.places.push(id);
    saveReader();
    if (reader.places.length >= 5) {
        const sticker = giveSticker('map');
        if (sticker) showNote(sticker);
    }
}

/* ---- reading ---- */

function readPage() {
    if (reader.readOn !== today) {
        reader.readOn = today;
        reader.read = [];
    }
    if (!reader.read.includes(pageName)) reader.read.push(pageName);
    saveReader();
    const footer = document.querySelector('.footer');
    if (['besiktas', 'galatasaray', 'fenerbahce', 'derbies'].includes(pageName) && !reader.stickers[pageName] && footer) {
        new IntersectionObserver((entries, observer) => {
            if (!entries[0].isIntersecting) return;
            observer.disconnect();
            const sticker = giveSticker(pageName);
            if (sticker) showNote(sticker);
        }).observe(footer);
    }
}

// The story "Matchday" goes from page to page. Each part has the address …#matchday
function readStory() {
    const strip = document.getElementById('matchday');
    if (!strip || location.hash !== '#matchday') return;
    const part = Number(strip.dataset.part);
    if (!reader.parts.includes(part)) reader.parts.push(part);
    saveReader();
    if (part === 8 && [2, 3, 4, 5, 6, 7].every(number => reader.parts.includes(number))) {
        const sticker = giveSticker('matchday');
        if (sticker) showExtra('Reader follows a whole matchday to the last ferry', sticker);
    }
}

function showEdition() {
    const edition = editions[reader.club];
    const line = document.getElementById('edition-club');
    if (edition && line) line.textContent = 'No. 9, ' + edition.name + ' edition';
}

/* ---- front page ---- */

function showFrontPage() {
    const picker = document.getElementById('side-picker');
    if (!picker) return;
    const heading = document.getElementById('front-headline');
    const text = document.getElementById('front-text');
    const derby = document.getElementById('front-derby');
    const change = document.getElementById('change-side');
    const articles = [...document.querySelectorAll('.lead-story .columns > article')];
    const original = { headline: heading.textContent, text: text.textContent, derby: derby.textContent };

    function show() {
        const edition = editions[reader.club];
        const own = Boolean(edition && edition.headline);
        picker.hidden = Boolean(edition);
        change.hidden = !edition;
        heading.textContent = own ? edition.headline : original.headline;
        text.textContent = own ? edition.text : original.text;
        derby.textContent = own ? edition.derby : original.derby;
        heading.className = own ? reader.club : '';
        // the chosen club leads the page, the other two follow in their usual order
        const order = own ? [...articles.filter(a => a.classList.contains(reader.club)), ...articles.filter(a => !a.classList.contains(reader.club))] : articles;
        order.forEach(article => article.parentNode.append(article));
        showEdition();
    }

    picker.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
        reader.club = button.dataset.club;
        saveReader();
        show();
        heading.focus({ preventScroll: true });
        window.scrollTo({ top: 0 });
    }));
    change.querySelector('button').addEventListener('click', () => {
        picker.hidden = false;
        change.hidden = true;
        picker.querySelector('button').focus();
        picker.scrollIntoView({ block: 'center' });
    });
    show();
    showCopy();
}

function showCopy() {
    const run = currentRun();
    const playedToday = lastDay() === today;
    document.getElementById('run-count').textContent = run;
    document.getElementById('run-unit').textContent = run === 1 ? 'day in a row' : 'days in a row';
    const message = document.getElementById('run-message');
    if (playedToday) message.textContent = 'Today is safe. Come back tomorrow, or the run starts again from nothing.';
    else if (run) message.textContent = `Your run of ${days(run)} ends at midnight. One finished game or puzzle saves it.`;
    else if (reader.run) message.textContent = `You lost a run of ${days(reader.run)}. One game today starts a new one.`;
    else message.textContent = 'Finish one game or puzzle today and your run begins.';
    const week = document.getElementById('run-week');
    for (let day = today - 6; day <= today; day++) {
        const box = make('li', reader.days.includes(day) ? 'played' : '');
        const name = new Date(day * 86400000).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' });
        box.append(make('span', 'visually-hidden', name + (reader.days.includes(day) ? ', played' : ', not played')));
        const letter = make('span', '', name[0]);
        letter.setAttribute('aria-hidden', 'true');
        box.append(letter);
        week.append(box);
    }

    const links = [...document.querySelectorAll('.inside-today a')];
    let unread = 0;
    links.forEach(link => {
        const isRead = reader.read.includes(link.getAttribute('href').replace('.html', ''));
        link.classList.toggle('read', isRead);
        if (isRead) link.querySelector('span').append(make('i', 'visually-hidden', ', read today'));
        else unread++;
    });
    document.getElementById('unread').textContent = unread === links.length ? 'You have not opened any of these pages today.' : unread ? `You have not opened ${unread} of these ${links.length} pages today.` : 'You have opened every page today. The newsroom thanks you.';

    const count = stickerCount();
    document.getElementById('album-count').textContent = count;
    document.getElementById('album-bar').value = count;
    const next = stickers.find(sticker => !reader.stickers[sticker.id]);
    const box = document.getElementById('album-next');
    if (!next) {
        box.textContent = 'Your album is full.';
        return;
    }
    const link = make('a', 'text-link', next.hint);
    link.href = next.href;
    box.append(make('b', '', `Missing: ${next.name}. `), link);
}

/* ---- album page ---- */

function showAlbum() {
    const album = document.getElementById('album');
    if (!album) return;
    album.innerHTML = '';
    stickers.forEach((sticker, index) => {
        const collected = reader.stickers[sticker.id];
        const item = make('li', collected ? 'sticker collected' : 'sticker');
        if (collected) {
            const photo = make('img');
            photo.src = sticker.photo;
            photo.alt = '';
            const date = new Date(collected * 86400000).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
            item.append(photo, make('h2', 'small-title', index + 1 + '. ' + sticker.name), make('p', '', 'Yours since ' + date));
        } else {
            const space = make('div', 'empty-sticker', String(index + 1));
            space.setAttribute('aria-hidden', 'true');
            const hint = make('p');
            const link = make('a', 'text-link', sticker.hint);
            link.href = sticker.href;
            hint.append(link);
            item.append(space, make('h2', 'small-title', index + 1 + '. ' + sticker.name), hint);
        }
        album.append(item);
    });
    const count = stickerCount();
    const missing = stickers.length - count;
    document.getElementById('album-status').textContent = missing ? `${count} of ${stickers.length} stickers. ${missing} ${missing === 1 ? 'space is' : 'spaces are'} still empty.` : 'All 17 stickers. There is no empty space left.';
    document.getElementById('album-progress').value = count;
    document.getElementById('album-run').textContent = `Days in a row now: ${currentRun()}. Your best run: ${reader.best}.`;
}

function initAlbumReset() {
    const button = document.getElementById('album-reset');
    if (!button) return;
    let asked = false;
    button.addEventListener('click', () => {
        if (!asked) {
            asked = true;
            button.textContent = `Really throw away ${stickerCount()} ${stickerCount() === 1 ? 'sticker' : 'stickers'}? Select again`;
            return;
        }
        reader = emptyReader();
        saveReader();
        asked = false;
        button.textContent = 'Start a new album';
        showAlbum();
        document.getElementById('album-status').textContent = 'Your album, your run and your club were removed from this browser.';
    });
}

readPage();
showEdition();
showFrontPage();
showAlbum();
initAlbumReset();
readStory();
window.addEventListener('hashchange', readStory);

// The left and right arrow keys turn the page, except where a game needs them
document.addEventListener('keydown', event => {
    const turn = { ArrowLeft: '.turn-back', ArrowRight: '.turn-on' }[event.key];
    if (!turn || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.target !== document.body && event.target.id !== 'main-content') return;
    if (document.querySelector('dialog[open], #court, #crossword-grid, #trip')) return;
    document.querySelector(turn)?.click();
});
