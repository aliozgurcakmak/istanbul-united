// Letters to the editor: kept only in this browser (localStorage)
const letterForm = document.getElementById('letter-form');
const letterList = document.getElementById('letters');
const letterStatus = document.getElementById('letter-status');
const letterText = document.getElementById('letter-text');
const letterClubs = { bjk: 'Beşiktaş', gs: 'Galatasaray', fb: 'Fenerbahçe' };
let letters = loadLetters();

function loadLetters() {
    try {
        const saved = JSON.parse(localStorage.getItem('istanbul-united-letters'));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveLetters() {
    try {
        localStorage.setItem('istanbul-united-letters', JSON.stringify(letters));
        return true;
    } catch (error) {
        return false;
    }
}

// textContent is used everywhere, so HTML in a letter is shown as plain text
function addText(parent, tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    parent.appendChild(element);
    return element;
}

function showLetters() {
    letterList.innerHTML = '';
    if (!letters.length) addText(letterList, 'p', 'No letters yet. This column is kept free for the first one.', 'no-letters');
    letters.forEach((letter, index) => {
        const article = document.createElement('article');
        article.className = 'letter ' + (letterClubs[letter.club] ? letter.club : '');
        addText(article, 'h3', letter.subject);
        addText(article, 'p', 'Dear Editor,');
        letter.text.split('\n').filter(line => line.trim()).forEach(line => addText(article, 'p', line));
        const place = letter.place ? ', ' + letter.place : '';
        const club = letterClubs[letter.club] ? ' (' + letterClubs[letter.club] + ')' : '';
        addText(article, 'p', letter.name + place + club, 'signature');
        const button = addText(article, 'button', 'Remove', 'btn secondary-btn');
        button.type = 'button';
        button.setAttribute('aria-label', 'Remove the letter “' + letter.subject + '”');
        button.addEventListener('click', () => {
            letters.splice(index, 1);
            saveLetters();
            showLetters();
            letterStatus.textContent = 'The letter was removed.';
        });
        letterList.appendChild(article);
    });
}

function countLetters() {
    document.getElementById('letter-count').textContent = 900 - letterText.value.length + ' characters left';
}

letterText.addEventListener('input', countLetters);
letterForm.addEventListener('submit', event => {
    event.preventDefault();
    const value = id => document.getElementById(id).value.trim();
    const letter = { name: value('letter-name'), place: value('letter-place'), club: value('letter-club'), subject: value('letter-subject'), text: value('letter-text') };
    if (!letter.name || !letter.subject || !letter.text) {
        letterStatus.textContent = 'Please fill in your name, a headline and the letter.';
        return;
    }
    letters.unshift(letter);
    const saved = saveLetters();
    showLetters();
    letterForm.reset();
    countLetters();
    letterStatus.textContent = saved ? 'Your letter is in print.' : 'Your letter is in print, but this browser will not keep it after you close the page.';
    letterList.firstElementChild.scrollIntoView({ block: 'nearest' });
    const sticker = giveSticker('letter');
    if (sticker) showNote(sticker);
});
showLetters();
