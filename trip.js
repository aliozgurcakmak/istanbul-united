// A day in Istanbul: walk through four parts of the city and travel between them.
// The canvas shows the street; every place is also a button in the list under it.

const DISTRICTS = {
    sile: {
        name: 'Işık University, Şile', length: 1500, start: 300,
        hello: 'Nine in the morning, at the gate of the campus. The shuttle to Kadıköy is waiting down the road.',
        spots: [
            { x: 300, name: 'Campus gate', text: 'The day starts and ends here. Come back when you have seen enough of the city.', home: true },
            { x: 1080, name: 'Shuttle to Kadıköy', ride: 'shuttle', to: 'kadikoy', at: 200 }
        ]
    },
    kadikoy: {
        name: 'Kadıköy', length: 5000, start: 200,
        hello: 'The Asian side. The sea is behind you and the stadium is at the other end of the walk.',
        spots: [
            { x: 200, name: 'Shuttle to the campus', ride: 'shuttle', to: 'sile', at: 1080 },
            { x: 560, name: 'Ferry to Beşiktaş', ride: 'ferry', to: 'besiktas', at: 1000 },
            { x: 900, name: 'Kadıköy Shore', photos: ['fenerbahce/photos/kadikoy-shore'], text: 'The view across the bay to Haydarpaşa station.' },
            { x: 1230, name: 'Atatürk Monument', photos: ['fenerbahce/photos/kadikoy-ataturk-monument'], text: 'The monument on the shore, beside the ferry piers.' },
            { x: 1560, name: 'Kadıköy Square', photos: ['fenerbahce/photos/kadikoy-square'], text: 'Ferries, buses and the metro meet here. For many fans the walk to the stadium starts at this square.' },
            { x: 1890, name: 'The Bull', photos: ['fenerbahce/boga-heykeli', 'fenerbahce/photos/kadikoy-2027'], text: '“Meet me at the Bull” is all the address anybody needs in Kadıköy.' },
            { x: 2220, name: 'Painted walls', photos: ['fenerbahce/photos/legends-mural', 'fenerbahce/photos/alemde-fener'], text: 'Murals in club colours. The largest carries the line “Those who create the legend are immortal”.' },
            { x: 2550, name: 'The Boot Telephone', photos: ['fenerbahce/photos/boot-phone-box'], text: 'A street telephone in the shape of a blue and yellow football boot.' },
            { x: 2880, name: 'Yoğurtçu Park', photos: ['fenerbahce/photos/yogurtcu-park', 'fenerbahce/photos/yogurtcu-bench', 'fenerbahce/photos/yogurtcu-bike-path'], text: 'The park between the centre of Kadıköy and the stadium. The statue of Alex stood here from 2012 to 2024.' },
            { x: 3210, name: 'Kurbağalıdere Moorings', photos: ['fenerbahce/photos/yogurtcu-marina'], text: 'Small boats on the creek that runs past the park and the stadium.' },
            { x: 3540, name: 'Stadium Underpass', photos: ['fenerbahce/photos/stadium-underpass'], text: 'Painted walls and yellow and navy columns. On the other side you can hear the ground.' },
            { x: 3870, name: 'Chobani Stadium', photos: ['fenerbahce/photos/chobani-stadium-walkers', 'fenerbahce/photos/chobani-stadium-side'], text: 'The home of Fenerbahçe. Football has been played on this corner since 1908.' },
            { x: 4200, name: 'The statues', photos: ['fenerbahce/photos/lefter-statue', 'fenerbahce/photos/can-bartu-statue', 'fenerbahce/photos/alex-statue', 'fenerbahce/photos/eda-erdem-statue'], text: 'Lefter, Can Bartu, Alex and the volleyball captain Eda Erdem stand here in bronze.' },
            { x: 4530, name: 'Lighthouse Garden', photos: ['fenerbahce/photos/lighthouse', 'fenerbahce/photos/lighthouse-garden'], text: '“Fener” means lighthouse. This one stands in a garden near the stadium.' }
        ]
    },
    besiktas: {
        name: 'Beşiktaş', length: 4400, start: 1000,
        hello: 'The European side. The market is to the left of the pier and the stadium is to the right.',
        spots: [
            { x: 280, name: 'The eagle in the market', photos: ['besiktas/photos/eagle-square'], text: 'The older eagle, in the middle of the market streets. Fans meet here before a match.' },
            { x: 640, name: 'DT2 bus to Taksim', ride: 'dt2', to: 'beyoglu', at: 220 },
            { x: 1000, name: 'Ferry to Kadıköy', ride: 'ferry', to: 'kadikoy', at: 560 },
            { x: 1350, name: 'Akaretler', photos: ['besiktas/photos/akaretler-street', 'besiktas/photos/akaretler-row-houses', 'besiktas/photos/sair-nedim-street-sign'], text: 'Two sloping streets of row houses climb the hill from one corner. In winter they are full of lights.' },
            { x: 1700, name: 'Dolmabahçe Palace', photos: ['besiktas/photos/dolmabahce-palace'], text: 'The palace on the Bosphorus. Its long garden wall follows the road to the stadium.' },
            { x: 2050, name: 'Ağaçlı Yol', photos: ['besiktas/photos/agacli-yol-night', 'besiktas/photos/agacli-yol-1927-ertugrul', 'besiktas/photos/agacli-yol-1929-palace'], text: 'Plane trees on one side, the palace wall and its light boxes on the other. This is the walk to the match.' },
            { x: 2400, name: 'Tüpraş Stadium', photos: ['besiktas/photos/tupras-stadium-come-to-besiktas', 'besiktas/photos/tupras-stadium-road', 'besiktas/photos/tupras-stadium-clock-tower'], text: 'The home of Beşiktaş since 11 April 2016, when they beat Bursaspor 3–2 in the first match.' },
            { x: 2750, name: 'The stadium eagle', photos: ['besiktas/photos/eagle-statue-stadium', 'besiktas/photos/eagle-wings'], text: 'The eagle stands on a football. Its plaque reads “In memory of the third star”.' },
            { x: 3100, name: 'Beşiktaş JK Museum', photos: ['besiktas/photos/museum-sign', 'besiktas/photos/museum-ataturk-bust', 'besiktas/photos/museum-republic-100'], text: 'Shirts, medals, trophies and film on two floors of the stadium.' },
            { x: 3450, name: '1903 Coffee Co.', photos: ['besiktas/photos/cafe-1903', 'besiktas/photos/cafe-reflection', 'besiktas/photos/cafe-terrace'], text: 'The café at the stadium takes its name from the founding year of the club. Time for a break.' },
            { x: 3800, name: 'Dolmabahçe Mosque', photos: ['besiktas/photos/dolmabahce-mosque'], text: 'The mosque on the shore, just below the stadium.' }
        ]
    },
    beyoglu: {
        name: 'Beyoğlu', length: 2900, start: 220,
        hello: 'Taksim, the last stop for us. From here İstiklal Street runs down towards Galata.',
        spots: [
            { x: 220, name: 'DT1 bus to Beşiktaş', ride: 'dt1', to: 'besiktas', at: 640 },
            { x: 600, name: 'The nostalgic tram', photos: ['galatasaray/photos/nostalgic-tram'], text: 'The red tram starts its run down İstiklal Street here, beside the Republic Monument.' },
            { x: 960, name: 'İstiklal Street', photos: ['galatasaray/photos/istiklal-street'], text: 'The main street of Beyoğlu. The tram line runs up the middle.' },
            { x: 1320, name: 'GS Store', photos: ['galatasaray/photos/gs-store-street', 'galatasaray/photos/gs-store-interior', 'galatasaray/photos/gs-store-scarves', 'galatasaray/photos/gs-store-shirts', 'galatasaray/photos/gs-store-window'], text: 'The club shop, lit in yellow and red. The sign inside reads “Asaletin yeter!”, your nobility is enough.' },
            { x: 1700, name: 'Galatasaray High School', photos: ['galatasaray/photos/high-school-courtyard', 'galatasaray/galatasaray-lisesi'], text: 'Ali Sami Yen and his friends founded Galatasaray in this school in 1905.' },
            { x: 2080, name: 'Galata Tower', photos: ['galatasaray/photos/galata-tower-street'], text: 'The medieval stone tower above the old quarter of Galata, seen from the narrow street below it.' }
        ]
    }
};

// minutes: time in the story. seconds: length of the ride on the screen.
const RIDES = {
    shuttle: { name: 'The shuttle', minutes: 75, seconds: 13, stops: ['The Şile road', 'Forest on both sides', 'The first tower blocks', 'City traffic', 'Almost there'] },
    ferry: { name: 'The ferry', minutes: 20, seconds: 13, stops: ['Tea in a small glass', 'The Maiden’s Tower', 'Between two continents', 'The palace on the shore', 'The pier'] },
    dt2: { name: 'The DT2', minutes: 15, seconds: 12, stops: ['Akaretler', 'Mimar Sinan University', 'Beşiktaş Stadium', 'Teknik Üniversite', 'Gümüşsuyu', 'Taksim'] },
    dt1: { name: 'The DT1', minutes: 15, seconds: 12, stops: ['Taksim', 'Park Otel', 'Teknik Üniversite', 'Mimar Sinan University', 'Beşiktaş'] }
};

const HEIGHT = 460;   // the drawing is always 460 units high
const GROUND = 392;   // the pavement
const REACH = 95;     // how close you have to stand to a place

function initTrip() {
    const canvas = document.getElementById('trip-canvas');
    if (!canvas) return;
    const el = id => document.getElementById(id);
    const ctx = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const allPlaces = Object.values(DISTRICTS).flatMap(district => district.spots.filter(spot => spot.photos));
    const pictures = {};
    let trip = loadTrip();
    let width = 1000;
    let ride = null;        // the journey that is running
    let target = null;      // a place chosen in the list or on the picture
    let shown = null;       // the place on the open card
    let photoIndex = 0;
    let facing = 1;
    let step = 0;
    let camera = 0;
    let lastTime = 0;
    const held = new Set();

    function loadTrip() {
        const fresh = { district: 'sile', x: DISTRICTS.sile.start, clock: 9 * 60, seen: [], rides: 0 };
        try {
            const saved = JSON.parse(sessionStorage.getItem('istanbul-united-trip'));
            const good = saved && Object.hasOwn(DISTRICTS, saved.district) && Number.isFinite(saved.x) && Number.isFinite(saved.clock) && Number.isFinite(saved.rides) && Array.isArray(saved.seen);
            return good ? saved : fresh;
        } catch (error) {
            return fresh;
        }
    }
    function saveTrip() {
        try { sessionStorage.setItem('istanbul-united-trip', JSON.stringify(trip)); } catch (error) { /* the trip lasts until the page closes */ }
    }

    const district = () => DISTRICTS[trip.district];
    const nearest = () => district().spots.find(spot => Math.abs(spot.x - trip.x) < REACH);
    const say = text => { el('trip-message').textContent = text; };
    function clockText() {
        const minutes = Math.floor(trip.clock) % 1440;
        return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
    }

    function picture(path) {
        if (!pictures[path]) {
            pictures[path] = new Image();
            pictures[path].src = 'images/' + path.replace(/^([a-z]+)\/(photos\/)?/, '$1/thumbs/') + '.webp';
        }
        return pictures[path];
    }

    /* ---- the page around the picture ---- */
    function updateBar() {
        el('trip-place').textContent = ride ? RIDES[ride.kind].name + ' to ' + DISTRICTS[ride.to].name : district().name;
        el('trip-clock').textContent = clockText();
        el('trip-count').textContent = trip.seen.length + ' of ' + allPlaces.length + ' places';
        document.querySelectorAll('#trip-line li').forEach(item => {
            if (item.dataset.district === trip.district) item.setAttribute('aria-current', 'step');
            else item.removeAttribute('aria-current');
        });
        updateAction();
    }

    let actionText = '';
    function updateAction() {
        const spot = nearest();
        const text = ride ? 'Skip the ride' : !spot ? 'Walk to a place' : spot.home ? (trip.rides ? 'End the day' : 'The campus gate') : spot.ride ? spot.name : 'Look closer: ' + spot.name;
        if (text === actionText) return;
        actionText = text;
        el('trip-action').textContent = text;
        el('trip-action').disabled = !ride && !spot;
    }

    function listPlaces() {
        el('trip-spots').replaceChildren(...district().spots.map(spot => {
            const item = document.createElement('li');
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = spot.name;
            if (spot.ride) button.className = 'ride';
            if (trip.seen.includes(spot.name)) {
                button.classList.add('seen');
                button.setAttribute('aria-label', spot.name + ', seen');
            }
            button.addEventListener('click', () => {
                if (ride) return;
                if (nearest() === spot) return act();
                walkTo(spot);
            });
            item.append(button);
            return item;
        }));
    }

    function walkTo(spot) {
        closeCard();
        target = spot;
        el('trip-end').hidden = true;
        say('Walking to: ' + spot.name + '.');
        if (calm) trip.x = spot.x;
        showStage();
    }
    function showStage() {
        canvas.scrollIntoView({ block: 'nearest' });
        el('trip-place').parentElement.scrollIntoView({ block: 'nearest' });
    }

    function openCard(spot) {
        shown = spot;
        photoIndex = 0;
        if (!trip.seen.includes(spot.name)) {
            trip.seen.push(spot.name);
            trip.clock += 12;
            listPlaces();
        }
        showPhoto();
        el('trip-card').hidden = false;
        el('trip-card-title').textContent = spot.name;
        el('trip-card-text').textContent = spot.text;
        el('trip-card-next').hidden = spot.photos.length < 2;
        say(spot.name + '. ' + spot.text);
        saveTrip();
        updateBar();
        const left = allPlaces.length - trip.seen.length;
        if (!left) say('That was the last one. You have seen every place on this trip. Time to go home.');
    }
    function showPhoto() {
        el('trip-card-photo').src = 'images/' + shown.photos[photoIndex] + '.webp';
        el('trip-card-photo').alt = shown.name + (shown.photos.length > 1 ? ', photo ' + (photoIndex + 1) + ' of ' + shown.photos.length : '');
        el('trip-card-next').textContent = 'Next photo, ' + (photoIndex + 1) + ' of ' + shown.photos.length;
    }
    function closeCard() {
        if (!shown) return;
        shown = null;
        el('trip-card').hidden = true;
    }

    // Everything that happens at a place: look, travel or go home
    function act() {
        if (ride) return arrive();
        const spot = nearest();
        if (!spot) return;
        target = null;
        if (spot.ride) startRide(spot);
        else if (spot.home) endDay();
        else if (shown === spot) closeCard();
        else openCard(spot);
    }

    function startRide(spot) {
        closeCard();
        el('trip-end').hidden = true;
        held.clear();
        ride = { kind: spot.ride, to: spot.to, at: spot.at, done: 0, stop: -1, back: spot.to === 'sile' || spot.to === 'kadikoy' && spot.ride === 'ferry' || spot.ride === 'dt1', left: RIDES[spot.ride].minutes };
        if (calm) return arrive();
        updateBar();
    }
    function arrive() {
        const { to, at, left } = ride;
        trip.clock += left;
        trip.district = to;
        trip.x = at;
        trip.rides++;
        ride = null;
        facing = 1;
        camera = null;
        say(to === 'sile' ? 'Back on the campus. Walk to the gate to end the day.' : DISTRICTS[to].hello);
        listPlaces();
        saveTrip();
        updateBar();
    }

    function endDay() {
        if (!trip.rides) return say('The day has not started yet. Walk right to the shuttle stop.');
        const count = trip.seen.length;
        const whole = ['kadikoy', 'besiktas', 'beyoglu'].every(id => DISTRICTS[id].spots.some(spot => trip.seen.includes(spot.name)));
        el('trip-end').hidden = false;
        el('trip-end-title').textContent = count ? `Home at ${clockText()}, with ${count} ${count === 1 ? 'place' : 'places'} in your pocket` : `Home at ${clockText()}`;
        el('trip-end-text').textContent = whole ? 'Kadıköy, Beşiktaş and Beyoğlu in one day. Your feet will remember it tomorrow.' : 'The city has more to show. The next shuttle leaves from the same stop.';
        el('trip-end').scrollIntoView({ block: 'nearest' });
        say('The day is over. You can start a new one below the picture.');
        finishGame({ sticker: 'trip', headline: `Reader sees ${count} ${count === 1 ? 'place' : 'places'} in one day and is home at ${clockText()}`, won: whole, wait: 500 });
    }

    /* ---- movement ---- */
    function update(dt) {
        if (ride) {
            const info = RIDES[ride.kind];
            const pace = dt / info.seconds * (held.has('right') ? 2.2 : 1);
            ride.done += pace;
            const minutes = Math.min(ride.left, pace * info.minutes);
            ride.left -= minutes;
            trip.clock += minutes;
            const stop = Math.min(info.stops.length - 1, Math.floor(ride.done * info.stops.length));
            if (stop !== ride.stop) {
                ride.stop = stop;
                say(info.name + ': ' + info.stops[stop] + '.');
            }
            el('trip-clock').textContent = clockText();
            if (ride.done >= 1) arrive();
            return;
        }
        let direction = (held.has('right') ? 1 : 0) - (held.has('left') ? 1 : 0);
        if (direction) target = null;
        else if (target) {
            direction = Math.sign(target.x - trip.x);
            if (Math.abs(target.x - trip.x) < 8) {
                const spot = target;
                target = null;
                trip.x = spot.x;
                if (spot.photos) openCard(spot);
                else { say(spot.home ? spot.text : 'You are at the stop: ' + spot.name + '.'); saveTrip(); updateBar(); }
                return;
            }
        }
        if (!direction) return;
        if (!el('trip-end').hidden) el('trip-end').hidden = true;
        closeCard();
        facing = direction;
        const speed = target ? Math.min(900, 330 + Math.abs(target.x - trip.x) * 0.8) : 330;
        trip.x = Math.max(60, Math.min(district().length - 60, trip.x + direction * speed * dt));
        trip.clock += dt * 0.8;
        step += dt * 11;
        el('trip-clock').textContent = clockText();
        const before = actionText;
        updateAction();
        if (actionText !== before && nearest()) say(nearest().name + (nearest().photos ? '. Press Enter or the button to look closer.' : '.'));
    }

    function loop(time) {
        const dt = Math.min(0.05, (time - lastTime) / 1000 || 0);
        lastTime = time;
        update(dt);
        draw(time / 1000);
        requestAnimationFrame(loop);
    }

    /* ---- controls ---- */
    const keys = { ArrowRight: 'right', d: 'right', D: 'right', ArrowLeft: 'left', a: 'left', A: 'left' };
    document.addEventListener('keydown', event => {
        if (event.ctrlKey || event.metaKey || event.altKey || document.querySelector('dialog[open]')) return;
        if (event.target.closest('input, select, textarea')) return;
        if (keys[event.key]) held.add(keys[event.key]);
        else if ((event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowUp') && !event.target.closest('button, a')) { if (!event.repeat) act(); }
        else if (event.key === 'Escape') closeCard();
        else return;
        event.preventDefault();
    });
    document.addEventListener('keyup', event => { if (keys[event.key]) held.delete(keys[event.key]); });
    addEventListener('blur', () => held.clear());
    addEventListener('pagehide', saveTrip);
    for (const side of ['left', 'right']) {
        const button = el('trip-' + side);
        button.addEventListener('pointerdown', event => { event.preventDefault(); held.add(side); });
        for (const type of ['pointerup', 'pointercancel', 'pointerleave']) button.addEventListener(type, () => held.delete(side));
        button.addEventListener('contextmenu', event => event.preventDefault());
        // Enter or Space on the button: walk to the next place on that side
        button.addEventListener('click', event => {
            if (event.detail || ride) return;
            const spots = district().spots.filter(spot => side === 'right' ? spot.x > trip.x + 10 : spot.x < trip.x - 10);
            const spot = side === 'right' ? spots[0] : spots.at(-1);
            if (spot) walkTo(spot);
        });
    }
    el('trip-action').addEventListener('click', act);
    el('trip-card-next').addEventListener('click', () => { photoIndex = (photoIndex + 1) % shown.photos.length; showPhoto(); });
    el('trip-card-close').addEventListener('click', closeCard);
    canvas.addEventListener('click', event => {
        if (ride) return;
        const box = canvas.getBoundingClientRect();
        const x = camera + (event.clientX - box.left) / box.width * width;
        const spot = district().spots.find(place => Math.abs(place.x - x) < 120);
        if (!spot) return;
        if (nearest() === spot) act(); else walkTo(spot);
    });
    el('trip-again').addEventListener('click', () => {
        trip = { district: 'sile', x: DISTRICTS.sile.start, clock: 9 * 60, seen: [], rides: 0 };
        el('trip-end').hidden = true;
        camera = null;
        saveTrip();
        listPlaces();
        updateBar();
        say(DISTRICTS.sile.hello);
        showStage();
    });

    function resize() {
        const box = canvas.getBoundingClientRect();
        const ratio = Math.min(2, devicePixelRatio || 1);
        canvas.width = Math.round(box.width * ratio);
        canvas.height = Math.round(box.height * ratio);
        width = HEIGHT * box.width / box.height;
        camera = null;
    }
    addEventListener('resize', resize);

    /* ---- drawing ---- */
    const INK = '#17181a';
    const PAPER = '#f4f3ef';
    const YELLOW = '#e3b93c';
    const box = (colour, x, y, w, h) => { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); };
    const shape = (colour, ...points) => {
        ctx.fillStyle = colour;
        ctx.beginPath();
        points.forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.fill();
    };
    const disc = (colour, x, y, r) => { ctx.fillStyle = colour; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); };
    const words = (text, x, y, size, colour, align = 'center') => {
        ctx.font = `700 ${size}px "Archivo Narrow", "Arial Narrow", sans-serif`;
        ctx.textAlign = align;
        ctx.textBaseline = 'middle';
        ctx.fillStyle = colour;
        ctx.fillText(text, x, y);
    };
    // the same "random" number for the same building every time
    const chance = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

    // 0 in daylight, 1 at night
    function night() {
        const hour = trip.clock / 60 % 24;
        if (hour < 6 || hour >= 19.5) return 1;
        return hour < 7 ? 7 - hour : hour < 16.5 ? 0 : (hour - 16.5) / 3;
    }
    const mix = (from, to, part) => `rgb(${from.map((value, i) => Math.round(value + (to[i] - value) * part)).join(',')})`;

    function drawSky(dark, time) {
        const evening = Math.max(0, 1 - Math.abs(dark - 0.5) * 2);
        const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
        sky.addColorStop(0, mix([176, 200, 212], [22, 27, 44], dark));
        sky.addColorStop(1, evening ? mix([236, 233, 222], [228, 150, 92], evening) : mix([236, 233, 222], [62, 62, 84], dark));
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, width, HEIGHT);
        disc(dark > 0.6 ? '#ece6cf' : '#f3d98a', width * 0.8, 60 + (dark > 0.6 ? 10 : dark * 190), dark > 0.6 ? 17 : 24);
        if (dark > 0.7) for (let i = 0; i < 40; i++) box('#ffffffa0', chance(i) * width, chance(i + 90) * 170, 1.6, 1.6);
        for (let i = 0; i < 4; i++) {
            const x = (chance(i + 5) * width * 1.4 + time * (5 + i * 2)) % (width + 260) - 130;
            ctx.globalAlpha = 0.5 - dark * 0.35;
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            [[0, 0, 22], [24, -8, 27], [52, 0, 20]].forEach(([dx, dy, r]) => { ctx.moveTo(x + dx + r, 60 + i * 24 + dy); ctx.arc(x + dx, 60 + i * 24 + dy, r, 0, Math.PI * 2); });
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }

    function drawHills(offset, dark, colour, base, height, wave) {
        ctx.fillStyle = mix(colour, [26, 32, 40], dark * 0.8);
        ctx.beginPath();
        ctx.moveTo(0, HEIGHT);
        for (let x = 0; x <= width + 20; x += 20) ctx.lineTo(x, base - height * (0.5 + 0.5 * Math.sin((x + offset) / wave) * Math.cos((x + offset) / wave / 2.7)));
        ctx.lineTo(width + 20, HEIGHT);
        ctx.fill();
    }

    function drawSea(offset, dark, top, bottom, time) {
        box(mix([92, 134, 150], [24, 36, 56], dark), 0, top, width, bottom - top);
        ctx.strokeStyle = dark > 0.5 ? '#ffffff30' : '#ffffff80';
        ctx.lineWidth = 2;
        for (let row = 0; row < (bottom - top) / 15; row++) {
            for (let i = 0; i < width / 90 + 2; i++) {
                const x = ((i * 90 + row * 37 - offset * (0.6 + row * 0.12) + time * 6) % (width + 180) + width + 180) % (width + 180) - 90;
                const y = top + 8 + row * 15 + Math.sin(time * 1.6 + i + row) * 2;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.quadraticCurveTo(x + 12, y - 5, x + 24, y);
                ctx.stroke();
            }
        }
    }

    const FACADES = {
        kadikoy: [[214, 196, 160], [196, 176, 150], [222, 210, 186], [170, 180, 188]],
        besiktas: [[206, 204, 198], [178, 178, 176], [222, 216, 204], [152, 156, 160]],
        beyoglu: [[212, 190, 160], [190, 150, 128], [222, 206, 176], [176, 160, 148]]
    };
    function drawBuildings(id, offset, dark, low, high, base = GROUND) {
        const size = 150;
        for (let i = Math.floor(offset / size) - 1; i * size - offset < width + size; i++) {
            const x = i * size - offset;
            const w = size - 6 + chance(i) * 6;
            const h = low + chance(i + 40) * (high - low);
            const colours = FACADES[id];
            box(mix(colours[Math.floor(chance(i + 7) * 4)], [40, 42, 54], dark * 0.72), x, base - h, w, h);
            box(mix([120, 108, 96], [26, 28, 38], dark * 0.8), x - 3, base - h, w + 6, 6);
            for (let floor = 0; floor < Math.floor((h - 62) / 44); floor++) {
                for (let column = 0; column < 4; column++) {
                    const lit = dark > 0.35 && chance(i * 31 + floor * 7 + column) < 0.55;
                    const wx = x + 15 + column * 33;
                    const wy = base - h + 20 + floor * 44;
                    box(lit ? '#f2c45f' : mix([92, 98, 104], [30, 32, 42], dark), wx, wy, 17, 25);
                    box(mix([244, 238, 226], [90, 88, 92], dark), wx - 2, wy + 25, 21, 3);
                }
            }
            if (h < 100) continue;
            // shop on the ground floor
            box(mix([70, 66, 62], [24, 25, 32], dark), x + 8, base - 48, w - 16, 48);
            box(dark > 0.35 ? '#f0cf80' : '#b9c4c6', x + 16, base - 36, w - 32, 30);
            box(['#9b1c2e', '#14376f', '#3b5a48', '#17181a'][Math.floor(chance(i + 77) * 4)], x + 8, base - 54, w - 16, 12);
        }
    }

    function drawTree(x, dark, size = 1, base = GROUND) {
        box(mix([98, 76, 58], [30, 28, 30], dark), x - 4 * size, base - 52 * size, 8 * size, 52 * size);
        const green = mix([92, 116, 84], [28, 40, 36], dark);
        [[0, -84, 30], [-20, -64, 22], [20, -66, 24]].forEach(([dx, dy, r]) => disc(green, x + dx * size, base + dy * size, r * size));
    }
    function drawPine(x, dark, size, base) {
        const green = mix([70, 98, 76], [22, 34, 32], dark);
        for (let i = 0; i < 3; i++) shape(green, [x - (28 - i * 7) * size, base - (12 + i * 24) * size], [x, base - (62 + i * 22) * size], [x + (28 - i * 7) * size, base - (12 + i * 24) * size]);
        box('#4a3a2e', x - 3 * size, base - 13 * size, 6 * size, 13 * size);
    }
    function drawLamp(x, dark) {
        box(INK, x - 2, GROUND - 128, 4, 128);
        box(INK, x - 2, GROUND - 128, 24, 4);
        if (dark > 0.3) {
            const glow = ctx.createRadialGradient(x + 20, GROUND - 120, 2, x + 20, GROUND - 120, 64);
            glow.addColorStop(0, '#ffe09ab0');
            glow.addColorStop(1, '#ffe09a00');
            ctx.fillStyle = glow;
            ctx.fillRect(x - 44, GROUND - 184, 128, 128);
        }
        disc(dark > 0.3 ? '#ffe7ae' : PAPER, x + 20, GROUND - 120, 6);
    }

    function drawTower(x, base, dark, size = 1) { // Galata Tower
        const stone = mix([168, 152, 134], [58, 54, 62], dark);
        box(stone, x - 32 * size, base - 190 * size, 64 * size, 190 * size);
        box(mix([140, 126, 112], [46, 44, 52], dark), x - 38 * size, base - 200 * size, 76 * size, 14 * size);
        box(stone, x - 26 * size, base - 226 * size, 52 * size, 28 * size);
        shape(mix([84, 92, 100], [30, 34, 44], dark), [x - 32 * size, base - 226 * size], [x, base - 296 * size], [x + 32 * size, base - 226 * size]);
        for (let i = 0; i < 4; i++) box(dark > 0.35 ? '#f2c45f' : '#5b554f', x - 5 * size, base - (170 - i * 42) * size, 10 * size, 18 * size);
    }
    function drawMosque(x, base, dark, size = 1) {
        const stone = mix([196, 190, 178], [62, 62, 74], dark);
        box(stone, x - 60 * size, base - 58 * size, 120 * size, 58 * size);
        ctx.fillStyle = mix([130, 142, 148], [44, 50, 62], dark);
        ctx.beginPath();
        ctx.arc(x, base - 56 * size, 44 * size, Math.PI, 0);
        ctx.fill();
        for (const side of [-1, 1]) {
            box(stone, x + side * 74 * size - 4 * size, base - 150 * size, 8 * size, 150 * size);
            box(stone, x + side * 74 * size - 7 * size, base - 116 * size, 14 * size, 5 * size);
            shape(mix([130, 142, 148], [44, 50, 62], dark), [x + (side * 74 - 5) * size, base - 150 * size], [x + side * 74 * size, base - 180 * size], [x + (side * 74 + 5) * size, base - 150 * size]);
        }
    }
    function drawBridge(x, base, dark) {
        ctx.strokeStyle = mix([110, 112, 116], [70, 74, 96], dark);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(x - 330, base - 44);
        ctx.lineTo(x + 330, base - 44);
        for (const side of [-1, 1]) { ctx.moveTo(x + side * 170, base); ctx.lineTo(x + side * 170, base - 170); }
        ctx.stroke();
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x - 330, base - 48);
        ctx.quadraticCurveTo(x - 230, base - 90, x - 170, base - 168);
        ctx.quadraticCurveTo(x, base + 60, x + 170, base - 168);
        ctx.quadraticCurveTo(x + 230, base - 90, x + 330, base - 48);
        ctx.stroke();
    }
    function drawMaidensTower(x, base, dark) {
        box(mix([110, 104, 98], [40, 40, 50], dark), x - 44, base - 8, 88, 12);
        box(mix([222, 214, 200], [90, 88, 98], dark), x - 26, base - 40, 52, 32);
        box(mix([222, 214, 200], [90, 88, 98], dark), x - 10, base - 78, 20, 40);
        shape(mix([92, 100, 106], [36, 40, 52], dark), [x - 14, base - 78], [x, base - 104], [x + 14, base - 78]);
    }

    function drawBus(x, y, kind, dark, time) {
        const shuttle = kind === 'shuttle';
        const body = shuttle ? PAPER : '#c8402f';
        const w = shuttle ? 190 : 250;
        const shake = Math.sin(time * 22) * 0.8;
        ctx.fillStyle = body;
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - 98 + shake, w, 84, 9);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = INK;
        ctx.stroke();
        for (let i = 0; i < (shuttle ? 4 : 6); i++) box(dark > 0.35 ? '#f6d891' : '#a9c0c8', x - w / 2 + 14 + i * 37, y - 86 + shake, 30, 30);
        box(dark > 0.35 ? '#f6d891' : '#a9c0c8', x + w / 2 - 22, y - 86 + shake, 18, 44);
        box(INK, x - w / 2, y - 44 + shake, w, 3);
        words(shuttle ? 'IŞIK UNIVERSITY' : kind.toUpperCase() + (kind === 'dt2' ? '  TAKSİM' : '  BEŞİKTAŞ'), x - 10, y - 30 + shake, 16, shuttle ? INK : '#fff');
        for (const side of [-1, 1]) {
            const wx = x + side * (w / 2 - 42);
            disc(INK, wx, y - 13, 15);
            disc('#c9c8c2', wx, y - 13, 6);
        }
        if (dark > 0.35) shape('#ffe7ae38', [x + w / 2, y - 34], [x + w / 2 + 170, y - 58], [x + w / 2 + 170, y]);
    }
    function drawFerry(x, y, dark, time) {
        const tilt = Math.sin(time * 1.3) * 0.012;
        ctx.save();
        ctx.translate(x, y + Math.sin(time * 1.7) * 3);
        ctx.rotate(tilt);
        shape(PAPER, [-172, -34], [186, -34], [160, 14], [-150, 14]);
        shape('#17181a', [-160, -6], [171, -6], [160, 14], [-150, 14]);
        box(PAPER, -140, -66, 270, 32);
        box(PAPER, -108, -94, 200, 28);
        box(mix([204, 200, 190], [120, 118, 124], dark), -146, -68, 284, 4);
        box(mix([204, 200, 190], [120, 118, 124], dark), -114, -97, 212, 4);
        for (let i = 0; i < 11; i++) box(dark > 0.35 ? '#f6d891' : '#7f98a4', -130 + i * 23, -58, 14, 15);
        for (let i = 0; i < 8; i++) box(dark > 0.35 ? '#f6d891' : '#7f98a4', -98 + i * 23, -88, 14, 14);
        box(YELLOW, -24, -134, 32, 38);
        box(INK, -24, -134, 32, 8);
        for (let i = 0; i < 4; i++) {
            const puff = (time * 0.35 + i / 4) % 1;
            ctx.globalAlpha = 0.35 * (1 - puff);
            disc('#fff', -8 - puff * 90, -140 - puff * 34, 7 + puff * 14);
            ctx.globalAlpha = 1;
        }
        ctx.restore();
    }
    function drawGull(x, y, time) {
        const flap = Math.sin(time * 7 + x) * 7;
        ctx.strokeStyle = PAPER;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(x - 15, y - flap);
        ctx.quadraticCurveTo(x - 6, y - 6, x, y);
        ctx.quadraticCurveTo(x + 6, y - 6, x + 15, y - flap);
        ctx.stroke();
    }

    // The visitor, with a scarf in the colours chosen on the front page
    function drawVisitor(x, walking) {
        const scarf = { bjk: [INK, '#fff'], gs: ['#9b1c2e', YELLOW], fb: ['#14376f', YELLOW] }[reader.club] || ['#3b5a48', PAPER];
        const swing = walking ? Math.sin(step) * 13 : 0;
        ctx.save();
        ctx.translate(x, GROUND + 26);
        ctx.fillStyle = '#17181a30';
        ctx.beginPath();
        ctx.ellipse(0, 0, 25, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.scale(facing, 1);
        ctx.lineCap = 'round';
        const limb = (colour, thick, x1, y1, x2, y2) => { ctx.strokeStyle = colour; ctx.lineWidth = thick; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
        limb('#34465c', 10, 0, -40, -swing, -4);
        limb('#3f5570', 10, 0, -40, swing, -4);
        limb('#7c8b62', 9, 0, -72, swing * 0.9, -46);
        ctx.fillStyle = '#5b4a3a';
        ctx.beginPath(); ctx.roundRect(-20, -76, 14, 32, 5); ctx.fill();
        ctx.fillStyle = '#8b9b6e';
        ctx.beginPath(); ctx.roundRect(-11, -82, 22, 46, 8); ctx.fill();
        limb('#a3b184', 9, 1, -72, -swing * 0.9 + 2, -46);
        disc('#e2b48f', 1, -96, 12);
        ctx.fillStyle = '#3a2c24';
        ctx.beginPath(); ctx.arc(0, -98, 13, Math.PI * 0.95, Math.PI * 1.95); ctx.fill();
        disc(INK, 7, -96, 1.7);
        for (let i = 0; i < 5; i++) box(scarf[i % 2], -10 + i * 4.4, -86, 4.4, 8);
        for (let i = 0; i < 4; i++) box(scarf[i % 2], -13, -80 + i * 6, 7, 6);
        ctx.restore();
    }

    // A place on the street: its photo on a stand, grey until you have been there
    function drawPlace(spot, x, isNear) {
        const image = picture(spot.photos[0]);
        const seen = trip.seen.includes(spot.name);
        const w = 176;
        const h = 206;
        const top = GROUND - h - 34;
        box(INK, x - 66, top, 6, h + 34);
        box(INK, x + 60, top, 6, h + 34);
        box(isNear ? YELLOW : INK, x - w / 2 - 5, top - 5, w + 10, h + 38);
        box(PAPER, x - w / 2, top, w, h + 28);
        if (image.complete && image.naturalWidth) {
            const scale = Math.max((w - 12) / image.naturalWidth, h / image.naturalHeight);
            const sw = (w - 12) / scale;
            const sh = h / scale;
            ctx.save();
            ctx.beginPath();
            ctx.rect(x - w / 2 + 6, top + 28, w - 12, h - 6);
            ctx.clip();
            ctx.drawImage(image, (image.naturalWidth - sw) / 2, (image.naturalHeight - sh) / 2, sw, sh, x - w / 2 + 6, top + 28, w - 12, h);
            if (!seen) {
                ctx.globalCompositeOperation = 'saturation';
                ctx.fillStyle = '#808080';
                ctx.fillRect(x - w / 2 + 6, top + 28, w - 12, h);
            }
            ctx.restore();
        }
        words(spot.name, x, top + 15, spot.name.length > 22 ? 14 : 17, INK);
        if (seen) { disc(YELLOW, x + w / 2 - 6, top + 4, 13); words('✓', x + w / 2 - 6, top + 5, 17, INK); }
    }

    function drawStop(spot, x, isNear, dark, time) {
        if (spot.ride === 'ferry') {
            drawFerry(x + 40, GROUND - 26, dark, time);
            box(mix([150, 138, 124], [50, 48, 56], dark), x - 120, GROUND - 14, 330, 14);
            for (let i = 0; i < 5; i++) box(INK, x - 110 + i * 76, GROUND - 26, 7, 26);
        } else drawBus(x + 40, GROUND + 4, spot.ride, dark, 0);
        box(INK, x - 98, GROUND - 178, 6, 178);
        box(isNear ? YELLOW : INK, x - 158, GROUND - 214, 236, 42);
        words(spot.name, x - 40, GROUND - 193, 21, isNear ? INK : '#fff');
    }
    function drawGate(x, isNear, dark) {
        const stone = mix([206, 200, 188], [74, 72, 82], dark);
        for (const side of [-1, 1]) {
            box(stone, x + side * 120 - 17, GROUND - 150, 34, 150);
            box(INK, x + side * 120 - 21, GROUND - 156, 42, 7);
        }
        box(isNear ? YELLOW : INK, x - 137, GROUND - 200, 274, 42);
        words('Işık University, Şile', x, GROUND - 179, 24, isNear ? INK : '#fff');
    }

    function drawStreet(time) {
        const dark = night();
        const place = district();
        const goal = Math.max(0, Math.min(place.length - width, trip.x - width / 2));
        camera = camera === null || calm ? goal : camera + (goal - camera) * 0.14;
        drawSky(dark, time);
        if (trip.district === 'sile') {
            drawSea(camera * 0.1, dark, 232, 290, time);
            drawHills(camera * 0.2, dark, [140, 158, 132], 318, 60, 190);
            drawHills(camera * 0.45 + 400, dark, [112, 134, 106], 372, 60, 260);
            for (let i = 0; i < 26; i++) drawPine(i * 88 + chance(i) * 50 - camera * 0.7, dark, 0.9 + chance(i + 3) * 0.6, GROUND);
        } else {
            const sea = trip.district !== 'beyoglu';
            if (sea) drawSea(camera * 0.15, dark, 250, GROUND, time);
            if (trip.district === 'besiktas') {
                drawBridge(700 - camera * 0.12, 268, dark);
                drawMosque(1500 - camera * 0.25, 290, dark, 0.7);
            } else if (trip.district === 'kadikoy') {
                drawMaidensTower(520 - camera * 0.2, 286, dark);
                drawMosque(230 - camera * 0.12, 262, dark, 0.45);
            }
            // the water stays open around the pier, houses stand behind the rest of the street
            const from = trip.district === 'kadikoy' ? 1080 : trip.district === 'besiktas' ? 1200 : -200;
            ctx.save();
            ctx.beginPath();
            ctx.rect(from - camera, 0, place.length + 900, HEIGHT);
            if (trip.district === 'besiktas') ctx.rect(-400 - camera, 0, 1140, HEIGHT);
            ctx.clip();
            if (trip.district === 'beyoglu') drawTower(1480 - camera * 0.55, GROUND, dark, 1.15);
            drawBuildings(trip.district, camera, dark, trip.district === 'beyoglu' ? 190 : 140, trip.district === 'beyoglu' ? 330 : 250);
            ctx.restore();
        }
        // pavement and road
        box(mix([198, 192, 182], [70, 70, 80], dark), 0, GROUND, width, 34);
        box(mix([168, 162, 152], [54, 54, 64], dark), 0, GROUND, width, 3);
        box(mix([112, 110, 108], [38, 38, 46], dark), 0, GROUND + 34, width, HEIGHT - GROUND - 34);
        for (let x = -(camera % 90); x < width; x += 90) box('#ffffff70', x, GROUND + 50, 44, 4);
        if (trip.district === 'beyoglu') {
            box(INK, 0, GROUND + 14, width, 2);
            box(INK, 0, GROUND + 23, width, 2);
            ctx.strokeStyle = INK;
            ctx.lineWidth = 1.5;
            for (let i = 0; i < 18; i++) { // lights across the street
                const x = i * 180 - camera;
                ctx.beginPath(); ctx.moveTo(x, 96); ctx.quadraticCurveTo(x + 90, 128, x + 180, 96); ctx.stroke();
                for (let j = 1; j < 6; j++) disc(dark > 0.3 ? '#ffe09a' : PAPER, x + j * 30, 96 + 32 * 2 * (j / 6) * (1 - j / 6), 3.4);
            }
        }
        const near = nearest();
        for (let i = 0; i < place.length / 330; i++) {
            const x = 65 + i * 350 - camera;
            if (place.spots.some(spot => Math.abs(spot.x - x - camera) < 118)) continue;
            if (i % 2 || trip.district === 'beyoglu') drawLamp(x, dark); else drawTree(x, dark);
        }
        place.spots.forEach(spot => {
            const x = spot.x - camera;
            if (x < -320 || x > width + 320) return;
            if (spot.photos) drawPlace(spot, x, spot === near);
            else if (spot.ride) drawStop(spot, x, spot === near, dark, time);
            else drawGate(x, spot === near, dark);
        });
        if (trip.district !== 'beyoglu' && trip.district !== 'sile') for (let i = 0; i < 3; i++) drawGull((chance(i) * 900 + time * (22 + i * 9)) % (width + 80) - 40, 70 + i * 32 + Math.sin(time + i) * 8, time);
        if (trip.district === 'beyoglu') { // the tram goes up and down behind the visitor
            const x = (time * 60) % (place.length + 700) - 350 - camera;
            box('#a8222c', x - 74, GROUND - 74, 148, 78);
            box(PAPER, x - 74, GROUND - 32, 148, 5);
            for (let i = 0; i < 4; i++) box(dark > 0.3 ? '#f6d891' : '#c8d2d2', x - 66 + i * 34, GROUND - 64, 27, 26);
            box(INK, x - 78, GROUND - 80, 156, 7);
            disc(INK, x - 44, GROUND + 6, 9);
            disc(INK, x + 44, GROUND + 6, 9);
        }
        drawVisitor(trip.x - camera, held.has('right') !== held.has('left') || Boolean(target));
    }

    function drawRide(time) {
        const dark = night();
        const part = ride.back ? 1 - ride.done : ride.done; // 0 where the way out begins
        const way = ride.done * 2600;
        drawSky(dark, time);
        ctx.save();
        if (ride.back) { ctx.translate(width, 0); ctx.scale(-1, 1); }
        if (ride.kind === 'ferry') {
            drawBuildings('kadikoy', way * 0.1 + 100, dark, 24, 60, 262);
            drawMosque(width * 1.25 - way * 0.3, 262, dark, 0.8);
            drawTower(width * 1.55 - way * 0.3, 262, dark, 0.42);
            drawBridge(width * 1.9 - way * 0.3, 266, dark);
            drawSea(way * 0.5, dark, 258, HEIGHT, time);
            drawMaidensTower(width * 1.3 - way * 0.52, 312, dark);
        } else {
            drawHills(way * 0.12, dark, [140, 158, 132], 330, 80, 210);
            if (ride.kind === 'shuttle') {
                // forest first, then the city
                const trees = Math.round(26 * (1 - part));
                for (let i = 0; i < 26; i++) {
                    const x = ((i * 90 - way * 0.75) % 2340 + 2340) % 2340 - 100;
                    if (i % 26 < trees) drawPine(x, dark, 1.1 + chance(i) * 0.7, GROUND);
                    else box(mix(FACADES.kadikoy[i % 4], [40, 42, 54], dark * 0.72), x, GROUND - 90 - chance(i) * 130, 84, 90 + chance(i) * 130);
                }
            } else {
                drawBuildings('besiktas', way * 0.75, dark, 110, 270);
                for (let i = 0; i < 16; i++) drawTree(i * 210 - way * 0.95, dark, 1, GROUND + 4);
            }
            box(mix([112, 110, 108], [38, 38, 46], dark), 0, GROUND, width, HEIGHT - GROUND);
            for (let x = -(way * 1.4 % 120); x < width; x += 120) box('#ffffff90', x, GROUND + 44, 62, 5);
        }
        ctx.restore();
        if (ride.kind === 'ferry') {
            drawFerry(width * (0.25 + 0.5 * ride.done), 378, dark, time);
            for (let i = 0; i < 5; i++) drawGull(width * (0.12 + 0.5 * ride.done) + i * 54, 190 + Math.sin(time * 1.4 + i) * 22 + (i % 2) * 26, time + i);
        } else drawBus(width * (0.3 + 0.4 * ride.done), GROUND + 34, ride.kind, dark, time);
        // where we are now, and how far it is
        const stop = RIDES[ride.kind].stops[Math.max(0, ride.stop)];
        ctx.font = '700 24px "Archivo Narrow", "Arial Narrow", sans-serif';
        const sign = ctx.measureText(stop).width + 36;
        box(INK, width / 2 - sign / 2, 22, sign, 42);
        words(stop, width / 2, 44, 24, '#fff');
        box('#ffffff90', width * 0.2, 80, width * 0.6, 4);
        box(INK, width * 0.2, 80, width * 0.6 * Math.min(1, ride.done), 4);
    }

    function draw(time) {
        const scale = canvas.height / HEIGHT;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        const still = calm ? 0 : time;
        if (ride) drawRide(still); else drawStreet(still);
    }

    resize();
    listPlaces();
    updateBar();
    say(trip.rides ? district().hello : DISTRICTS.sile.hello);
    requestAnimationFrame(loop);
}

initTrip();
