// Turning the pages of the newspaper: sound, a short movement and the arrow keys.
// Sound: "bookFlip2" from the RPG Audio pack by Kenney (kenney.nl), CC0.
function initPageTurn() {
    const soundButton = document.getElementById('page-sound');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const paperSound = new Audio('page-turn.mp3');
    paperSound.preload = 'auto';
    paperSound.volume = 0.7;
    const turnTime = 420; // milliseconds; the sound is just as long
    let turning = false;

    function showSoundButton() {
        if (soundButton) soundButton.textContent = reader.quiet ? 'Page sound: off' : 'Page sound: on';
    }
    function playSound() {
        if (reader.quiet) return;
        paperSound.currentTime = 0;
        paperSound.play().catch(() => { /* the browser blocked the sound: turn the page without it */ });
    }

    function turnTo(address, back) {
        if (turning) return;
        turning = true;
        playSound();
        if (!calm) {
            const sheet = document.createElement('div');
            sheet.className = back ? 'sheet back' : 'sheet';
            document.body.append(sheet);
        }
        setTimeout(() => { location.href = address; }, reader.quiet && calm ? 0 : turnTime);
    }

    // Every ordinary link to another page of the newspaper
    document.addEventListener('click', event => {
        const link = event.target.closest('a[href]');
        if (!link || event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (link.target || link.hasAttribute('download') || link.protocol !== location.protocol || link.host !== location.host) return;
        if (!link.pathname.endsWith('.html') && !link.pathname.endsWith('/')) return;
        if (link.pathname === location.pathname && link.search === location.search) return;
        event.preventDefault();
        turnTo(link.href, link.classList.contains('turn-back'));
    });

    // The left and right arrow keys turn the page, except where a game needs them
    document.addEventListener('keydown', event => {
        const turn = { ArrowLeft: '.turn-back', ArrowRight: '.turn-on' }[event.key];
        if (!turn || event.repeat || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        if (event.target !== document.body && event.target.id !== 'main-content') return;
        if (document.querySelector('dialog[open], #court, #crossword-grid, #trip')) return;
        document.querySelector(turn)?.click();
    });

    // The browser may keep this page and show it again after "Back"
    window.addEventListener('pageshow', () => {
        turning = false;
        document.querySelectorAll('.sheet').forEach(sheet => sheet.remove());
    });

    soundButton?.addEventListener('click', () => {
        reader.quiet = !reader.quiet;
        saveReader();
        showSoundButton();
        playSound();
    });
    showSoundButton();
}

initPageTurn();
