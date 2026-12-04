(function () {
    'use strict';

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var canvas = document.createElement('canvas');
    canvas.id = 'fx-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 0, H = 0;
    var stars = [], dots = [], waves = [];

    function rand(a, b) { return a + Math.random() * (b - a); }

    function build() {
        stars = [];
        var starCount = Math.round(Math.min(190, Math.max(70, (W * H) / 11000)));
        for (var i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: rand(0.5, 1.7),
                base: rand(0.22, 0.72),
                sp: rand(0.35, 1.1),
                ph: rand(0, Math.PI * 2)
            });
        }

        dots = [];
        var dotCount = Math.round(Math.min(60, Math.max(24, W / 26)));
        for (var j = 0; j < dotCount; j++) {
            dots.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: rand(1.2, 3.4),
                vy: rand(0.08, 0.35),
                vx: rand(-0.12, 0.12),
                a: rand(0.10, 0.34),
                ph: rand(0, Math.PI * 2)
            });
        }

        waves = [
            { y: 0.72, amp: 26, len: 620, sp: 0.55, alpha: 0.16, lw: 1.4 },
            { y: 0.82, amp: 34, len: 820, sp: 0.40, alpha: 0.12, lw: 1.8 },
            { y: 0.92, amp: 22, len: 480, sp: 0.70, alpha: 0.10, lw: 1.2 }
        ];
    }

    function resize() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = canvas.clientWidth || window.innerWidth;
        H = canvas.clientHeight || window.innerHeight;
        canvas.width = Math.max(1, Math.floor(W * dpr));
        canvas.height = Math.max(1, Math.floor(H * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build();
    }

    function drawStars(t) {
        for (var i = 0; i < stars.length; i++) {
            var s = stars[i];
            var a = s.base * (0.55 + 0.45 * Math.sin(t * s.sp + s.ph));
            ctx.beginPath();
            ctx.fillStyle = 'rgba(232, 230, 225, ' + a.toFixed(3) + ')';
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawDots(t, k) {
        for (var i = 0; i < dots.length; i++) {
            var d = dots[i];
            d.y -= d.vy * k;
            d.x += d.vx * k;
            if (d.y < -12) { d.y = H + 12; d.x = Math.random() * W; }
            if (d.x < -12) d.x = W + 12;
            if (d.x > W + 12) d.x = -12;

            var a = d.a * (0.6 + 0.4 * Math.sin(t * 0.9 + d.ph));
            ctx.beginPath();
            ctx.fillStyle = 'rgba(120, 170, 255, ' + a.toFixed(3) + ')';
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawWaves(t) {
        for (var w = 0; w < waves.length; w++) {
            var wv = waves[w];
            ctx.beginPath();
            for (var x = 0; x <= W + 8; x += 8) {
                var y = H * wv.y
                    + Math.sin((x / wv.len) * Math.PI * 2 + t * wv.sp) * wv.amp
                    + Math.sin((x / (wv.len * 0.45)) * Math.PI * 2 - t * wv.sp * 0.6) * (wv.amp * 0.35);
                if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(90, 155, 255, ' + wv.alpha + ')';
            ctx.lineWidth = wv.lw;
            ctx.shadowBlur = 12;
            ctx.shadowColor = 'rgba(90, 155, 255, 0.55)';
            ctx.stroke();
            ctx.shadowBlur = 0;
        }
    }

    var t0 = 0;
    var last = 0;

    function frame(now) {
        if (!t0) { t0 = now; last = now; }
        var t = (now - t0) / 1000;
        var k = Math.min(3, Math.max(0.2, (now - last) / 16.67));
        last = now;

        ctx.clearRect(0, 0, W, H);
        drawStars(t);
        if (!reduced) drawDots(t, k);
        drawWaves(reduced ? 0 : t);

        if (!reduced) requestAnimationFrame(frame);
    }

    var resizeTimer = null;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            resize();
            if (reduced) frame(0);
        }, 150);
    });

    resize();
    if (reduced) {
        frame(0);
    } else {
        requestAnimationFrame(frame);
    }
})();
