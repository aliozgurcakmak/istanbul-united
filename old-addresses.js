// GitHub Pages shows 404.html for unknown addresses. Pages of the older Turkish site are sent to the new ones.
const oldPages = {
    galeri: 'gallery', hakkimizda: 'about', harita: 'map', hikayeler: 'stories', 'kor-11': 'blind-xi',
    kulupler: 'clubs', oyunlar: 'games', skorlar: 'leagues', scores: 'leagues', supplement: 'columns'
};
const oldName = location.pathname.split('/').pop().replace('.html', '');
if (Object.hasOwn(oldPages, oldName)) location.replace(oldPages[oldName] + '.html' + location.search);
