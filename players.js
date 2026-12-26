// Players for the play pages and the fantasy draft (2026–27 squads, December 2026).
// Each row: name, club, positions, power.
// Power is our own game rating from 60 to 92. It is not an official figure.
const PLAYERS = {
    // Roles: GK goalkeeper, DEF defender, MID midfielder, FWD forward. One role each, so the draft always works out.
    football: [
        ['Uğurcan Çakır', 'gs', ['GK'], 86], ['Günay Güvenç', 'gs', ['GK'], 73],
        ['Eren Elmalı', 'gs', ['DEF'], 77], ['Ismail Jakobs', 'gs', ['DEF'], 78], ['Davinson Sánchez', 'gs', ['DEF'], 84],
        ['Abdülkerim Bardakcı', 'gs', ['DEF'], 81], ['Wilfried Singo', 'gs', ['DEF'], 82], ['Roland Sallai', 'gs', ['DEF'], 79],
        ['Kaan Ayhan', 'gs', ['DEF'], 75], ['Lucas Torreira', 'gs', ['MID'], 84], ['Mario Lemina', 'gs', ['MID'], 80],
        ['Gabriel Sara', 'gs', ['MID'], 83], ['İlkay Gündoğan', 'gs', ['MID'], 84], ['Rafael Leão', 'gs', ['FWD'], 87],
        ['Barış Alper Yılmaz', 'gs', ['FWD'], 83], ['Leroy Sané', 'gs', ['FWD'], 85], ['Yunus Akgün', 'gs', ['FWD'], 80],
        ['Victor Osimhen', 'gs', ['FWD'], 90], ['Deniz Gül', 'gs', ['FWD'], 74],
        ['Ederson', 'fb', ['GK'], 88], ['Mert Günok', 'fb', ['GK'], 79],
        ['Archie Brown', 'fb', ['DEF'], 78], ['Levent Mercan', 'fb', ['DEF'], 73], ['Milan Škriniar', 'fb', ['DEF'], 85],
        ['Nathan Aké', 'fb', ['DEF'], 84], ['Kojo Peprah Oppong', 'fb', ['DEF'], 76], ['Mert Müldür', 'fb', ['DEF'], 78],
        ['Nélson Semedo', 'fb', ['DEF'], 80], ['İsmail Yüksek', 'fb', ['MID'], 80], ['Mattéo Guendouzi', 'fb', ['MID'], 83],
        ["N'Golo Kanté", 'fb', ['MID'], 85], ['Marco Asensio', 'fb', ['MID'], 85], ['İrfan Can Kahveci', 'fb', ['MID'], 78],
        ['Kerem Aktürkoğlu', 'fb', ['FWD'], 83], ['Oğuz Aydın', 'fb', ['FWD'], 77], ['Mason Greenwood', 'fb', ['FWD'], 86],
        ['Romelu Lukaku', 'fb', ['FWD'], 84], ['Vedat Muriqi', 'fb', ['FWD'], 82],
        ['Alexander Nübel', 'bjk', ['GK'], 82], ['Doğan Alemdar', 'bjk', ['GK'], 75],
        ['Rıdvan Yılmaz', 'bjk', ['DEF'], 77], ['Kassoum Ouattara', 'bjk', ['DEF'], 76], ['Emmanuel Agbadou', 'bjk', ['DEF'], 81],
        ['Tiago Djaló', 'bjk', ['DEF'], 78], ['Emirhan Topçu', 'bjk', ['DEF'], 77], ['Amir Murillo', 'bjk', ['DEF'], 79],
        ['Taylan Bulut', 'bjk', ['DEF'], 73], ['Wilfred Ndidi', 'bjk', ['MID'], 83], ['Salih Özcan', 'bjk', ['MID'], 77],
        ['Orkun Kökçü', 'bjk', ['MID'], 85], ['Fabio Miretti', 'bjk', ['MID'], 79], ['Leandro Trossard', 'bjk', ['FWD'], 85],
        ['Ernest Poku', 'bjk', ['FWD'], 80], ['Václav Černý', 'bjk', ['FWD'], 80], ['Milot Rashica', 'bjk', ['FWD'], 78],
        ['Dušan Vlahović', 'bjk', ['FWD'], 87], ['Semih Kılıçsoy', 'bjk', ['FWD'], 77]
    ],
    // Roles: G guard, F forward, C centre
    basketball: [
        ['Shane Larkin', 'fb', ['G'], 89], ['Wade Baldwin', 'fb', ['G'], 87], ['Talen Horton-Tucker', 'fb', ['G'], 87],
        ['Trent Forrest', 'fb', ['G'], 80], ['Johnny Juzang', 'fb', ['G'], 80], ['Ignas Sargiūnas', 'fb', ['G'], 77],
        ['Melih Mahmutoğlu', 'fb', ['G'], 76], ['Onuralp Bitim', 'fb', ['G', 'F'], 79], ['Shavon Shields', 'fb', ['F'], 86],
        ['Will Clyburn', 'fb', ['F'], 84], ['Nicolò Melli', 'fb', ['F', 'C'], 83], ['Braxton Key', 'fb', ['F'], 80],
        ['Dwight Powell', 'fb', ['C'], 81], ['Marcus Bingham Jr.', 'fb', ['C'], 80], ['Sertaç Şanlı', 'fb', ['C'], 78],
        ['Jerome Robinson', 'gs', ['G'], 82], ['Nikola Ivanović', 'gs', ['G'], 81], ['KJ Simpson Jr.', 'gs', ['G'], 80],
        ['Şehmus Hazer', 'gs', ['G'], 79], ['Aleksej Nikolić', 'gs', ['G'], 78], ['Buğrahan Tuncer', 'gs', ['G'], 76],
        ['Can Korkmaz', 'gs', ['G'], 74], ['Zekeriya Yiğit Tekin', 'gs', ['G'], 64], ['Chimezie Metu', 'gs', ['F'], 83],
        ['Dyshawn Pierre', 'gs', ['F'], 80], ['Berkan Durmaz', 'gs', ['F'], 75], ['Efe Şekeroğlu', 'gs', ['F'], 65],
        ['Alen Smailagić', 'gs', ['C'], 81], ['Oumar Ballo', 'gs', ['C'], 79],
        ['Scottie Wilbekin', 'bjk', ['G'], 84], ['Lonnie Walker IV', 'bjk', ['G'], 84], ['David DeJulius', 'bjk', ['G'], 82],
        ['Devon Dotson', 'bjk', ['G'], 81], ['Jaylen Nowell', 'bjk', ['G'], 81], ['Furkan Korkmaz', 'bjk', ['G'], 81],
        ['Berk Uğurlu', 'bjk', ['G'], 74], ['Yağız Aksu', 'bjk', ['G'], 65], ['DaQuan Jeffries', 'bjk', ['F'], 80],
        ['Reggie Perry', 'bjk', ['F'], 80], ['Eugene Omoruyi', 'bjk', ['F'], 79], ['Anthony Brown', 'bjk', ['F'], 78],
        ['Conor Morgan', 'bjk', ['F'], 77], ['Metecan Birsen', 'bjk', ['F'], 76], ['Ante Žižić', 'bjk', ['C'], 83],
        ['Wenyen Gabriel', 'bjk', ['C'], 81], ['Mady Sissoko', 'bjk', ['C'], 74]
    ],
    // Women's squads. Roles: S setter, OPP opposite, OH outside hitter, MB middle blocker, L libero
    volleyball: [
        ['Alessia Orro', 'fb', ['S'], 90], ['Arelya Karasoy Koçaş', 'fb', ['S'], 76], ['Melissa Vargas', 'fb', ['OPP'], 92],
        ['Melis Özengin', 'fb', ['OPP'], 72], ['Arina Fedorovtseva', 'fb', ['OH'], 90], ['Ana Cristina de Souza', 'fb', ['OH'], 88],
        ['Hande Baladın', 'fb', ['OH'], 84], ['Saliha Şahin', 'fb', ['OH'], 78], ['Eda Erdem Dündar', 'fb', ['MB'], 88],
        ['Chiaka Ogbogu', 'fb', ['MB'], 87], ['Kübra Akman', 'fb', ['MB'], 83], ['Sinead Jack-Kısal', 'fb', ['MB'], 81],
        ['Gizem Örge', 'fb', ['L'], 87], ['Brenda Castillo', 'fb', ['L'], 87],
        ['Britt Bongaerts', 'gs', ['S'], 82], ['Eylül Karadaş', 'gs', ['S'], 71], ['Vita Akimova', 'gs', ['OPP'], 81],
        ['Alexia Căruțașu', 'gs', ['OPP'], 81], ['Myriam Sylla', 'gs', ['OH'], 86], ['İlkin Aydın', 'gs', ['OH'], 82],
        ['Ege Melisa Bükmen', 'gs', ['OH'], 71], ['Merve Tanyel', 'gs', ['OH'], 70], ['Wang Yuanyuan', 'gs', ['MB'], 85],
        ['Yasemin Güveli', 'gs', ['MB'], 78], ['Ezgi Akın', 'gs', ['MB'], 72], ['Janset Cemre Erkul', 'gs', ['MB'], 72],
        ['İlayda Uçak', 'gs', ['MB'], 71], ['Ayça Aykaç', 'gs', ['L'], 82], ['Çerağ Düzeltir', 'gs', ['L'], 70],
        ['Buket Gülübay', 'bjk', ['S'], 76], ['Burcu Yönder', 'bjk', ['S'], 70], ['Iman Ndiaye', 'bjk', ['OPP'], 80],
        ['Anna Artyshuk', 'bjk', ['OPP'], 76], ['Polina Shemanova', 'bjk', ['OH'], 80], ['Jolien Knollema', 'bjk', ['OH'], 79],
        ['Katelyn Evans', 'bjk', ['OH'], 76], ['Yasmine Abderrahim', 'bjk', ['OH'], 74], ['Zeynep Doğa Alpay', 'bjk', ['OH'], 67],
        ['Merve Atlıer', 'bjk', ['MB'], 74], ['Özge Nur Çetiner', 'bjk', ['MB'], 73], ['Emine Arıcı', 'bjk', ['MB'], 73],
        ['Ece Eke', 'bjk', ['MB'], 68], ['Simay Kurt', 'bjk', ['L'], 75], ['Sude Kale', 'bjk', ['L'], 70]
    ]
};

const CLUBS = { bjk: 'Beşiktaş', gs: 'Galatasaray', fb: 'Fenerbahçe' };
const CLUB_COLOURS = { bjk: '#17181a', gs: '#9b1c2e', fb: '#14376f' };
const SHORT_NAMES = { 'Wang Yuanyuan': 'Wang', 'Ana Cristina de Souza': 'Ana Cristina', 'Eda Erdem Dündar': 'Erdem', 'Arelya Karasoy Koçaş': 'Karasoy', 'Sinead Jack-Kısal': 'Jack-Kısal' };

// Turns the rows above into objects that are easier to read in the games
function squadList(sport) {
    return PLAYERS[sport].map(([name, club, roles, power]) => ({ name, club, roles, power, short: shortName(name) }));
}

function shortName(name) {
    return SHORT_NAMES[name] || name.replace(/ (Jr\.|IV)$/, '').split(' ').pop();
}

function average(players) {
    return players.reduce((sum, player) => sum + player.power, 0) / players.length;
}

function escapeText(text) {
    const box = document.createElement('span');
    box.textContent = text;
    return box.innerHTML;
}
