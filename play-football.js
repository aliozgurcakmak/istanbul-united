// Five-a-side football on a caged astro pitch (halı saha): the ball bounces off the sides, so there are no throw-ins.
// The pitch is 1000 x 620. The visitor attacks to the right; on narrow screens the pitch is turned and the attack goes up.
const PITCH = { width: 1000, height: 620, goalTop: 225, goalBottom: 395 };
const HALF_SECONDS = 60;
const PLACES = [[0.05, 0.5], [0.22, 0.5], [0.42, 0.28], [0.52, 0.75], [0.68, 0.45]]; // goalkeeper, defender, midfielder, winger, striker
let match = null;

function newMatch(mine, theirs) {
    const make = (player, index, side) => ({ ...player, index, side, x: 0, y: 0, slow: 0, wait: 0, faceX: side ? -1 : 1, faceY: 0 });
    return {
        teams: [mine.map((player, i) => make(player, i, 0)), theirs.map((player, i) => make(player, i, 1))],
        ball: { x: 500, y: 310, vx: 0, vy: 0, owner: null, last: null, free: 0, shot: false, tried: false },
        goals: [0, 0], scorers: [[], []], time: HALF_SECONDS, half: 1, stop: 1.2, active: null, charge: 0, think: 0
    };
}

const everyone = () => [...match.teams[0], ...match.teams[1]];
const goalX = side => side ? 0 : PITCH.width; // the goal this side attacks
const speedOf = player => 128 + (player.power - 60) * 2.1;

function kickOff(side) {
    everyone().forEach(player => {
        const [px, py] = PLACES[player.index];
        const x = Math.min(px, 0.44) * PITCH.width;
        player.x = player.side ? PITCH.width - x : x;
        player.y = (player.side ? 1 - py : py) * PITCH.height;
        player.slow = 0;
        player.wait = 0;
    });
    const starter = match.teams[side][4];
    starter.x = 500;
    starter.y = 310;
    giveBall(starter);
    match.stop = 1.2;
    match.active = side ? match.teams[0][4] : starter;
}

function giveBall(player) {
    Object.assign(match.ball, { owner: player, last: player, shot: false, vx: 0, vy: 0 });
    match.think = between(0.35, 0.8);
    match.charge = 0;
    if (player.side === 0) match.active = player;
}

function kick(player, x, y, speed, shot) {
    const angle = Math.atan2(y - player.y, x - player.x);
    Object.assign(match.ball, {
        owner: null, last: player, free: 0.22, shot, tried: false,
        x: player.x + Math.cos(angle) * 20, y: player.y + Math.sin(angle) * 20,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed
    });
}

// A better player hits closer to the corner he aims for; distance and pressure make it harder
function shoot(player, aimY, strength) {
    const range = Math.abs(goalX(player.side) - player.x);
    const pressed = match.teams[1 - player.side].some(rival => distance(rival, player) < 45);
    const error = (100 - player.power) * (0.9 + range / 260) + (pressed ? 18 : 0) + strength * 14;
    const y = 310 + aimY * 68 + between(-error, error);
    kick(player, goalX(player.side), y, 480 + strength * 330 + (player.power - 70) * 4, true);
}

function passTarget(player, dirX, dirY) {
    const rivals = match.teams[1 - player.side];
    let best = null;
    let bestValue = -Infinity;
    for (const mate of match.teams[player.side]) {
        if (mate === player || mate.index === 0) continue;
        const gap = distance(player, mate) || 1;
        const direction = ((mate.x - player.x) * dirX + (mate.y - player.y) * dirY) / gap;
        const open = Math.min(...rivals.map(rival => distance(rival, mate)));
        const value = direction * 260 + Math.min(open, 140) - gap * 0.25;
        if (value > bestValue) { bestValue = value; best = mate; }
    }
    return best;
}

function pass(player, dirX, dirY) {
    const mate = passTarget(player, dirX, dirY);
    const gap = distance(player, mate);
    const error = (100 - player.power) * 0.7;
    kick(player, mate.x + between(-error, error) + (player.side ? -20 : 20), mate.y + between(-error, error), clamp(gap * 1.5 + 190, 300, 640), false);
    if (player.side === 0) match.active = mate;
}

function tackle(player, reach, bonus) {
    const owner = match.ball.owner;
    if (!owner || owner.side === player.side || player.wait > 0 || distance(player, owner) > reach || owner.index === 0) return false;
    player.wait = 0.8;
    if (!chance(0.36 + bonus + (player.power - owner.power) * 0.012)) {
        player.slow = 0.45;
        return false;
    }
    owner.slow = 0.6;
    owner.wait = 0.8;
    giveBall(player);
    return true;
}

function moveTo(player, x, y, speed, dt) {
    const gap = Math.hypot(x - player.x, y - player.y);
    if (gap < 3) return;
    const step = Math.min(gap, speed * (player.slow > 0 ? 0.45 : 1) * dt);
    player.faceX = (x - player.x) / gap;
    player.faceY = (y - player.y) / gap;
    player.x += player.faceX * step;
    player.y += player.faceY * step;
}

function moveKeeper(player, dt) {
    const { ball } = match;
    const line = player.side ? PITCH.width - 28 : 28;
    if (ball.owner === player) {
        match.think -= dt;
        if (match.think < 0) pass(player, player.side ? -0.4 : 0.4, 0);
        return;
    }
    const y = clamp(310 + (ball.y - 310) * 0.62, PITCH.goalTop + 14, PITCH.goalBottom - 14);
    const target = ball.shot && ball.last.side !== player.side ? clamp(ball.y, PITCH.goalTop, PITCH.goalBottom) : y;
    moveTo(player, line, target, 95 + (player.power - 60) * 3, dt);
}

function moveOwner(player, dt) {
    const side = player.side;
    const forward = side ? -1 : 1;
    const rivals = match.teams[1 - side];
    const near = rivals.reduce((best, rival) => distance(rival, player) < distance(best, player) ? rival : best);
    const range = Math.abs(goalX(side) - player.x);
    match.think -= dt;
    if (match.think < 0) {
        match.think = between(0.3, 0.6);
        const pressed = distance(near, player) < 62;
        if (range < 330 && Math.abs(player.y - 310) < 210 && chance(range < 200 ? 0.75 : 0.34)) return shoot(player, chance(0.5) ? 0.85 : -0.85, between(0.3, 0.9));
        if (chance(pressed ? 0.62 : 0.16)) return pass(player, forward, 0);
    }
    // runs at goal and bends away from the closest opponent
    const ahead = (near.x - player.x) * forward > -10 && distance(near, player) < 110;
    const bend = ahead ? (player.y >= near.y ? 90 : -90) : 0;
    moveTo(player, player.x + forward * 120, clamp(player.y + bend + (310 - player.y) * 0.25, 40, 580), speedOf(player) * 0.84, dt);
}

function moveOthers(player, dt, chaser) {
    const { ball } = match;
    const forward = player.side ? -1 : 1;
    if (player === chaser) {
        moveTo(player, ball.x + ball.vx * 0.12, ball.y + ball.vy * 0.12, speedOf(player) * (player.side ? 0.93 : 0.88), dt);
        tackle(player, 27, 0);
        return;
    }
    const [px, py] = PLACES[player.index];
    const attacking = ball.owner && ball.owner.side === player.side;
    const homeX = player.side ? (1 - px) * PITCH.width : px * PITCH.width;
    const homeY = (player.side ? 1 - py : py) * PITCH.height;
    const x = homeX + (ball.x - 500) * 0.42 + (attacking ? forward * 70 : -forward * 40);
    const y = homeY + (ball.y - 310) * (attacking ? 0.12 : 0.4);
    moveTo(player, clamp(x, 60, 940), clamp(y, 50, 570), speedOf(player) * 0.8, dt);
}

function moveActive(player, dt, input) {
    if (!input.x && !input.y) return;
    const speed = speedOf(player) * (match.ball.owner === player ? 0.93 : 1.06);
    moveTo(player, player.x + input.x * 60, player.y + input.y * 60, speed, dt);
}

function moveBall(dt, stage) {
    const { ball } = match;
    ball.free -= dt;
    if (ball.owner) {
        const { owner } = ball;
        ball.x = owner.x + owner.faceX * 19;
        ball.y = owner.y + owner.faceY * 19;
        return;
    }
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    const drag = Math.pow(ball.shot ? 0.72 : 0.5, dt);
    ball.vx *= drag;
    ball.vy *= drag;
    const speed = Math.hypot(ball.vx, ball.vy);
    const inMouth = ball.y > PITCH.goalTop && ball.y < PITCH.goalBottom;
    if (ball.y < 10 || ball.y > PITCH.height - 10) {
        ball.vy *= -0.75;
        ball.y = clamp(ball.y, 10, PITCH.height - 10);
    }
    if (inMouth && (ball.x < -6 || ball.x > PITCH.width + 6)) return goal(ball.x > 500 ? 0 : 1, stage);
    if (!inMouth && (ball.x < 10 || ball.x > PITCH.width - 10)) {
        if (ball.shot) stage.say('Off the boards!');
        ball.vx *= -0.7;
        ball.shot = false;
        ball.x = clamp(ball.x, 10, PITCH.width - 10);
    }
    for (const player of everyone()) {
        if (player === ball.last && ball.free > 0) continue;
        const gap = distance(player, ball);
        if (player.index === 0 && ball.shot && ball.last.side !== player.side) {
            // one save attempt for each shot
            if (gap < 36 && !ball.tried) {
                ball.tried = true;
                if (chance(clamp(0.68 + (player.power - 80) * 0.013 - (speed - 600) * 0.0007 - (gap > 24 ? 0.18 : 0), 0.12, 0.92))) {
                    giveBall(player);
                    match.think = 0.9;
                    return stage.say(player.short + ' makes the save!');
                }
            }
        } else if (gap < 23 && (speed < 430 || (ball.shot ? chance(0.05) : chance(0.3)))) return giveBall(player);
    }
}

function goal(side, stage) {
    const { ball } = match;
    const minute = Math.min(90, Math.ceil(((match.half - 1) * HALF_SECONDS + HALF_SECONDS - match.time) / HALF_SECONDS * 45));
    const ownGoal = ball.last.side !== side;
    match.goals[side]++;
    const line = ball.last.short + (ownGoal ? ' (own goal)' : '') + ' ' + minute + '′';
    match.scorers[side].push(line);
    kickOff(1 - side);
    match.stop = 2;
    stage.say('GOAL! ' + line);
}

function showScore(stage) {
    const minute = Math.floor(((match.half - 1) * HALF_SECONDS + HALF_SECONDS - match.time) / HALF_SECONDS * 45);
    stage.score(match.goals[0], match.goals[1], minute + '′');
}

initPlayPage({
    sport: 'football',
    slots: [{ role: 'GK', label: 'Goalkeeper' }, { role: 'DEF', label: 'Defender' }, { role: 'MID', label: 'Midfielder' }, { role: 'FWD', label: 'Winger' }, { role: 'FWD', label: 'Striker' }],
    size: narrow => narrow ? [680, 1060] : [1060, 680],
    start(mine, theirs, stage) {
        match = newMatch(mine, theirs);
        kickOff(0);
        stage.say('Kick-off. Your side wears the light shirts.');
    },
    step(dt, stage) {
        const { ball } = match;
        if (match.stop > 0) {
            match.stop -= dt;
            return showScore(stage);
        }
        match.time -= dt;
        if (match.time <= 0) {
            if (match.half === 2) return stage.finish(match.goals[0], match.goals[1], 'Your goals: ' + (match.scorers[0].join(', ') || 'none') + '. Theirs: ' + (match.scorers[1].join(', ') || 'none') + '.');
            match.half = 2;
            match.time = HALF_SECONDS;
            kickOff(1);
            stage.say('Half-time. Second half under way.');
            return;
        }
        // screen directions to pitch directions when the pitch is turned
        const { x, y, action } = stage.input;
        const input = stage.narrow ? { x: -y, y: x } : { x, y };
        if (action && ball.owner === match.active) match.charge = Math.min(1, match.charge + dt * 1.6);

        if (!match.active || match.active.index === 0) match.active = nearest(0);
        const closest = nearest(0);
        // the marked player changes by itself when another one is clearly closer to the ball
        if (ball.owner?.side !== 0 && ball.last?.side !== 0 && distance(closest, ball) + 90 < distance(match.active, ball)) match.active = closest;
        const chaser = ball.owner?.side === 1 ? null : nearest(1);

        everyone().forEach(player => {
            player.slow -= dt;
            player.wait -= dt;
            if (player.index === 0) moveKeeper(player, dt);
            else if (player === match.active) moveActive(player, dt, input);
            else if (player === ball.owner) moveOwner(player, dt);
            else moveOthers(player, dt, chaser);
            player.x = clamp(player.x, 16, PITCH.width - 16);
            player.y = clamp(player.y, 16, PITCH.height - 16);
        });
        if (ball.owner?.side === 1 && tackle(match.active, 26, -0.12)) stage.say(match.active.short + ' wins the ball.');
        moveBall(dt, stage);
        stage.buttons(ball.owner?.side === 0 ? 'Shoot' : 'Tackle', ball.owner?.side === 0 ? 'Pass' : 'Switch');
        showScore(stage);
    },
    press(key, stage) {
        if (match.stop > 0) return;
        const { ball, active } = match;
        const mine = ball.owner === active;
        const { x, y } = stage.input;
        const input = stage.narrow ? { x: -y, y: x } : { x, y };
        if (key === 'alt' && mine) pass(active, input.x || input.y ? input.x : 0.6, input.y);
        else if (key === 'alt') {
            const others = match.teams[0].filter(player => player.index && player !== active).sort((a, b) => distance(a, ball) - distance(b, ball));
            match.active = others[0];
        } else if (key === 'action' && !mine && tackle(active, 48, 0.22)) stage.say(active.short + ' wins the ball with a tackle.');
    },
    release(key, stage) {
        const { ball, active } = match;
        if (match.stop > 0 || ball.owner !== active || match.charge === 0) return;
        const aim = stage.narrow ? stage.input.x : stage.input.y;
        shoot(active, aim || (active.y > 310 ? -0.7 : 0.7), match.charge);
        stage.say(active.short + ' shoots…');
        match.charge = 0;
    },
    draw: drawPitch
});

function nearest(side) {
    const { ball } = match;
    return match.teams[side].slice(1).reduce((best, player) => distance(player, ball) < distance(best, ball) ? player : best);
}

function drawPitch(stage) {
    const { ctx, narrow } = stage;
    const { ball } = match;
    ctx.fillStyle = '#2c5b41';
    ctx.fillRect(0, 0, stage.width, stage.height);
    ctx.save();
    if (narrow) ctx.transform(0, -1, 1, 0, 30, 1030); else ctx.translate(30, 30);
    ctx.fillStyle = '#ffffff10';
    for (let x = 0; x < PITCH.width; x += 200) ctx.fillRect(x, 0, 100, PITCH.height);
    ctx.strokeStyle = '#ffffffb0';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, PITCH.width, PITCH.height);
    ctx.beginPath();
    ctx.moveTo(500, 0);
    ctx.lineTo(500, PITCH.height);
    ctx.moveTo(585, 310);
    ctx.arc(500, 310, 85, 0, Math.PI * 2);
    ctx.stroke();
    for (const x of [0, PITCH.width]) {
        ctx.beginPath();
        ctx.arc(x, 310, 170, x ? Math.PI / 2 : -Math.PI / 2, x ? Math.PI * 1.5 : Math.PI / 2);
        ctx.stroke();
        ctx.fillStyle = '#ffffff40';
        ctx.fillRect(x ? x : -26, PITCH.goalTop, 26, PITCH.goalBottom - PITCH.goalTop);
        ctx.strokeRect(x ? x : -26, PITCH.goalTop, 26, PITCH.goalBottom - PITCH.goalTop);
    }
    ctx.restore();
    const place = item => narrow ? [item.y + 30, 1030 - item.x] : [item.x + 30, item.y + 30];
    const radius = narrow ? 24 : 19;
    everyone().forEach(player => {
        const named = player === match.active || player === ball.owner;
        drawDisc(ctx, player, ...place(player), radius, player.side === 0, player === match.active, named ? (narrow ? 30 : 20) : 0);
    });
    drawBall(ctx, ...place(ball), narrow ? 11 : 9);
    if (match.charge > 0) {
        const [x, y] = place(match.active);
        ctx.fillStyle = INK;
        ctx.fillRect(x - 32, y - 48, 64, 12);
        ctx.fillStyle = YELLOW;
        ctx.fillRect(x - 30, y - 46, 60 * match.charge, 8);
    }
}
