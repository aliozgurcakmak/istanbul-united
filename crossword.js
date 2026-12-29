// Turkish crossword (çengel bulmaca): English clues, Turkish answers. The clues stand inside the grid and an arrow shows where each answer goes.
// Every puzzle is built in the browser from the word list below, so it is different each time.
const CROSSWORD_WORDS = [
    // football and the three clubs
    ['GOL', 'Ball in the net'], ['TAÇ', 'Thrown in by hand'], ['PAS', 'Ball to a teammate'], ['KALE', 'Posts and a net'], ['KALECİ', 'May use the hands'],
    ['FORVET', 'Attacking player'], ['STOPER', 'Centre of defence'], ['KORNER', 'Corner kick'], ['OFSAYT', 'Assistant’s flag goes up'], ['PENALTI', 'Shot from 11 metres'],
    ['HAKEM', 'Has the whistle'], ['FORMA', 'Team shirt'], ['KRAMPON', 'Boots with studs'], ['TRİBÜN', 'Where fans sit'], ['DERBİ', 'Match of city rivals'],
    ['KUPA', 'The champion lifts it'], ['LİG', 'Season-long contest'], ['ŞUT', 'Hard kick at goal'], ['ÇALIM', 'Dribble past a rival'], ['FAUL', 'Against the rules'],
    ['KART', 'Yellow or red'], ['KAPTAN', 'Wears the armband'], ['ASİST', 'The pass before a goal'], ['AVERAJ', 'Goal difference'], ['ORTA', 'Cross from the wing'],
    ['SAHA', 'The pitch'], ['MAÇ', 'Lasts 90 minutes'], ['TAKIM', 'A group of eleven'], ['BERABERE', 'Level, no winner'], ['VOLE', 'Kick in mid-air'],
    ['RÖVANŞ', 'Second leg'], ['TRANSFER', 'Move to a new club'], ['ANTRENÖR', 'Trains the team'], ['ŞAMPİYON', 'First in the league'], ['DEPLASMAN', 'Away game'],
    ['ASLAN', 'Galatasaray’s animal'], ['CİMBOM', 'Nickname of Galatasaray'], ['KARTAL', 'Beşiktaş’s bird'], ['KANARYA', 'Fener’s bird'], ['ÇARŞI', 'Beşiktaş fan group'],
    ['LEFTER', 'Fener’s great striker'], ['ALEX', 'Fener’s Brazilian, de Souza'], ['BARTU', 'Fener’s Can ...'], ['OKTAY', 'Crownless King Metin ...'], ['HAGİ', 'Galatasaray’s Romanian 10'],
    ['TERİM', 'Galatasaray coach Fatih ...'], ['SEBA', 'Beşiktaş president Süleyman ...'], ['HAKKI', '“Baba” ... Yeten'], ['İNÖNÜ', 'Old Beşiktaş stadium'], ['FEYYAZ', 'Metin, Ali, ...'],
    ['METİN', '..., Ali, Feyyaz'], ['EDA', 'Volleyball’s ... Erdem'], ['SİYAH', 'Black'], ['BEYAZ', 'White'], ['SARI', 'Yellow'],
    ['KIRMIZI', 'Red'], ['LACİVERT', 'Navy blue'], ['ARMA', 'Club crest'], ['ATKI', 'Scarf'], ['MARŞ', 'Sung by the whole stand'],
    ['BAYRAK', 'Flag'], ['SMAÇ', 'Volleyball spike'], ['BLOK', 'Stops a spike at the net'], ['FİLE', 'Volleyball net'], ['LİBERO', 'Wears another shirt in volleyball'],
    ['PASÖR', 'Volleyball setter'], ['POTA', 'Basketball hoop'], ['PİVOT', 'Basketball centre'], ['RİBAUND', 'Ball won off the board'], ['SET', '25 points in volleyball'],
    // Istanbul
    ['VAPUR', 'Bosphorus ferry'], ['İSKELE', 'Ferry pier'], ['BOĞAZ', 'The Bosphorus'], ['MODA', 'Seaside part of Kadıköy'], ['GALATA', 'Area with a famous tower'],
    ['KULE', 'Tower'], ['TAKSİM', 'Square of the Republic Monument'], ['TRAMVAY', 'Red one on İstiklal Street'], ['METRO', 'Underground train'], ['SİMİT', 'Bread ring with sesame'],
    ['ÇAY', 'Drunk in a thin glass'], ['MARTI', 'Seagull'], ['KÖPRÜ', 'Bridge'], ['ADALAR', 'The Princes’ Islands'], ['LODOS', 'Istanbul’s south wind'],
    ['SARAY', 'Palace'], ['CAMİ', 'Mosque'], ['BOĞA', 'Kadıköy’s bull'], ['RIHTIM', 'Quay'], ['SEMT', 'Part of a district'],
    ['ÇEŞME', 'Street fountain'], ['YALI', 'House on the Bosphorus'], ['FENER', 'Lighthouse'], ['PAZAR', 'Sunday, or a market'], ['MEYDAN', 'City square'],
    ['MÜZE', 'Museum'], ['ANIT', 'Monument'], ['HEYKEL', 'Statue'], ['HALİÇ', 'The Golden Horn'], ['PARK', 'Green place with benches'],
    // general
    ['GAZETE', 'Newspaper'], ['MANŞET', 'Main headline'], ['HABER', 'News'], ['KALEM', 'Pen or pencil'], ['OKUL', 'School'],
    ['SU', 'Water'], ['AT', 'Horse'], ['EL', 'Hand'], ['AY', 'Moon'], ['OK', 'Arrow'],
    ['ET', 'Meat'], ['İL', 'Province'], ['ÜN', 'Fame'], ['AD', 'Name'], ['AN', 'Moment'],
    ['EV', 'House'], ['İP', 'Rope'], ['UN', 'Flour'], ['ÖN', 'Front'], ['İZ', 'Track, trace'],
    ['ARI', 'Bee'], ['ATA', 'Ancestor'], ['ANA', 'Mother'], ['ARA', 'Half-time break'], ['ADA', 'Island'],
    ['ELA', 'Hazel eyes'], ['ERİK', 'Plum'], ['EKİM', 'October'], ['EKMEK', 'Bread'], ['ELMA', 'Apple'],
    ['İRİ', 'Large, big in size'], ['İNCE', 'Thin'], ['İKİ', 'Two'], ['İLK', 'First'], ['İLERİ', 'Forward'],
    ['KAR', 'Snow'], ['KIŞ', 'Winter'], ['YAZ', 'Summer'], ['YOL', 'Road'], ['YEL', 'Breeze'],
    ['DENİZ', 'Sea'], ['DALGA', 'Wave'], ['DAĞ', 'Mountain'], ['DOST', 'Close friend'], ['DİZ', 'Knee'],
    ['NAR', 'Fruit full of red seeds'], ['NOT', 'Exam mark'], ['NAL', 'Horseshoe'], ['NEFES', 'Breath'], ['NEHİR', 'River'],
    ['RAF', 'Shelf'], ['RENK', 'Colour'], ['RESİM', 'Picture'], ['ROL', 'An actor’s part'], ['ROMAN', 'Novel'],
    ['SAAT', 'Clock, hour'], ['SES', 'Sound, voice'], ['SOL', 'Left'], ['SON', 'The end'], ['SANAT', 'Art'],
    ['TAŞ', 'Stone'], ['TON', '1,000 kilos'], ['TEK', 'Single'], ['TREN', 'Runs on rails'], ['TARİH', 'History'],
    ['LALE', 'Tulip'], ['LİMAN', 'Harbour'], ['LAF', 'Talk, chatter'], ['LİSE', 'High school'], ['LİMON', 'Lemon'],
    ['MASA', 'Table'], ['MAVİ', 'Blue'], ['MART', 'March'], ['MERAK', 'Curiosity'], ['MİRAS', 'Inheritance'],
    ['ORMAN', 'Forest'], ['OYUN', 'Game'], ['ONUR', 'Honour'], ['OCAK', 'January'], ['OTUZ', 'Thirty'],
    ['UZUN', 'Long'], ['UÇAK', 'Aeroplane'], ['UMUT', 'Hope'], ['UYKU', 'Sleep'], ['ULU', 'Great, mighty'],
    ['ZAFER', 'Victory'], ['ZAR', 'Dice'], ['ZİL', 'Doorbell'], ['ZEKİ', 'Clever'], ['ZAMAN', 'Time'],
    ['ÜÇ', 'Three'], ['ÜST', 'Upper side'], ['ÜLKE', 'Country'], ['ÜZÜM', 'Grapes'], ['ÖDÜL', 'Prize'],
    ['ÖRNEK', 'Example'], ['ÇAM', 'Pine tree'], ['ÇATI', 'Roof'], ['ÇOCUK', 'Child'], ['ŞEHİR', 'City'],
    ['ŞANS', 'Luck'], ['ŞARKI', 'Song'], ['BAL', 'Honey'], ['BAŞ', 'Head'], ['BİLET', 'Ticket'],
    ['BULUT', 'Cloud'], ['GÜN', 'Day'], ['GÜNEŞ', 'Sun'], ['GECE', 'Night'], ['GEMİ', 'Ship'],
    ['HIZ', 'Speed'], ['HAVA', 'Air'], ['HALI', 'Carpet'], ['HARF', 'One of 29 in the alphabet'], ['KEDİ', 'Cat'],
    ['KAPI', 'Door'], ['KİTAP', 'Book'], ['KÖFTE', 'Meatballs'], ['VATAN', 'Homeland'], ['YILDIZ', 'Star'],
    ['YEŞİL', 'Green'], ['FINDIK', 'Hazelnut'], ['CADDE', 'Avenue'], ['CESUR', 'Brave'], ['PİDE', 'Ramadan flatbread'], ['PERDE', 'Curtain'],
    // short words that fill the corners
    ['AĞ', 'Net or web'], ['AÇ', 'Hungry'], ['AK', 'White, old word'], ['AL', 'Flag red'], ['AS', 'Ace of cards'],
    ['EŞ', 'Husband or wife'], ['İÇ', 'Inside'], ['İŞ', 'Work'], ['İN', 'A bear’s den'], ['UÇ', 'Tip, point'],
    ['US', 'Reason, old word'], ['OY', 'Vote'], ['ÖZ', 'Essence'], ['ÖÇ', 'Revenge'], ['TOP', 'Ball'],
    ['KOL', 'Arm'], ['KOÇ', 'Basketball trainer, or a ram'], ['KÖY', 'Village'], ['KUŞ', 'Bird'], ['KUM', 'Sand'],
    ['GÖZ', 'Eye'], ['GÖL', 'Lake'], ['GÜÇ', 'Power'], ['GÜL', 'Rose'], ['DİL', 'Tongue'],
    ['DİŞ', 'Tooth'], ['DAL', 'Branch'], ['DUT', 'Mulberry'], ['BEL', 'Waist'], ['BOY', 'Height'],
    ['BUZ', 'Ice'], ['ÇİM', 'Grass'], ['ÇİT', 'Fence'], ['CAN', '... Bartu'], ['CAM', 'Glass'],
    ['HAN', 'Old inn'], ['MUM', 'Candle'], ['MOR', 'Purple'], ['NEM', 'Humidity'], ['PİL', 'Battery'],
    ['SAÇ', 'Hair'], ['SAĞ', 'Right'], ['SIR', 'Secret'], ['SÜT', 'Milk'], ['TAT', 'Taste'],
    ['TEL', 'Wire, guitar string'], ['TUZ', 'Salt'], ['TOZ', 'Dust'], ['TUR', 'Cup round'], ['YAĞ', 'Oil'],
    ['YÜN', 'Wool'], ['YAŞ', 'Age'], ['ZAM', 'Price rise'], ['ŞAL', 'Shawl'], ['FİL', 'Elephant'],
    ['FAL', 'Told from coffee grounds'], ['TARAF', 'Side'], ['İNCİ', 'Pearl'], ['AKIL', 'Mind'], ['ALTI', 'Six'],
    ['ALTIN', 'Gold'], ['KEL', 'Bald'], ['KAT', 'Floor of a building'], ['KAN', 'Blood'], ['KAL', 'Stay!'],
    ['TAM', 'Complete'], ['YAN', 'Beside'], ['SAL', 'Raft'], ['ACI', 'Hot, like chilli'], ['AYI', 'Bear'],
    ['AĞA', 'Village landlord'], ['ANI', 'Memory']
];

// Photos from our own gallery; the answer is one of the words in the grid
const CROSSWORD_PHOTOS = [
    ['TRAMVAY', 'images/galatasaray/thumbs/nostalgic-tram.webp'], ['KARTAL', 'images/besiktas/thumbs/eagle-statue-stadium.webp'],
    ['FENER', 'images/fenerbahce/thumbs/lighthouse.webp'], ['KUPA', 'images/galatasaray/thumbs/uefa-cup.webp'],
    ['LEFTER', 'images/fenerbahce/thumbs/lefter-statue.webp'], ['KULE', 'images/galatasaray/thumbs/galata-tower-street.webp'],
    ['ALEX', 'images/fenerbahce/thumbs/alex-statue.webp'], ['ÇEŞME', 'images/besiktas/thumbs/kabatas-fountain.webp'],
    ['CAMİ', 'images/besiktas/thumbs/dolmabahce-mosque.webp'], ['HEYKEL', 'images/fenerbahce/thumbs/can-bartu-statue.webp'],
    ['SARAY', 'images/besiktas/thumbs/dolmabahce-palace.webp'], ['ARMA', 'images/fenerbahce/thumbs/crest.webp']
];

const CROSSWORD_ROWS = 13;
const CROSSWORD_COLS = 11;
const STEP = { across: [0, 1], down: [1, 0] };

/* ---- building a puzzle ---- */
// A clue stands before the first letter, or beside it with a bent arrow
const CLUE_PLACES = {
    across: [{ row: 0, col: -1, arrow: '▶' }, { row: -1, col: 0, arrow: '↳' }],
    down: [{ row: -1, col: 0, arrow: '▼' }, { row: 0, col: -1, arrow: '↴' }]
};
const CLUE_OF = new Map(CROSSWORD_WORDS);

function buildCrossword(photo, avoid) {
    const grid = Array.from({ length: CROSSWORD_ROWS }, () => Array(CROSSWORD_COLS).fill(null));
    const at = (row, col) => row < 0 || col < 0 || row >= CROSSWORD_ROWS || col >= CROSSWORD_COLS ? undefined : grid[row][col];
    const answers = [];
    const used = new Set();
    // the photo covers four by four cells on the right side
    const photoRow = 4;
    const photoCol = CROSSWORD_COLS - 4;
    for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) grid[photoRow + row][photoCol + col] = { photo: true };

    // Checks a word and returns everything that has to be written, or null when it does not fit.
    // Two words may touch only if the letters between them also make a word from the list.
    function plan(word, row, col, direction) {
        const [down, right] = STEP[direction];
        const cross = direction === 'across' ? 'down' : 'across';
        if (at(row - down, col - right)?.letter || at(row + down * word.length, col + right * word.length)?.letter) return null;
        const newLetters = new Map();
        const entries = [{ word, row, col, direction }];
        let shared = 0;
        for (let i = 0; i < word.length; i++) {
            const r = row + down * i;
            const c = col + right * i;
            const cell = at(r, c);
            if (cell === undefined || (cell && !cell.letter)) return null;
            if (cell) {
                if (cell.letter !== word[i] || cell[direction] !== undefined) return null;
                shared++;
                continue;
            }
            newLetters.set(r + ',' + c, word[i]);
            // the letters that touch this cell from the other direction
            let start = 0;
            let end = 0;
            while (at(r - right * (start + 1), c - down * (start + 1))?.letter) start++;
            while (at(r + right * (end + 1), c + down * (end + 1))?.letter) end++;
            if (!start && !end) continue;
            let run = '';
            for (let k = -start; k <= end; k++) {
                const other = k === 0 ? null : at(r + right * k, c + down * k);
                if (other && other[cross] !== undefined) return null;
                run += k === 0 ? word[i] : other.letter;
            }
            if (!CLUE_OF.has(run) || used.has(run) || entries.some(entry => entry.word === run)) return null;
            entries.push({ word: run, row: r - right * start, col: c - down * start, direction: cross });
        }
        if (!newLetters.size) return null;
        // one clue cell holds at most two clues
        const taken = new Map();
        let sharedClues = 0;
        for (const entry of entries) {
            const options = CLUE_PLACES[entry.direction].map(place => ({ ...place, r: entry.row + place.row, c: entry.col + place.col })).filter(place => {
                const cell = at(place.r, place.c);
                const key = place.r + ',' + place.c;
                return cell !== undefined && !newLetters.has(key) && (!cell || cell.clues) && (cell?.clues.length || 0) + (taken.get(key) || 0) < 2;
            });
            if (!options.length) return null;
            entry.place = options.find(place => at(place.r, place.c)) || options[0];
            if (at(entry.place.r, entry.place.c)) sharedClues++;
            const key = entry.place.r + ',' + entry.place.c;
            taken.set(key, (taken.get(key) || 0) + 1);
        }
        return { entries, value: shared * 3 + (entries.length - 1) * 6 + sharedClues * 2 + newLetters.size * 0.6 };
    }

    function write({ entries }, clue) {
        for (const entry of entries) {
            const [down, right] = STEP[entry.direction];
            const id = answers.length;
            const { r, c, arrow } = entry.place;
            grid[r][c] = grid[r][c] || { clues: [] };
            grid[r][c].clues.push({ id, arrow });
            const cells = [...entry.word].map((letter, i) => {
                const row = entry.row + down * i;
                const col = entry.col + right * i;
                grid[row][col] = grid[row][col] || { letter };
                grid[row][col][entry.direction] = id;
                return [row, col];
            });
            used.add(entry.word);
            answers.push({ word: entry.word, clue: clue || CLUE_OF.get(entry.word), direction: entry.direction, cells });
        }
    }

    // the word of the photo comes first, on the row next to it
    const [photoWord] = photo;
    write(plan(photoWord, photoRow + 1, photoCol - photoWord.length, photoWord.length < photoCol ? 'across' : 'down') || plan(photoWord, 1, 1, 'across'), 'In the photo');
    const words = [...CLUE_OF.keys()].filter(word => word !== photoWord && (!avoid.includes(word) || word.length < 4));
    let best = answers;
    while (best) {
        best = null;
        for (const word of words) {
            if (used.has(word)) continue;
            for (let row = 0; row < CROSSWORD_ROWS; row++) for (let col = 0; col < CROSSWORD_COLS; col++) {
                for (const direction of ['across', 'down']) {
                    const [down, right] = STEP[direction];
                    // quick test before the full one
                    if (row + down * word.length > CROSSWORD_ROWS || col + right * word.length > CROSSWORD_COLS) continue;
                    const option = plan(word, row, col, direction);
                    if (!option || (option.value < 3 && answers.length < 12)) continue;
                    option.value += Math.random() * 3;
                    if (!best || option.value > best.value) best = option;
                }
            }
        }
        if (best) write(best);
    }
    const empty = grid.flat().filter(cell => !cell).length;
    return { grid, answers, empty, photo, photoRow, photoCol };
}

function initCrossword() {
    const el = id => document.getElementById(id);
    const board = el('crossword-grid');
    if (!board) return;
    let puzzle;
    let typed; // letters written by the visitor
    let buttons;
    let current = 0; // the active answer
    let position = 0; // the active letter of that answer
    let lastWords = [];
    let lastPhoto = null;

    function newPuzzle() {
        const photos = CROSSWORD_PHOTOS.filter(photo => photo !== lastPhoto);
        const photo = photos[Math.floor(Math.random() * photos.length)];
        // a few tries, keeping the grid with the fewest empty cells
        const start = performance.now();
        puzzle = null;
        while (!puzzle || performance.now() - start < 600) {
            const next = buildCrossword(photo, lastWords);
            if (!puzzle || next.empty < puzzle.empty) puzzle = next;
        }
        lastWords = puzzle.answers.map(answer => answer.word);
        lastPhoto = photo;
        typed = puzzle.grid.map(row => row.map(() => ''));
        drawGrid();
        drawClues();
        el('crossword-message').textContent = 'Pick a square and start typing in Turkish.';
        select(0, 0);
    }

    function clueHtml(clues) {
        return clues.map(({ id, arrow }) => `<span data-answer="${id}"><em>${puzzle.answers[id].clue} <b>${arrow}</b></em></span>`).join('');
    }

    function drawGrid() {
        buttons = puzzle.grid.map(row => row.map(() => null));
        board.replaceChildren();
        puzzle.grid.forEach((row, r) => row.forEach((cell, c) => {
            if (cell?.photo) {
                if (r !== puzzle.photoRow || c !== puzzle.photoCol) return;
                const image = document.createElement('img');
                image.className = 'crossword-photo';
                image.src = puzzle.photo[1];
                image.alt = 'Photo clue';
                image.style.gridArea = `${r + 1} / ${c + 1} / span 4 / span 4`;
                board.appendChild(image);
                return;
            }
            const box = document.createElement(cell ? 'button' : 'div');
            box.style.gridArea = `${r + 1} / ${c + 1}`;
            if (!cell) box.className = 'crossword-blank';
            else {
                box.type = 'button';
                box.tabIndex = -1;
                if (cell.clues) {
                    box.className = 'crossword-clue' + (cell.clues.length > 1 ? ' two' : '');
                    box.innerHTML = clueHtml(cell.clues);
                    box.addEventListener('click', event => {
                        select(Number(event.target.closest('span')?.dataset.answer ?? cell.clues[0].id), 0);
                    });
                } else {
                    box.className = 'crossword-letter';
                    buttons[r][c] = box;
                    box.addEventListener('click', () => selectCell(r, c));
                }
            }
            board.appendChild(box);
        }));
    }

    function drawClues() {
        for (const direction of ['across', 'down']) {
            el('clues-' + direction).replaceChildren(...puzzle.answers.map((answer, id) => ({ answer, id })).filter(item => item.answer.direction === direction).map(({ answer, id }) => {
                const item = document.createElement('li');
                const button = document.createElement('button');
                button.type = 'button';
                button.dataset.answer = id;
                button.textContent = `${answer.clue} (${answer.word.length})`;
                button.addEventListener('click', () => {
                    select(id, 0);
                    board.scrollIntoView({ block: 'nearest' });
                });
                item.appendChild(button);
                return item;
            }));
        }
    }

    // A second tap on the same cell changes the direction
    function selectCell(row, col) {
        const cell = puzzle.grid[row][col];
        const active = puzzle.answers[current];
        const [activeRow, activeCol] = active.cells[position];
        const same = activeRow === row && activeCol === col;
        const other = active.direction === 'across' ? 'down' : 'across';
        const direction = (same && cell[other] !== undefined) || cell[active.direction] === undefined ? other : active.direction;
        const id = cell[direction];
        select(id, puzzle.answers[id].cells.findIndex(([r, c]) => r === row && c === col));
    }

    function select(id, letter) {
        current = id;
        position = letter;
        const answer = puzzle.answers[id];
        el('crossword-clue').textContent = `${answer.clue} (${answer.word.length} letters, ${answer.direction === 'across' ? 'across ▶' : 'down ▼'})`;
        render();
        buttons[answer.cells[letter][0]][answer.cells[letter][1]].focus({ preventScroll: true });
    }

    const solved = answer => answer.cells.every(([r, c], i) => typed[r][c] === answer.word[i]);

    function render() {
        const active = puzzle.answers[current];
        const inWord = new Set(active.cells.map(cell => cell.join()));
        puzzle.grid.forEach((row, r) => row.forEach((cell, c) => {
            const button = buttons[r][c];
            if (!button) return;
            const isCurrent = active.cells[position].join() === r + ',' + c;
            button.textContent = typed[r][c];
            button.classList.toggle('in-word', inWord.has(r + ',' + c));
            button.classList.toggle('current', isCurrent);
            button.tabIndex = isCurrent ? 0 : -1;
            button.setAttribute('aria-label', `Row ${r + 1}, column ${c + 1}: ${typed[r][c] || 'empty'}`);
        }));
        document.querySelectorAll('.crossword-lists button').forEach(button => {
            const answer = puzzle.answers[button.dataset.answer];
            button.classList.toggle('solved', solved(answer));
            button.setAttribute('aria-pressed', String(answer === active));
        });
        const done = puzzle.answers.filter(solved).length;
        el('crossword-progress').textContent = `${done} / ${puzzle.answers.length} words correct`;
        if (done === puzzle.answers.length) {
            el('crossword-message').textContent = 'Well done, you finished the puzzle!';
            // once for each puzzle, and not after the solution was shown
            if (!puzzle.finished) finishGame({ sticker: 'crossword', headline: 'Reader finishes the whole crossword', won: true, wait: 500 });
            puzzle.finished = true;
        }
    }

    function clearMarks() {
        board.querySelectorAll('.wrong').forEach(button => button.classList.remove('wrong'));
    }

    function write(letter) {
        const { cells } = puzzle.answers[current];
        const [row, col] = cells[position];
        clearMarks();
        typed[row][col] = letter;
        select(current, letter ? Math.min(position + 1, cells.length - 1) : position);
    }

    function erase() {
        const { cells } = puzzle.answers[current];
        const [row, col] = cells[position];
        if (!typed[row][col] && position > 0) position--;
        write('');
    }

    function move(rowStep, colStep) {
        let [row, col] = puzzle.answers[current].cells[position];
        do {
            row += rowStep;
            col += colStep;
        } while (buttons[row] && col >= 0 && col < CROSSWORD_COLS && !buttons[row][col]);
        if (buttons[row]?.[col]) selectCell(row, col);
    }

    board.addEventListener('keydown', event => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const arrows = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
        const letter = event.key.toLocaleUpperCase('tr');
        if (arrows[event.key]) move(...arrows[event.key]);
        else if (event.key === 'Backspace') erase();
        else if (/^[ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZX]$/.test(letter)) write(letter);
        else if (event.key === ' ') selectCell(...puzzle.answers[current].cells[position]);
        else return;
        event.preventDefault();
    });

    // Arrow keys also work before a square was selected
    document.addEventListener('keydown', event => {
        if (event.target !== document.body && event.target.id !== 'main-content') return;
        if (document.querySelector('dialog[open]') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        selectCell(...puzzle.answers[current].cells[position]);
    });

    ['E R T Y U I O P Ğ Ü', 'A S D F G H J K L Ş İ', 'Z X C V B N M Ö Ç ⌫'].forEach(row => {
        const line = document.createElement('div');
        line.className = 'keyboard-row';
        row.split(' ').forEach(letter => {
            const key = document.createElement('button');
            key.type = 'button';
            key.className = 'key';
            key.textContent = letter;
            if (letter === '⌫') key.setAttribute('aria-label', 'Delete');
            key.addEventListener('click', () => letter === '⌫' ? erase() : write(letter));
            line.appendChild(key);
        });
        el('crossword-keyboard').appendChild(line);
    });

    el('crossword-check').addEventListener('click', () => {
        let wrong = 0;
        let empty = 0;
        puzzle.grid.forEach((row, r) => row.forEach((cell, c) => {
            if (!cell?.letter) return;
            if (!typed[r][c]) empty++;
            const isWrong = Boolean(typed[r][c]) && typed[r][c] !== cell.letter;
            if (isWrong) wrong++;
            buttons[r][c].classList.toggle('wrong', isWrong);
        }));
        el('crossword-message').textContent = wrong ? `${wrong} wrong ${wrong === 1 ? 'letter' : 'letters'}, marked in red.` : empty ? `No mistakes, ${empty} empty ${empty === 1 ? 'square' : 'squares'} left.` : 'Well done, you finished the puzzle!';
    });
    el('crossword-hint').addEventListener('click', () => {
        const answer = puzzle.answers[current];
        write(answer.word[position]);
    });
    el('crossword-solve').addEventListener('click', () => {
        clearMarks();
        puzzle.finished = true;
        puzzle.grid.forEach((row, r) => row.forEach((cell, c) => { if (cell?.letter) typed[r][c] = cell.letter; }));
        render();
        el('crossword-message').textContent = 'Here is the solution. Try a new puzzle.';
    });
    el('crossword-new').addEventListener('click', newPuzzle);
    newPuzzle();
}

initCrossword();
