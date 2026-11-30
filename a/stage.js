/* OMAH LAY – Goldstaub: ~70 warme Partikel steigen langsam auf, leichtes Schwanken, Glimmern. Pausiert im Hintergrund-Tab. */
(function () {
  var c = document.getElementById('olDust'); if (!c) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, ctx = c.getContext('2d'), P = [], W = 0, H = 0, dpr = 1, raf = 0, last = 0;
  function size() { var r = c.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function mk(init) { return { x: Math.random() * W, y: init ? Math.random() * H : H + 10, r: .6 + Math.random() * 2.2, v: 8 + Math.random() * 26, s: Math.random() * 6.28, w: .4 + Math.random() * 1.1, a: .25 + Math.random() * .6 }; }
  function init() { size(); var n = Math.round(Math.min(90, Math.max(36, W * H / 16000))); P = []; for (var i = 0; i < n; i++) P.push(mk(true)); }
  function draw(t) {
    var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < P.length; i++) {
      var p = P[i]; p.y -= p.v * dt; p.s += p.w * dt; var x = p.x + Math.sin(p.s) * 14;
      if (p.y < -12) { P[i] = mk(false); continue; }
      var tw = .55 + .45 * Math.sin(p.s * 2.4), g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.r * 5);
      g.addColorStop(0, 'rgba(255,214,90,' + (p.a * tw) + ')'); g.addColorStop(.35, 'rgba(255,184,0,' + (p.a * tw * .35) + ')'); g.addColorStop(1, 'rgba(255,170,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, p.y, p.r * 5, 0, 6.2832); ctx.fill();
    }
  }
  function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
  init(); addEventListener('resize', function () { var o = W; size(); if (Math.abs(W - o) > 80) init(); });
  if (RM) { draw(0); return; }
  raf = requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', function () { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } });
})();
