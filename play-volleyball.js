// Volleyball seen from the side: one set to 15, two points clear. The visitor plays on the left.
// Every touch sends the ball along a curve to a known place; what counts is being there and good timing.
const FLOOR = 470;
const NET = 500;
const NET_HEIGHT = 170;
const HOMES = [430, 250, 330, 90, 395, 180]; // setter, opposite, outside 1, outside 2, middle, libero
const SETTER = 0;
const LIBERO = 5;
const ATTACKS = {
    1: { name: 'quick', player: 4, x: 455, time: 0.62, arc: 40, blocked: 0.07, bonus: 0 },
    2: { name: 'outside', player: 2, x: 420, time: 1.0, arc: 130, blocked: 0.15, bonus: 0.05 },
    3: { name: 'opposite', player: 1, x: 390, time: 1.2, arc: 170, blocked: 0.2, bonus: 0.12 }
};
let match = null;

const sideX = (side, x) => side ? 1000 - x : x;
const onCourt = (side, index) => match.teams[side][index];

function prepareServe(side) {
    match.server = side;
    match.phase = 'serve';
    match.wait = 1.4;
    match.meter = null;
    match.touches = 0;
    match.turn[side] = (match.turn[side] + 1) % 5; // the libero does not serve
    match.teams.forEach((team, s) => team.forEach((player, index) => {
        player.home = sideX(s, HOMES[index]);
        player.x = player.home;
        player.jump = 0;
    }));
    const server = onCourt(side, match.turn[side]);
    server.x = server.home = sideX(side, 34);
    match.ball = { x: server.x + (side ? -16 : 16), h: 120 };
    match.receiver = onCourt(1 - side, LIBERO);
}

function fly(to, height, time, arc, then) {
    match.phase = 'flight';
    match.flight = { x: match.ball.x, h: match.ball.h, to, height, time, arc, t: 0, then };
}

function point(side, text, stage) {
    match.score[side]++;
    match.phase = 'point';
    match.wait = 1.7;
    match.next = side;
    match.landing = null;
    match.set = null;
    stage.say(text);
}

// A serve or an attack on its way to one side of the net
function attackFloor(side, target, time, arc, strength, text, stage) {
    const back = [LIBERO, 3][match.touches++ % 2];
    match.receiver = onCourt(side, back);
    match.landing = target;
    if (side === 0) stage.say(text + ' Move ' + match.receiver.short + ' to the mark!');
    else stage.say(text);
    fly(target, 34, time, arc, () => receive(side, target, strength, stage));
}

function receive(side, target, strength, stage) {
    const player = match.receiver;
    match.landing = null;
    let quality;
    if (side === 0) {
        const reach = 40 + (player.power - 60) * 0.7;
        const gap = Math.abs(player.x - target);
        quality = gap > reach ? 0 : clamp(1 - gap / reach * 0.6 - strength * 0.2, 0.2, 1);
    } else {
        quality = chance(clamp(1.02 - strength * 0.62 + (player.power - 80) * 0.012, 0.12, 0.95)) ? between(0.35, 1) : 0;
        if (quality) player.x = target;
    }
    if (!quality) return point(1 - side, (side ? 'On the floor. Point for your side!' : 'On the floor. Point for the opponents.'), stage);
    match.pass = quality;
    match.passing = side;
    match.choice = side ? pickAttack() : 2;
    if (side === 0) stage.say(quality > 0.7 ? 'Perfect pass. Choose an attack: 1 quick, 2 outside, 3 opposite.' : 'Good save. Choose an attack: 2 outside or 3 opposite.');
    const setter = onCourt(side, SETTER);
    fly(setter.home, 125, side ? 0.9 : 1.15, 150, () => setBall(side, stage));
}

const pickAttack = () => match.pass > 0.7 && chance(0.4) ? 1 : chance(0.5) ? 2 : 3;

function setBall(side, stage) {
    if (match.pass <= 0.7 && match.choice === 1) match.choice = 2; // a poor pass rules out the quick attack
    const attack = ATTACKS[match.choice];
    const hitter = onCourt(side, attack.player);
    match.set = { side, attack, hitter, swing: null, late: 0 };
    hitter.home = sideX(side, attack.x - 14);
    stage.say(side ? hitter.short + ' runs in. Press to block as the ball is hit!' : 'Set for ' + hitter.short + '. Hit it when the ball reaches the ring!');
    fly(sideX(side, attack.x), 205, attack.time, attack.arc, () => {
        match.phase = 'hit';
        match.set.late = 0;
        if (side === 1 || match.set.swing !== null) hit(stage);
    });
}

// Seconds between now and the perfect moment of the hit
function hitTiming() {
    return match.phase === 'hit' ? match.set.late : match.flight.time * (1 - match.flight.t);
}

function hit(stage) {
    const { side, attack, hitter, swing } = match.set;
    const other = 1 - side;
    const blocker = onCourt(other, 4);
    hitter.jump = 1;
    const timing = side ? between(0.45, 1) : swing === null ? 0 : clamp(1.12 - swing / 0.22, 0, 1);
    const strength = clamp(0.28 + timing * 0.3 + (hitter.power - 70) * 0.014 + attack.bonus + match.pass * 0.08, 0.1, 1);
    match.set = null;
    if (side === 0 && timing === 0) return attackFloor(1, sideX(1, 200), 1.2, 120, 0.05, hitter.short + ' only pushes it over.', stage);

    // the block at the net
    let block = attack.blocked + (blocker.power - hitter.power) * 0.006 + (1 - timing) * 0.08;
    if (side === 1) block = swing === null ? 0 : clamp(1.1 - swing / 0.2, 0, 1) * (0.3 + (blocker.power - hitter.power) * 0.01 - (attack.name === 'quick' ? 0.12 : 0));
    if (chance(block)) {
        blocker.jump = 1;
        return point(other, 'Blocked by ' + blocker.short + '!', stage);
    }
    const aim = side ? between(-1, 1) : stage.input.x;
    if (side === 0 && chance((1 - timing) * 0.3 + (aim > 0.3 ? 0.05 : 0))) return point(other, hitter.short + ' hits it out.', stage);
    if (side === 1 && chance(0.06)) return point(other, hitter.short + ' hits it out. Point for your side!', stage);
    // left is short, right is deep; the defence sometimes reads it
    const depth = aim > 0.3 ? between(70, 130) : aim < -0.3 ? between(320, 380) : between(180, 280);
    const read = side === 0 && aim && chance(0.25) ? -0.15 : 0;
    attackFloor(other, sideX(other, depth), side ? 0.88 - strength * 0.26 : 0.5, 4, strength + read, hitter.short + ' attacks!', stage);
}

function serve(power, stage) {
    const side = match.server;
    const server = onCourt(side, match.turn[side]);
    match.meter = null;
    server.jump = 0.5;
    const accuracy = side ? between(0.3, 1) : clamp(1.15 - Math.abs(power - 0.78) * 2.6, 0, 1);
    server.home = sideX(side, HOMES[match.turn[side]]);
    if (side === 0 ? power > 0.97 || power < 0.2 : chance(0.07)) return point(1 - side, server.short + (power < 0.2 ? ' serves into the net.' : ' serves long.'), stage);
    attackFloor(1 - side, sideX(1 - side, between(80, 360)), 1.45 - accuracy * 0.3, 150, accuracy * 0.35 + (server.power - 80) * 0.006, server.short + ' serves.', stage);
}

initPlayPage({
    sport: 'volleyball',
    slots: [{ role: 'S', label: 'Setter' }, { role: 'OPP', label: 'Opposite' }, { role: 'OH', label: 'Outside 1' }, { role: 'OH', label: 'Outside 2' }, { role: 'MB', label: 'Middle' }, { role: 'L', label: 'Libero' }],
    size: () => [1000, 560],
    start(mine, theirs, stage) {
        match = { teams: [mine, theirs].map(team => team.map(player => ({ ...player }))), score: [0, 0], turn: [-1, -1], pass: 1, choice: 2 };
        prepareServe(0);
        stage.say('Your serve. Hold the button and let go inside the green zone.');
    },
    step(dt, stage) {
        match.teams.forEach((team, side) => team.forEach(player => {
            player.jump = Math.max(0, player.jump - dt * 2.2);
            const controlled = side === 0 && match.landing !== null && player === match.receiver;
            const speed = 190 + (player.power - 60) * 2.6;
            if (controlled) player.x = clamp(player.x + stage.input.x * speed * 1.25 * dt, 24, NET - 30);
            else player.x += clamp(player.home - player.x, -speed * dt, speed * dt);
        }));
        if (match.phase === 'serve') {
            if (match.server === 1) {
                match.wait -= dt;
                if (match.wait < 0) serve(0.8, stage);
            } else if (match.meter !== null) {
                match.meter += dt * 0.95;
                if (match.meter >= 1) serve(1, stage);
            }
        } else if (match.phase === 'flight') {
            const { flight } = match;
            flight.t = Math.min(1, flight.t + dt / flight.time);
            match.ball.x = flight.x + (flight.to - flight.x) * flight.t;
            match.ball.h = flight.h + (flight.height - flight.h) * flight.t + 4 * flight.arc * flight.t * (1 - flight.t);
            if (flight.t === 1) flight.then();
        } else if (match.phase === 'hit') {
            match.set.late += dt;
            match.ball.h -= dt * 110;
            if (match.set.swing !== null || match.set.late > 0.24) hit(stage);
        } else if (match.phase === 'point') {
            match.wait -= dt;
            match.ball.h = Math.max(12, match.ball.h - dt * 260);
            if (match.wait < 0) {
                const [mine, theirs] = match.score;
                if (Math.max(mine, theirs) >= 15 && Math.abs(mine - theirs) >= 2) return stage.finish(mine, theirs, 'One set to 15. Play again with another line-up?');
                prepareServe(match.next);
                stage.say(match.next ? 'The opponents serve. Get ready to move.' : 'Your serve. Hold the button and let go inside the green zone.');
            }
        }
        const attacking = match.set?.side === 0;
        stage.buttons(match.phase === 'serve' && match.server === 0 ? 'Serve' : attacking ? 'Hit' : 'Block', '');
        document.getElementById('attack-choice').hidden = !(match.phase === 'flight' && !match.set && match.landing === null && match.passing === 0);
        stage.score(match.score[0], match.score[1], 'to 15');
    },
    press(key, stage) {
        if (/^[1-3]$/.test(key)) {
            if (match.phase === 'flight' && match.landing === null && !match.set && match.passing === 0) {
                match.choice = Number(key);
                stage.say('Attack: ' + ATTACKS[key].name + (key === '1' && match.pass <= 0.7 ? ' needs a perfect pass, so it goes outside.' : '.'));
            }
        } else if (key === 'action') {
            if (match.phase === 'serve' && match.server === 0) match.meter = 0;
            else if (match.set && match.set.swing === null) {
                const gap = hitTiming();
                if (gap > 0.4) return; // far too early: nothing happens
                match.set.swing = gap;
                onCourt(0, match.set.side ? 4 : match.set.attack.player).jump = 1;
            }
        }
    },
    release(key, stage) {
        if (match.phase === 'serve' && match.server === 0 && match.meter !== null) serve(match.meter, stage);
    },
    draw: drawCourt
});

function drawCourt(stage) {
    const { ctx } = stage;
    ctx.fillStyle = '#dcdbd4';
    ctx.fillRect(0, 0, 1000, 560);
    ctx.fillStyle = '#cfcec6';
    for (let y = 40; y < 250; y += 42) ctx.fillRect(0, y, 1000, 20);
    ctx.fillStyle = '#c4693f';
    ctx.fillRect(0, FLOOR, 1000, 90);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(50, FLOOR + 4, 900, 4);
    ctx.fillStyle = INK;
    ctx.fillRect(NET - 3, FLOOR - NET_HEIGHT, 6, NET_HEIGHT);
    ctx.fillStyle = '#fff';
    ctx.fillRect(NET - 5, FLOOR - NET_HEIGHT, 10, 10);
    ctx.fillStyle = '#17181a66';
    for (let y = FLOOR - NET_HEIGHT + 20; y < FLOOR - 70; y += 12) ctx.fillRect(NET - 6, y, 12, 2);

    if (match.landing !== null) {
        ctx.fillStyle = YELLOW;
        ctx.beginPath();
        ctx.ellipse(match.landing, FLOOR + 6, 38, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = INK;
        ctx.stroke();
    }
    const small = stage.scale < 0.6;
    match.teams.forEach((team, side) => team.forEach((player, index) => {
        const isHitter = match.set?.hitter === player;
        const isServer = match.phase === 'serve' && match.server === side && match.turn[side] === index;
        const active = side === 0 && ((match.landing !== null && player === match.receiver) || isHitter || isServer);
        drawFigure(ctx, player, side, active, isHitter || isServer || player === match.receiver, small);
    }));
    if (match.set) {
        // the ring shows where the ball will be hit; it closes at the perfect moment
        const x = sideX(match.set.side, match.set.attack.x);
        ctx.lineWidth = 4;
        ctx.strokeStyle = match.set.side ? INK : '#2f6b41';
        ctx.beginPath();
        ctx.arc(x, FLOOR - 205, 17, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, FLOOR - 205, 17 + clamp(match.phase === 'hit' ? 0 : hitTiming(), 0, 1) * 90, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.fillStyle = '#17181a33';
    ctx.beginPath();
    ctx.ellipse(match.ball.x, FLOOR + 6, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    drawBall(ctx, match.ball.x, FLOOR - match.ball.h, small ? 17 : 13, '#fff');
    if (match.meter !== null) {
        ctx.fillStyle = INK;
        ctx.fillRect(40, 60, 260, 34);
        ctx.fillStyle = '#5fbf7a';
        ctx.fillRect(44 + 252 * 0.66, 64, 252 * 0.24, 26);
        ctx.fillStyle = '#fff';
        ctx.fillRect(42 + 252 * match.meter, 54, 7, 46);
    }
}

function drawFigure(ctx, player, side, active, named, small) {
    const lift = Math.sin(Math.min(1, player.jump) * Math.PI) * 60;
    const x = player.x;
    const foot = FLOOR - lift;
    const shirt = side ? INK : PAPER;
    const front = side ? -1 : 1;
    if (active) {
        ctx.fillStyle = YELLOW;
        ctx.beginPath();
        ctx.moveTo(x - 12, foot - 142);
        ctx.lineTo(x + 12, foot - 142);
        ctx.lineTo(x, foot - 126);
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = INK;
        ctx.stroke();
    }
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#a9714e';
    ctx.lineWidth = 8;
    ctx.beginPath(); // legs and arms
    ctx.moveTo(x - 5, foot - 44);
    ctx.lineTo(x - 11, foot - 3);
    ctx.moveTo(x + 5, foot - 44);
    ctx.lineTo(x + 11, foot - 3);
    if (lift > 8) {
        ctx.moveTo(x, foot - 84);
        ctx.lineTo(x + front * 16, foot - 134);
    } else {
        ctx.moveTo(x, foot - 82);
        ctx.lineTo(x + front * 24, foot - 62);
    }
    ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.fillStyle = shirt;
    ctx.fillRect(x - 14, foot - 90, 28, 48);
    ctx.lineWidth = 3;
    ctx.strokeStyle = side ? PAPER : CLUB_COLOURS[player.club];
    ctx.strokeRect(x - 14, foot - 90, 28, 48);
    drawText(ctx, player.power, x, foot - 66, 18, side ? PAPER : INK);
    ctx.fillStyle = '#a9714e';
    ctx.beginPath();
    ctx.arc(x, foot - 104, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x, foot - 107, 12, Math.PI, Math.PI * 2);
    ctx.fill();
    if (named) drawText(ctx, player.short, clamp(x, 60, 940), FLOOR + 36, small ? 32 : 20, '#fff');
}
