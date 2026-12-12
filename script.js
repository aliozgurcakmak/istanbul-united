// ISTANBUL UNITED - Harita modülü (Vanilla JavaScript)
// x ve y, harita görselinin sol üst köşesine göre yüzde konumlarıdır.
// Gerçek GPS koordinatları değildir; yakın mekânlar aynı işaretçide toplanır.

function initUnitedMap() {
    const clubs = { gs: 'Galatasaray', fb: 'Fenerbahçe', bjk: 'Beşiktaş' };
    const gsHistory = 'https://www.galatasaray.org/s/ali-sami-yen-stadi/21';
    const bjkTour = 'https://www.bjk.com.tr/tr/haber/75993/kara-kartalin-izinde-besiktas-semt-turu-24-martta-yeniden-basliyor.html';

    // 1. Mekân verileri: her kulüp için beş kayıt.
    const places = [
        { id: 1, club: 'gs', name: 'Galatasaray Lisesi', district: 'Beyoğlu', x: 50, y: 70,
          image: 'galatasaray/galatasaray-lisesi.webp',
          description: '1905 yılında Galatasaray Spor Kulübünün doğduğu okul. Ali Sami Yen ve arkadaşlarının futbol hikâyesi burada başladı.',
          source: 'https://www.galatasaray.org/s/galatasaray-nasil-kuruldu/13' },
        { id: 2, club: 'gs', name: 'Ali Sami Yen Stadyumu (eski konum)', district: 'Mecidiyeköy, Şişli', x: 51, y: 64,
          image: 'galatasaray/ali-sami-yen.webp',
          description: 'Galatasaray’ın Mecidiyeköy’deki eski stadyumu. 2011 yılında son resmî maçına ev sahipliği yaptı.', source: gsHistory },
        { id: 3, club: 'gs', name: 'Galatasaray Adası', district: 'Kuruçeşme, Beşiktaş', x: 54, y: 62,
          image: 'galatasaray/galatasaray-adasi.webp',
          description: 'Boğaz üzerindeki Galatasaray tesisi, kulübün futbol dışındaki sosyal yaşamını da temsil eder.',
          source: 'https://www.galatasaray.org/sl/galatasarayin-tesisleri/13' },
        { id: 4, club: 'gs', name: 'Florya Metin Oktay Tesisleri', district: 'Florya, Bakırköy', x: 39, y: 77,
          image: 'galatasaray/florya.webp',
          description: 'Adını Metin Oktay’dan alan tesisler, Galatasaray futbol takımının uzun yıllar antrenman yaptığı tarihî yerleşkedir.',
          source: 'https://www.galatasaray.org/haber/futbol/o-gun-florya-devrimi/38920' },
        { id: 5, club: 'gs', name: 'RAMS Park', district: 'Seyrantepe, Sarıyer', x: 49.5, y: 58,
          image: 'galatasaray/stadium.webp',
          description: '2011 yılında eski Ali Sami Yen Stadının yerini alan, Galatasaray’ın iç saha maçlarına ev sahipliği yapan stadyum.', source: gsHistory },
        { id: 6, club: 'fb', name: 'Papazın Çayırı', district: 'Kadıköy', x: 56, y: 76,
          image: 'fenerbahce/papazin-cayiri.webp',
          description: 'Kadıköy’ün erken futbol tarihindeki önemli alanlardan biri. Bugünkü stadyum çevresiyle ilişkili olmakla birlikte tam tarihsel konumu tartışmalıdır.',
          source: 'https://fenerbahcetarihi.org/2020/04/02/papazin-cayiri-nerede/' },
        { id: 7, club: 'fb', name: 'Fenerbahçe Parkı', district: 'Fenerbahçe, Kadıköy', x: 56.8, y: 80,
          image: 'fenerbahce/fenerbahce-parki.webp',
          description: 'Fenerbahçe semtinin kıyısındaki park, kulübün adını taşıyan mahallenin şehir hafızasını yansıtır.',
          source: 'https://kadikoy.bel.tr/tr/fotograflarla-kadikoy' },
        { id: 8, club: 'fb', name: 'Boğa Heykeli', district: 'Altıyol, Kadıköy', x: 55, y: 75,
          image: 'fenerbahce/boga-heykeli.webp',
          description: 'Kadıköy’ün simgelerinden biri olan heykel, Fenerbahçe taraftarlarının kutlamalarıyla da özdeşleşmiştir.',
          source: 'https://www.aa.com.tr/tr/turkiye/kadikoydeki-boga-heykeli-tescillendi/1065802' },
        { id: 9, club: 'fb', name: 'Dereağzı Lefter Küçükandonyadis Tesisleri', district: 'Zühtüpaşa, Kadıköy', x: 56.5, y: 78,
          image: 'fenerbahce/dereagzi.webp',
          description: 'Fenerbahçe’nin spor tesislerinden biri. Adı, kulübün efsane futbolcusu Lefter Küçükandonyadis’i yaşatır.',
          source: 'https://fbg.fenerbahcelilerdernegi.org/haberler/dereagzi-lefter-kucukandonyadis-olimpiyat-akademisi-projesinde-ilk-adim-atildi' },
        { id: 10, club: 'fb', name: 'Chobani Stadyumu', district: 'Kadıköy', x: 56, y: 76,
          image: 'fenerbahce/stadium.webp',
          description: 'Fenerbahçe’nin Kadıköy’deki iç saha stadyumu; semtin futbol kültürünün merkezlerinden biridir.',
          source: 'https://kadikoy.org/kultur-mirasi/fenerbahce-stadyumu' },
        { id: 11, club: 'bjk', name: 'Akaretler Sıraevler', district: 'Beşiktaş', x: 52, y: 68,
          image: 'besiktas/akaretler.webp',
          description: 'Beşiktaş’ın semt tarihindeki önemli mimari duraklardan biri. Kulübün düzenlediği tarihî semt rotasında da yer alır.', source: bjkTour },
        { id: 12, club: 'bjk', name: 'İnönü Stadyumu (eski konum)', district: 'Dolmabahçe, Beşiktaş', x: 51.5, y: 69,
          image: 'besiktas/inonu.webp',
          description: '1947 yılında açılan eski stadyum, Beşiktaş’ın birçok nesline ev sahipliği yaptı. Bugün aynı alanda Tüpraş Stadyumu bulunur.',
          source: 'https://bjk.com.tr/tr/cms/tarihce/2/58/' },
        { id: 13, club: 'bjk', name: 'Barbaros Hayreddin Paşa Anıtı', district: 'Beşiktaş Meydanı', x: 53, y: 68,
          image: 'besiktas/barbaros.webp',
          description: 'Beşiktaş Meydanındaki anıt, semtin denizcilik mirasını yansıtır ve kulübün semt turundaki duraklardan biridir.', source: bjkTour },
        { id: 14, club: 'bjk', name: 'Ağaçlı Yol', district: 'Dolmabahçe, Beşiktaş', x: 52, y: 69,
          image: 'besiktas/agacli-yol.webp',
          description: 'Beşiktaş taraftarlarının maç günlerinde stadyuma doğru yürüdüğü, taraftar kültürüyle özdeşleşen güzergâh.',
          source: 'https://nek.istanbul.edu.tr/ekos/TEZ/ET004155.pdf' },
        { id: 15, club: 'bjk', name: 'Kartal Heykeli (İskele Meydanı)', district: 'İskele Meydanı, Beşiktaş', x: 53.2, y: 68.3,
          image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Be%C5%9Fikta%C5%9F_Kartal_heykeli_IMG_0633.jpg', photoSource: 'https://commons.wikimedia.org/wiki/File:Be%C5%9Fikta%C5%9F_Kartal_heykeli_IMG_0633.jpg', photographer: 'Ygmr01', photoLicense: 'https://creativecommons.org/licenses/by-sa/4.0/',
          description: 'Bülent Çınar’ın eseri olan çelik kartal heykeli 2023 yılında kulübün 120. yılı dolayısıyla Beşiktaş İskele Meydanı’na yerleştirildi. Köyiçi’ndeki eski Kartal Heykeli ile aynı eser değildir.', source: 'https://bjk.com.tr/tr/haber/87492/kartal-heykelinin-acilis-toreni-yapildi.html' }
    ];

    // 2. HTML'deki elemanları JavaScript'e bağla.
    const map = document.getElementById('istanbul-map');
    const markers = document.getElementById('map-markers');
    const details = document.getElementById('place-details');
    const list = document.getElementById('places-list');
    const filters = document.querySelectorAll('#map .filter-btn');
    if (!map || !markers || !details || !list) return;

    let activeFilter = 'all';
    let selectedId = null;
    const viewport = document.getElementById('map-viewport');
    const zoomIn = document.getElementById('map-zoom-in');
    const zoomOut = document.getElementById('map-zoom-out');
    const zoomReset = document.getElementById('map-zoom-reset');
    const zoomValue = document.getElementById('map-zoom-value');
    let zoom = 1;

    // Harita resmi ve işaretçiler aynı kapsayıcıda büyür.
    // Yüzde konumlar korunur; yakın işaretçiler yeni ölçeğe göre gruplanır.
    function setMapZoom(nextZoom) {
        if (!viewport) return;
        const previous = zoom;
        const oldWidth = map.clientWidth || 1;
        const oldHeight = map.clientHeight || 1;
        const centerX = previous === 1 ? 0.52 : (viewport.scrollLeft + viewport.clientWidth / 2) / oldWidth;
        const centerY = previous === 1 ? 0.70 : (viewport.scrollTop + viewport.clientHeight / 2) / oldHeight;

        zoom = Math.max(1, Math.min(4, nextZoom));
        map.style.width = zoom * 100 + '%';
        viewport.classList.toggle('zoomed', zoom > 1);
        viewport.scrollLeft = zoom === 1 ? 0 : centerX * map.clientWidth - viewport.clientWidth / 2;
        viewport.scrollTop = zoom === 1 ? 0 : centerY * map.clientHeight - viewport.clientHeight / 2;
        if (zoomValue) zoomValue.textContent = zoom * 100 + '%';
        if (zoomIn) zoomIn.disabled = zoom >= 4;
        if (zoomOut) zoomOut.disabled = zoom <= 1;
        if (zoomReset) zoomReset.disabled = zoom === 1;
        displayMarkers();
    }

    if (viewport && zoomIn && zoomOut && zoomReset) {
        zoomIn.addEventListener('click', () => setMapZoom(zoom + 0.5));
        zoomOut.addEventListener('click', () => setMapZoom(zoom - 0.5));
        zoomReset.addEventListener('click', () => setMapZoom(1));
        // Fare ile sürükleme; telefonda tarayıcının doğal kaydırması kullanılır.
        let drag = null;
        viewport.addEventListener('pointerdown', event => {
            if (event.pointerType !== 'mouse' || event.button !== 0 || zoom === 1 || event.target.closest('button')) return;
            drag = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
            viewport.setPointerCapture(event.pointerId);
            viewport.classList.add('dragging');
        });
        viewport.addEventListener('pointermove', event => {
            if (!drag) return;
            viewport.scrollLeft = drag.left - (event.clientX - drag.x);
            viewport.scrollTop = drag.top - (event.clientY - drag.y);
        });
        function stopDrag() {
            drag = null;
            viewport.classList.remove('dragging');
        }
        viewport.addEventListener('pointerup', stopDrag);
        viewport.addEventListener('pointercancel', stopDrag);
        viewport.addEventListener('lostpointercapture', stopDrag);
    }

    // Filtreye uygun mekânları döndürür.
    function visiblePlaces() {
        return places.filter(place => activeFilter === 'all' || place.club === activeFilter);
    }

    function photo(place) {
        if (!place.image) return '<p>Fotoğraf henüz eklenmedi.</p>';
        const url = place.image.startsWith('https://') ? place.image : 'images/' + place.image;
        const credit = place.photoSource ? `<p class="place-photo-credit"><a href="${place.photoSource}" target="_blank" rel="noopener noreferrer">${place.photographer} · Wikimedia Commons</a> · <a href="${place.photoLicense}" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · Ekrana göre kırpılmıştır.</p>` : '';
        return `<img src="${url}" alt="${place.name}" loading="lazy" referrerpolicy="no-referrer">${credit}`;
    }

    function resetDetails() {
        details.innerHTML = '<h3>İstanbul’u keşfet</h3><p>Bir işaretçi veya aşağıdaki mekân kartlarından birini seç.</p><p>Harita şematiktir. Yakın mekânlar tek işaretçide gruplanabilir.</p>';
    }

    // 3. İşaretçiye veya karta tıklandığında bilgi panelini güncelle.
    function showPlaceDetails(place, scroll) {
        selectedId = place.id;
        details.innerHTML = `
            ${photo(place)}
            <p class="eyebrow">${clubs[place.club]} · ${place.district}</p>
            <h3>${place.name}</h3>
            <p>${place.description}</p>
            <a class="text-link" href="${place.source}" target="_blank" rel="noopener noreferrer">İçerik kaynağı ↗</a>
        `;
        updateSelection();
        if (scroll) details.scrollIntoView({ block: 'nearest' });
    }

    function updateSelection() {
        list.querySelectorAll('button[data-id]').forEach(button => {
            button.setAttribute('aria-pressed', Number(button.dataset.id) === selectedId);
        });
        markers.querySelectorAll('button').forEach(button => {
            const selected = button.dataset.ids.split(',').map(Number).includes(selectedId);
            button.setAttribute('aria-pressed', selected);
            button.style.outline = selected ? '3px solid #e1bd79' : '';
        });
    }

    // 4. Yakın noktaları grupla: küçük ekranda üst üste binmesinler.
    // Yüzde koordinatlarını piksele çevirip iki noktanın uzaklığını hesaplıyoruz.
    function groupPlaces(items) {
        const groups = [];
        items.forEach(place => {
            const near = groups.find(group => {
                const dx = (group.x - place.x) * map.clientWidth / 100;
                const dy = (group.y - place.y) * map.clientHeight / 100;
                return Math.hypot(dx, dy) < 38;
            });
            if (near) near.items.push(place);
            else groups.push({ x: place.x, y: place.y, items: [place] });
        });
        return groups;
    }

    function showGroup(group) {
        if (group.items.length === 1) {
            showPlaceDetails(group.items[0], false);
            return;
        }
        selectedId = null;
        details.innerHTML = `<h3>Bu bölgede ${group.items.length} mekân var</h3><p>Keşfetmek istediğin mekânı seç.</p>`;
        group.items.forEach(place => {
            const row = document.createElement('p');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'btn secondary-btn';
            button.textContent = place.name;
            button.addEventListener('click', () => showPlaceDetails(place, false));
            row.appendChild(button);
            details.appendChild(row);
        });
        updateSelection();
    }

    function displayMarkers() {
        markers.innerHTML = '';
        const groups = groupPlaces(visiblePlaces());
        groups.forEach(group => {
            const button = document.createElement('button');
            const sameClub = group.items.every(place => place.club === group.items[0].club);
            button.type = 'button';
            button.className = 'map-marker' + (sameClub ? ' ' + group.items[0].club : '');
            button.style.left = group.x + '%';
            button.style.top = group.y + '%';
            button.textContent = group.items.length > 1 ? group.items.length : group.items[0].club.toUpperCase();
            button.dataset.ids = group.items.map(place => place.id).join(',');
            button.title = group.items.map(place => place.name).join(' / ');
            button.setAttribute('aria-label', button.title);
            button.addEventListener('click', () => showGroup(group));
            markers.appendChild(button);
        });
        updateSelection();
    }

    // 5. Haritanın altındaki mekân kartlarını oluştur.
    function displayPlaces() {
        list.innerHTML = '';
        visiblePlaces().forEach(place => {
            const card = document.createElement('article');
            card.className = 'place-card ' + place.club;
            card.innerHTML = `
                ${photo(place)}
                <p class="eyebrow">${clubs[place.club]}</p>
                <h3>${place.name}</h3>
                <p>${place.district}</p>
                <button type="button" class="btn secondary-btn" data-id="${place.id}" aria-pressed="false">Mekânı keşfet</button>
            `;
            card.querySelector('button').addEventListener('click', () => showPlaceDetails(place, true));
            list.appendChild(card);
        });
        displayMarkers();
    }

    // 6. Filtre butonlarını çalıştır.
    filters.forEach(button => {
        button.addEventListener('click', () => {
            activeFilter = button.dataset.filter;
            selectedId = null;
            filters.forEach(filter => {
                const active = filter === button;
                filter.classList.toggle('active', active);
                filter.setAttribute('aria-pressed', active);
            });
            resetDetails();
            displayPlaces();
        });
    });

    // Ekran boyutu değişirse sadece işaretçileri yeniden hesapla.
    window.addEventListener('resize', displayMarkers);
    resetDetails();
    displayPlaces();
    if (viewport) setMapZoom(1);
}

// HTML'de script etiketi defer ile çağrıldığı için DOM hazırdır.
initUnitedMap();
const requestedMapClub = new URLSearchParams(location.search).get('kulup');
if (['gs', 'fb', 'bjk'].includes(requestedMapClub)) {
    document.querySelector('#map .filter-btn[data-filter="' + requestedMapClub + '"]')?.click();
}

// ============================================================
// UNITED WORDLE - Üç kulüp, üç bağımsız oyun (Vanilla JS)
// ============================================================

// Ortak puan sistemi: sonraki oyunlar da saveScore kullanabilir.
const scoreStorageKey = 'istanbulUnitedScores';
let unitedScores = { gs: 0, fb: 0, bjk: 0 };
try {
    const saved = JSON.parse(localStorage.getItem(scoreStorageKey));
    if (saved) {
        for (const club of Object.keys(unitedScores)) {
            if (Number.isFinite(saved[club]) && saved[club] >= 0) {
                unitedScores[club] = saved[club];
            }
        }
    }
} catch (error) {
    // Tarayıcı depolamaya izin vermezse puanlar oturumda kalır.
}

function updateLeaderboard() {
    const max = Math.max(100, ...Object.values(unitedScores));
    for (const club of Object.keys(unitedScores)) {
        const total = document.getElementById(club + '-total-score');
        const bar = document.getElementById(club + '-bar');
        if (total) total.textContent = unitedScores[club];
        if (bar) {
            bar.max = max;
            bar.value = unitedScores[club];
        }
    }
}

function saveScore(club, points) {
    if (!Object.hasOwn(unitedScores, club) || !Number.isFinite(points) || points < 0) return;
    unitedScores[club] += points;
    storeScores();
}

function storeScores() {
    try {
        localStorage.setItem(scoreStorageKey, JSON.stringify(unitedScores));
    } catch (error) {
        // Depolama engellenirse oyun yine çalışır.
    }
    updateLeaderboard();
}

const resetScoresButton = document.getElementById('reset-scores');
if (resetScoresButton) {
    resetScoresButton.addEventListener('click', () => {
        if (confirm('Tüm kulüp puanları sıfırlansın mı?')) {
            unitedScores = { gs: 0, fb: 0, bjk: 0 };
            storeScores();
        }
    });
}
updateLeaderboard();

// Harfleri önce doğru konumda, sonra kalan harfler arasında ara.
// Böylece aynı harf bir kelimede olduğundan fazla sarı gösterilmez.
function evaluateWordleGuess(guess, answer) {
    const result = Array(5).fill('absent');
    const remaining = answer.split('');
    for (let i = 0; i < 5; i++) {
        if (guess[i] === answer[i]) {
            result[i] = 'correct';
            remaining[i] = null;
        }
    }
    for (let i = 0; i < 5; i++) {
        if (result[i] === 'correct') continue;
        const index = remaining.indexOf(guess[i]);
        if (index !== -1) {
            result[i] = 'present';
            remaining[index] = null;
        }
    }
    return result;
}

function initUnitedWordle() {
    const section = document.getElementById('wordle');
    if (!section) return;

    // Kullanıcının verdiği 30 kelime, orijinal sırasıyla 10'ar tane.
    const words = {
        bjk: ['siyah', 'beyaz', 'çarşı', 'pençe', 'kanat', 'şahin', 'doğan', 'boğaz', 'vapur', 'gurur'],
        fb: ['fener', 'bahçe', 'deniz', 'güneş', 'limon', 'lamba', 'safir', 'kafes', 'liman', 'dalga'],
        gs: ['aslan', 'saray', 'kızıl', 'altın', 'yakut', 'kiraz', 'hakan', 'şanlı', 'cesur', 'zafer']
    };
    const titles = { gs: 'GS Wordle', fb: 'FB Wordle', bjk: 'BJK Wordle' };
    const statusLabels = { correct: 'doğru konum', present: 'yanlış konum', absent: 'kelimede yok' };
    const priority = { absent: 1, present: 2, correct: 3 };

    const board = document.getElementById('wordle-board');
    const keyboard = document.getElementById('wordle-keyboard');
    const form = document.getElementById('wordle-form');
    const input = document.getElementById('wordle-input');
    const message = document.getElementById('wordle-message');
    const title = document.getElementById('wordle-title');
    const attempts = document.getElementById('wordle-attempts');
    const score = document.getElementById('wordle-score');
    const reset = document.getElementById('wordle-reset');
    const tabs = section.querySelectorAll('button.wordle-tab');
    if (!board || !keyboard || !form || !input || !message || !title || !attempts || !score || !reset) return;
    const submit = form.querySelector('button[type="submit"]');

    let activeClub = 'gs';
    const games = {}; // Her kulübün tahminleri ayrı tutulur.
    const wordleSessionKey = 'istanbulUnitedWordleSession';
    try {
        const stored = JSON.parse(sessionStorage.getItem(wordleSessionKey) || '{}');
        for (const club of Object.keys(words)) {
            const game = stored[club];
            if (game && words[club].map(normalize).includes(game.answer)
                && Array.isArray(game.guesses) && game.guesses.length <= 6
                && typeof game.draft === 'string' && typeof game.finished === 'boolean'
                && Number.isFinite(game.points) && typeof game.message === 'string') {
                games[club] = game;
            }
        }
    } catch (error) {
        // Depolama engellenirse oyun sayfa içinde çalışmaya devam eder.
    }
    let draftSaveTimer;
    function saveWordleSession() {
        clearTimeout(draftSaveTimer);
        try { sessionStorage.setItem(wordleSessionKey, JSON.stringify(games)); }
        catch (error) { /* Oyun depolama olmadan da çalışır. */ }
    }

    // Harf girişinde depolamaya her seferinde yazmak yerine kısa süre bekle.
    function scheduleDraftSave() {
        clearTimeout(draftSaveTimer);
        draftSaveTimer = setTimeout(saveWordleSession, 180);
    }
    window.addEventListener('pagehide', saveWordleSession);

    function normalize(text) {
        return text.normalize('NFC').toLocaleUpperCase('tr-TR');
    }

    function startWordle(club) {
        const previous = games[club]?.answer;
        const pool = words[club].map(normalize).filter(word => word !== previous);
        const answer = pool[Math.floor(Math.random() * pool.length)];
        games[club] = { answer, guesses: [], draft: '', finished: false, points: 0,
            message: 'Beş harfli bir kelime gir.' };
    }

    // 30 kutuyu yalnızca başlangıçta oluştur; oyun boyunca aynı elemanları kullan.
    const cells = [];
    function createWordleBoard() {
        board.innerHTML = '';
        for (let row = 0; row < 6; row++) {
            const line = document.createElement('div');
            line.className = 'wordle-row';
            cells[row] = [];
            for (let col = 0; col < 5; col++) {
                const cell = document.createElement('div');
                cell.className = 'wordle-cell';
                cells[row].push(cell);
                line.appendChild(cell);
            }
            board.appendChild(line);
        }
    }

    function updateWordleCell(row, col, animate = false) {
        const game = games[activeClub];
        const cell = cells[row][col];
        const entry = game.guesses[row];
        const letter = entry ? entry.word[col] : (!game.finished && row === game.guesses.length ? game.draft[col] || '' : '');
        const status = entry ? entry.result[col] : '';
        cell.textContent = letter;
        cell.className = 'wordle-cell' + (status ? ' ' + status : '') + (animate ? ' reveal' : '');
        cell.setAttribute('aria-label', row + 1 + '. tahmin, ' + (entry ? letter + ': ' + statusLabels[status] : col + 1 + '. harf: ' + (letter || 'boş')));
    }

    function updateWordleBoard(animate = false) {
        for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 5; col++) {
                updateWordleCell(row, col, animate && row === games[activeClub].guesses.length - 1);
            }
        }
    }

    // Yazarken yalnızca açık olan tahmin satırındaki beş kutu güncellenir.
    function updateDraftRow() {
        const game = games[activeClub];
        const row = game.guesses.length;
        if (game.finished || row >= 6) return;
        for (let col = 0; col < 5; col++) updateWordleCell(row, col);
    }

    // Türkçe Q klavye: I ve İ farklı harflerdir.
    const keyRows = ['Q W E R T Y U I O P Ğ Ü', 'A S D F G H J K L Ş İ', 'Z X C V B N M Ö Ç'];
    function createKeyboard() {
        keyboard.innerHTML = '';
        keyRows.forEach((row, index) => {
            const line = document.createElement('div');
            line.className = 'keyboard-row';
            const keys = row.split(' ');
            if (index === 2) keys.unshift('↵');
            if (index === 2) keys.push('⌫');
            keys.forEach(letter => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'key';
                button.dataset.key = letter;
                button.textContent = letter;
                if (letter === '↵' || letter === '⌫') {
                    button.classList.add('wide');
                    button.setAttribute('aria-label', letter === '↵' ? 'Tahmin et' : 'Son harfi sil');
                }
                button.addEventListener('click', () => useKey(letter));
                line.appendChild(button);
            });
            keyboard.appendChild(line);
        });
    }

    function updateKeyboard() {
        const game = games[activeClub];
        const colors = {};
        game.guesses.forEach(entry => {
            entry.word.split('').forEach((letter, i) => {
                const status = entry.result[i];
                if (!colors[letter] || priority[status] > priority[colors[letter]]) {
                    colors[letter] = status;
                }
            });
        });
        keyboard.querySelectorAll('button').forEach(button => {
            const letter = button.dataset.key;
            button.classList.remove('correct', 'present', 'absent');
            button.disabled = game.finished;
            if (colors[letter]) button.classList.add(colors[letter]);
            if (letter !== '↵' && letter !== '⌫') {
                button.setAttribute('aria-label', letter + (colors[letter] ? ': ' + statusLabels[colors[letter]] : ''));
            }
        });
    }

    function renderWordle(animate = false) {
        const game = games[activeClub];
        title.textContent = titles[activeClub];
        input.value = game.draft;
        input.disabled = game.finished;
        if (submit) submit.disabled = game.finished;
        attempts.textContent = game.guesses.length;
        score.textContent = game.points;
        message.textContent = game.message;
        updateWordleBoard(animate);
        updateKeyboard();
        saveWordleSession();
    }

    function selectClub(club) {
        if (!Object.hasOwn(words, club)) return;
        activeClub = club;
        if (!games[club]) startWordle(club);
        tabs.forEach(tab => {
            const selected = tab.dataset.club === club;
            tab.classList.toggle('active', selected);
            tab.setAttribute('aria-pressed', selected);
        });
        renderWordle();
    }

    function checkGuess() {
        const game = games[activeClub];
        if (game.finished) return;
        const guess = normalize(input.value.trim());
        // Tam sözlük yok: beş harf kontrolü yapılır (Q, W, X dahil).
        if (!/^[A-ZÇĞİÖŞÜ]{5}$/.test(guess)) {
            game.message = 'Lütfen tam 5 harf gir; rakam veya boşluk kullanma.';
            message.textContent = game.message;
            return;
        }
        if (game.guesses.some(entry => entry.word === guess)) {
            game.message = 'Bu kelimeyi zaten denedin.';
            message.textContent = game.message;
            return;
        }
        const result = evaluateWordleGuess(guess, game.answer);
        game.guesses.push({ word: guess, result });
        game.draft = '';
        if (guess === game.answer) {
            game.finished = true;
            game.points = 110 - game.guesses.length * 10;
            game.message = `Tebrikler! ${game.points} puan kazandın.`;
            saveScore(activeClub, game.points); // Her turda yalnızca bir kez.
        } else if (game.guesses.length === 6) {
            game.finished = true;
            game.message = 'Tahmin hakkın bitti. Doğru kelime: ' + game.answer;
        } else {
            game.message = `Kalan tahmin hakkı: ${6 - game.guesses.length}`;
        }
        renderWordle(true);
    }

    function useKey(letter) {
        const game = games[activeClub];
        if (game.finished) return;
        if (letter === '↵') {
            checkGuess();
            return;
        }
        if (letter === '⌫') game.draft = game.draft.slice(0, -1);
        else if (game.draft.length < 5) game.draft += letter;
        input.value = game.draft;
        updateDraftRow();
        scheduleDraftSave();
    }

    input.addEventListener('input', () => {
        const game = games[activeClub];
        game.draft = normalize(input.value).slice(0, 5);
        input.value = game.draft;
        updateDraftRow();
        scheduleDraftSave();
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        checkGuess();
    });
    tabs.forEach(tab => tab.addEventListener('click', () => selectClub(tab.dataset.club)));
    document.querySelectorAll('.game-link[data-club]').forEach(link => {
        link.addEventListener('click', () => selectClub(link.dataset.club));
    });
    reset.addEventListener('click', () => {
        startWordle(activeClub);
        renderWordle();
    });

    createWordleBoard();
    createKeyboard();
    selectClub(Object.hasOwn(words, section.dataset.club) ? section.dataset.club : 'gs');
}

initUnitedWordle();

// ============================================================
// KÖR 11 - 4-3-3 kadro kurma oyunu
// ============================================================

function initBlindXI() {
    const section = document.getElementById('blind-xi');
    if (!section) return;
    const byId = id => document.getElementById(id);
    const slots = [...section.querySelectorAll('.position[data-position]')];
    const rollButton = byId('roll-dice');
    const resetButton = byId('reset-squad');
    const dice = byId('dice');
    const card = byId('player-card');
    const image = byId('player-image');
    const message = byId('blind-message');
    const result = byId('squad-result');
    if (slots.length !== 11 || !rollButton || !resetButton || !dice || !card || !image || !message || !result) return;

    const clubNames = { gs: 'Galatasaray', fb: 'Fenerbahçe', bjk: 'Beşiktaş' };
    const positionNames = {
        GK: 'Kaleci', LB: 'Sol bek', CB: 'Stoper', RB: 'Sağ bek',
        CM: 'Merkez orta saha', CDM: 'Defansif orta saha',
        LW: 'Sol kanat', ST: 'Santrfor', RW: 'Sağ kanat'
    };
    const lines = {
        GK: 'kaleci', LB: 'defans', CB: 'defans', RB: 'defans',
        CM: 'orta saha', CDM: 'orta saha', LW: 'hücum', ST: 'hücum', RW: 'hücum'
    };

    // Aralık 2026'da kontrol edilen 2026-27 kadrolarından seçki.
    // Kaynaklar: https://www.galatasaray.org/pl/futbol-takim-kadrosu/9
    // https://www.gonca.com/gerekli-bilgiler/galatasaray-a-takim-kadrosu-aralik-2026
    // https://dganaliz.com/takim/fenerbahce/kadro
    // https://www.raznovid.com/takim/fenerbahce/
    // https://bjk.com.tr/tr/takim/1/takim.html
    // https://dganaliz.com/takim/besiktas/kadro
    // Mevkiler oyun için sadeleştirilmiştir; tüm alternatif mevkiler veya canlı kadro değildir.
    // Her satır: [oyuncu adı, kulüp, kabul edilen doğal mevkiler].
    const players = [
        ['Uğurcan Çakır', 'gs', ['GK']],
        ['Günay Güvenç', 'gs', ['GK']],
        ['Eren Elmalı', 'gs', ['LB']],
        ['Ismail Jakobs', 'gs', ['LB']],
        ['Davinson Sánchez', 'gs', ['CB']],
        ['Abdülkerim Bardakcı', 'gs', ['CB']],
        ['Wilfried Singo', 'gs', ['RB', 'CB']],
        ['Roland Sallai', 'gs', ['RB', 'RW']],
        ['Kaan Ayhan', 'gs', ['CB', 'RB', 'CDM']],
        ['Lucas Torreira', 'gs', ['CDM', 'CM']],
        ['Mario Lemina', 'gs', ['CDM', 'CM']],
        ['Gabriel Sara', 'gs', ['CM']],
        ['İlkay Gündoğan', 'gs', ['CM']],
        ['Rafael Leão', 'gs', ['LW']],
        ['Barış Alper Yılmaz', 'gs', ['LW', 'RW']],
        ['Leroy Sané', 'gs', ['RW', 'LW']],
        ['Yunus Akgün', 'gs', ['RW']],
        ['Victor Osimhen', 'gs', ['ST']],
        ['Deniz Gül', 'gs', ['ST']],

        ['Ederson', 'fb', ['GK']],
        ['Mert Günok', 'fb', ['GK']],
        ['Archie Brown', 'fb', ['LB']],
        ['Levent Mercan', 'fb', ['LB']],
        ['Milan Škriniar', 'fb', ['CB']],
        ['Nathan Aké', 'fb', ['CB', 'LB']],
        ['Kojo Peprah Oppong', 'fb', ['CB']],
        ['Mert Müldür', 'fb', ['RB', 'CB']],
        ['Nélson Semedo', 'fb', ['RB']],
        ['İsmail Yüksek', 'fb', ['CDM', 'CM']],
        ['Mattéo Guendouzi', 'fb', ['CM', 'CDM']],
        ["N'Golo Kanté", 'fb', ['CDM', 'CM']],
        ['Marco Asensio', 'fb', ['RW', 'CM']],
        ['Kerem Aktürkoğlu', 'fb', ['LW']],
        ['Oğuz Aydın', 'fb', ['RW', 'LW']],
        ['İrfan Can Kahveci', 'fb', ['RW', 'CM']],
        ['Mason Greenwood', 'fb', ['RW', 'ST']],
        ['Romelu Lukaku', 'fb', ['ST']],
        ['Vedat Muriqi', 'fb', ['ST']],

        ['Alexander Nübel', 'bjk', ['GK']],
        ['Doğan Alemdar', 'bjk', ['GK']],
        ['Rıdvan Yılmaz', 'bjk', ['LB']],
        ['Kassoum Ouattara', 'bjk', ['LB']],
        ['Emmanuel Agbadou', 'bjk', ['CB']],
        ['Tiago Djaló', 'bjk', ['CB']],
        ['Emirhan Topçu', 'bjk', ['CB', 'LB']],
        ['Amir Murillo', 'bjk', ['RB']],
        ['Taylan Bulut', 'bjk', ['RB']],
        ['Wilfred Ndidi', 'bjk', ['CDM', 'CM']],
        ['Salih Özcan', 'bjk', ['CDM', 'CM']],
        ['Orkun Kökçü', 'bjk', ['CM']],
        ['Fabio Miretti', 'bjk', ['CM']],
        ['Leandro Trossard', 'bjk', ['LW', 'ST']],
        ['Ernest Poku', 'bjk', ['RW', 'LW']],
        ['Václav Černý', 'bjk', ['RW']],
        ['Milot Rashica', 'bjk', ['RW', 'LW']],
        ['Dušan Vlahović', 'bjk', ['ST']],
        ['Semih Kılıçsoy', 'bjk', ['ST', 'LW']]
    ];

    // Oyun durumu: kalan oyuncular, eldeki oyuncu ve doldurulan mevkiler.
    let remaining = [];
    let currentPlayer = null;
    let squad = {};
    let total = 0;
    let rolling = false;
    let timer;
    const originalSlots = slots.map(slot => slot.innerHTML);
    const originalLabels = slots.map(slot => slot.getAttribute('aria-label') || slot.dataset.position);

    function basePosition(position) {
        return position.replace(/[12]$/, ''); // CB1/CB2 → CB, CM1/CM2 → CM
    }

    function randomIndex(array) {
        return Math.floor(Math.random() * array.length);
    }

    function createDeck() {
        // Her turda 4-3-3 için uygun 11 farklı oyuncu seçilir.
        // Zar bunları karışık sırayla açar; kullanıcı sırayı bilmez.
        // Böylece şans eseri hiç kaleci gelmemesi gibi sorunlar önlenir.
        const deck = [];
        const required = ['GK', 'LB', 'CB', 'CB', 'RB', 'CDM', 'CM', 'CM', 'LW', 'ST', 'RW'];
        // Çok mevkili oyuncuların bir sonraki pozisyonu kapatmaması için
        // aday havuzu daralırsa yeni bir deste oluştur.
        for (const position of required) {
            const candidates = players.filter(player =>
                player[2].includes(position) && !deck.includes(player));
            if (!candidates.length) return createDeck();
            deck.push(candidates[randomIndex(candidates)]);
        }
        return deck;
    }

    function positionScore(player, position) {
        const target = basePosition(position);
        if (player[2].includes(target)) return 10;
        if (player[2].some(role => lines[role] === lines[target])) return 5;
        return 0;
    }

    function updateStats() {
        const entries = Object.values(squad);
        byId('selected-count').textContent = entries.length;
        byId('squad-score').textContent = total;
        for (const club of Object.keys(clubNames)) {
            byId(club + '-count').textContent = entries.filter(entry => entry.player[1] === club).length;
        }
        rollButton.disabled = rolling || currentPlayer !== null || entries.length === 11;
        slots.forEach(slot => {
            const filled = Boolean(squad[slot.dataset.position]);
            slot.disabled = filled || !currentPlayer || rolling;
            slot.classList.toggle('available', !slot.disabled);
        });
    }

    function showPlayer() {
        card.classList.remove('gs', 'fb', 'bjk');
        if (currentPlayer) {
            const [name, club, roles] = currentPlayer;
            card.classList.add(club);
            byId('player-name').textContent = name;
            byId('player-club').textContent = clubNames[club];
            byId('player-position').textContent = roles.map(role => positionNames[role]).join(' / ');
            // Oyuncu fotoğrafı yerine mevcut kulüp logosu kullanılıyor.
            image.src = 'images/logos/' + club + '.png';
            image.alt = clubNames[club] + ' logosu';
            image.hidden = false;
        } else {
            byId('player-name').textContent = '?';
            byId('player-club').textContent = 'Sıradaki futbolcun kim?';
            byId('player-position').textContent = '';
            image.hidden = true;
            image.removeAttribute('src');
        }
    }

    function rollDice() {
        if (rolling || currentPlayer || !remaining.length) return;
        rolling = true;
        updateStats();
        dice.classList.add('rolling');
        message.textContent = 'Zar dönüyor…';
        timer = setTimeout(() => {
            // Bir oyuncu desteden çıkarılır; aynı isim bir daha gelemez.
            currentPlayer = remaining.splice(randomIndex(remaining), 1)[0];
            dice.textContent = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][randomIndex([1,2,3,4,5,6])];
            dice.classList.remove('rolling');
            rolling = false;
            showPlayer();
            message.textContent = 'Sahada boş bir mevki seç. Seçimin kilitlenecek.';
            updateStats();
            slots.find(slot => !slot.disabled)?.focus({ preventScroll: true });
        }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450);
    }

    function finishSquad() {
        byId('final-squad-score').textContent = total + ' / 110';
        result.hidden = false;
        message.textContent = '11 oyuncu tamamlandı. Kadro puanın: ' + total + '/110.';
        // Her oyuncunun kazandırdığı puan, kendi kulübüne yazılır.
        // Sadece kadro tamamlandığında ve yalnızca bir kez.
        const clubPoints = { gs: 0, fb: 0, bjk: 0 };
        Object.values(squad).forEach(entry => clubPoints[entry.player[1]] += entry.points);
        for (const club of Object.keys(clubPoints)) saveScore(club, clubPoints[club]);
        resetButton.focus({ preventScroll: true });
    }

    function placePlayer(slot) {
        const position = slot.dataset.position;
        if (!currentPlayer || rolling || squad[position]) return;
        const player = currentPlayer;
        const [name, club] = player;
        const points = positionScore(player, position);
        squad[position] = { player, points };
        total += points;
        slot.classList.add('filled', club);
        const label = slot.querySelector('.position-label').textContent;
        const logo = document.createElement('img');
        logo.src = 'images/logos/' + club + '.png';
        logo.alt = '';
        const nameTag = document.createElement('span');
        nameTag.className = 'player-name';
        nameTag.textContent = name;
        const roleTag = document.createElement('span');
        roleTag.className = 'position-label';
        roleTag.textContent = label + ' · +' + points;
        slot.replaceChildren(logo, nameTag, roleTag);
        slot.setAttribute('aria-label', label + ': ' + name + ', ' + points + ' puan');
        currentPlayer = null;
        showPlayer();
        updateStats();
        if (Object.keys(squad).length === 11) finishSquad();
        else {
            message.textContent = name + ' yerleştirildi. +' + points + ' puan. Tekrar zar at.';
            rollButton.focus({ preventScroll: true });
        }
    }

    function resetSquad() {
        clearTimeout(timer);
        remaining = createDeck();
        currentPlayer = null;
        squad = {};
        total = 0;
        rolling = false;
        dice.textContent = '⚄';
        dice.classList.remove('rolling');
        slots.forEach((slot, index) => {
            slot.innerHTML = originalSlots[index];
            slot.setAttribute('aria-label', originalLabels[index]);
            slot.classList.remove('filled', 'gs', 'fb', 'bjk');
        });
        result.hidden = true;
        byId('final-squad-score').textContent = '0';
        message.textContent = 'Başlamak için zar at.';
        showPlayer();
        updateStats();
    }

    // Mevcut HTML değiştirilmeden ek oyun kuralları gösteriliyor.
    const note = document.createElement('p');
    note.className = 'leaderboard-note';
    note.textContent = '2026–27 kadrolarından seçki (Aralık 2026; canlı güncellenmez). Doğal mevki: 10, aynı hat: 5, diğer: 0 puan. Maksimum 110. Zar görseldir; dengeli oyuncu havuzundan rastgele futbolcu açılır.';
    section.querySelector('.section-heading')?.appendChild(note);
    const rosterSources = document.createElement('p');
    rosterSources.className = 'leaderboard-note';
    rosterSources.innerHTML = 'Kadro kaynakları: <a class="text-link" href="https://www.galatasaray.org/pl/futbol-takim-kadrosu/9" target="_blank" rel="noopener noreferrer">GS</a> · <a class="text-link" href="https://www.sporx.com/fenerbahce-mac-kadrosu" target="_blank" rel="noopener noreferrer">FB</a> · <a class="text-link" href="https://beinsports.com.tr/takim/besiktas/kadro" target="_blank" rel="noopener noreferrer">BJK</a>';
    note.after(rosterSources);
    rollButton.addEventListener('click', rollDice);
    resetButton.addEventListener('click', resetSquad);
    slots.forEach(slot => slot.addEventListener('click', () => placePlayer(slot)));
    resetSquad();
}

initBlindXI();

// ============================================================
// UNITED QUIZ - 40 soruluk havuz, her turda 15 soru
// ============================================================
function initUnitedQuiz() {
    const section = document.getElementById('quiz');
    if (!section) return;
    const el = id => document.getElementById(id);
    const start = el('quiz-start');
    const content = el('quiz-content');
    const result = el('quiz-result');
    const clubSelect = el('quiz-club');
    const optionsBox = el('quiz-options');
    const feedback = el('quiz-feedback');
    const next = el('next-question');
    const progress = el('quiz-progress');
    const title = el('quiz-question');
    const clubNames = { gs: 'Galatasaray', fb: 'Fenerbahçe', bjk: 'Beşiktaş' };

    // Kaynaklar: tarihsel bilgileri sabit tutmak için güncel kadro sorusu yok.
    const sources = {
        gs: 'https://www.galatasaray.org/s/galatasaray-nasil-kuruldu/13',
        gsYears: 'https://www.galatasaray.org/s/ilk-yillar/16',
        gsColors: 'https://www.galatasaray.org/haber/kulup-haberleri/100-yildir-sari-kirmiziyiz/736',
        gsStadium: 'https://www.galatasaray.org/s/ali-sami-yen-stadi/21',
        gsEurope: 'https://www.galatasaray.org/s/avrupa-kupalarinda-galatasaray/26',
        gsSuper: 'https://www.uefa.com/uefasupercup/history/',
        fb: 'https://www.aa.com.tr/tr/futbol/fenerbahce-spor-kulubu-117-yasinda/3208788',
        fbEarly: 'https://fener.org/index.php/kulup/tarihce/',
        fbCup: 'https://fenerbahce-dortmund.de/kuluep/tarihce/kilometre-taslari/1907-1959/',
        fbEurope: 'https://www.uefa.com/uefachampionsleague/news/01cb-0e6f27fae704-18b9845f6871-1000--no-margin-for-error-in-istanbul/',
        fbZico: 'https://www.uefa.com/uefachampionsleague/news/01cc-0e6f30a68a6f-fabda1ed1e98-1000--fenerbahce-do-not-fear-chelsea/',
        bjk: 'https://bjk.com.tr/tr/cms/hakkinda/1/',
        bjkEagle: 'https://www.bjk.com.tr/tr/cms/tarihce/2/75/',
        bjkOld: 'https://bjk.com.tr/tr/cms/tarihce/2/58/',
        bjkNew: 'https://www.bjk.com.tr/tr/cms/tesisler/6/106/',
        bjkFirst: 'https://bjk.com.tr/tr/cms/tarihce/2/83/',
        league: 'https://www.tff.org/Default.aspx?pageId=545',
        tff: 'https://www.tff.org/default.aspx?ftxtID=1738&pageID=286',
        tffFirst: 'https://www.tff.org/Default.aspx?ftxtID=29745&pageID=201',
        cityFootball: 'https://www.uefa.com/uefaeuropaleague/news/01d7-0e711c3aaef3-62b222190006-1000--football-in-istanbul/'
    };

    // Her satır: kategori, soru, doğru cevap, 3 yanlış cevap, kaynak anahtarı.
    // Doğru cevap burada ilk sırada; ekranda seçenekler karıştırılır.
    const questions = [
        // GALATASARAY - 10 soru
        ['gs', 'Galatasaray hangi yıl kuruldu?', '1905', '1903', '1907', '1911', 'gs'],
        ['gs', 'Galatasaray’ın kurucu başkanı kimdir?', 'Ali Sami Yen', 'Süleyman Seba', 'Ziya Songülen', 'Lütfi Kırdar', 'gs'],
        ['gs', 'Galatasaray hangi eğitim kurumunda doğdu?', 'Galatasaray Lisesi', 'Saint Joseph Lisesi', 'Kabataş Erkek Lisesi', 'İstanbul Erkek Lisesi', 'gs'],
        ['gs', 'Galatasaray’ın ilk kulüp renkleri hangileriydi?', 'Kırmızı-beyaz', 'Sarı-kırmızı', 'Sarı-lacivert', 'Siyah-beyaz', 'gsYears'],
        ['gs', 'Sarı-kırmızı forma ilk kez hangi yıl giyildi?', '1908', '1905', '1912', '1923', 'gsColors'],
        ['gs', 'Galatasaray 2000 UEFA Kupası finalinde kimi yendi?', 'Arsenal', 'Chelsea', 'Liverpool', 'Barcelona', 'gsEurope'],
        ['gs', '2000 UEFA Süper Kupa finalinde Galatasaray’ın rakibi kimdi?', 'Real Madrid', 'Bayern Münih', 'Milan', 'Manchester United', 'gsSuper'],
        ['gs', 'Galatasaray’ın eski Ali Sami Yen Stadı hangi semtteydi?', 'Mecidiyeköy', 'Kadıköy', 'Dolmabahçe', 'Üsküdar', 'gsStadium'],
        ['gs', 'Eski Ali Sami Yen Stadı son resmî maçına hangi yıl ev sahipliği yaptı?', '2011', '2005', '2008', '2016', 'gsStadium'],
        ['gs', 'Eski Ali Sami Yen Stadı’nın ardından takım hangi bölgedeki komplekse taşındı?', 'Seyrantepe', 'Kuşdili', 'Akaretler', 'Bostancı', 'gsStadium'],

        // FENERBAHÇE - 10 soru
        ['fb', 'Fenerbahçe hangi yıl kuruldu?', '1907', '1903', '1905', '1912', 'fb'],
        ['fb', 'Fenerbahçe’nin ilk başkanı kimdir?', 'Ziya Songülen', 'Ali Sami Yen', 'Hakkı Yeten', 'Faruk Süren', 'fb'],
        ['fb', 'Fenerbahçe’nin kuruluşunda seçilen renkler hangileriydi?', 'Sarı-beyaz', 'Sarı-lacivert', 'Kırmızı-beyaz', 'Siyah-sarı', 'fb'],
        ['fb', 'Fenerbahçe hangi yıl sarı-lacivert renklerine geçti?', '1909', '1903', '1918', '1923', 'fb'],
        ['fb', 'Fenerbahçe’nin kuruluş toplantısı İstanbul’un hangi semtinde yapıldı?', 'Moda', 'Florya', 'Akaretler', 'Kuruçeşme', 'fbEarly'],
        ['fb', 'General Harington Kupası Fenerbahçe tarihinde hangi yıla aittir?', '1923', '1910', '1938', '1959', 'fbCup'],
        ['fb', 'Fenerbahçe’nin 2007-08 Şampiyonlar Ligi çeyrek final rakibi kimdi?', 'Chelsea', 'Arsenal', 'Inter', 'Real Madrid', 'fbEurope'],
        ['fb', 'Fenerbahçe 2007-08 sezonunda çeyrek finale yükselirken hangi İspanyol takımını eledi?', 'Sevilla', 'Barcelona', 'Valencia', 'Atlético Madrid', 'fbEurope'],
        ['fb', 'Fenerbahçe’nin 2007-08 Şampiyonlar Ligi çeyrek finalindeki teknik direktörü kimdi?', 'Zico', 'Fatih Terim', 'Şenol Güneş', 'Mircea Lucescu', 'fbZico'],
        ['fb', 'Fenerbahçe’nin ilk rozetini çizen futbolcu kimdir?', 'Hikmet Topuz', 'Lefter Küçükandonyadis', 'Zeki Rıza Sporel', 'Can Bartu', 'fb'],

        // BEŞİKTAŞ - 10 soru
        ['bjk', 'Beşiktaş hangi yıl kuruldu?', '1903', '1905', '1907', '1910', 'bjk'],
        ['bjk', 'Beşiktaş’ın kuruluş ismi hangisidir?', 'Beşiktaş Bereket Jimnastik Kulübü', 'Beşiktaş Futbol Birliği', 'Dolmabahçe Spor Kulübü', 'İstanbul Jimnastik Birliği', 'bjk'],
        ['bjk', 'Beşiktaş’ın kulüp renkleri hangileridir?', 'Siyah-beyaz', 'Sarı-kırmızı', 'Sarı-lacivert', 'Bordo-mavi', 'bjk'],
        ['bjk', 'Kara Kartallar lakabının doğuşu kulüp tarihçesinde hangi yılla ilişkilendirilir?', '1941', '1903', '1923', '1967', 'bjkEagle'],
        ['bjk', 'İnönü Stadyumu’nun ilk futbol karşılaşması hangi yıl oynandı?', '1947', '1923', '1959', '1966', 'bjkOld'],
        ['bjk', 'İnönü Stadyumu’ndaki ilk maçta Beşiktaş’ın rakibi kimdi?', 'AIK', 'Arsenal', 'Porto', 'Fenerbahçe', 'bjkOld'],
        ['bjk', 'İnönü Stadyumu’ndaki ilk golü kim attı?', 'Süleyman Seba', 'Metin Oktay', 'Can Bartu', 'Rıza Çalımbay', 'bjkOld'],
        ['bjk', 'Beşiktaş’ın yeni stadyumundaki ilk karşılaşması hangi takımla oynandı?', 'Bursaspor', 'Galatasaray', 'Trabzonspor', 'Fenerbahçe', 'bjkNew'],
        ['bjk', 'Beşiktaş yeni stadyumunda ilk maçını hangi yıl oynadı?', '2016', '2011', '2013', '2019', 'bjkNew'],
        ['bjk', 'Kulüp tarihçesine göre Beşiktaş ilk spor tesisi ve lokalini hangi semtte kurdu?', 'Akaretler', 'Moda', 'Seyrantepe', 'Florya', 'bjkFirst'],

        // ORTAK İSTANBUL FUTBOL TARİHİ - 10 soru
        ['all', 'Üç büyükler arasında kuruluş yılı en eski olan kulüp hangisidir?', 'Beşiktaş', 'Galatasaray', 'Fenerbahçe', 'Üçü aynı yıl kuruldu', 'bjk'],
        ['all', 'Üç büyüklerden hangisi 2000 yılında UEFA Kupası’nı kazandı?', 'Galatasaray', 'Fenerbahçe', 'Beşiktaş', 'İstanbulspor', 'gsEurope'],
        ['all', 'İstanbul’un üç büyük futbol kulübü hangileridir?', 'Galatasaray, Fenerbahçe, Beşiktaş', 'Galatasaray, Kasımpaşa, Başakşehir', 'Beşiktaş, Bursaspor, Trabzonspor', 'Fenerbahçe, Göztepe, Altay', 'cityFootball'],
        ['all', 'Kadıköy’de iç saha maçlarını oynayan üç büyük kulüpten hangisidir?', 'Fenerbahçe', 'Galatasaray', 'Beşiktaş', 'Hiçbiri', 'cityFootball'],
        ['all', 'Bugünkü Süper Lig’in temelini oluşturan Millî Lig hangi yıl başladı?', '1959', '1923', '1947', '1967', 'league'],
        ['all', '1959’da düzenlenen ilk Millî Lig’in şampiyonu hangi kulüptü?', 'Fenerbahçe', 'Beşiktaş', 'Galatasaray', 'İstanbulspor', 'league'],
        ['all', 'Millî Lig’in 1959’daki ilk karşılaşması hangi iki takım arasındaydı?', 'İzmirspor - Beykoz', 'Galatasaray - Fenerbahçe', 'Beşiktaş - Galatasaray', 'Fenerbahçe - Altay', 'tffFirst'],
        ['all', 'Türkiye Futbol Federasyonu hangi yıl kuruldu?', '1923', '1907', '1938', '1959', 'tff'],
        ['all', 'Türkiye A Millî Takımı ilk millî maçını hangi ülkeye karşı oynadı?', 'Romanya', 'Almanya', 'İtalya', 'İngiltere', 'tff'],
        ['all', 'Türkiye A Millî Takımı ilk millî maçını hangi şehirde oynadı?', 'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'tff']
    ];

    let round = [];
    let index = 0;
    let correct = 0;
    let score = 0;
    let selectedClub = 'gs';
    let answered = false;
    let finished = false;
    const pointsPerAnswer = 10;

    // Fisher-Yates: bir dizinin kopyasını rastgele sıraya koyar.
    function shuffle(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    // Her kulüpten eşit sayıda soru seçilir; kulüp seçimi yalnızca puan içindir.
    function startQuiz() {
        selectedClub = clubSelect.value;
        if (!clubNames[selectedClub]) return;
        round = [];
        ['gs', 'fb', 'bjk', 'all'].forEach(category => {
            const pool = questions.filter(q => q[0] === category);
            round.push(...shuffle(pool).slice(0, category === 'all' ? 3 : 4));
        });
        round = shuffle(round);
        index = 0;
        correct = 0;
        score = 0;
        finished = false;
        el('question-total').textContent = round.length;
        progress.max = round.length;
        start.hidden = true;
        result.hidden = true;
        content.hidden = false;
        showQuestion();
    }

    function showQuestion() {
        answered = false;
        const question = round[index];
        title.textContent = question[1];
        el('question-number').textContent = index + 1;
        el('quiz-score').textContent = score;
        progress.value = index;
        feedback.textContent = '';
        next.disabled = true;
        next.textContent = index === round.length - 1 ? 'Sonucu Gör' : 'Sonraki Soru';
        optionsBox.replaceChildren();
        const choices = shuffle(question.slice(2, 6));
        choices.forEach((choice, i) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = 'ABCD'[i] + ') ' + choice;
            button.dataset.answer = choice;
            button.addEventListener('click', () => checkAnswer(choice));
            optionsBox.appendChild(button);
        });
        title.setAttribute('tabindex', '-1');
        title.focus({ preventScroll: true });
    }

    function checkAnswer(choice) {
        if (answered || finished) return;
        answered = true;
        const question = round[index];
        const answer = question[2];
        if (choice === answer) {
            correct++;
            score += pointsPerAnswer;
        }
        optionsBox.querySelectorAll('button').forEach(button => {
            button.disabled = true;
            if (button.dataset.answer === answer) {
                button.classList.add('correct');
                button.textContent += ' ✓ Doğru cevap';
            } else if (button.dataset.answer === choice) {
                button.classList.add('wrong');
                button.textContent += ' ✗ Yanlış';
            }
        });
        feedback.textContent = choice === answer ? 'Doğru! +10 puan. ' : 'Yanlış. Doğru cevap: ' + answer + '. ';
        const source = document.createElement('a');
        source.href = sources[question[6]];
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.textContent = 'Kaynak ↗';
        feedback.appendChild(source);
        el('quiz-score').textContent = score;
        progress.value = index + 1;
        next.disabled = false;
        next.focus({ preventScroll: true });
    }

    function finishQuiz() {
        if (finished) return;
        finished = true;
        // Tamamlanmış bir turun puanı yalnızca bir kez kaydedilir.
        saveScore(selectedClub, score);
        el('quiz-correct').textContent = correct + ' / ' + round.length;
        el('quiz-final-score').textContent = score + ' / ' + round.length * pointsPerAnswer;
        result.querySelector('h3').textContent = 'Quiz tamamlandı! · ' + clubNames[selectedClub];
        content.hidden = true;
        result.hidden = false;
        el('quiz-restart').focus({ preventScroll: true });
    }

    function nextQuestion() {
        if (!answered || finished) return;
        if (index === round.length - 1) finishQuiz();
        else {
            index++;
            showQuestion();
        }
    }

    el('start-quiz').addEventListener('click', startQuiz);
    next.addEventListener('click', nextQuestion);
    el('quiz-restart').addEventListener('click', () => {
        result.hidden = true;
        content.hidden = true;
        start.hidden = false;
        clubSelect.focus({ preventScroll: true });
    });

    const note = document.createElement('p');
    note.className = 'leaderboard-note';
    note.textContent = 'Her turda 15 soru, her doğru cevap 10 puan. Seçtiğin kulüp tamamladığın turun puanını kazanır.';
    start.insertBefore(note, start.firstChild);
    progress.setAttribute('aria-label', 'Cevaplanan soru sayısı');
}

initUnitedQuiz();

// ============================================================
// UNITED STORIES - Kaynaklı futbol tarihi ve taraftar anlatıları
// ============================================================
function initUnitedStories() {
    const grid = document.getElementById('stories-grid');
    if (!grid) return;

    const clubNames = { all: 'Tümü', gs: 'Galatasaray', fb: 'Fenerbahçe', bjk: 'Beşiktaş', united: 'Ortak hafıza' };
    // Fotoğraflar temsilidir; anlatılan tarihsel anı gösterdikleri iddia edilmez.
    const stories = [
        { club: 'united', year: 'Ortak futbol kültürü', type: 'Proje anlatısı', title: 'Üç efsane, tek şehir', image: 'logos/istanbul-united.webp', alt: 'İstanbul United amblemi', text: 'Beyoğlu, Kadıköy ve Beşiktaş’ta şekillenen üç farklı futbol geleneği, İstanbul’un spor kimliğinin parçalarıdır. İstanbul United projesi, bu kulüplerin tarihlerini, mekânlarını ve taraftar deneyimlerini eşit biçimde bir araya getirir. Bu bağımsız öğrenci projesi, kulüplerin resmî bir birleşmesini temsil etmez.', source: 'https://www.uefa.com/uefaeuropaleague/news/01d7-0e711c3aaef3-62b222190006-1000--football-in-istanbul/', sourceName: 'UEFA · İstanbul futbol tarihi' },
        { club: 'gs', year: '1905', type: 'Kulüp tarihçesi', title: 'Bir edebiyat dersinde başlayan hikâye', image: 'galatasaray/galatasaray-lisesi.webp', alt: 'Galatasaray Lisesi', text: 'Ali Sami Yen’in kendi anlatımına göre futbol kulübü kurma fikri, Galatasaray Lisesi’nde Mehmet Ata Bey’in dersi sırasında arkadaşlarıyla yaptığı konuşmadan doğdu. Bir okul sınıfındaki fikir, yıllar içinde büyük bir spor kulübüne dönüştü.', source: 'https://www.galatasaray.org/s/galatasaray-nasil-kuruldu/13', sourceName: 'Galatasaray · Kuruluş tarihçesi' },
        { club: 'fb', year: '1923', type: 'Belgelenmiş olay', title: 'Bir kupanın taşıdığı anlam', image: 'fenerbahce/papazin-cayiri.webp', alt: 'Kadıköy futbol tarihine ait temsili görsel', text: 'Fenerbahçe, 29 Haziran 1923’te General Harington Kupası maçını kazandı. Karşılaşma dönemin gazetelerinde de yer aldı ve kulübün futbol tarihindeki önemli kupa başarılarından biri olarak anılır.', source: 'https://fenerbahcetarihi.org/harington-kupasi/', sourceName: 'Fenerbahçe Tarihi · Gazete arşivi' },
        { club: 'bjk', year: '1902–1903', type: 'Kulüp tarihçesi', title: 'Futboldan önce bir konak bahçesi', image: 'besiktas/akaretler.webp', alt: 'Beşiktaş semtinden temsili görüntü', text: 'Beşiktaş’ın resmî tarihçesine göre Serencebey’de bir konak bahçesinde toplanan gençler başlangıçta jimnastik, güreş ve halter gibi sporlarla ilgileniyordu. 1903’te kurulan Bereket Jimnastik Kulübü, bugünkü Beşiktaş’ın temellerini oluşturdu.', source: 'https://bjk.com.tr/tr/cms/tarihce/2/73', sourceName: 'Beşiktaş · Kuruluş tarihçesi' },
        { club: 'gs', year: '1908', type: 'Kulüp tarihçesi', title: 'Sarı kırmızı her zaman var mıydı?', image: 'galatasaray/stadium-01.webp', alt: 'Galatasaray’ın sarı kırmızı tribünleri', text: 'Galatasaray’ın ilk renkleri kırmızı ve beyazdı. Bugünkü sarı kırmızı kimliğine 1908 yılında kavuştu. Kulübün renk tarihçesinde, sarı kırmızı formanın Aralık 1908’de bir İngiliz gemisinin takımı karşısında giyildiği aktarılır.', source: 'https://www.galatasaray.org/haber/kulup-haberleri/100-yildir-sari-kirmiziyiz/736', sourceName: 'Galatasaray · Renklerin tarihi' },
        { club: 'fb', year: '1951–1953', type: 'Belgelenmiş olay', title: 'Lefter’in Avrupa yolculuğu', image: 'fenerbahce/dereagzi.webp', alt: 'Lefter adını taşıyan Dereağzı tesisleri', text: 'Lefter Küçükandonyadis, 1951–52 sezonunda Fiorentina’da, sonraki sezon Nice’te forma giydi. Ardından Fenerbahçe’ye döndü. Bugün adını taşıyan Dereağzı tesisleri bu futbol mirasını yaşatıyor.', source: 'https://www.uefa.com/news-media/news/01f9-0e7b835d5660-9d22a85461ef-1000--fenerbahce-favourite-lefter-passes-away/', sourceName: 'UEFA · Lefter’in kariyeri' },
        { club: 'bjk', year: '1941', type: 'Kulüp anlatısı', title: 'Tribünden yükselen Kara Kartal', image: 'besiktas/stadium-01.webp', alt: 'Beşiktaş tribünlerinden temsili fotoğraf', text: 'Beşiktaş’ın resmî tarihçesinde Kara Kartal lakabı, 19 Ocak 1941’de Şeref Stadı’ndaki bir karşılaşmada taraftar Mehmet Galin’in takımı kartala benzeten tezahüratıyla ilişkilendirilir. Bu, kulübün aktardığı köken anlatısıdır.', source: 'https://bjk.com.tr/tr/cms/tarihce/2/75/', sourceName: 'Beşiktaş · Kara Kartal anlatısı' },
        { club: 'gs', year: '2000', type: 'Belgelenmiş olay', title: 'Avrupa’da aynı yıl iki kupa', image: 'galatasaray/stadium-02.webp', alt: 'RAMS Park tribünlerinden temsili maç atmosferi fotoğrafı', text: 'Galatasaray, 2000 yılında UEFA Kupası’nı kazandı. Aynı yıl UEFA Süper Kupa maçında Real Madrid’i 2-1 mağlup etti. Mário Jardel’in iki golü, kulübün ikinci Avrupa kupasına ulaşmasını sağladı.', source: 'https://www.uefa.com/uefasupercup/news/0250-0c50f17834ea-0281ce4ac370-1000%E2%80%932000-super-cup-jardel-doubles-up-for-galatasaray/', sourceName: 'UEFA · Süper Kupa' },
        { club: 'fb', year: '1959–1960', type: 'Belgelenmiş olay', title: 'Avrupa sahnesinde ilk adımlar', image: 'fenerbahce/history.webp', alt: 'Fenerbahçe futbol tarihinden temsili görsel', text: 'Fenerbahçe, 1959–60 Avrupa Şampiyon Kulüpler Kupası elemelerinde Macaristan’dan Csepel’i eleyerek UEFA’nın İstanbul futbol tarihçesine göre Avrupa’da bir tur geçen ilk İstanbul takımı oldu.', source: 'https://www.uefa.com/uefaeuropaleague/news/01d7-0e711c3aaef3-62b222190006-1000--football-in-istanbul/', sourceName: 'UEFA · İstanbul futbol tarihi' },
        { club: 'bjk', year: '1991–1992', type: 'Belgelenmiş olay', title: 'Bir sezon boyunca yenilmeden', image: 'besiktas/inonu.webp', alt: 'Eski İnönü Stadyumu', text: 'Beşiktaş, 1991–92 lig sezonunu 30 maçta 23 galibiyet ve 7 beraberlikle tamamladı. Tek bir yenilgi almadan şampiyon olması, profesyonel lig tarihindeki ilk namağlup şampiyonluk olarak kayıtlara geçti.', source: 'https://www.bjk.com.tr/tr/haber/66498/besiktasimizin_sampiyonluklari.html', sourceName: 'Beşiktaş · Şampiyonluklar' }
    ];

    // Filtre butonlarını mevcut HTML iskeletine ekle.
    const filters = document.createElement('div');
    filters.className = 'story-filters';
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', 'Hikâyeleri kulübe göre filtrele');
    const count = document.createElement('p');
    count.className = 'story-count';
    count.setAttribute('role', 'status');
    grid.before(filters, count);

    // Tüm kartlar yalnızca bir kere oluşturulur. Filtre sadece görünürlüğü değiştirir.
    stories.forEach(story => {
        const card = document.createElement('article');
        card.className = 'story-card ' + story.club;
        card.dataset.club = story.club;
        card.innerHTML = `
            <img src="images/${story.image}" alt="${story.alt}" loading="lazy">
            <p class="story-meta">${clubNames[story.club]} · ${story.year}</p>
            <h3>${story.title}</h3>
            <p class="story-type">${story.type}</p>
            <details class="story-read"><summary>Hikâyeyi oku</summary>
                <p>${story.text}</p>
                <a class="text-link" href="${story.source}" target="_blank" rel="noopener noreferrer">${story.sourceName} ↗</a>
            </details>
            <small class="story-photo-note">${story.club === 'united' ? 'Proje amblemi.' : 'İlgili mekân veya temsili görsel.'}</small>`;
        const image = card.querySelector('img');
        image.addEventListener('error', () => { image.hidden = true; });
        grid.appendChild(card);
    });

    function filterStories(club) {
        let visible = 0;
        grid.querySelectorAll('.story-card').forEach(card => {
            card.hidden = club !== 'all' && card.dataset.club !== club;
            if (!card.hidden) visible++;
        });
        filters.querySelectorAll('button').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.club === club));
        });
        count.textContent = visible + ' hikâye gösteriliyor.';
    }

    Object.keys(clubNames).forEach(club => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'filter-btn ' + club;
        button.dataset.club = club;
        button.textContent = clubNames[club];
        button.addEventListener('click', () => filterStories(club));
        filters.appendChild(button);
    });
    const requestedClub = new URLSearchParams(location.search).get('kulup');
    filterStories(Object.hasOwn(clubNames, requestedClub) ? requestedClub : 'all');

    // Proje ambleminin açıklamasını güncelle.
    const intro = document.querySelector('#united-story .story-image');
    if (intro) {
        const image = intro.querySelector('img');
        const caption = intro.querySelector('figcaption');
        if (image) image.alt = 'İstanbul United amblemi';
        if (caption) caption.textContent = 'İstanbul United — proje amblemi';
    }
}

// ============================================================
// MOBİL NAVİGASYON
// ============================================================
function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('nav-links');
    if (!toggle || !menu) return;

    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
        toggle.textContent = open ? '×' : '☰';
    }

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (menu.classList.contains('open')) {
                setMenu(false);
                // Menü kapanınca odak seçilen bölümün başlığına taşınır.
                const target = document.getElementById(link.hash.slice(1));
                const heading = target && target.querySelector('h1, h2');
                if (heading) {
                    heading.setAttribute('tabindex', '-1');
                    heading.focus({ preventScroll: true });
                }
            }
        });
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menu.classList.contains('open')) {
            setMenu(false);
            toggle.focus();
        }
    });
    document.addEventListener('click', event => {
        if (menu.classList.contains('open') && !menu.contains(event.target) && !toggle.contains(event.target)) {
            if (menu.contains(document.activeElement)) toggle.focus();
            setMenu(false);
        }
    });
    window.matchMedia('(max-width: 1050px)').addEventListener('change', () => setMenu(false));
    setMenu(false);
}

// ============================================================
// SCROLL ANİMASYONLARI - CSS animasyonu, JS ile tetiklenir
// ============================================================
function initScrollAnimations() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-animated');
                observer.unobserve(entry.target); // Her bölüm bir kez hareket eder.
            }
        });
    }, { threshold: 0.12 });

    // İçerikleri başlangıçta gizlemiyoruz. JS çalışmasa da sayfa okunabilir.
    document.querySelectorAll('.section-heading, .story-layout, .club-detail, .gallery-grid figure, .club-card, .game-card').forEach(element => {
        observer.observe(element);
    });
}

initUnitedStories();
initMobileMenu();
// Sayfa geçişleri normal bağlantılarla yapılır; dekoratif kaydırma animasyonu kapalı.

/* Ana sayfa görseli: bağlantı başarısız olursa yerel fotoğrafı göster. */
const homePhoto = document.getElementById('home-bosphorus');
if (homePhoto) {
    function useLocalPhoto() {
        homePhoto.removeAttribute('srcset');
        homePhoto.src = 'images/istanbul/hero.webp';
        homePhoto.alt = 'İstanbul Boğazı ve Rumeli Hisarı';
        document.getElementById('home-photo-credit').textContent = 'İstanbul Boğazı · Yedek proje görseli; kullanım izni teyit bekliyor.';
    }
    homePhoto.addEventListener('error', useLocalPhoto, { once: true });
    if (homePhoto.complete && !homePhoto.naturalWidth) useLocalPhoto();
}
