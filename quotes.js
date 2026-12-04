(function () {
    'use strict';

    var QUOTES = [
        'Карты не лгут — лгут те, кто их читает.',
        'Всё есть число.',
        'Что наверху, то и внизу.',
        'Смерть в Таро — не конец, а перерождение.',
        'Семь раз отмерь — один раз отрежь.',
        'Мысль материальна.',
        'Шут — это начало пути, а не конец.',
        'Звёзды склоняют, но не обязывают.',
        'Как внутри, так и снаружи.',
        'Колесо Фортуны повернётся — вопрос лишь в том, в какую сторону.',
        'Числа правят миром.',
        'Не бывает случайностей — бывает непрочитанный знак.',
        'Рождённый под счастливой звездой.',
        'Три — значит истина.',
        'Башня рушится, чтобы освободить место для нового.',
        'Познай себя.',
        'Каждый — звезда в чужом гороскопе.',
        'Всё возвращается на круги своя.',
        'Дьявол в деталях, а Бог — в числах.',
        'Звёзды говорят, но молчат о главном.'
    ];

    function pickIndex(last) {
        if (QUOTES.length < 2) return 0;
        var idx = Math.floor(Math.random() * QUOTES.length);
        var guard = 0;
        while (idx === last && guard < 12) {
            idx = Math.floor(Math.random() * QUOTES.length);
            guard++;
        }
        return idx;
    }

    function render() {
        var el = document.getElementById('dailyQuote');
        if (!el) return;

        var last = -1;
        try {
            var stored = window.localStorage.getItem('lastQuoteIndex');
            if (stored !== null) last = parseInt(stored, 10);
        } catch (e) { /* приватный режим — просто без памяти */ }

        var idx = pickIndex(last);
        el.textContent = '«' + QUOTES[idx] + '»';

        try { window.localStorage.setItem('lastQuoteIndex', String(idx)); } catch (e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }
})();
