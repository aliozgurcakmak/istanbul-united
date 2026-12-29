// Fantasy draft: 57 footballers from three clubs, four new teams, then a small cup decided by the power ratings.
const NEEDS = { GK: 1, DEF: 4, MID: 3, FWD: 3 };
const LINES = { GK: 'Goalkeeper', DEF: 'Defender', MID: 'Midfielder', FWD: 'Forward' };
const FIXTURES = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]];
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initFantasyDraft() {
    const el = id => document.getElementById(id);
    const roll = (low, high) => low + Math.random() * (high - low);
    let teams = [];
    let pool = [];
    let order = []; // whose turn it is, 44 picks in all
    let results = [];
    let round = 0;
    let timer = 0;
    let line = 'all';

    const byLine = (team, role) => team.players.filter(player => player.roles[0] === role);
    const allowed = (team, player) => byLine(team, player.roles[0]).length < NEEDS[player.roles[0]];
    const teamOnClock = () => teams[order[0]];

    /* ---- the draft ---- */
    function startDraft(event) {
        event.preventDefault();
        const form = new FormData(el('draft-form'));
        teams = [0, 1, 2, 3].map(i => ({ name: form.get('name' + i).trim() || 'Team ' + (i + 1), human: form.get('manager' + i) === 'you', players: [] }));
        // two teams with the same name would be impossible to tell apart
        teams.forEach((team, i) => { if (teams.findIndex(other => other.name === team.name) < i) team.name += ' ' + (i + 1); });
        pool = squadList('football').sort((a, b) => b.power - a.power);
        const first = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
        order = [];
        // snake order: the last team of a round picks first in the next one
        for (let i = 0; i < 11; i++) order.push(...(i % 2 ? [...first].reverse() : first));
        el('draft-setup').hidden = true;
        el('draft-room').hidden = false;
        el('draft-log').replaceChildren();
        computerPicks();
        el('draft-status').focus();
    }

    function pick(player) {
        const team = teams[order.shift()];
        team.players.push(player);
        pool.splice(pool.indexOf(player), 1);
        const item = document.createElement('li');
        item.className = player.club;
        item.innerHTML = `<b>${44 - order.length}</b> ${escapeText(team.name)}: ${player.name} (${player.power})`;
        el('draft-log').prepend(item);
    }

    // The computer looks at power, but hurries when a position is running out
    function computerChoice(team) {
        const value = player => {
            const role = player.roles[0];
            const missing = NEEDS[role] - byLine(team, role).length;
            const left = pool.filter(other => other.roles[0] === role).length;
            return player.power + missing * 1.5 + 14 / left + (role === 'GK' ? -3 : 0) + roll(0, 4);
        };
        return pool.filter(player => allowed(team, player)).map(player => ({ player, value: value(player) })).sort((a, b) => b.value - a.value)[0].player;
    }

    function computerPicks() {
        while (order.length && !teamOnClock().human) pick(computerChoice(teamOnClock()));
        renderDraft();
    }

    function renderDraft() {
        const team = teamOnClock();
        const done = !team;
        el('draft-status').textContent = done ? 'The draft is complete. Four teams, 44 players.' : `Pick ${45 - order.length} of 44: ${team.name} to choose`;
        el('draft-pool').hidden = done;
        el('draft-buttons').hidden = done;
        el('start-cup').hidden = !done;
        if (!done) {
            document.querySelectorAll('#draft-pool .filter-btn').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.line === line)));
            el('pool-list').replaceChildren(...pool.filter(player => line === 'all' || player.roles[0] === line).map(player => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'pick-player ' + player.club;
                button.disabled = !allowed(team, player);
                button.innerHTML = `<span>${player.name}<small>${CLUBS[player.club]}, ${LINES[player.roles[0]].toLowerCase()}</small></span><b>${player.power}</b>`;
                button.addEventListener('click', () => {
                    pick(player);
                    computerPicks();
                    el(order.length ? 'draft-status' : 'start-cup').focus({ preventScroll: true });
                });
                return button;
            }));
            el('draft-needs').textContent = 'Still needed: ' + Object.keys(NEEDS).map(role => [NEEDS[role] - byLine(team, role).length, LINES[role].toLowerCase()])
                .filter(need => need[0] > 0).map(([count, name]) => count + ' ' + name + (count > 1 ? 's' : '')).join(', ') + '.';
        }
        el('team-sheets').replaceChildren(...teams.map(item => {
            const sheet = document.createElement('article');
            sheet.className = 'team-sheet' + (item === team ? ' on-clock' : '');
            const rows = Object.keys(NEEDS).map(role => {
                const list = byLine(item, role);
                const names = list.map(player => `<li class="${player.club}">${player.name} <b>${player.power}</b></li>`).join('');
                return names + `<li class="empty">${LINES[role]}</li>`.repeat(NEEDS[role] - list.length);
            }).join('');
            sheet.innerHTML = `<h3>${escapeText(item.name)}</h3><p>${item.human ? 'You' : 'Computer'}, power <strong>${item.players.length ? average(item.players).toFixed(1) : '–'}</strong></p><ol>${rows}</ol>`;
            return sheet;
        }));
    }

    /* ---- the simulation ---- */
    // Average power of a line; attack and defence share the midfield
    const linePower = (team, role) => average(byLine(team, role));
    const attackOf = team => linePower(team, 'FWD') * 0.6 + linePower(team, 'MID') * 0.4;
    const defenceOf = team => linePower(team, 'DEF') * 0.5 + linePower(team, 'GK') * 0.25 + linePower(team, 'MID') * 0.25;

    // Goals a team can expect in 90 minutes: 1.2 when attack and defence are level, about 12% more for each point of power
    const expectedGoals = (team, rival) => Math.min(5, Math.max(0.25, 1.2 * Math.exp((attackOf(team) - defenceOf(rival)) * 0.12)));

    // Forwards score more than defenders, and strong players more than weak ones
    function drawPlayer(players, weights) {
        const chances = players.map(player => weights[player.roles[0]] * Math.pow(player.power / 70, 5));
        let ticket = roll(0, chances.reduce((sum, value) => sum + value, 0));
        return players.find((player, i) => (ticket -= chances[i]) < 0) || players.at(-1);
    }

    function simulate(home, away, knockout) {
        const goals = [];
        const playMinutes = (from, to) => {
            for (let minute = from; minute <= to; minute++) {
                for (const [team, rival] of [[home, away], [away, home]]) {
                    if (Math.random() > expectedGoals(teams[team], teams[rival]) / 90) continue;
                    const { players } = teams[team];
                    const scorer = drawPlayer(players, { GK: 0, DEF: 1, MID: 3, FWD: 8 });
                    const helper = Math.random() < 0.72 ? drawPlayer(players.filter(player => player !== scorer), { GK: 0.2, DEF: 2, MID: 6, FWD: 4 }) : null;
                    goals.push({ minute, team, scorer, helper });
                }
            }
        };
        const count = team => goals.filter(goal => goal.team === team).length;
        playMinutes(1, 90);
        const result = { home, away, goals, length: 90, shootout: null };
        if (knockout && count(home) === count(away)) {
            result.length = 120;
            playMinutes(91, 120);
            if (count(home) === count(away)) result.shootout = penalties(home, away);
        }
        result.score = [count(home), count(away)];
        result.winner = result.score[0] === result.score[1] ? (result.shootout ? (result.shootout[0] > result.shootout[1] ? home : away) : null) : result.score[0] > result.score[1] ? home : away;
        return result;
    }

    function penalties(home, away) {
        const score = [0, 0];
        const kick = (team, rival) => Math.random() < 0.76 + (linePower(teams[team], 'FWD') - linePower(teams[rival], 'GK')) * 0.008 ? 1 : 0;
        for (let i = 0; i < 5 || score[0] === score[1]; i++) {
            score[0] += kick(home, away);
            score[1] += kick(away, home);
        }
        return score;
    }

    function table() {
        const rows = teams.map((team, index) => ({ index, name: team.name, played: 0, won: 0, drawn: 0, lost: 0, scored: 0, conceded: 0, points: 0 }));
        for (const { home, away, score } of results.filter(result => !result.final)) {
            for (const [team, own, other] of [[home, score[0], score[1]], [away, score[1], score[0]]]) {
                const row = rows[team];
                row.played++;
                row.scored += own;
                row.conceded += other;
                if (own > other) { row.won++; row.points += 3; } else if (own === other) { row.drawn++; row.points++; } else row.lost++;
            }
        }
        return rows.sort((a, b) => b.points - a.points || (b.scored - b.conceded) - (a.scored - a.conceded) || b.scored - a.scored || average(teams[b.index].players) - average(teams[a.index].players));
    }

    function startCup() {
        results = [];
        round = 0;
        clearInterval(timer);
        el('cup').hidden = false;
        el('live-matches').replaceChildren();
        el('final-report').hidden = true;
        renderCup();
        el('cup-title').scrollIntoView({ block: 'start' });
        el('next-round').focus({ preventScroll: true });
    }

    function nextRound() {
        if (round > 3) return startCup();
        const pairs = round < 3 ? FIXTURES[round] : [table().slice(0, 2).map(row => row.index)];
        const matches = pairs.map(([home, away]) => ({ ...simulate(home, away, round === 3), final: round === 3 }));
        el('next-round').disabled = true;
        el('live-matches').replaceChildren(...matches.map(showMatch));
        const length = Math.max(...matches.map(result => result.length));
        let minute = calm ? length : 0;
        const tick = () => {
            minute = Math.min(length, minute + 1);
            matches.forEach((result, i) => updateMatch(el('live-matches').children[i], result, minute));
            if (minute < length) return;
            clearInterval(timer);
            results.push(...matches);
            round++;
            el('next-round').disabled = false;
            renderCup();
            if (round > 3) reportFinal(matches[0]);
        };
        clearInterval(timer);
        if (calm) tick(); else timer = setInterval(tick, 75);
    }

    function showMatch(result) {
        const box = document.createElement('article');
        box.className = 'live-match';
        box.innerHTML = `<p class="live-minute"></p><h3><span>${escapeText(teams[result.home].name)}</span><strong></strong><span>${escapeText(teams[result.away].name)}</span></h3><ol></ol>`;
        return box;
    }

    function updateMatch(box, result, minute) {
        const shown = result.goals.filter(goal => goal.minute <= minute);
        const over = minute >= result.length;
        const count = team => shown.filter(goal => goal.team === team).length;
        const shootout = over && result.shootout ? ` (${result.shootout[0]}–${result.shootout[1]} on penalties)` : '';
        box.querySelector('.live-minute').textContent = over ? (result.length > 90 ? 'After extra time' : 'Full time') + shootout : Math.min(minute, result.length) + '′';
        box.querySelector('strong').textContent = count(result.home) + '–' + count(result.away);
        const list = box.querySelector('ol');
        shown.slice(list.children.length).forEach(goal => {
            const item = document.createElement('li');
            item.className = goal.scorer.club;
            item.innerHTML = `<b>${goal.minute}′</b> ${goal.scorer.name}, ${escapeText(teams[goal.team].name)}${goal.helper ? ` <small>assist: ${goal.helper.name}</small>` : ''}`;
            list.appendChild(item);
        });
    }

    function renderCup() {
        el('cup-title').textContent = round < 3 ? 'Matchday ' + (round + 1) + ' of 3' : round === 3 ? 'The final' : 'Cup complete';
        el('next-round').textContent = round < 3 ? 'Play matchday ' + (round + 1) : round === 3 ? 'Play the final' : 'Play the cup again';
        const rows = table();
        el('cup-table').innerHTML = rows.map((row, i) => `<tr${i < 2 ? ' class="qualified"' : ''}><td>${i + 1}</td><th scope="row">${escapeText(row.name)}</th><td>${average(teams[row.index].players).toFixed(1)}</td><td>${row.played}</td><td>${row.won}</td><td>${row.drawn}</td><td>${row.lost}</td><td>${row.scored}–${row.conceded}</td><td><strong>${row.points}</strong></td></tr>`).join('');
        const scorers = new Map();
        results.flatMap(result => result.goals).forEach(goal => {
            const entry = scorers.get(goal.scorer) || { player: goal.scorer, team: teams[goal.team].name, goals: 0 };
            entry.goals++;
            scorers.set(goal.scorer, entry);
        });
        const best = [...scorers.values()].sort((a, b) => b.goals - a.goals || b.player.power - a.player.power).slice(0, 6);
        el('top-scorers').innerHTML = best.length ? best.map(({ player, team, goals }) => `<li class="${player.club}"><span>${player.name}<small>${escapeText(team)}</small></span><b>${goals}</b></li>`).join('') : '<li>No goals yet.</li>';
    }

    function reportFinal(result) {
        const winner = teams[result.winner];
        const loser = teams[result.winner === result.home ? result.away : result.home];
        const score = Math.max(...result.score) + '–' + Math.min(...result.score);
        const heroes = result.goals.filter(goal => teams[goal.team] === winner).map(goal => goal.scorer.name + ' ' + goal.minute + '′');
        el('final-headline').textContent = winner.name + ' win the Istanbul Draft Cup';
        el('final-text').textContent = `${winner.name} beat ${loser.name} in the final: ${score}${result.shootout ? ', then ' + Math.max(...result.shootout) + '–' + Math.min(...result.shootout) + ' on penalties' : result.length > 90 ? ' after extra time' : ''}. ${heroes.length ? 'Goals for the winners: ' + heroes.join(', ') + '. ' : ''}Team power: ${average(winner.players).toFixed(1)} against ${average(loser.players).toFixed(1)}.`;
        el('final-report').hidden = false;
        el('final-report').scrollIntoView({ block: 'nearest' });
        finishGame({ sticker: 'cup', headline: winner.name + ' lift the Draft Cup', won: true, wait: 1200 });
    }

    /* ---- buttons ---- */
    el('draft-form').addEventListener('submit', startDraft);
    el('draft-pool').addEventListener('click', event => {
        const button = event.target.closest('.filter-btn');
        if (!button) return;
        line = button.dataset.line;
        renderDraft();
    });
    el('auto-pick').addEventListener('click', () => {
        pick(computerChoice(teamOnClock()));
        computerPicks();
    });
    el('auto-draft').addEventListener('click', () => {
        while (order.length) pick(computerChoice(teamOnClock()));
        renderDraft();
        el('start-cup').focus({ preventScroll: true });
    });
    el('new-draft').addEventListener('click', () => {
        clearInterval(timer);
        el('draft-room').hidden = true;
        el('cup').hidden = true;
        el('draft-setup').hidden = false;
        el('draft-setup').scrollIntoView({ block: 'start' });
    });
    el('start-cup').addEventListener('click', startCup);
    el('next-round').addEventListener('click', nextRound);
}

initFantasyDraft();
