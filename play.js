// Shared by the three play pages: choosing a team, the canvas, the controls and the scoreboard.
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const chance = probability => Math.random() < probability;
const between = (low, high) => low + Math.random() * (high - low);

// game: { sport, slots: [{ role, label }], start(mine, theirs, stage), step(dt), draw(stage), press(key), release(key) }
function initPlayPage(game) {
    const el = id => document.getElementById(id);
    const players = squadList(game.sport);
    const team = game.slots.map(() => null);
    let openSlot = 0;

    /* ---- choosing the team ---- */
    function renderPicker() {
        el('team-slots').replaceChildren(...game.slots.map((slot, index) => {
            const player = team[index];
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'team-slot' + (player ? ' filled ' + player.club : '');
            button.setAttribute('aria-pressed', String(index === openSlot));
            button.innerHTML = `<span>${slot.label}</span><b>${player ? player.short : 'Choose'}</b><i>${player ? player.power : '–'}</i>`;
            button.addEventListener('click', () => { openSlot = index; renderPicker(); el('team-slots').children[index].focus(); });
            return button;
        }));
        const slot = game.slots[openSlot];
        el('pick-title').textContent = 'Choose: ' + slot.label.toLowerCase();
        el('pick-lists').replaceChildren(...Object.keys(CLUBS).map(club => {
            const list = document.createElement('div');
            list.className = club;
            list.innerHTML = `<h3>${CLUBS[club]}</h3>`;
            players.filter(player => player.club === club && player.roles.includes(slot.role))
                .sort((a, b) => b.power - a.power)
                .forEach(player => list.appendChild(playerButton(player)));
            return list;
        }));
        const chosen = team.filter(Boolean);
        el('team-power').textContent = chosen.length ? average(chosen).toFixed(1) : '–';
        el('start-match').disabled = chosen.length < team.length;
        el('pick-count').textContent = chosen.length + ' of ' + team.length + ' chosen';
    }

    function playerButton(player) {
        const button = document.createElement('button');
        const place = team.indexOf(player);
        button.type = 'button';
        button.className = 'pick-player';
        button.setAttribute('aria-pressed', String(place === openSlot));
        button.disabled = place !== -1 && place !== openSlot;
        button.innerHTML = `<span>${player.name}</span><b>${player.power}</b>`;
        button.addEventListener('click', () => {
            team[openSlot] = player;
            const next = team.indexOf(null);
            if (next !== -1) openSlot = next;
            renderPicker();
            (next === -1 ? el('start-match') : el('team-slots').children[openSlot]).focus({ preventScroll: true });
        });
        return button;
    }

    // Takes the strongest free players of a list, or a random good one when surprise is true
    function fillTeam(slots, pool, taken, surprise) {
        const used = new Set(taken);
        return slots.map(slot => {
            const options = pool.filter(player => player.roles.includes(slot.role) && !used.has(player)).sort((a, b) => b.power - a.power);
            const player = options[surprise ? Math.floor(Math.random() * Math.min(5, options.length)) : 0];
            used.add(player);
            return player;
        });
    }

    el('pick-random').addEventListener('click', () => {
        fillTeam(game.slots, players, [], true).forEach((player, index) => { team[index] = player; });
        renderPicker();
        el('start-match').focus({ preventScroll: true });
    });
    el('pick-clear').addEventListener('click', () => {
        team.fill(null);
        openSlot = 0;
        renderPicker();
    });

    /* ---- the canvas ---- */
    const court = el('court');
    const canvas = el('game-canvas');
    const stage = {
        ctx: canvas.getContext('2d'), width: 0, height: 0, scale: 1, narrow: false,
        input: { x: 0, y: 0, action: false },
        say(text) { el('match-message').textContent = text; },
        score(mine, theirs, clock) {
            el('score-mine').textContent = mine;
            el('score-theirs').textContent = theirs;
            el('match-clock').textContent = clock;
        },
        buttons(action, alt) {
            el('touch-action').textContent = action;
            el('touch-alt').textContent = alt;
            el('touch-alt').hidden = !alt;
        },
        finish
    };
    let running = false;
    let paused = false;
    let lastTime = 0;
    let opponentName = '';

    function resize() {
        stage.narrow = court.clientWidth < 620;
        const [worldWidth, worldHeight] = game.size(stage.narrow);
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        stage.width = worldWidth;
        stage.height = worldHeight;
        court.style.maxWidth = 'max(300px, calc((100vh - 235px) * ' + (worldWidth / worldHeight).toFixed(3) + '))';
        canvas.style.aspectRatio = worldWidth + ' / ' + worldHeight;
        stage.scale = canvas.clientWidth / worldWidth;
        canvas.width = Math.round(canvas.clientWidth * ratio);
        canvas.height = Math.round(canvas.width * worldHeight / worldWidth);
        stage.ctx.setTransform(canvas.width / worldWidth, 0, 0, canvas.width / worldWidth, 0, 0);
        if (running) game.draw(stage);
    }
    window.addEventListener('resize', () => { if (running) resize(); });

    function loop(time) {
        if (!running) return;
        const dt = Math.min(0.034, (time - lastTime) / 1000 || 0);
        lastTime = time;
        if (!paused) {
            game.step(dt, stage);
            if (running) game.draw(stage);
        }
        requestAnimationFrame(loop);
    }

    function setPaused(value) {
        if (!running) return;
        paused = value;
        stage.input.x = stage.input.y = 0;
        stage.input.action = false;
        held.clear();
        el('pause-match').textContent = paused ? 'Continue' : 'Pause';
        el('paused-note').hidden = !paused;
        if (!paused) court.focus({ preventScroll: true });
    }

    function startMatch() {
        const choice = el('opponent').value;
        const pool = players.filter(player => choice === 'mixed' || player.club === choice);
        const rivals = fillTeam(game.slots, pool, team);
        opponentName = choice === 'mixed' ? 'The Rest' : CLUBS[choice];
        el('name-theirs').textContent = opponentName;
        el('power-mine').textContent = 'Power ' + average(team).toFixed(1);
        el('power-theirs').textContent = 'Power ' + average(rivals).toFixed(1);
        el('team-picker').hidden = true;
        el('match-result').hidden = true;
        el('match').hidden = false;
        resize();
        game.start([...team], rivals, stage);
        running = true;
        lastTime = performance.now();
        setPaused(false);
        el('match').scrollIntoView({ block: 'start' });
        requestAnimationFrame(loop);
    }

    function finish(mine, theirs, notes) {
        running = false;
        game.draw(stage);
        const headline = mine > theirs ? 'Your side beat ' + opponentName : mine < theirs ? opponentName + ' beat your side' : 'Your side and ' + opponentName + ' draw';
        el('result-headline').textContent = headline + ', ' + Math.max(mine, theirs) + '–' + Math.min(mine, theirs);
        const gap = theirs - mine;
        const unit = game.sport === 'football' ? 'goal' : 'point';
        const again = gap <= 0 ? '' : gap === 1 ? ` One ${unit} short. That one will keep you awake tonight.` : ` ${gap} ${unit}s short. They are still singing about it.`;
        el('result-notes').textContent = notes + again;
        el('play-again').textContent = gap > 0 ? 'Demand a rematch' : 'Play again';
        el('match-result').hidden = false;
        el('play-again').focus({ preventScroll: true });
        el('match-result').scrollIntoView({ block: 'nearest' });
        finishGame({ sticker: game.sport, headline: 'Reader’s side beat ' + opponentName + ' ' + mine + '–' + theirs, won: gap < 0, wait: 900 });
    }

    el('start-match').addEventListener('click', startMatch);
    el('play-again').addEventListener('click', startMatch);
    el('pause-match').addEventListener('click', () => setPaused(!paused));
    el('change-team').addEventListener('click', () => {
        running = false;
        el('match').hidden = true;
        el('team-picker').hidden = false;
        renderPicker();
        el('team-slots').children[openSlot].focus();
    });

    /* ---- keyboard and touch ---- */
    const held = new Set();
    const directions = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] };
    function readDirections() {
        const sum = [...held].reduce((total, code) => [total[0] + directions[code][0], total[1] + directions[code][1]], [0, 0]);
        const length = Math.hypot(...sum) || 1;
        stage.input.x = sum[0] / length;
        stage.input.y = sum[1] / length;
    }
    function press(key) {
        if (!running || paused) return;
        if (key === 'action') stage.input.action = true;
        game.press(key, stage);
    }
    function release(key) {
        if (key !== 'action' || !stage.input.action) return;
        stage.input.action = false;
        if (running && !paused) game.release(key, stage);
    }
    // The whole page listens, so a click beside the court does not switch the keys off
    const directionOf = event => directions[event.key] ? event.key : event.code;
    document.addEventListener('keydown', event => {
        if (!running || event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.target.closest('input, select, textarea') || document.querySelector('dialog[open]')) return;
        const direction = directionOf(event);
        if (event.target !== court && !directions[direction] && event.target.closest('button, a')) return;
        if (directions[direction]) {
            if (paused) setPaused(false);
            if (document.activeElement !== court) court.focus({ preventScroll: true });
            held.add(direction);
            readDirections();
        } else if (event.code === 'Space') {
            if (!event.repeat) press('action');
        } else if (event.code === 'KeyX') {
            if (!event.repeat) press('alt');
        } else if (/^[1-5]$/.test(event.key)) {
            press(event.key);
        } else if (event.code === 'KeyP') {
            setPaused(!paused);
        } else return;
        event.preventDefault();
    });
    document.addEventListener('keyup', event => {
        if (!running) return;
        const direction = directionOf(event);
        if (directions[direction]) {
            held.delete(direction);
            readDirections();
        } else if (event.code === 'Space') release('action');
    });
    // Leaving the court pauses the match, so keys never go to the wrong place
    court.addEventListener('blur', () => setPaused(true));
    document.addEventListener('visibilitychange', () => { if (document.hidden) setPaused(true); });
    court.addEventListener('pointerdown', event => {
        if (!running) return;
        if (paused) return setPaused(false);
        const box = canvas.getBoundingClientRect();
        game.tap?.((event.clientX - box.left) / stage.scale, (event.clientY - box.top) / stage.scale, stage);
    });

    const pad = el('touch-pad');
    const stick = pad.querySelector('span');
    function movePad(event) {
        const box = pad.getBoundingClientRect();
        const x = (event.clientX - box.left - box.width / 2) / (box.width / 2);
        const y = (event.clientY - box.top - box.height / 2) / (box.height / 2);
        const length = Math.max(1, Math.hypot(x, y));
        stage.input.x = Math.hypot(x, y) < 0.18 ? 0 : x / length;
        stage.input.y = Math.hypot(x, y) < 0.18 ? 0 : y / length;
        stick.style.transform = `translate(${stage.input.x * 32}px, ${stage.input.y * 32}px)`;
    }
    pad.addEventListener('pointerdown', event => {
        event.preventDefault();
        pad.setPointerCapture(event.pointerId);
        movePad(event);
    });
    pad.addEventListener('pointermove', event => { if (pad.hasPointerCapture(event.pointerId)) movePad(event); });
    for (const type of ['pointerup', 'pointercancel']) {
        pad.addEventListener(type, () => {
            stage.input.x = stage.input.y = 0;
            stick.style.transform = '';
        });
    }
    for (const [id, key] of [['touch-action', 'action'], ['touch-alt', 'alt']]) {
        // preventDefault keeps the focus on the court, so the match is not paused
        el(id).addEventListener('pointerdown', event => { event.preventDefault(); press(key); });
        el(id).addEventListener('mousedown', event => event.preventDefault());
        for (const type of ['pointerup', 'pointercancel', 'pointerleave']) el(id).addEventListener(type, () => release(key));
        el(id).addEventListener('contextmenu', event => event.preventDefault());
    }
    pad.addEventListener('mousedown', event => event.preventDefault());
    document.querySelectorAll('[data-press]').forEach(button => {
        button.addEventListener('pointerdown', event => { event.preventDefault(); press(button.dataset.press); });
        button.addEventListener('mousedown', event => event.preventDefault());
    });

    renderPicker();
}

/* ---- drawing helpers ---- */
const INK = '#17181a';
const PAPER = '#f4f3ef';
const YELLOW = '#e3b93c';

function drawText(ctx, text, x, y, size, colour, align = 'center') {
    ctx.font = `700 ${size}px "Archivo Narrow", "Arial Narrow", sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = colour;
    ctx.fillText(text, x, y);
}

// A player seen from above: light discs are the visitor's side, dark discs the opponents
function drawDisc(ctx, player, x, y, radius, isMine, isActive, label) {
    if (isActive) {
        ctx.beginPath();
        ctx.arc(x, y, radius + 7, 0, Math.PI * 2);
        ctx.fillStyle = YELLOW;
        ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = isMine ? PAPER : INK;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = isMine ? CLUB_COLOURS[player.club] : PAPER;
    ctx.stroke();
    drawText(ctx, player.power, x, y + 1, radius * 0.95, isMine ? INK : PAPER);
    if (label) {
        ctx.lineJoin = 'round';
        ctx.lineWidth = 5;
        ctx.strokeStyle = 'rgba(23,24,26,.75)';
        ctx.font = `700 ${label}px "Archivo Narrow", "Arial Narrow", sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeText(player.short, x, y + radius + label * 0.95);
        drawText(ctx, player.short, x, y + radius + label * 0.95, label, '#fff');
    }
}

function drawBall(ctx, x, y, radius, colour = '#fff') {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = colour;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = INK;
    ctx.stroke();
}
