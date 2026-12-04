(function () {
    'use strict';

    var style = document.createElement('style');
    style.textContent = [
        ".magic-overlay{position:fixed;inset:0;z-index:5000;display:flex;align-items:center;justify-content:center;",
        "background:radial-gradient(circle at 50% 42%, rgba(38,30,66,0.88), rgba(6,7,14,0.96));",
        "backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);overflow:hidden;",
        "animation:magicFade 0.35s ease-out both;}",
        "@keyframes magicFade{from{opacity:0}to{opacity:1}}",
        ".magic-overlay.is-closing{animation:magicOut 0.26s ease-in both;}",
        "@keyframes magicOut{from{opacity:1}to{opacity:0}}",
        ".magic-portal{position:relative;text-align:center;padding:2.6rem 2rem 2.2rem;max-width:440px;width:calc(100% - 2rem);",
        "animation:portalIn 0.6s cubic-bezier(.2,.7,.3,1) both;}",
        "@keyframes portalIn{0%{opacity:0;transform:scale(.86) translateY(16px)}65%{transform:scale(1.02) translateY(0)}100%{opacity:1;transform:scale(1)}}",
        ".magic-halo{position:absolute;left:50%;top:46%;width:300px;height:300px;margin:-150px 0 0 -150px;border-radius:50%;",
        "background:radial-gradient(circle,rgba(201,169,110,0.16),transparent 68%);filter:blur(8px);pointer-events:none;}",
        ".magic-ring{position:absolute;left:50%;top:46%;width:270px;height:270px;margin:-135px 0 0 -135px;border-radius:50%;",
        "border:1px solid rgba(201,169,110,0.4);box-shadow:0 0 44px rgba(201,169,110,0.22), inset 0 0 44px rgba(201,169,110,0.07);",
        "animation:ringSpin 22s linear infinite;pointer-events:none;}",
        ".magic-ring.r2{width:196px;height:196px;margin:-98px 0 0 -98px;border-style:dashed;",
        "border-color:rgba(168,23,31,0.55);animation:ringSpin 14s linear infinite reverse;}",
        "@keyframes ringSpin{to{transform:rotate(360deg)}}",
        ".magic-cards{position:relative;display:flex;justify-content:center;gap:0.55rem;margin-bottom:1.4rem;perspective:700px;}",
        ".mcard{width:54px;height:80px;border-radius:9px;display:flex;align-items:center;justify-content:center;",
        "background:linear-gradient(160deg,#252b45,#151829);border:1px solid #4a4f6e;color:#c9a96e;font-size:1.35rem;",
        "box-shadow:0 12px 26px rgba(0,0,0,0.55);transform-origin:center bottom;",
        "animation:cardFlip 3s ease-in-out infinite;}",
        ".mcard:nth-child(2){animation-delay:0.4s;color:#c9474f;}",
        ".mcard:nth-child(3){animation-delay:0.8s;}",
        "@keyframes cardFlip{0%,100%{transform:rotateY(0deg) translateY(0)}50%{transform:rotateY(180deg) translateY(-8px)}}",
        ".magic-title{position:relative;font-size:1.6rem;color:#c9a96e;letter-spacing:0.04em;margin-bottom:0.6rem;}",
        ".magic-text{position:relative;color:#b9bdcb;font-size:0.98rem;line-height:1.6;margin-bottom:1.6rem;}",
        ".magic-text b{color:#e8e6e1;font-weight:normal;}",
        ".magic-btn{position:relative;background:#c9a96e;color:#1a1d2e;border:none;border-radius:999px;",
        "padding:0.7rem 1.8rem;font-family:inherit;font-size:0.95rem;font-weight:bold;cursor:pointer;",
        "box-shadow:0 10px 28px rgba(201,169,110,0.25);transition:transform 0.2s cubic-bezier(.2,.7,.3,1),box-shadow 0.2s;}",
        ".magic-btn:hover{transform:translateY(-2px);box-shadow:0 14px 34px rgba(201,169,110,0.35);}",
        ".magic-btn:focus-visible{outline:2px solid #e8e6e1;outline-offset:3px;}",
        ".magic-spark{position:absolute;width:4px;height:4px;border-radius:50%;background:#efe0b6;",
        "box-shadow:0 0 10px #c9a96e,0 0 20px rgba(201,169,110,0.5);pointer-events:none;opacity:0;",
        "animation:sparkDrift linear forwards;}",
        "@keyframes sparkDrift{0%{opacity:0;transform:translate3d(0,0,0) scale(0.4)}",
        "18%{opacity:1}100%{opacity:0;transform:translate3d(var(--dx),-150px,0) scale(1.15)}}",
        "@media (prefers-reduced-motion: reduce){",
        ".magic-ring,.mcard,.magic-spark{animation:none!important}.magic-spark{opacity:0.5}}"
    ].join('');

    function mountStyles() {
        if (!document.getElementById('magic-styles')) {
            style.id = 'magic-styles';
            document.head.appendChild(style);
        }
    }

    function fileName(pathname) {
        var parts = pathname.split('/').filter(Boolean);
        var last = parts.length ? parts[parts.length - 1] : '';
        try { last = decodeURIComponent(last); } catch (e) {}
        return last || 'index.html';
    }

    function isCurrentPage(href) {
        var url;
        try { url = new URL(href, window.location.href); } catch (e) { return false; }
        if (url.hash) return false;
        return fileName(url.pathname) === fileName(window.location.pathname);
    }

    function spawnSparks(root, count) {
        for (var i = 0; i < count; i++) {
            var s = document.createElement('span');
            s.className = 'magic-spark';
            s.style.left = (35 + Math.random() * 30) + '%';
            s.style.top = (45 + Math.random() * 25) + '%';
            s.style.setProperty('--dx', (Math.random() * 160 - 80).toFixed(0) + 'px');
            s.style.animationDuration = (1.6 + Math.random() * 1.8).toFixed(2) + 's';
            s.style.animationDelay = (Math.random() * 1.2).toFixed(2) + 's';
            if (Math.random() > 0.6) {
                s.style.background = '#c9474f';
                s.style.boxShadow = '0 0 10px #a8171f,0 0 20px rgba(168,23,31,0.5)';
            }
            root.appendChild(s);
        }
    }

    function closeOverlay(overlay) {
        overlay.classList.add('is-closing');
        window.setTimeout(function () {
            if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
            document.body.style.overflow = '';
        }, 260);
    }

    function showMagic() {
        if (document.querySelector('.magic-overlay')) return;
        mountStyles();

        var overlay = document.createElement('div');
        overlay.className = 'magic-overlay';
        overlay.setAttribute('role', 'alertdialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'magicTitle');
        overlay.innerHTML =
            '<div class="magic-portal">' +
                '<div class="magic-halo"></div>' +
                '<div class="magic-ring"></div>' +
                '<div class="magic-ring r2"></div>' +
                '<div class="magic-cards">' +
                    '<div class="mcard">\u2726</div>' +
                    '<div class="mcard">\u263E</div>' +
                    '<div class="mcard">\u2727</div>' +
                '</div>' +
                '<h2 class="magic-title" id="magicTitle">\u0412\u044B \u0443\u0436\u0435 \u0437\u0434\u0435\u0441\u044C</h2>' +
                '<p class="magic-text">\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430: \u044D\u0442\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0443\u0436\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u043F\u0435\u0440\u0435\u0434 \u0432\u0430\u043C\u0438.<br>' +
                '\u0417\u0432\u0451\u0437\u0434\u044B \u043D\u0435 \u043B\u044E\u0431\u044F\u0442 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u043F\u0443\u0442\u044C \u0434\u0432\u0430\u0436\u0434\u044B \u2014 <b>\u043A\u0430\u0440\u0442\u044B \u0443\u0436\u0435 \u0440\u0430\u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0442\u044C \u043D\u0435 \u043D\u0443\u0436\u043D\u043E</b>.</p>' +
                '<button type="button" class="magic-btn">\u041F\u043E\u043D\u044F\u0442\u043D\u043E</button>' +
            '</div>';

        document.body.appendChild(overlay);
        spawnSparks(overlay, 28);
        document.body.style.overflow = 'hidden';

        var btn = overlay.querySelector('.magic-btn');
        btn.addEventListener('click', function () { closeOverlay(overlay); });
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) closeOverlay(overlay);
        });
        document.addEventListener('keydown', function onKey(e) {
            if (e.key === 'Escape') {
                document.removeEventListener('keydown', onKey);
                closeOverlay(overlay);
            }
        });
        btn.focus();
    }

    document.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button !== 0) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var link = e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) return;
        var href = link.getAttribute('href');
        if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;
        if (isCurrentPage(href)) {
            e.preventDefault();
            showMagic();
        }
    }, false);
})();
