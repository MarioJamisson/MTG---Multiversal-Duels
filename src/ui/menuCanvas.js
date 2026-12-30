(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  /**
   * Live wallpaper do menu: cada tema tem uma cena procedural propria em canvas.
   * A troca de cena faz crossfade. Tudo desenhado em tempo real, sem video.
   */
  const TAU = Math.PI * 2;
  const rnd = function (a, b) { return a + Math.random() * (b - a); };

  function makeScene(init, draw) { return { init: init, draw: draw, state: null }; }

  /* ---- TEIA: fios que balancam + poeira + um fio que cai periodicamente ---- */
  const web = makeScene(function (w, h) {
    const s = { anchors: [], dust: [], drops: [] };
    s.centers = [{ x: w * 0.86, y: h * 0.04 }, { x: w * 0.12, y: h * 0.96 }];
    for (let i = 0; i < 70; i++) s.dust.push({ x: rnd(0, w), y: rnd(0, h), r: rnd(0.6, 2), vx: rnd(-0.12, 0.12), vy: rnd(-0.2, -0.02), a: rnd(0.15, 0.5) });
    s.nextDrop = 1.2;
    return s;
  }, function (ctx, w, h, t, s, dt) {
    ctx.lineCap = 'round';
    s.centers.forEach(function (c, ci) {
      const dirx = ci === 0 ? -1 : 1, diry = ci === 0 ? 1 : -1;
      const rays = 11, maxR = Math.max(w, h) * 0.75;
      const sway = Math.sin(t * 0.5 + ci) * 0.012;
      for (let i = 0; i < rays; i++) {
        const a = (i / (rays - 1)) * (Math.PI / 2) + sway;
        const ex = c.x + dirx * Math.cos(a) * maxR, ey = c.y + diry * Math.sin(a) * maxR;
        ctx.strokeStyle = 'rgba(235,242,255,0.30)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(ex, ey); ctx.stroke();
      }
      for (let r = maxR * 0.07; r < maxR; r += maxR * 0.075) {
        ctx.beginPath();
        for (let i = 0; i < rays; i++) {
          const a = (i / (rays - 1)) * (Math.PI / 2) + sway;
          const px = c.x + dirx * Math.cos(a) * r, py = c.y + diry * Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else {
            const am = ((i - 0.5) / (rays - 1)) * (Math.PI / 2) + sway, k = r * (0.9 + Math.sin(t * 1.3 + r * 0.01) * 0.012);
            ctx.quadraticCurveTo(c.x + dirx * Math.cos(am) * k, c.y + diry * Math.sin(am) * k, px, py);
          }
        }
        ctx.strokeStyle = 'rgba(235,242,255,' + (0.22 - (r / maxR) * 0.16).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.stroke();
      }
    });
    // fios que descem e sobem
    s.nextDrop -= dt;
    if (s.nextDrop <= 0) { s.drops.push({ x: rnd(w * 0.1, w * 0.9), y: -10, len: rnd(120, h * 0.7), p: 0, hang: rnd(1.6, 3) }); s.nextDrop = rnd(2.2, 5); }
    s.drops = s.drops.filter(function (d) {
      d.p += dt;
      const fall = Math.min(1, d.p / 0.9), rise = d.p > d.hang ? Math.min(1, (d.p - d.hang) / 1.1) : 0;
      const top = rise * d.len, bot = fall * d.len;
      if (top >= bot) return false;
      ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(d.x + Math.sin(t * 2 + d.x) * 2, top); ctx.lineTo(d.x + Math.sin(t * 2 + d.x + 1) * 3, bot); ctx.stroke();
      ctx.fillStyle = 'rgba(255,90,90,0.9)'; ctx.beginPath(); ctx.arc(d.x, bot, 3, 0, TAU); ctx.fill();
      return true;
    });
    s.dust.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; if (p.y < -5) { p.y = h + 5; p.x = rnd(0, w); }
      ctx.fillStyle = 'rgba(255,255,255,' + p.a + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
    });
  });

  /* ---- SIMBIONTE: tentaculos negros ondulantes + gotas vermelhas ---- */
  const symbiote = makeScene(function (w, h) {
    const s = { tent: [], spores: [] };
    for (let i = 0; i < 9; i++) s.tent.push({ x: rnd(0, w), ph: rnd(0, TAU), sp: rnd(0.4, 0.9), len: rnd(h * 0.3, h * 0.7), wid: rnd(8, 22), side: Math.random() > 0.5 });
    for (let i = 0; i < 50; i++) s.spores.push({ x: rnd(0, w), y: rnd(0, h), r: rnd(1, 3), v: rnd(0.2, 0.7) });
    return s;
  }, function (ctx, w, h, t, s) {
    s.tent.forEach(function (tt) {
      const y0 = tt.side ? h + 10 : -10, dir = tt.side ? -1 : 1;
      ctx.beginPath(); ctx.moveTo(tt.x - tt.wid, y0);
      const segs = 18, pts = [];
      for (let i = 0; i <= segs; i++) { const k = i / segs; pts.push([tt.x + Math.sin(t * tt.sp + tt.ph + k * 4) * 60 * k, y0 + dir * tt.len * k, tt.wid * (1 - k * 0.92)]); }
      pts.forEach(function (p) { ctx.lineTo(p[0] - p[2], p[1]); });
      for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0] + pts[i][2], pts[i][1]);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, y0, 0, y0 + dir * tt.len); g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(60,0,10,0.2)');
      ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(220,30,60,0.45)'; ctx.lineWidth = 1.4; ctx.stroke();
    });
    s.spores.forEach(function (p) {
      p.y += p.v; if (p.y > h + 5) { p.y = -5; p.x = rnd(0, w); }
      ctx.fillStyle = 'rgba(230,40,70,0.55)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill();
    });
  });

  /* ---- CRISTAL: cristais flutuando, aurora e brilho ---- */
  function crystalScene(hueA, hueB) {
    return makeScene(function (w, h) {
      const s = { shards: [], motes: [] };
      for (let i = 0; i < 22; i++) s.shards.push({ x: rnd(0, w), y: rnd(0, h), len: rnd(26, 110), wid: rnd(8, 26), rot: rnd(-0.6, 0.6), vr: rnd(-0.004, 0.004), vy: rnd(-0.25, -0.05), ph: rnd(0, TAU), hue: rnd(hueA, hueB) });
      for (let i = 0; i < 80; i++) s.motes.push({ x: rnd(0, w), y: rnd(0, h), r: rnd(0.5, 1.8), v: rnd(0.1, 0.5), ph: rnd(0, TAU) });
      return s;
    }, function (ctx, w, h, t, s) {
      for (let k = 0; k < 3; k++) {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        const y = h * (0.22 + k * 0.16) + Math.sin(t * 0.25 + k * 2) * 40;
        g.addColorStop(0, 'hsla(' + hueA + ',90%,60%,0)'); g.addColorStop(0.5, 'hsla(' + (hueA + k * 18) + ',90%,62%,0.10)'); g.addColorStop(1, 'hsla(' + hueB + ',90%,60%,0)');
        ctx.fillStyle = g; ctx.fillRect(0, y - 40, w, 90);
      }
      s.shards.forEach(function (c) {
        c.y += c.vy; c.rot += c.vr; if (c.y < -c.len) { c.y = h + c.len; c.x = rnd(0, w); }
        ctx.save(); ctx.translate(c.x + Math.sin(t * 0.6 + c.ph) * 14, c.y); ctx.rotate(c.rot + Math.sin(t * 0.4 + c.ph) * 0.12);
        const g = ctx.createLinearGradient(0, -c.len, 0, c.len * 0.3);
        g.addColorStop(0, 'hsla(' + c.hue + ',100%,88%,0.85)'); g.addColorStop(0.6, 'hsla(' + c.hue + ',90%,60%,0.5)'); g.addColorStop(1, 'hsla(' + c.hue + ',80%,35%,0.25)');
        ctx.fillStyle = g; ctx.shadowColor = 'hsla(' + c.hue + ',100%,70%,0.8)'; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.moveTo(0, -c.len); ctx.lineTo(c.wid, -c.len * 0.55); ctx.lineTo(c.wid * 0.7, c.len * 0.3); ctx.lineTo(-c.wid * 0.7, c.len * 0.3); ctx.lineTo(-c.wid, -c.len * 0.55); ctx.closePath(); ctx.fill();
        ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -c.len); ctx.lineTo(0, c.len * 0.3); ctx.stroke();
        ctx.restore();
      });
      s.motes.forEach(function (m) {
        m.y -= m.v; if (m.y < -4) { m.y = h + 4; m.x = rnd(0, w); }
        ctx.fillStyle = 'rgba(210,245,255,' + (0.3 + Math.sin(t * 2 + m.ph) * 0.25).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, TAU); ctx.fill();
      });
    });
  }

  /* ---- SELVAGEM: vagalumes, folhas, neblina ---- */
  const wild = makeScene(function (w, h) {
    const s = { flies: [], leaves: [], mist: [] };
    for (let i = 0; i < 46; i++) s.flies.push({ x: rnd(0, w), y: rnd(0, h), a: rnd(0, TAU), sp: rnd(0.2, 0.7), ph: rnd(0, TAU) });
    for (let i = 0; i < 18; i++) s.leaves.push({ x: rnd(0, w), y: rnd(-h, h), s: rnd(8, 18), rot: rnd(0, TAU), vr: rnd(-0.02, 0.02), vy: rnd(0.4, 1.1), ph: rnd(0, TAU), c: Math.random() > 0.5 ? '#4f9d36' : '#7ccf5a' });
    for (let i = 0; i < 7; i++) s.mist.push({ x: rnd(0, w), y: h * rnd(0.45, 1), r: rnd(200, 380), v: rnd(0.1, 0.3) });
    return s;
  }, function (ctx, w, h, t, s) {
    s.mist.forEach(function (m) {
      m.x += m.v; if (m.x > w + m.r) m.x = -m.r;
      const g = ctx.createRadialGradient(m.x, m.y, 10, m.x, m.y, m.r); g.addColorStop(0, 'rgba(160,230,150,0.10)'); g.addColorStop(1, 'rgba(160,230,150,0)');
      ctx.fillStyle = g; ctx.fillRect(m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
    });
    s.leaves.forEach(function (l) {
      l.y += l.vy; l.rot += l.vr; if (l.y > h + 20) { l.y = -20; l.x = rnd(0, w); }
      ctx.save(); ctx.translate(l.x + Math.sin(t + l.ph) * 30, l.y); ctx.rotate(l.rot); ctx.fillStyle = l.c; ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(l.s * 0.6, -l.s * 0.6, l.s * 1.4, 0); ctx.quadraticCurveTo(l.s * 0.6, l.s * 0.6, 0, 0); ctx.fill(); ctx.restore();
    });
    ctx.globalAlpha = 1;
    s.flies.forEach(function (f) {
      f.a += Math.sin(t * 0.8 + f.ph) * 0.05; f.x += Math.cos(f.a) * f.sp; f.y += Math.sin(f.a) * f.sp;
      if (f.x < -10) f.x = w + 10; if (f.x > w + 10) f.x = -10; if (f.y < -10) f.y = h + 10; if (f.y > h + 10) f.y = -10;
      const a = 0.35 + Math.sin(t * 2.4 + f.ph) * 0.35;
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 14); g.addColorStop(0, 'rgba(220,255,140,' + a + ')'); g.addColorStop(1, 'rgba(220,255,140,0)');
      ctx.fillStyle = g; ctx.fillRect(f.x - 14, f.y - 14, 28, 28);
    });
  });

  /* ---- BRASA: brasas subindo + rachaduras de lava pulsando ---- */
  const ember = makeScene(function (w, h) {
    const s = { em: [], cracks: [] };
    for (let i = 0; i < 110; i++) s.em.push({ x: rnd(0, w), y: rnd(0, h), r: rnd(0.8, 3), vy: rnd(0.5, 2.2), vx: rnd(-0.4, 0.5), ph: rnd(0, TAU), hot: Math.random() });
    for (let c = 0; c < 6; c++) { const pts = [[rnd(0, w), h + 10]]; let a = -Math.PI / 2 + rnd(-0.5, 0.5); for (let i = 0; i < 12; i++) { const p = pts[pts.length - 1]; a += rnd(-0.7, 0.7); pts.push([p[0] + Math.cos(a) * rnd(30, 70), p[1] + Math.sin(a) * rnd(30, 70)]); } s.cracks.push({ pts: pts, ph: rnd(0, TAU) }); }
    return s;
  }, function (ctx, w, h, t, s) {
    const hg = ctx.createLinearGradient(0, h, 0, h * 0.4); hg.addColorStop(0, 'rgba(255,90,20,0.28)'); hg.addColorStop(1, 'rgba(255,90,20,0)'); ctx.fillStyle = hg; ctx.fillRect(0, h * 0.4, w, h * 0.6);
    s.cracks.forEach(function (c) {
      const pulse = 0.35 + Math.sin(t * 1.2 + c.ph) * 0.25;
      ctx.strokeStyle = 'rgba(255,140,40,' + pulse + ')'; ctx.lineWidth = 2; ctx.shadowColor = '#ff6a1a'; ctx.shadowBlur = 16; ctx.beginPath();
      c.pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.shadowBlur = 0;
    });
    s.em.forEach(function (e) {
      e.y -= e.vy; e.x += e.vx + Math.sin(t + e.ph) * 0.4; if (e.y < -6) { e.y = h + 6; e.x = rnd(0, w); }
      const col = e.hot > 0.6 ? '255,210,90' : '255,110,30'; ctx.fillStyle = 'rgba(' + col + ',' + (0.4 + Math.sin(t * 5 + e.ph) * 0.3).toFixed(2) + ')';
      ctx.shadowColor = 'rgb(' + col + ')'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, TAU); ctx.fill();
    });
    ctx.shadowBlur = 0;
  });

  /* ---- TERRA DEVASTADA: poeira radioativa, hexagonos, varredura CRT ---- */
  const waste = makeScene(function (w, h) {
    const s = { dust: [], sweep: 0 };
    for (let i = 0; i < 90; i++) s.dust.push({ x: rnd(0, w), y: rnd(0, h), r: rnd(0.6, 2.2), vx: rnd(0.3, 1.4), vy: rnd(-0.1, 0.3), a: rnd(0.15, 0.55) });
    return s;
  }, function (ctx, w, h, t, s, dt) {
    const hx = 46, hw = hx * Math.sqrt(3);
    ctx.strokeStyle = 'rgba(141,255,122,0.07)'; ctx.lineWidth = 1;
    for (let r = 0; r * hx * 1.5 < h + hx; r++) for (let c = 0; c * hw < w + hw; c++) {
      const cx = c * hw + (r % 2 ? hw / 2 : 0), cy = r * hx * 1.5; const pul = Math.sin(t * 1.4 + c * 0.4 + r * 0.55);
      ctx.strokeStyle = 'rgba(141,255,122,' + (0.04 + Math.max(0, pul) * 0.1).toFixed(3) + ')';
      ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; ctx.lineTo(cx + Math.cos(a) * hx, cy + Math.sin(a) * hx); } ctx.closePath(); ctx.stroke();
    }
    s.sweep = (s.sweep + dt * 160) % (h + 200);
    const g = ctx.createLinearGradient(0, s.sweep - 120, 0, s.sweep); g.addColorStop(0, 'rgba(141,255,122,0)'); g.addColorStop(1, 'rgba(141,255,122,0.10)'); ctx.fillStyle = g; ctx.fillRect(0, s.sweep - 120, w, 120);
    s.dust.forEach(function (p) { p.x += p.vx; p.y += p.vy; if (p.x > w + 4) { p.x = -4; p.y = rnd(0, h); } ctx.fillStyle = 'rgba(190,255,150,' + p.a + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); });
    if (Math.sin(t * 7.3) > 0.985) { ctx.fillStyle = 'rgba(141,255,122,0.05)'; ctx.fillRect(0, 0, w, h); }
  });

  /* ---- IRMANDADE / ANIMUS: blocos de glitch, triangulos, linhas de dados ---- */
  const creed = makeScene(function (w, h) {
    const s = { tris: [], cols: [] };
    for (let i = 0; i < 28; i++) s.tris.push({ x: rnd(0, w), y: rnd(0, h), s: rnd(30, 120), rot: rnd(0, TAU), vr: rnd(-0.004, 0.004), vy: rnd(-0.3, 0.3), a: rnd(0.04, 0.14) });
    for (let i = 0; i < 38; i++) s.cols.push({ x: rnd(0, w), y: rnd(-h, 0), len: rnd(60, 260), v: rnd(1.2, 3.8) });
    return s;
  }, function (ctx, w, h, t, s) {
    s.tris.forEach(function (T) {
      T.rot += T.vr; T.y += T.vy; if (T.y < -T.s) T.y = h + T.s; if (T.y > h + T.s) T.y = -T.s;
      ctx.save(); ctx.translate(T.x, T.y); ctx.rotate(T.rot); ctx.strokeStyle = 'rgba(240,244,255,' + (T.a * 2).toFixed(2) + ')'; ctx.fillStyle = 'rgba(224,58,58,' + (T.a * 0.5).toFixed(2) + ')'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, -T.s * 0.6); ctx.lineTo(T.s * 0.52, T.s * 0.3); ctx.lineTo(-T.s * 0.52, T.s * 0.3); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    });
    s.cols.forEach(function (c) {
      c.y += c.v; if (c.y - c.len > h) { c.y = -20; c.x = rnd(0, w); }
      const g = ctx.createLinearGradient(0, c.y - c.len, 0, c.y); g.addColorStop(0, 'rgba(240,244,255,0)'); g.addColorStop(1, 'rgba(240,244,255,0.35)'); ctx.fillStyle = g; ctx.fillRect(c.x, c.y - c.len, 1.6, c.len);
    });
    if (Math.sin(t * 3.1) > 0.97) { for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(224,58,58,0.12)'; ctx.fillRect(rnd(0, w), rnd(0, h), rnd(40, 240), rnd(4, 18)); } }
  });

  /* ---- OURO: circulo arcano rotativo + brasas douradas ---- */
  const gold = makeScene(function (w, h) {
    const s = { sparks: [] };
    for (let i = 0; i < 70; i++) s.sparks.push({ x: rnd(0, w), y: rnd(0, h), r: rnd(0.8, 2.4), vy: rnd(0.2, 0.9), ph: rnd(0, TAU) });
    return s;
  }, function (ctx, w, h, t, s) {
    ctx.save(); ctx.translate(w * 0.72, h * 0.5);
    const R = Math.min(w, h) * 0.42;
    [[1, 0.0007, 'rgba(224,176,74,0.18)', null], [0.82, -0.001, 'rgba(224,176,74,0.14)', [14, 10]], [0.55, 0.0016, 'rgba(224,176,74,0.12)', null]].forEach(function (ring) {
      ctx.save(); ctx.rotate(t * ring[1] * 1000 * 0.06); ctx.strokeStyle = ring[2]; ctx.lineWidth = 1.5; ctx.setLineDash(ring[3] || []); ctx.beginPath(); ctx.arc(0, 0, R * ring[0], 0, TAU); ctx.stroke(); ctx.restore();
    });
    ctx.setLineDash([]); const cols = ['#f8e7b9', '#38bdf8', '#a78bfa', '#f97316', '#22c55e'];
    ctx.rotate(t * 0.05);
    for (let m = 0; m < 5; m++) { const a = m / 5 * TAU - Math.PI / 2; ctx.fillStyle = cols[m]; ctx.globalAlpha = 0.55; ctx.shadowColor = cols[m]; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(Math.cos(a) * R * 0.82, Math.sin(a) * R * 0.82, 7, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(224,176,74,.16)'; ctx.lineWidth = 1; ctx.globalAlpha = 1; ctx.shadowBlur = 0; const a2 = ((m + 2) % 5) / 5 * TAU - Math.PI / 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * R * 0.82, Math.sin(a) * R * 0.82); ctx.lineTo(Math.cos(a2) * R * 0.82, Math.sin(a2) * R * 0.82); ctx.stroke(); }
    ctx.restore(); ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    s.sparks.forEach(function (p) { p.y -= p.vy; if (p.y < -4) { p.y = h + 4; p.x = rnd(0, w); } ctx.fillStyle = 'rgba(255,210,120,' + (0.3 + Math.sin(t * 3 + p.ph) * 0.25).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, TAU); ctx.fill(); });
  });

  const SCENES = { web: web, symbiote: symbiote, crystal: crystalScene(190, 215), void: crystalScene(265, 320), wild: wild, ember: ember, waste: waste, creed: creed, imperium: crystalScene(275, 300), gold: gold };

  let rafId = null, canvas = null, ctx = null, resizeHandler = null;
  let cur = 'gold', prev = null, fade = 1, last = 0, W = 0, H = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    Object.keys(SCENES).forEach(function (k) { SCENES[k].state = null; });
  }
  function ensure(id) { const sc = SCENES[id]; if (!sc.state) sc.state = sc.init(W, H); return sc; }

  function frame(ts) {
    const dt = Math.min(0.05, (ts - last) / 1000 || 0.016); last = ts; const t = ts / 1000;
    ctx.clearRect(0, 0, W, H);
    fade = Math.min(1, fade + dt / 1.1);
    if (prev && fade < 1) { ctx.save(); ctx.globalAlpha = 1 - fade; ensure(prev).draw(ctx, W, H, t, ensure(prev).state, dt); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = prev && fade < 1 ? fade : 1; const sc = ensure(cur); sc.draw(ctx, W, H, t, sc.state, dt); ctx.restore();
    rafId = requestAnimationFrame(frame);
  }

  function start(canvasId, sceneId) {
    stop();
    canvas = document.getElementById(canvasId); if (!canvas) return;
    ctx = canvas.getContext('2d'); if (!ctx) return;
    resize(); resizeHandler = resize; window.addEventListener('resize', resizeHandler);
    cur = SCENES[sceneId] ? sceneId : 'gold'; prev = null; fade = 1; last = performance.now();
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    if (rafId) cancelAnimationFrame(rafId); rafId = null;
    if (resizeHandler) window.removeEventListener('resize', resizeHandler); resizeHandler = null;
  }
  function setScene(id) {
    if (!SCENES[id] || id === cur) return;
    prev = cur; cur = id; fade = 0;
  }

  MtgGame.MenuCanvas = { start: start, stop: stop, setScene: setScene };
})(window);
