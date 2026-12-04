(function () {
    'use strict';

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SYMBOLS = ['\u2726', '\u263E', '\u2727', '\u2726', '\u263E', '\u2727', '\u2726'];
    var exiting = false;
    var entered = false;

    function buildDeck(count) {
        var deck = document.createElement('div');
        deck.className = 'tt-deck';
        for (var i = 0; i < count; i++) {
            var card = document.createElement('div');
            card.className = 'tt-card';
            card.textContent = SYMBOLS[i % SYMBOLS.length];
            card.style.setProperty('--i', i);
            deck.appendChild(card);
        }
        return deck;
    }

    function playEnter() {
        if (reduced || !document.body) return;
        var overlay = document.createElement('div');
        overlay.className = 'tt-overlay tt-enter';
        overlay.appendChild(buildDeck(7));
        document.body.appendChild(overlay);
        window.setTimeout(function () {
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        }, 1800);
    }

    function playExit(done) {
        if (reduced || !document.body) { done(); return; }
        var overlay = document.createElement('div');
        overlay.className = 'tt-overlay tt-exit';
        var veil = document.createElement('div');
        veil.className = 'tt-veil';
        overlay.appendChild(veil);
        overlay.appendChild(buildDeck(7));
        document.body.appendChild(overlay);
        window.setTimeout(done, 560);
    }

    function start() {
        if (entered) return;
        entered = true;
        playEnter();
        window.setTimeout(function () {
            if (document.body) document.body.classList.add('tt-settled');
        }, 1400);
    }

    document.addEventListener('click', function (e) {
        if (exiting || e.defaultPrevented || e.button !== 0) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var link = e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) return;
        var href = link.getAttribute('href');
        if (!href || href.charAt(0) === '#') return;
        if (/^javascript:/i.test(href)) return;
        var url;
        try { url = new URL(href, window.location.href); } catch (err) { return; }
        if (url.origin !== window.location.origin) return;
        if (url.hash && url.pathname === window.location.pathname) return;
        e.preventDefault();
        exiting = true;
        playExit(function () { window.location.href = href; });
    }, false);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }

    window.addEventListener('pageshow', function (e) {
        if (e.persisted) {
            exiting = false;
            var old = document.querySelector('.tt-overlay');
            if (old && old.parentNode) old.parentNode.removeChild(old);
        }
    });
})();
