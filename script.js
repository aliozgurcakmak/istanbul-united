function initUnitedMap() {
    const clubs = { gs: 'Galatasaray', fb: 'Fenerbahçe', bjk: 'Beşiktaş' };
    const gsHistory = 'https://www.galatasaray.org/s/ali-sami-yen-stadi/21';
    const bjkTour = 'https://www.bjk.com.tr/tr/haber/75993/kara-kartalin-izinde-besiktas-semt-turu-24-martta-yeniden-basliyor.html';

    const places = [
        { id: 1, club: 'gs', name: 'Galatasaray High School', district: 'Beyoğlu', x: 50, y: 70,
          image: 'galatasaray/photos/high-school-courtyard.webp', more: ['galatasaray/galatasaray-lisesi.webp'],
          description: 'Ali Sami Yen and his friends founded Galatasaray Sports Club at this school in 1905.',
          source: 'https://www.galatasaray.org/s/galatasaray-nasil-kuruldu/13' },
        { id: 2, club: 'gs', name: 'Ali Sami Yen Stadium (former site)', district: 'Mecidiyeköy, Şişli', x: 51.3, y: 66.7,
          image: 'galatasaray/ali-sami-yen.webp',
          description: 'Galatasaray’s former stadium in Mecidiyeköy. It hosted its last official match in 2011.', source: gsHistory },
        { id: 3, club: 'gs', name: 'Galatasaray Island', district: 'Kuruçeşme, Beşiktaş', x: 54.1, y: 66,
          image: 'galatasaray/galatasaray-adasi.webp',
          description: 'This island off the shore of Kuruçeşme is one of Galatasaray’s social facilities.',
          source: 'https://www.galatasaray.org/sl/galatasarayin-tesisleri/13' },
        { id: 4, club: 'gs', name: 'Florya Metin Oktay Facilities', district: 'Florya, Bakırköy', x: 39, y: 77,
          image: 'galatasaray/florya.webp',
          description: 'Named after Metin Oktay, this is the historic site where the Galatasaray football team trained for many years.',
          source: 'https://www.galatasaray.org/haber/futbol/o-gun-florya-devrimi/38920' },
        { id: 5, club: 'gs', name: 'RAMS Park', district: 'Seyrantepe, Sarıyer', x: 51.2, y: 59.5,
          image: 'galatasaray/photos/rams-park-gate.webp', more: ['galatasaray/photos/rams-park-stands-view.webp', 'galatasaray/photos/rams-park-tunnel.webp'],
          description: 'The stadium that replaced the old Ali Sami Yen Stadium in 2011 and hosts Galatasaray’s home matches.', source: gsHistory },
        { id: 6, club: 'fb', name: 'Papazın Çayırı', district: 'Kadıköy', x: 56, y: 76,
          image: 'fenerbahce/papazin-cayiri.webp',
          description: 'One of the key grounds in the early football history of Kadıköy. It is linked to the area around today’s stadium, but its exact historical location is debated.',
          source: 'https://fenerbahcetarihi.org/2020/04/02/papazin-cayiri-nerede/' },
        { id: 7, club: 'fb', name: 'Fenerbahçe Park', district: 'Fenerbahçe, Kadıköy', x: 56.8, y: 80,
          image: 'fenerbahce/fenerbahce-parki.webp',
          description: 'A park on the shore of the Fenerbahçe neighbourhood in Kadıköy.',
          source: 'https://kadikoy.bel.tr/tr/fotograflarla-kadikoy' },
        { id: 8, club: 'fb', name: 'Bull Statue', district: 'Altıyol, Kadıköy', x: 54.6, y: 76.5,
          image: 'fenerbahce/boga-heykeli.webp', more: ['fenerbahce/photos/kadikoy-2027.webp'],
          description: 'One of the symbols of Kadıköy, the statue is also closely associated with the celebrations of Fenerbahçe fans.',
          source: 'https://www.aa.com.tr/tr/turkiye/kadikoydeki-boga-heykeli-tescillendi/1065802' },
        { id: 9, club: 'fb', name: 'Dereağzı Lefter Küçükandonyadis Facilities', district: 'Zühtüpaşa, Kadıköy', x: 56.5, y: 78,
          image: 'fenerbahce/dereagzi.webp',
          description: 'Dereağzı, one of Fenerbahçe’s sports facilities, is named after Lefter Küçükandonyadis.',
          source: 'https://fbg.fenerbahcelilerdernegi.org/haberler/dereagzi-lefter-kucukandonyadis-olimpiyat-akademisi-projesinde-ilk-adim-atildi' },
        { id: 10, club: 'fb', name: 'Chobani Stadium', district: 'Kadıköy', x: 56, y: 76,
          image: 'fenerbahce/photos/chobani-stadium-walkers.webp', more: ['fenerbahce/photos/chobani-stadium-side.webp'],
          description: 'Fenerbahçe play their home matches at this stadium in Kadıköy.',
          source: 'https://kadikoy.org/kultur-mirasi/fenerbahce-stadyumu' },
        { id: 11, club: 'bjk', name: 'Akaretler Row Houses', district: 'Beşiktaş', x: 52, y: 68,
          image: 'besiktas/photos/akaretler-street.webp', more: ['besiktas/photos/akaretler-row-houses.webp'],
          description: 'The Akaretler Row Houses are part of the historic neighbourhood route organised by Beşiktaş.', source: bjkTour },
        { id: 12, club: 'bjk', name: 'İnönü Stadium (former site)', district: 'Dolmabahçe, Beşiktaş', x: 51.7, y: 69.25,
          image: 'besiktas/inonu.webp',
          description: 'İnönü Stadium opened in 1947. Tüpraş Stadium stands on the same site today.',
          source: 'https://bjk.com.tr/tr/cms/tarihce/2/58/' },
        { id: 13, club: 'bjk', name: 'Barbaros Hayreddin Pasha Monument', district: 'Beşiktaş Square', x: 53, y: 68,
          image: 'besiktas/barbaros.webp',
          description: 'The Barbaros Hayreddin Pasha Monument in Beşiktaş Square is one of the stops on the club’s neighbourhood tour.', source: bjkTour },
        { id: 14, club: 'bjk', name: 'Ağaçlı Yol (Tree-Lined Road)', district: 'Dolmabahçe, Beşiktaş', x: 52, y: 69,
          image: 'besiktas/photos/agacli-yol-night.webp', more: ['besiktas/agacli-yol.webp', 'besiktas/photos/agacli-yol-1927-ertugrul.webp', 'besiktas/photos/agacli-yol-1929-palace.webp'],
          description: 'The route Beşiktaş fans take when walking to the stadium on matchdays.',
          source: 'https://nek.istanbul.edu.tr/ekos/TEZ/ET004155.pdf' },
        { id: 15, club: 'bjk', name: 'Eagle Statue (İskele Square)', district: 'İskele Square, Beşiktaş', x: 53.2, y: 68.3,
          image: 'https://upload.wikimedia.org/wikipedia/commons/6/6e/Be%C5%9Fikta%C5%9F_Kartal_heykeli_IMG_0633.jpg', photoSource: 'https://commons.wikimedia.org/wiki/File:Be%C5%9Fikta%C5%9F_Kartal_heykeli_IMG_0633.jpg', photographer: 'Ygmr01', photoLicense: 'https://creativecommons.org/licenses/by-sa/4.0/',
          description: 'This steel eagle by Bülent Çınar was installed in Beşiktaş İskele Square in 2023 to mark the club’s 120th anniversary. It is not the same work as the older Eagle Statue in Köyiçi.', source: 'https://bjk.com.tr/tr/haber/87492/kartal-heykelinin-acilis-toreni-yapildi.html' },
        { id: 16, club: 'gs', name: 'Taksim Square', district: 'Beyoğlu', x: 50.75, y: 69.6,
          image: 'galatasaray/photos/nostalgic-tram.webp',
          description: 'The nostalgic tram starts its run down İstiklal Street here, beside the Republic Monument.' },
        { id: 17, club: 'gs', name: 'İstiklal Street', district: 'Beyoğlu', x: 50.35, y: 69.9,
          image: 'galatasaray/photos/istiklal-street.webp',
          description: 'The main street of Beyoğlu. Galatasaray High School, where the club was founded, stands halfway along it.' },
        { id: 18, club: 'gs', name: 'Galata Tower', district: 'Beyoğlu', x: 50.2, y: 71.3,
          image: 'galatasaray/photos/galata-tower-street.webp',
          description: 'The medieval stone tower above the old quarter of Galata, seen from the narrow street below it.' },
        { id: 19, club: 'gs', name: 'Galatasaray University', district: 'Ortaköy, Beşiktaş', x: 53.3, y: 67.5,
          image: 'galatasaray/photos/galatasaray-university.webp',
          description: 'The university carries the same name and colours as the school. Its gate is on the Bosphorus road in Ortaköy.' },
        { id: 20, club: 'gs', name: 'Galatasaray Stadium Museum', district: 'RAMS Park, Seyrantepe', x: 51.1, y: 60,
          image: 'galatasaray/photos/museum-trophies.webp', more: ['galatasaray/photos/uefa-cup.webp'],
          description: 'The club shows its trophies here, among them the UEFA Cup won against Arsenal in Copenhagen on 17 May 2000.' },
        { id: 21, club: 'fb', name: 'Statues of Chobani Stadium', district: 'Kadıköy', x: 56.15, y: 76.3,
          image: 'fenerbahce/photos/lefter-statue.webp', more: ['fenerbahce/photos/can-bartu-statue.webp', 'fenerbahce/photos/alex-statue.webp', 'fenerbahce/photos/eda-erdem-statue.webp', 'fenerbahce/photos/ataturk-statue.webp'],
          description: 'Lefter Küçükandonyadis, Can Bartu, Alex de Souza and the volleyball captain Eda Erdem stand here in bronze, together with Atatürk.' },
        { id: 22, club: 'fb', name: 'Fenerium', district: 'Chobani Stadium, Kadıköy', x: 55.95, y: 76.15,
          image: 'fenerbahce/photos/fenerium.webp', more: ['fenerbahce/photos/crest.webp'],
          description: 'The club shop at the stadium. The crest and its stars hang on the wall inside.' },
        { id: 23, club: 'fb', name: 'Stadium Underpass', district: 'Kadıköy', x: 55.85, y: 75.85,
          image: 'fenerbahce/photos/stadium-underpass.webp',
          description: 'A short underpass beside the stadium with painted walls and yellow and navy columns.' },
        { id: 24, club: 'fb', name: '“Only Fenerbahçe” Building', district: 'Kadıköy', x: 56.3, y: 75.9,
          image: 'fenerbahce/photos/only-fenerbahce.webp',
          description: 'The banner on this building near the stadium reads “Sadece Fenerbahçe”.' },
        { id: 25, club: 'fb', name: 'Lighthouse Garden', district: 'Kadıköy', x: 55.7, y: 76.4,
          image: 'fenerbahce/photos/lighthouse.webp', more: ['fenerbahce/photos/lighthouse-garden.webp'],
          description: '“Fener” means lighthouse. This one stands in a garden near the stadium and carries the sign of the 100th year of the Republic.' },
        { id: 26, club: 'fb', name: 'Painted Walls of Kadıköy', district: 'Kadıköy', x: 55.45, y: 76.0,
          image: 'fenerbahce/photos/legends-mural.webp', more: ['fenerbahce/photos/alemde-fener.webp'],
          description: 'Murals in club colours. The largest shows three portraits and the line “Those who create the legend are immortal”.' },
        { id: 27, club: 'fb', name: 'The Boot Telephone', district: 'Kadıköy', x: 55.3, y: 76.0,
          image: 'fenerbahce/photos/boot-phone-box.webp',
          description: 'A street telephone hood in the shape of a blue and yellow football boot.' },
        { id: 28, club: 'fb', name: 'Fenerliler Köftecisi', district: 'Kadıköy', x: 56.4, y: 76.5,
          image: 'fenerbahce/photos/fenerliler-kofte.webp',
          description: 'A meatball shop with a sign in the colours of Fenerbahçe.' },
        { id: 29, club: 'fb', name: 'Yoğurtçu Park', district: 'Kadıköy', x: 55.2, y: 76.6,
          image: 'fenerbahce/photos/yogurtcu-park.webp', more: ['fenerbahce/photos/yogurtcu-bench.webp', 'fenerbahce/photos/yogurtcu-bike-path.webp'],
          description: 'The park between the centre of Kadıköy and the stadium. The statue of Alex stood here from 2012 to 2024.' },
        { id: 30, club: 'fb', name: 'Kurbağalıdere Moorings', district: 'Kadıköy', x: 55.4, y: 77.0,
          image: 'fenerbahce/photos/yogurtcu-marina.webp',
          description: 'Small boats on the creek that runs past the park and the stadium.' },
        { id: 31, club: 'fb', name: 'Kadıköy Square', district: 'Kadıköy', x: 53.9, y: 76.6,
          image: 'fenerbahce/photos/kadikoy-square.webp',
          description: 'Ferries, buses and the metro meet here. For many fans the walk to the stadium starts at this square.' },
        { id: 32, club: 'fb', name: 'Atatürk Monument', district: 'Kadıköy', x: 53.6, y: 76.3,
          image: 'fenerbahce/photos/kadikoy-ataturk-monument.webp',
          description: 'The monument on the shore, beside the ferry piers.' },
        { id: 33, club: 'fb', name: 'Kadıköy Shore', district: 'Kadıköy', x: 53.4, y: 75.9,
          image: 'fenerbahce/photos/kadikoy-shore.webp',
          description: 'The view across the bay to Haydarpaşa station.' },
        { id: 34, club: 'bjk', name: 'Tüpraş Stadium', district: 'Dolmabahçe, Beşiktaş', x: 51.65, y: 69.2,
          image: 'besiktas/photos/tupras-stadium-come-to-besiktas.webp', more: ['besiktas/photos/tupras-stadium-road.webp', 'besiktas/photos/tupras-stadium-clock-tower.webp', 'besiktas/photos/come-to-fc27.webp', 'besiktas/photos/the-worlds-game.webp'],
          description: 'The home of Beşiktaş since 11 April 2016, when they beat Bursaspor 3–2 in the first match.' },
        { id: 35, club: 'bjk', name: 'Stadium Eagle Statue', district: 'Tüpraş Stadium, Dolmabahçe', x: 51.75, y: 69.35,
          image: 'besiktas/photos/eagle-statue-stadium.webp', more: ['besiktas/photos/eagle-wings.webp'],
          description: 'The eagle stands on a football. Its plaque reads “In memory of the third star” and is dated 3 June 2017.' },
        { id: 36, club: 'bjk', name: 'Beşiktaş JK Museum', district: 'Tüpraş Stadium, Dolmabahçe', x: 51.62, y: 69.45,
          image: 'besiktas/photos/museum-sign.webp', more: ['besiktas/photos/museum-ataturk-bust.webp', 'besiktas/photos/museum-republic-100.webp'],
          description: 'The museum fills 1,650 square metres on two floors of the stadium: shirts, medals, trophies and film.' },
        { id: 37, club: 'bjk', name: '1903 Coffee Co.', district: 'Tüpraş Stadium, Dolmabahçe', x: 51.8, y: 69.15,
          image: 'besiktas/photos/cafe-1903.webp', more: ['besiktas/photos/cafe-reflection.webp', 'besiktas/photos/cafe-terrace.webp', 'besiktas/photos/club-van.webp'],
          description: 'The café at the stadium takes its name from the founding year of the club.' },
        { id: 38, club: 'bjk', name: 'Eagle Statue (Köyiçi)', district: 'Beşiktaş market', x: 52.75, y: 68.0,
          image: 'besiktas/photos/eagle-square.webp',
          description: 'The older eagle, in the middle of the market streets. Fans meet here before a match.' },
        { id: 39, club: 'bjk', name: 'Şair Nedim Street', district: 'Beşiktaş', x: 52.3, y: 67.7,
          image: 'besiktas/photos/sair-nedim-street-sign.webp',
          description: 'One of the two sloping streets of the Akaretler row houses.' },
        { id: 40, club: 'bjk', name: 'Dolmabahçe Mosque', district: 'Beşiktaş', x: 51.5, y: 69.75,
          image: 'besiktas/photos/dolmabahce-mosque.webp',
          description: 'The mosque on the shore, just below the stadium.' },
        { id: 41, club: 'bjk', name: 'Dolmabahçe Palace', district: 'Beşiktaş', x: 52.2, y: 69.3,
          image: 'besiktas/photos/dolmabahce-palace.webp',
          description: 'The palace on the Bosphorus. Its long garden wall follows the road that fans take to the stadium.' },
        { id: 42, club: 'bjk', name: 'Kabataş Fountain', district: 'Kabataş, Beyoğlu', x: 51.3, y: 69.95,
          image: 'besiktas/photos/kabatas-fountain.webp',
          description: 'A carved marble fountain on the walk from Kabataş to the stadium.' },
        { id: 43, club: 'bjk', name: 'Kabataş Kiosk', district: 'Kabataş, Beyoğlu', x: 51.3, y: 69.9,
          image: 'besiktas/photos/kabatas-kiosk.webp',
          description: 'A round historic stone building that has café tables around it today.' },
        { id: 44, club: 'bjk', name: 'Kabataş Shore', district: 'Kabataş, Beyoğlu', x: 51.15, y: 70.2,
          image: 'besiktas/photos/kabatas-shore.webp',
          description: 'The park beside the ferry piers. Many fans arrive here by tram, funicular or ferry.' }
    ];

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

    function setMapZoom(nextZoom) {
        if (!viewport) return;
        const previous = zoom;
        const oldWidth = map.clientWidth || 1;
        const oldHeight = map.clientHeight || 1;
        const centerX = previous === 1 ? 0.52 : (viewport.scrollLeft + viewport.clientWidth / 2) / oldWidth;
        const centerY = previous === 1 ? 0.70 : (viewport.scrollTop + viewport.clientHeight / 2) / oldHeight;

        zoom = Math.max(1, Math.min(10, nextZoom));
        map.style.width = zoom * 100 + '%';
        // which district names fit depends on the size of the map
        map.classList.toggle('near', map.clientWidth > 1600);
        map.classList.toggle('close', map.clientWidth > 3400);
        viewport.classList.toggle('zoomed', zoom > 1);
        viewport.scrollLeft = zoom === 1 ? 0 : centerX * map.clientWidth - viewport.clientWidth / 2;
        viewport.scrollTop = zoom === 1 ? 0 : centerY * map.clientHeight - viewport.clientHeight / 2;
        if (zoomValue) zoomValue.textContent = zoom * 100 + '%';
        if (zoomIn) zoomIn.disabled = zoom >= 10;
        if (zoomOut) zoomOut.disabled = zoom <= 1;
        if (zoomReset) zoomReset.disabled = zoom === 1;
        displayMarkers();
    }

    if (viewport && zoomIn && zoomOut && zoomReset) {
        zoomIn.addEventListener('click', () => setMapZoom(zoom < 4 ? zoom + 1 : zoom + 2));
        zoomOut.addEventListener('click', () => setMapZoom(zoom > 4 ? zoom - 2 : zoom - 1));
        zoomReset.addEventListener('click', () => setMapZoom(1));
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

    function visiblePlaces() {
        return places.filter(place => activeFilter === 'all' || place.club === activeFilter);
    }

    function photo(place, small) {
        if (!place.image) return '<p>No photo added yet.</p>';
        const url = place.image.startsWith('https://') ? place.image : 'images/' + (small ? place.image.replace('/photos/', '/thumbs/') : place.image);
        const credit = place.photoSource ? `<p class="place-photo-credit"><a href="${place.photoSource}" target="_blank" rel="noopener noreferrer">${place.photographer} · Wikimedia Commons</a> · <a href="${place.photoLicense}" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · Cropped to fit the screen.</p>` : '';
        return `<img src="${url}" alt="${place.name}" loading="lazy" referrerpolicy="no-referrer">${credit}`;
    }

    // Small photos under the large one; selecting one swaps the large photo
    function morePhotos(place) {
        const row = document.createElement('div');
        row.className = 'place-photos';
        [place.image, ...place.more].forEach((image, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-label', 'Photo ' + (index + 1) + ' of ' + (place.more.length + 1));
            button.innerHTML = `<img src="images/${image.replace('/photos/', '/thumbs/')}" alt="">`;
            button.addEventListener('click', () => { details.querySelector('img').src = 'images/' + image; });
            row.appendChild(button);
        });
        return row;
    }

    function resetDetails() {
        details.innerHTML = '<h2 class="small-title">Place details</h2><p>Select a marker or one of the place cards below.</p><p>The map is schematic. Nearby places may be grouped under one marker.</p>';
    }

    function showPlaceDetails(place, scroll) {
        selectedId = place.id;
        openPlace(place.id);
        details.innerHTML = `
            ${photo(place)}
            <p class="eyebrow">${clubs[place.club]} · ${place.district}</p>
            <h2 class="small-title">${place.name}</h2>
            <p>${place.description}</p>
            <p>${place.source ? `<a class="text-link" href="${place.source}" target="_blank" rel="noopener noreferrer">Content source ↗</a>` : `<a class="text-link" href="gallery.html?club=${place.club}">More in the gallery</a>`}</p>
        `;
        if (place.more) details.querySelector('img').after(morePhotos(place));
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
        });
    }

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
        details.innerHTML = `<h2 class="small-title">${group.items.length} places in this area</h2><p>Select a place from the list, or zoom in to separate the markers.</p>`;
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

    function displayPlaces() {
        list.innerHTML = '';
        visiblePlaces().forEach(place => {
            const card = document.createElement('article');
            card.className = 'place-card ' + place.club;
            card.innerHTML = `
                ${photo(place, true)}
                <p class="eyebrow">${clubs[place.club]}</p>
                <h3>${place.name}</h3>
                <p>${place.district}</p>
                <button type="button" class="btn secondary-btn" data-id="${place.id}" aria-pressed="false">Place details</button>
            `;
            card.querySelector('button').addEventListener('click', () => showPlaceDetails(place, true));
            list.appendChild(card);
        });
        displayMarkers();
    }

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

    window.addEventListener('resize', displayMarkers);
    resetDetails();
    displayPlaces();
    if (viewport) {
        setMapZoom(1);
        // Start close to the Bosphorus, where most of the places are
        window.addEventListener('load', () => setMapZoom(viewport.clientWidth < 600 ? 6 : 3));
    }
}

initUnitedMap();
const requestedMapClub = new URLSearchParams(location.search).get('club');
if (['gs', 'fb', 'bjk'].includes(requestedMapClub)) {
    document.querySelector('#map .filter-btn[data-filter="' + requestedMapClub + '"]')?.click();
}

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

    const words = {
        bjk: ['black', 'white', 'eagle', 'wings', 'talon', 'ferry', 'shore', 'coast', 'march', 'loyal', 'voice', 'title', 'squad', 'match', 'derby', 'pitch', 'glory', 'brave', 'chant', 'crowd', 'shirt', 'scarf', 'proud', 'coach', 'score'],
        fb: ['light', 'birds', 'ferry', 'shore', 'coast', 'boats', 'sails', 'rower', 'beach', 'goals', 'heart', 'title', 'squad', 'match', 'derby', 'pitch', 'glory', 'brave', 'chant', 'crowd', 'shirt', 'scarf', 'proud', 'coach', 'score'],
        gs: ['lions', 'tower', 'crown', 'flame', 'stars', 'medal', 'final', 'super', 'metro', 'roars', 'champ', 'title', 'squad', 'match', 'derby', 'pitch', 'glory', 'brave', 'chant', 'crowd', 'shirt', 'scarf', 'proud', 'coach', 'score']
    };
    const titles = { gs: 'GS Wordle', fb: 'FB Wordle', bjk: 'BJK Wordle' };
    const statusLabels = { correct: 'correct position', present: 'wrong position', absent: 'not in the word' };
    const priority = { absent: 1, present: 2, correct: 3 };

    const board = document.getElementById('wordle-board');
    const keyboard = document.getElementById('wordle-keyboard');
    const message = document.getElementById('wordle-message');
    const title = document.getElementById('wordle-title');
    const attempts = document.getElementById('wordle-attempts');
    const score = document.getElementById('wordle-score');
    const reset = document.getElementById('wordle-reset');
    const tabs = section.querySelectorAll('button.wordle-tab');
    if (!board || !keyboard || !message || !title || !attempts || !score || !reset) return;

    let activeClub = 'gs';
    const games = {};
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
    }
    let draftSaveTimer;
    function saveWordleSession() {
        clearTimeout(draftSaveTimer);
        try { sessionStorage.setItem(wordleSessionKey, JSON.stringify(games)); }
        catch (error) {}
    }

    function scheduleDraftSave() {
        clearTimeout(draftSaveTimer);
        draftSaveTimer = setTimeout(saveWordleSession, 180);
    }
    window.addEventListener('pagehide', saveWordleSession);

    function normalize(text) {
        return text.normalize('NFC').toUpperCase().replace('İ', 'I');
    }

    function startWordle(club) {
        const previous = games[club]?.answer;
        const pool = words[club].map(normalize).filter(word => word !== previous);
        const answer = pool[Math.floor(Math.random() * pool.length)];
        games[club] = { answer, guesses: [], draft: '', finished: false, points: 0,
            message: 'Type a five-letter word.' };
    }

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

    function updateWordleCell(row, col) {
        const game = games[activeClub];
        const cell = cells[row][col];
        const entry = game.guesses[row];
        const letter = entry ? entry.word[col] : (!game.finished && row === game.guesses.length ? game.draft[col] || '' : '');
        const status = entry ? entry.result[col] : '';
        cell.textContent = letter;
        const active = !entry && !game.finished && row === game.guesses.length;
        cell.className = 'wordle-cell' + (status ? ' ' + status : '')
            + (active && letter ? ' typed' : '') + (active && col === game.draft.length ? ' cursor' : '');
        cell.setAttribute('aria-label', 'Guess ' + (row + 1) + ', ' + (entry ? letter + ': ' + statusLabels[status] : 'letter ' + (col + 1) + ': ' + (letter || 'empty')));
    }

    function updateWordleBoard() {
        for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 5; col++) {
                cells[row][col].style.animationDelay = '';
                updateWordleCell(row, col);
            }
        }
    }

    function updateDraftRow() {
        const game = games[activeClub];
        const row = game.guesses.length;
        if (game.finished || row >= 6) return;
        for (let col = 0; col < 5; col++) updateWordleCell(row, col);
    }

    const keyRows = ['Q W E R T Y U I O P', 'A S D F G H J K L', 'Z X C V B N M'];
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
                    button.setAttribute('aria-label', letter === '↵' ? 'Submit guess' : 'Delete last letter');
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

    let revealTimers = [];
    function flipLastRow() {
        const row = games[activeClub].guesses.length - 1;
        message.textContent = '';
        cells[row].forEach((cell, col) => {
            const finalClass = cell.className;
            cell.className = 'wordle-cell';
            cell.style.animationDelay = col * 260 + 'ms';
            cell.classList.add('flip');
            revealTimers.push(setTimeout(() => { cell.className = finalClass + ' flip'; }, col * 260 + 250));
        });
        revealTimers.push(setTimeout(() => {
            cells[row].forEach(cell => { cell.classList.remove('flip'); cell.style.animationDelay = ''; });
            message.textContent = games[activeClub].message;
            updateKeyboard();
        }, 4 * 260 + 540));
    }

    function renderWordle(animate = false) {
        const game = games[activeClub];
        title.textContent = titles[activeClub];
        attempts.textContent = game.guesses.length;
        score.textContent = game.points;
        message.textContent = game.message;
        revealTimers.forEach(clearTimeout);
        revealTimers = [];
        updateWordleBoard();
        const reveal = animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reveal) flipLastRow(); else updateKeyboard();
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
        const guess = game.draft;
        if (!/^[A-Z]{5}$/.test(guess)) {
            game.message = 'The word must have 5 letters.';
            message.textContent = game.message;
            return;
        }
        if (game.guesses.some(entry => entry.word === guess)) {
            game.message = 'You have already tried this word.';
            message.textContent = game.message;
            return;
        }
        const result = evaluateWordleGuess(guess, game.answer);
        game.guesses.push({ word: guess, result });
        game.draft = '';
        if (guess === game.answer) {
            game.finished = true;
            game.points = 110 - game.guesses.length * 10;
            game.message = `Congratulations! You won ${game.points} points.`;
        } else if (game.guesses.length === 6) {
            game.finished = true;
            game.message = 'No guesses left. The word was: ' + game.answer;
        } else {
            game.message = `Guesses left: ${6 - game.guesses.length}`;
        }
        renderWordle(true);
        if (game.finished) {
            const tries = game.guesses.length;
            // wait until the letters have turned over
            finishGame({ sticker: 'wordle', headline: tries === 1 ? 'Reader solves the Wordle with the first guess' : 'Reader solves the Wordle in ' + tries + ' guesses', won: guess === game.answer, wait: 1800 });
        }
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
        updateDraftRow();
        scheduleDraftSave();
    }

    document.addEventListener('keydown', event => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.target.closest('input, select, textarea')) return;
        if (event.key === 'Enter') {
            const control = event.target.closest('button, a, summary');
            if (control && !control.classList.contains('key')) return;
            event.preventDefault();
            useKey('↵');
        } else if (event.key === 'Backspace') {
            event.preventDefault();
            useKey('⌫');
        } else if (event.key.length === 1) {
            const letter = normalize(event.key);
            if (/^[A-Z]$/.test(letter)) useKey(letter);
        }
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
        GK: 'Goalkeeper', LB: 'Left back', CB: 'Centre back', RB: 'Right back',
        CM: 'Central midfielder', CDM: 'Defensive midfielder',
        LW: 'Left winger', ST: 'Striker', RW: 'Right winger'
    };
    const lines = {
        GK: 'goalkeeper', LB: 'defence', CB: 'defence', RB: 'defence',
        CM: 'midfield', CDM: 'midfield', LW: 'attack', ST: 'attack', RW: 'attack'
    };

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

    let remaining = [];
    let currentPlayer = null;
    let squad = {};
    let total = 0;
    let rolling = false;
    let timer;
    const originalSlots = slots.map(slot => slot.innerHTML);
    const originalLabels = slots.map(slot => slot.getAttribute('aria-label') || slot.dataset.position);

    function basePosition(position) {
        return position.replace(/[12]$/, '');
    }

    function randomIndex(array) {
        return Math.floor(Math.random() * array.length);
    }

    function createDeck() {
        const deck = [];
        const required = ['GK', 'LB', 'CB', 'CB', 'RB', 'CDM', 'CM', 'CM', 'LW', 'ST', 'RW'];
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
            image.src = 'images/logos/' + club + '.png';
            image.alt = clubNames[club] + ' logo';
            image.hidden = false;
        } else {
            byId('player-name').textContent = '?';
            byId('player-club').textContent = 'Who is your next player?';
            byId('player-position').textContent = '';
            image.hidden = true;
            image.removeAttribute('src');
        }
    }

    function rollDice() {
        if (rolling || currentPlayer || !remaining.length) return;
        rolling = true;
        updateStats();
        message.textContent = 'Rolling the dice…';
        timer = setTimeout(() => {
            currentPlayer = remaining.splice(randomIndex(remaining), 1)[0];
            dice.textContent = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][randomIndex([1,2,3,4,5,6])];
            rolling = false;
            showPlayer();
            message.textContent = 'Choose an empty position on the pitch. Your choice will be locked.';
            updateStats();
            slots.find(slot => !slot.disabled)?.focus({ preventScroll: true });
        }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450);
    }

    function finishSquad() {
        byId('final-squad-score').textContent = total + ' / 110';
        result.hidden = false;
        message.textContent = 'All 11 players placed. Your squad score: ' + total + '/110.';
        resetButton.focus({ preventScroll: true });
        finishGame({ sticker: 'blind', headline: 'Reader’s eleven scores ' + total + ' out of 110', won: true, wait: 600 });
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
        slot.setAttribute('aria-label', label + ': ' + name + ', ' + points + ' points');
        currentPlayer = null;
        showPlayer();
        updateStats();
        if (Object.keys(squad).length === 11) finishSquad();
        else {
            message.textContent = name + ' placed. +' + points + ' points. Roll again.';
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
        slots.forEach((slot, index) => {
            slot.innerHTML = originalSlots[index];
            slot.setAttribute('aria-label', originalLabels[index]);
            slot.classList.remove('filled', 'gs', 'fb', 'bjk');
        });
        result.hidden = true;
        byId('final-squad-score').textContent = '0';
        message.textContent = 'Roll the dice to start.';
        showPlayer();
        updateStats();
    }

    const note = document.createElement('p');
    note.className = 'leaderboard-note';
    note.textContent = 'A selection from the 2026–27 squads (December 2026; not updated live). Natural position: 10, same line: 5, other: 0 points. Maximum 110. The dice is only visual; players are drawn at random from a balanced pool.';
    section.querySelector('.section-heading')?.appendChild(note);
    const rosterSources = document.createElement('p');
    rosterSources.className = 'leaderboard-note';
    rosterSources.innerHTML = 'Squad sources: <a class="text-link" href="https://www.galatasaray.org/pl/futbol-takim-kadrosu/9" target="_blank" rel="noopener noreferrer">GS</a> · <a class="text-link" href="https://www.sporx.com/fenerbahce-mac-kadrosu" target="_blank" rel="noopener noreferrer">FB</a> · <a class="text-link" href="https://beinsports.com.tr/takim/besiktas/kadro" target="_blank" rel="noopener noreferrer">BJK</a>';
    note.after(rosterSources);
    rollButton.addEventListener('click', rollDice);
    resetButton.addEventListener('click', resetSquad);
    slots.forEach(slot => slot.addEventListener('click', () => placePlayer(slot)));
    resetSquad();
}

initBlindXI();

function initUnitedQuiz() {
    const section = document.getElementById('quiz');
    if (!section) return;
    const el = id => document.getElementById(id);
    const start = el('quiz-start');
    const content = el('quiz-content');
    const result = el('quiz-result');
    const optionsBox = el('quiz-options');
    const feedback = el('quiz-feedback');
    const next = el('next-question');
    const progress = el('quiz-progress');
    const title = el('quiz-question');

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

    const questions = [
        ['gs', 'In which year was Galatasaray founded?', '1905', '1903', '1907', '1911', 'gs'],
        ['gs', 'Who was the founding president of Galatasaray?', 'Ali Sami Yen', 'Süleyman Seba', 'Ziya Songülen', 'Lütfi Kırdar', 'gs'],
        ['gs', 'At which school was Galatasaray founded?', 'Galatasaray High School', 'Saint Joseph High School', 'Kabataş Boys’ High School', 'Istanbul Boys’ High School', 'gs'],
        ['gs', 'What were Galatasaray’s first club colours?', 'Red and white', 'Yellow and red', 'Yellow and navy', 'Black and white', 'gsYears'],
        ['gs', 'In which year was the yellow and red kit first worn?', '1908', '1905', '1912', '1923', 'gsColors'],
        ['gs', 'Who did Galatasaray beat in the 2000 UEFA Cup final?', 'Arsenal', 'Chelsea', 'Liverpool', 'Barcelona', 'gsEurope'],
        ['gs', 'Who were Galatasaray’s opponents in the 2000 UEFA Super Cup?', 'Real Madrid', 'Bayern Munich', 'Milan', 'Manchester United', 'gsSuper'],
        ['gs', 'In which district was Galatasaray’s old Ali Sami Yen Stadium?', 'Mecidiyeköy', 'Kadıköy', 'Dolmabahçe', 'Üsküdar', 'gsStadium'],
        ['gs', 'In which year did the old Ali Sami Yen Stadium host its last official match?', '2011', '2005', '2008', '2016', 'gsStadium'],
        ['gs', 'To which area did the team move after the old Ali Sami Yen Stadium?', 'Seyrantepe', 'Kuşdili', 'Akaretler', 'Bostancı', 'gsStadium'],

        ['fb', 'In which year was Fenerbahçe founded?', '1907', '1903', '1905', '1912', 'fb'],
        ['fb', 'Who was the first president of Fenerbahçe?', 'Ziya Songülen', 'Ali Sami Yen', 'Hakkı Yeten', 'Faruk Süren', 'fb'],
        ['fb', 'Which colours were chosen when Fenerbahçe was founded?', 'Yellow and white', 'Yellow and navy', 'Red and white', 'Black and yellow', 'fb'],
        ['fb', 'In which year did Fenerbahçe switch to yellow and navy?', '1909', '1903', '1918', '1923', 'fb'],
        ['fb', 'In which Istanbul neighbourhood was Fenerbahçe’s founding meeting held?', 'Moda', 'Florya', 'Akaretler', 'Kuruçeşme', 'fbEarly'],
        ['fb', 'In which year did Fenerbahçe win the General Harington Cup?', '1923', '1910', '1938', '1959', 'fbCup'],
        ['fb', 'Who were Fenerbahçe’s opponents in the 2007–08 Champions League quarter-finals?', 'Chelsea', 'Arsenal', 'Inter', 'Real Madrid', 'fbEurope'],
        ['fb', 'Which Spanish team did Fenerbahçe knock out to reach the quarter-finals in 2007–08?', 'Sevilla', 'Barcelona', 'Valencia', 'Atlético Madrid', 'fbEurope'],
        ['fb', 'Who was Fenerbahçe’s head coach in the 2007–08 Champions League quarter-finals?', 'Zico', 'Fatih Terim', 'Şenol Güneş', 'Mircea Lucescu', 'fbZico'],
        ['fb', 'Which footballer designed Fenerbahçe’s first badge?', 'Hikmet Topuz', 'Lefter Küçükandonyadis', 'Zeki Rıza Sporel', 'Can Bartu', 'fb'],

        ['bjk', 'In which year was Beşiktaş founded?', '1903', '1905', '1907', '1910', 'bjk'],
        ['bjk', 'What was the first name of Beşiktaş?', 'Beşiktaş Bereket Gymnastics Club', 'Beşiktaş Football Union', 'Dolmabahçe Sports Club', 'Istanbul Gymnastics Union', 'bjk'],
        ['bjk', 'What are the club colours of Beşiktaş?', 'Black and white', 'Yellow and red', 'Yellow and navy', 'Claret and blue', 'bjk'],
        ['bjk', 'With which year does the club’s history link the origin of the Black Eagles nickname?', '1941', '1903', '1923', '1967', 'bjkEagle'],
        ['bjk', 'In which year was the first football match at İnönü Stadium played?', '1947', '1923', '1959', '1966', 'bjkOld'],
        ['bjk', 'Who were Beşiktaş’s opponents in the first match at İnönü Stadium?', 'AIK', 'Arsenal', 'Porto', 'Fenerbahçe', 'bjkOld'],
        ['bjk', 'Who scored the first goal at İnönü Stadium?', 'Süleyman Seba', 'Metin Oktay', 'Can Bartu', 'Rıza Çalımbay', 'bjkOld'],
        ['bjk', 'Which team did Beşiktaş face in the first match at their new stadium?', 'Bursaspor', 'Galatasaray', 'Trabzonspor', 'Fenerbahçe', 'bjkNew'],
        ['bjk', 'In which year did Beşiktaş play their first match at their new stadium?', '2016', '2011', '2013', '2019', 'bjkNew'],
        ['bjk', 'According to the club’s history, in which neighbourhood did Beşiktaş set up its first sports facility and clubhouse?', 'Akaretler', 'Moda', 'Seyrantepe', 'Florya', 'bjkFirst'],

        ['all', 'Which of the Big Three was founded first?', 'Beşiktaş', 'Galatasaray', 'Fenerbahçe', 'All three in the same year', 'bjk'],
        ['all', 'Which of the Big Three won the UEFA Cup in 2000?', 'Galatasaray', 'Fenerbahçe', 'Beşiktaş', 'İstanbulspor', 'gsEurope'],
        ['all', 'Which are the three biggest football clubs in Istanbul?', 'Galatasaray, Fenerbahçe, Beşiktaş', 'Galatasaray, Kasımpaşa, Başakşehir', 'Beşiktaş, Bursaspor, Trabzonspor', 'Fenerbahçe, Göztepe, Altay', 'cityFootball'],
        ['all', 'Which of the Big Three plays its home matches in Kadıköy?', 'Fenerbahçe', 'Galatasaray', 'Beşiktaş', 'None of them', 'cityFootball'],
        ['all', 'In which year did the National League, the basis of today’s Süper Lig, begin?', '1959', '1923', '1947', '1967', 'league'],
        ['all', 'Which club won the first National League in 1959?', 'Fenerbahçe', 'Beşiktaş', 'Galatasaray', 'İstanbulspor', 'league'],
        ['all', 'Which two teams played the first National League match in 1959?', 'İzmirspor and Beykoz', 'Galatasaray and Fenerbahçe', 'Beşiktaş and Galatasaray', 'Fenerbahçe and Altay', 'tffFirst'],
        ['all', 'In which year was the Turkish Football Federation founded?', '1923', '1907', '1938', '1959', 'tff'],
        ['all', 'Against which country did the Turkish national team play its first international match?', 'Romania', 'Germany', 'Italy', 'England', 'tff'],
        ['all', 'In which city did the Turkish national team play its first international match?', 'Istanbul', 'Ankara', 'İzmir', 'Bursa', 'tff']
    ];

    let round = [];
    let index = 0;
    let correct = 0;
    let score = 0;
    let answered = false;
    let finished = false;
    const pointsPerAnswer = 10;

    function shuffle(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function startQuiz() {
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
        next.textContent = index === round.length - 1 ? 'See Result' : 'Next Question';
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
                button.textContent += ' ✓ Correct answer';
            } else if (button.dataset.answer === choice) {
                button.classList.add('wrong');
                button.textContent += ' ✗ Wrong';
            }
        });
        feedback.textContent = choice === answer ? 'Correct! +10 points. ' : 'Wrong. Correct answer: ' + answer + '. ';
        const source = document.createElement('a');
        source.href = sources[question[6]];
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.textContent = 'Source ↗';
        feedback.appendChild(source);
        el('quiz-score').textContent = score;
        progress.value = index + 1;
        next.disabled = false;
        next.focus({ preventScroll: true });
    }

    function finishQuiz() {
        if (finished) return;
        finished = true;
        el('quiz-correct').textContent = correct + ' / ' + round.length;
        el('quiz-final-score').textContent = score + ' / ' + round.length * pointsPerAnswer;
        content.hidden = true;
        result.hidden = false;
        const missing = 10 - correct;
        let note = result.querySelector('.quiz-again');
        if (!note) {
            note = document.createElement('p');
            note.className = 'quiz-again';
            el('quiz-restart').before(note);
        }
        note.textContent = missing > 0 ? `${missing} more right ${missing === 1 ? 'answer' : 'answers'} and the headline was yours. Try again?` : '';
        el('quiz-restart').focus({ preventScroll: true });
        finishGame({ sticker: 'quiz', headline: 'Reader gives ' + correct + ' right answers out of ' + round.length, won: missing <= 0, wait: 600 });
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
        el('start-quiz').focus({ preventScroll: true });
    });

    progress.setAttribute('aria-label', 'Number of questions answered');
}

initUnitedQuiz();

function initUnitedStories() {
    const grid = document.getElementById('stories-grid');
    if (!grid) return;

    const clubNames = { all: 'All', gs: 'Galatasaray', fb: 'Fenerbahçe', bjk: 'Beşiktaş', united: 'Shared memory' };
    const stories = [
        { club: 'gs', year: '2000', type: 'Documented event', title: 'Two European trophies in 2000', image: 'galatasaray/photos/uefa-cup.webp', alt: 'The UEFA Cup trophy at the Galatasaray museum', text: 'Galatasaray won the UEFA Cup in 2000. The same year they beat Real Madrid 2–1 in the UEFA Super Cup. Two goals from Mário Jardel brought the club its second European trophy.', source: 'https://www.uefa.com/uefasupercup/news/0250-0c50f17834ea-0281ce4ac370-1000%E2%80%932000-super-cup-jardel-doubles-up-for-galatasaray/', sourceName: 'UEFA · Super Cup' },
        { club: 'gs', year: '1905', type: 'Club history', title: 'The founding of Galatasaray', image: 'galatasaray/photos/high-school-courtyard.webp', alt: 'Courtyard of Galatasaray High School', text: 'According to Ali Sami Yen’s own account, the idea of starting a club came up in a conversation with his friends during Mehmet Ata Bey’s class at Galatasaray High School.', source: 'https://www.galatasaray.org/s/galatasaray-nasil-kuruldu/13', sourceName: 'Galatasaray · Founding history' },
        { club: 'fb', year: '1923', type: 'Documented event', title: 'General Harington Cup', image: 'fenerbahce/papazin-cayiri.webp', alt: 'Representative image of early football in Kadıköy', text: 'Fenerbahçe won the General Harington Cup match on 29 June 1923. Newspapers of the time reported on the match.', source: 'https://fenerbahcetarihi.org/harington-kupasi/', sourceName: 'Fenerbahçe Tarihi · Newspaper archive' },
        { club: 'bjk', year: '1902–1903', type: 'Club history', title: 'The first sports of Beşiktaş', image: 'besiktas/photos/akaretler-street.webp', alt: 'Representative view of the Beşiktaş neighbourhood', text: 'According to the official history of Beşiktaş, the young people who met in the garden of a mansion in Serencebey were first interested in sports such as gymnastics, wrestling and weightlifting. The Bereket Gymnastics Club, founded in 1903, laid the foundations of today’s Beşiktaş.', source: 'https://bjk.com.tr/tr/cms/tarihce/2/73', sourceName: 'Beşiktaş · Founding history' },
        { club: 'gs', year: '1908', type: 'Club history', title: 'The colours of Galatasaray', image: 'galatasaray/stadium-01.webp', alt: 'The yellow and red stands of Galatasaray', text: 'Galatasaray’s first colours were red and white. The club adopted yellow and red in 1908. According to the club’s own history of its colours, the yellow and red kit was worn in December 1908 against the team of a British ship.', source: 'https://www.galatasaray.org/haber/kulup-haberleri/100-yildir-sari-kirmiziyiz/736', sourceName: 'Galatasaray · History of the colours' },
        { club: 'fb', year: '1951–1953', type: 'Documented event', title: 'Lefter’s years at Fiorentina and Nice', image: 'fenerbahce/photos/lefter-statue.webp', alt: 'Bronze statue of Lefter outside Chobani Stadium', text: 'Lefter Küçükandonyadis played for Fiorentina in the 1951–52 season and for Nice the season after, before returning to Fenerbahçe. The Dereağzı facilities are named after Lefter today.', source: 'https://www.uefa.com/news-media/news/01f9-0e7b835d5660-9d22a85461ef-1000--fenerbahce-favourite-lefter-passes-away/', sourceName: 'UEFA · Lefter’s career' },
        { club: 'bjk', year: '1941', type: 'Club account', title: 'The origin of the Black Eagle nickname', image: 'besiktas/photos/eagle-statue-stadium.webp', alt: 'Eagle statue outside Tüpraş Stadium', text: 'The official history of Beşiktaş links the Black Eagle nickname to a match at Şeref Stadium on 19 January 1941, when a fan named Mehmet Galin chanted that the team played like eagles.', source: 'https://bjk.com.tr/tr/cms/tarihce/2/75/', sourceName: 'Beşiktaş · The Black Eagle story' },
        { club: 'fb', year: '1959–1960', type: 'Documented event', title: 'Fenerbahçe’s ties against Csepel', image: 'fenerbahce/photos/can-bartu-statue.webp', alt: 'Bronze statue of Can Bartu, a Fenerbahçe player of that time', text: 'Fenerbahçe knocked out Csepel of Hungary in the preliminary round of the 1959–60 European Cup. According to UEFA’s football history of Istanbul, this made them the first Istanbul team to win a European tie.', source: 'https://www.uefa.com/uefaeuropaleague/news/01d7-0e711c3aaef3-62b222190006-1000--football-in-istanbul/', sourceName: 'UEFA · Football history of Istanbul' },
        { club: 'bjk', year: '1991–1992', type: 'Documented event', title: 'The unbeaten title of 1991–92', image: 'besiktas/inonu.webp', alt: 'The old İnönü Stadium', text: 'Beşiktaş finished the 1991–92 league season with 23 wins and 7 draws in 30 matches. Winning the title without a single defeat went on record as the first unbeaten championship in the history of the professional league.', source: 'https://www.bjk.com.tr/tr/haber/66498/besiktasimizin_sampiyonluklari.html', sourceName: 'Beşiktaş · Championships' },
        { club: 'united', year: 'One city', type: 'Project note', title: 'Istanbul’s three clubs', image: 'istanbul/hero.webp', alt: 'The Bosphorus and a lit suspension bridge at night', text: 'Galatasaray was founded in Beyoğlu, Fenerbahçe in Kadıköy, and Beşiktaş in the neighbourhood that shares its name. Istanbul United is an independent student project about the history of these three clubs and their places in the city.', source: 'https://www.uefa.com/uefaeuropaleague/news/01d7-0e711c3aaef3-62b222190006-1000--football-in-istanbul/', sourceName: 'UEFA · Football history of Istanbul' }
    ];

    const filters = document.createElement('div');
    filters.className = 'story-filters';
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', 'Filter stories by club');
    const count = document.createElement('p');
    count.className = 'story-count';
    count.setAttribute('role', 'status');
    grid.before(filters, count);

    stories.forEach(story => {
        const card = document.createElement('article');
        card.className = 'story-card ' + story.club;
        card.dataset.club = story.club;
        card.innerHTML = `
            <img src="images/${story.image}" alt="${story.alt}" loading="lazy">
            <div><p class="story-meta">${clubNames[story.club]} · ${story.year}</p>
            <h2>${story.title}</h2>
            <p class="story-text">${story.text}</p>
            <small class="story-photo-note">${story.type}. ${story.club === 'united' ? 'Photo: the Bosphorus.' : 'Photo: related place or representative image.'}</small>
            <a class="text-link" href="${story.source}" target="_blank" rel="noopener noreferrer">${story.sourceName} ↗</a></div>`;
        const image = card.querySelector('img');
        image.addEventListener('error', () => { image.hidden = true; });
        grid.appendChild(card);
    });

    function filterStories(club) {
        let visible = 0;
        grid.querySelectorAll('.story-card').forEach(card => {
            card.hidden = club !== 'all' && card.dataset.club !== club;
            if (!card.hidden) visible++;
            card.classList.toggle('lead', !card.hidden && visible === 1);
        });
        filters.querySelectorAll('button').forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.club === club));
        });
        count.textContent = 'Showing ' + visible + (visible === 1 ? ' story.' : ' stories.');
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
    const requestedClub = new URLSearchParams(location.search).get('club');
    filterStories(Object.hasOwn(clubNames, requestedClub) ? requestedClub : 'all');

    const intro = document.querySelector('#united-story .story-image');
    if (intro) {
        const image = intro.querySelector('img');
        const caption = intro.querySelector('figcaption');
        if (image) image.alt = 'Istanbul United emblem';
        if (caption) caption.textContent = 'Istanbul United — project emblem';
    }
}

function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('nav-links');
    if (!toggle || !menu) return;

    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        toggle.textContent = open ? '×' : '☰';
    }

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (menu.classList.contains('open')) {
                setMenu(false);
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


initUnitedStories();
initMobileMenu();

// Today's date in the line above the masthead
function initEditionDate() {
    const line = document.getElementById('edition-date');
    if (!line) return;
    const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    line.textContent = 'Istanbul, ' + today;
}

// Gallery: club filter, black-and-white or colour, and the large photo viewer
function initGallery() {
    const gallery = document.getElementById('gallery');
    const viewer = document.getElementById('lightbox');
    if (!gallery || !viewer) return;

    const filters = document.querySelectorAll('.gallery-tools .filter-btn');
    function showClub(club) {
        gallery.querySelectorAll('.gallery-club').forEach(section => {
            section.hidden = club !== 'all' && section.dataset.club !== club;
        });
        filters.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.club === club));
        });
    }
    filters.forEach(button => button.addEventListener('click', () => showClub(button.dataset.club)));
    const requested = new URLSearchParams(location.search).get('club');
    if (['gs', 'fb', 'bjk'].includes(requested)) showClub(requested);

    const printToggle = document.getElementById('print-toggle');
    printToggle.addEventListener('click', () => {
        const blackAndWhite = gallery.classList.toggle('halftone');
        printToggle.textContent = blackAndWhite ? 'Print in colour' : 'Print in black and white';
    });

    const image = document.getElementById('lightbox-image');
    let photos = [];
    let current = 0;

    function showPhoto(index) {
        current = (index + photos.length) % photos.length;
        const button = photos[current];
        const caption = button.closest('figure').querySelector('figcaption');
        const section = button.closest('.gallery-club');
        const title = caption.querySelector('b').textContent;
        image.src = button.dataset.full;
        image.alt = button.querySelector('img').alt;
        document.getElementById('lightbox-title').textContent = title;
        document.getElementById('lightbox-caption').textContent = caption.textContent.replace(title, '').trim();
        document.getElementById('lightbox-count').textContent = 'Photo ' + (current + 1) + ' of ' + photos.length;
        document.getElementById('lightbox-club').textContent = section.querySelector('h2').textContent;
        viewer.classList.remove('gs', 'fb', 'bjk');
        viewer.classList.add(section.dataset.club);
    }

    gallery.addEventListener('click', event => {
        const button = event.target.closest('.shot-btn');
        if (!button) return;
        photos = [...gallery.querySelectorAll('.gallery-club:not([hidden]) .shot-btn')];
        showPhoto(photos.indexOf(button));
        viewer.showModal();
    });
    document.getElementById('lightbox-prev').addEventListener('click', () => showPhoto(current - 1));
    document.getElementById('lightbox-next').addEventListener('click', () => showPhoto(current + 1));
    document.getElementById('lightbox-close').addEventListener('click', () => viewer.close());
    document.addEventListener('keydown', event => {
        if (!viewer.open) return;
        if (event.key === 'ArrowLeft') showPhoto(current - 1);
        if (event.key === 'ArrowRight') showPhoto(current + 1);
    });
    viewer.addEventListener('close', () => {
        photos[current].focus();
        photos[current].scrollIntoView({ block: 'nearest' });
    });
}

initEditionDate();
initGallery();
