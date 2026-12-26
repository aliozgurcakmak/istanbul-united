// Trophy exhibition: the buttons show all three clubs or one club on its own
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.trophy-filter button');
    const shelves = document.querySelectorAll('.shelf');

    function showClub(club) {
        document.getElementById('exhibition').classList.toggle('one-club', club !== 'all');
        shelves.forEach(shelf => { shelf.hidden = club !== 'all' && shelf.dataset.club !== club; });
        // with one club on show, competitions it has not won are hidden as well
        document.querySelectorAll('.case').forEach(box => {
            box.hidden = club !== 'all' && !!box.querySelector('.shelf.empty[data-club="' + club + '"]');
        });
        document.querySelectorAll('.hall').forEach(hall => {
            hall.hidden = !hall.querySelector('.case:not([hidden])');
        });
        buttons.forEach(button => {
            const active = button.dataset.club === club;
            button.setAttribute('aria-pressed', active);
            button.classList.toggle('secondary-btn', !active);
        });
    }

    buttons.forEach(button => button.addEventListener('click', () => showClub(button.dataset.club)));

    const asked = new URLSearchParams(location.search).get('club');
    if (['bjk', 'gs', 'fb'].includes(asked)) showClub(asked);
});
