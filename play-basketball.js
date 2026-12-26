// Half-court basketball, five against five, first to 15. Seen from above with the hoop at the top.
// The same half is used for both attacks: the visitor attacks, then defends.
const COURT = { width: 800, height: 700, hoopX: 400, hoopY: 78, arc: 330 };
const SPOTS = [[400, 520], [110, 330], [690, 330], [270, 270], [500, 180]]; // guard, guard, forward, forward, centre
const TARGET = 15;
const SHOT_CLOCK = 14;
let match = null;

function newAttack(side) {
    match.side = side;
    match.clock = SHOT_CLOCK;
    match.phase = 'play'; // play, pass, wind (shot in preparation), flight, pause
    match.owner = 0;
    match.meter = null;
    match.think = between(0.8, 1.4);
    match.jump = 0;
    match.contest = 0;
    match.attack = match.teams[side].map((player, i) => ({ ...player, x: SPOTS[i][0], y: SPOTS[i][1], homeX: SPOTS[i][0], homeY: SPOTS[i][1] }));
    match.defence = match.teams[1 - side].map((player, i) => ({ ...player, ...guardSpot(match.attack[i], 60) }));
    match.ball = { x: SPOTS[0][0], y: SPOTS[0][1], height: 0 };
}

// The place between an attacker and the hoop
function guardSpot(attacker, gap) {
    const dx = COURT.hoopX - attacker.x;
    const dy = COURT.hoopY - attacker.y;
    const length = Math.hypot(dx, dy) || 1;
    return { x: attacker.x + dx / length * Math.min(gap, length * 0.6), y: attacker.y + dy / length * Math.min(gap, length * 0.6) };
}

const rangeOf = player => Math.hypot(player.x - COURT.hoopX, player.y - COURT.hoopY);
const pointsFor = player => rangeOf(player) > COURT.arc ? 3 : 2;
const openness = player => Math.min(...match.defence.map(rival => distance(rival, player)));
const paceOf = player => 120 + (player.power - 60) * 2;

function walk(player, x, y, speed, dt) {
    const gap = Math.hypot(x - player.x, y - player.y);
    if (gap < 2) return;
    const step = Math.min(gap, speed * dt);
    player.x = clamp(player.x + (x - player.x) / gap * step, 24, COURT.width - 24);
    player.y = clamp(player.y + (y - player.y) / gap * step, 40, COURT.height - 40);
}

function passTo(index) {
    if (match.phase !== 'play' || index === match.owner || !match.attack[index]) return;
    match.phase = 'pass';
    match.from = match.attack[match.owner];
    match.owner = index;
    match.flight = 0;
    match.meter = null;
    match.think = between(0.35, 1.1);
}

// Width of the green zone on the shot meter: power and space help, distance does not
function greenZone(player) {
    const space = clamp((openness(player) - 30) / 90, 0, 1);
    return clamp(0.1 + (player.power - 60) * 0.0045 + space * 0.14 - rangeOf(player) * 0.00016, 0.06, 0.4);
}

function shootBall(made, stage) {
    const shooter = match.attack[match.owner];
    match.phase = 'flight';
    match.flight = 0;
    match.made = made;
    match.points = pointsFor(shooter);
    match.from = { x: shooter.x, y: shooter.y };
    stage.say(shooter.short + (match.points === 3 ? ' shoots from three…' : ' shoots…'));
}

function endAttack(text, stage) {
    match.phase = 'pause';
    match.wait = 1.5;
    match.next = 1 - match.side;
    stage.say(text);
}

function landShot(stage) {
    const shooter = match.attack[match.owner];
    if (match.made) {
        match.score[match.side] += match.points;
        match.tally[match.side][shooter.short] = (match.tally[match.side][shooter.short] || 0) + match.points;
        return endAttack(shooter.short + ' scores ' + match.points + '.', stage);
    }
    // rebound: the two inside players of each side
    const inside = team => (team[3].power + team[4].power) / 2;
    if (chance(0.27 + (inside(match.attack) - inside(match.defence)) * 0.012)) {
        match.owner = 4;
        match.phase = 'play';
        match.clock = 8;
        match.meter = null;
        match.think = between(0.5, 1);
        return stage.say('Missed, but ' + match.attack[4].short + ' takes the rebound.');
    }
    endAttack('Missed. ' + match.defence[chance(0.6) ? 4 : 3].short + ' takes the rebound.', stage);
}

function moveAttack(dt, stage) {
    const owner = match.attack[match.owner];
    match.attack.forEach((player, index) => {
        if (index === match.owner) return;
        // small cuts around the starting spot
        const sway = Math.sin(match.time * 0.9 + index * 2.1) * 34;
        walk(player, player.homeX + sway, player.homeY + Math.cos(match.time * 0.7 + index) * 22, paceOf(player) * 0.6, dt);
    });
    if (match.side === 0) {
        const speed = match.meter === null ? paceOf(owner) : 0;
        walk(owner, owner.x + stage.input.x * 50, owner.y + stage.input.y * 50, speed, dt);
        if (match.meter !== null) {
            match.meter += dt * 1.15;
            if (match.meter >= 1) shootBall(false, stage); // held for too long
        }
        return;
    }
    if (match.phase !== 'play') return;
    match.think -= dt;
    const space = openness(owner);
    if (match.think < 0) {
        const good = space > 74 || (rangeOf(owner) < 150 && space > 44);
        if (match.clock < 2.5 || (good && chance(0.75))) {
            match.phase = 'wind';
            match.wind = 0;
            match.contest = 0;
            return stage.say(owner.short + ' goes up. Jump now!');
        }
        const best = match.attack.map((player, index) => ({ index, value: openness(player) + between(0, 70) }))
            .filter(option => option.index !== match.owner).sort((a, b) => b.value - a.value)[0];
        if (chance(0.72)) return passTo(best.index);
        match.think = between(0.4, 0.9);
    }
    if (rangeOf(owner) > 110) walk(owner, COURT.hoopX + (owner.x - COURT.hoopX) * 0.6, COURT.hoopY + 60, paceOf(owner) * 0.55, dt);
}

function moveDefence(dt, stage) {
    match.defence.forEach((player, index) => {
        const target = match.attack[index];
        const onBall = index === match.owner;
        if (match.side === 1 && onBall) {
            const speed = paceOf(player) * (match.jump > 0 ? 0.3 : 1.15);
            walk(player, player.x + stage.input.x * 50, player.y + stage.input.y * 50, speed, dt);
            return;
        }
        // the others lean towards the ball, so the far side opens up
        const spot = guardSpot(target, onBall ? 40 : 62);
        const lean = onBall ? 0 : 0.2;
        const owner = match.attack[match.owner];
        walk(player, spot.x + (owner.x - spot.x) * lean, spot.y + (owner.y - spot.y) * lean, paceOf(player) * (onBall ? 0.8 : 0.72), dt);
    });
}

initPlayPage({
    sport: 'basketball',
    slots: [{ role: 'G', label: 'Guard 1' }, { role: 'G', label: 'Guard 2' }, { role: 'F', label: 'Forward 1' }, { role: 'F', label: 'Forward 2' }, { role: 'C', label: 'Centre' }],
    size: () => [COURT.width, COURT.height],
    start(mine, theirs, stage) {
        match = { teams: [mine, theirs], score: [0, 0], tally: [{}, {}], time: 0 };
        newAttack(0);
        stage.say('Your ball. Find an open player.');
    },
    step(dt, stage) {
        match.time += dt;
        match.jump -= dt;
        const owner = match.attack[match.owner];
        if (match.phase === 'pause') {
            match.wait -= dt;
            if (match.wait < 0) {
                if (Math.max(...match.score) >= TARGET) {
                    const lines = match.tally.map(tally => Object.entries(tally).sort((a, b) => b[1] - a[1]).map(([name, points]) => name + ' ' + points).join(', ') || 'no points');
                    return stage.finish(match.score[0], match.score[1], 'Your points: ' + lines[0] + '. Theirs: ' + lines[1] + '.');
                }
                newAttack(match.next);
                stage.say(match.side ? 'Defend. Stay between the ball and the hoop.' : 'Your ball. Find an open player.');
            }
        } else if (match.phase === 'flight') {
            match.flight += dt / 0.95;
            const t = Math.min(1, match.flight);
            match.ball = { x: match.from.x + (COURT.hoopX - match.from.x) * t + (match.made ? 0 : 14 * t), y: match.from.y + (COURT.hoopY - match.from.y) * t, height: Math.sin(Math.PI * t) };
            if (t === 1) landShot(stage);
        } else {
            match.clock -= dt;
            moveAttack(dt, stage);
            moveDefence(dt, stage);
            if (match.phase === 'pass') {
                match.flight += dt / 0.32;
                const t = Math.min(1, match.flight);
                match.ball = { x: match.from.x + (owner.x - match.from.x) * t, y: match.from.y + (owner.y - match.from.y) * t, height: 0.15 };
                if (t === 1) match.phase = 'play';
            } else if (match.phase === 'wind') {
                match.wind += dt / 0.7;
                if (match.wind >= 1) {
                    // the closer and better timed the jump, the harder the shot
                    const guard = openness(owner);
                    if (match.contest > 0.75 && chance(0.24)) endAttack('Blocked by ' + match.defence[match.owner].short + '!', stage);
                    else shootBall(chance(clamp(0.64 + (owner.power - 78) * 0.012 - rangeOf(owner) * 0.0006 + clamp(guard - 40, 0, 60) * 0.004 - match.contest * 0.3, 0.08, 0.92)), stage);
                }
            }
            if (match.phase === 'play' || match.phase === 'wind') match.ball = { x: owner.x + 16, y: owner.y + 10, height: 0 };
            if (match.phase !== 'flight' && match.phase !== 'pause' && match.clock <= 0) endAttack('Shot clock violation.', stage);
            // dribbling into a defender can cost the ball
            else if (match.phase === 'play' && match.meter === null && match.jump <= 0) {
                const thief = match.defence.find(rival => distance(rival, owner) < 27);
                if (thief) {
                    match.jump = 0.6;
                    if (chance(0.2 + (thief.power - owner.power) * 0.012)) endAttack('Stolen by ' + thief.short + '.', stage);
                }
            }
        }
        stage.buttons(match.side === 0 ? 'Shoot' : 'Jump', match.side === 0 ? 'Pass' : '');
        stage.score(match.score[0], match.score[1], match.phase === 'pause' ? '–' : Math.max(0, Math.ceil(match.clock)) + ' s');
    },
    press(key, stage) {
        if (match.side === 0) {
            if (match.phase !== 'play') return;
            if (key === 'action') match.meter = 0;
            else if (match.meter === null) {
                if (key === 'alt') passTo(match.attack.map((player, index) => ({ index, space: openness(player) })).filter(option => option.index !== match.owner).sort((a, b) => b.space - a.space)[0].index);
                else passTo(Number(key) - 1);
            }
        } else if (key === 'action' && match.jump <= 0) {
            match.jump = 0.8;
            const guard = distance(match.defence[match.owner], match.attack[match.owner]);
            // best moment: just before the ball leaves the hand
            if (match.phase === 'wind' && guard < 80) match.contest = clamp(1 - Math.abs(0.78 - match.wind) * 1.6, 0, 1) * (guard < 55 ? 1 : 0.7);
        }
    },
    release(key, stage) {
        if (match.side !== 0 || match.phase !== 'play' || match.meter === null) return;
        const shooter = match.attack[match.owner];
        const miss = Math.abs(match.meter - 0.72) - greenZone(shooter) / 2;
        match.meter = null;
        const guard = openness(shooter);
        if (guard < 34 && chance(0.25)) return endAttack('Blocked!', stage);
        shootBall(miss <= 0 ? chance(0.9) : chance(clamp(0.45 - miss * 4, 0.02, 0.45)), stage);
    },
    // tapping a team-mate passes the ball
    tap(x, y) {
        if (match.side !== 0 || match.meter !== null) return;
        const index = match.attack.findIndex(player => distance(player, { x, y }) < 48);
        if (index !== -1) passTo(index);
    },
    draw: drawCourt
});

function drawCourt(stage) {
    const { ctx, scale } = stage;
    ctx.fillStyle = '#c9a877';
    ctx.fillRect(0, 0, COURT.width, COURT.height);
    ctx.strokeStyle = '#0000000f';
    ctx.lineWidth = 2;
    for (let x = 40; x < COURT.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, COURT.height);
        ctx.stroke();
    }
    ctx.fillStyle = '#b08a55';
    ctx.fillRect(310, 30, 180, 230);
    ctx.strokeStyle = PAPER;
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 30, COURT.width - 40, COURT.height - 50);
    ctx.strokeRect(310, 30, 180, 230);
    ctx.beginPath();
    ctx.arc(400, 260, 90, 0, Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(COURT.hoopX, COURT.hoopY, COURT.arc, 0, Math.PI);
    ctx.stroke();
    ctx.lineWidth = 6;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(352, 52);
    ctx.lineTo(448, 52);
    ctx.stroke();
    ctx.strokeStyle = '#a8431f';
    ctx.beginPath();
    ctx.arc(COURT.hoopX, COURT.hoopY, 20, 0, Math.PI * 2);
    ctx.stroke();

    const radius = scale < 0.6 ? 28 : 22;
    const label = scale < 0.6 ? 30 : 20;
    match.defence.forEach((player, index) => {
        const active = match.side === 1 && index === match.owner;
        const lift = active && match.jump > 0.3 ? 12 : 0;
        drawDisc(ctx, player, player.x, player.y - lift, radius, match.side === 1, active, active ? label : 0);
    });
    match.attack.forEach((player, index) => {
        const hasBall = index === match.owner;
        drawDisc(ctx, player, player.x, player.y, radius, match.side === 0, match.side === 0 && hasBall, label);
        if (match.side === 0 && !hasBall) {
            drawBall(ctx, player.x + radius, player.y - radius, label * 0.52, YELLOW);
            drawText(ctx, index + 1, player.x + radius, player.y - radius + 1, label * 0.8, INK);
        }
    });
    const { ball } = match;
    if (match.phase !== 'pause') drawBall(ctx, ball.x, ball.y - ball.height * 60, 12 + ball.height * 7, '#d9743a');

    const owner = match.attack[match.owner];
    if (match.meter !== null) drawMeter(ctx, owner, match.meter, 0.72, greenZone(owner));
    if (match.phase === 'wind') drawMeter(ctx, owner, match.wind, 0.78, 0.24);
}

// The bar next to the shooter: act while the line is inside the green zone
function drawMeter(ctx, player, value, centre, width) {
    const x = clamp(player.x - 110, 10, COURT.width - 230);
    const y = player.y > 130 ? player.y - 78 : player.y + 62;
    ctx.fillStyle = INK;
    ctx.fillRect(x, y, 220, 26);
    ctx.fillStyle = '#5fbf7a';
    ctx.fillRect(x + 4 + 212 * (centre - width / 2), y + 4, 212 * width, 18);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + 2 + 212 * Math.min(1, value), y - 4, 6, 34);
}
