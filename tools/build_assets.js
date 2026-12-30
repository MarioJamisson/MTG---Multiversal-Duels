/* Gera assets/themes/*.svg (arte procedural original) e src/ui/icons.js (sprite inline dos icones). */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const themesDir = path.join(root, 'assets', 'themes');
fs.mkdirSync(themesDir, { recursive: true });

// ---------- PRNG deterministico ----------
function rng(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const f = (n) => Number(n.toFixed(1));
function svg(w, h, body, defs) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '">' + (defs ? '<defs>' + defs + '</defs>' : '') + body + '</svg>';
}
function write(name, content) { fs.writeFileSync(path.join(themesDir, name + '.svg'), content); }

// ---------- TEIA ----------
function webPattern() {
  const S = 240, c = S / 2; let b = '';
  const n = 12;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; b += '<line x1="' + c + '" y1="' + c + '" x2="' + f(c + Math.cos(a) * 400) + '" y2="' + f(c + Math.sin(a) * 400) + '"/>'; }
  for (let r = 18; r <= 190; r += 24) {
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2, px = c + Math.cos(a) * r, py = c + Math.sin(a) * r;
      if (i === 0) d += 'M' + f(px) + ' ' + f(py);
      else { const am = ((i - 0.5) / n) * Math.PI * 2, k = r * 0.93; d += ' Q' + f(c + Math.cos(am) * k) + ' ' + f(c + Math.sin(am) * k) + ' ' + f(px) + ' ' + f(py); }
    }
    b += '<path d="' + d + '"/>';
  }
  return svg(S, S, '<g fill="none" stroke="#e8f0ff" stroke-opacity="0.09" stroke-width="1">' + b + '</g>');
}
function webCorner(color) {
  const S = 300; let b = ''; const n = 9;
  for (let i = 0; i < n; i++) { const a = (i / (n - 1)) * Math.PI / 2; b += '<line x1="0" y1="0" x2="' + f(Math.cos(a) * S * 1.05) + '" y2="' + f(Math.sin(a) * S * 1.05) + '"/>'; }
  for (let r = 26; r < S; r += 30) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i / (n - 1)) * Math.PI / 2, px = Math.cos(a) * r, py = Math.sin(a) * r;
      if (i === 0) d += 'M' + f(px) + ' ' + f(py);
      else { const am = ((i - 0.5) / (n - 1)) * Math.PI / 2, k = r * 0.86; d += ' Q' + f(Math.cos(am) * k) + ' ' + f(Math.sin(am) * k) + ' ' + f(px) + ' ' + f(py); }
    }
    b += '<path d="' + d + '"/>';
  }
  const R = rng(7); let dew = '';
  for (let i = 0; i < 9; i++) { const a = R() * Math.PI / 2, r = 40 + R() * 220; dew += '<circle cx="' + f(Math.cos(a) * r) + '" cy="' + f(Math.sin(a) * r) + '" r="' + f(1.6 + R() * 2.2) + '"/>'; }
  const defs = '<linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="300"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="m"><rect width="300" height="300" fill="url(#fade)"/></mask>';
  return svg(S, S, '<g mask="url(#m)"><g fill="none" stroke="' + color + '" stroke-width="1.3" stroke-opacity=".85">' + b + '</g><g fill="#fff" fill-opacity=".8">' + dew + '</g></g>', defs);
}

// ---------- CRISTAL ----------
function crystalPattern() {
  const S = 260, R = rng(11), g = 5, st = S / g; const pts = [];
  for (let y = 0; y <= g; y++) { pts[y] = []; for (let x = 0; x <= g; x++) { const edge = (x === 0 || y === 0 || x === g || y === g); pts[y][x] = [x * st + (edge ? 0 : (R() - 0.5) * st * 0.6), y * st + (edge ? 0 : (R() - 0.5) * st * 0.6)]; } }
  // garantir repeticao continua: copia bordas
  for (let i = 0; i <= g; i++) { pts[i][g] = [S, pts[i][0][1]]; pts[g][i] = [pts[0][i][0], S]; pts[i][0][0] = 0; pts[0][i][1] = 0; }
  let b = '';
  for (let y = 0; y < g; y++) for (let x = 0; x < g; x++) {
    const a = pts[y][x], bb = pts[y][x + 1], c = pts[y + 1][x], d = pts[y + 1][x + 1];
    const t1 = [a, bb, c], t2 = [bb, d, c];
    [t1, t2].forEach((t) => { const o = 0.02 + R() * 0.07; b += '<polygon fill="#9fe7ff" fill-opacity="' + f(o) + '" points="' + t.map((p) => f(p[0]) + ',' + f(p[1])).join(' ') + '"/>'; });
  }
  return svg(S, S, b + '<g fill="none" stroke="#bff3ff" stroke-opacity=".10" stroke-width="1">' + b.replace(/fill="#9fe7ff" fill-opacity="[^"]+"/g, '') + '</g>');
}
function crystalShard(cx, cy, len, w, rot, c1, c2) {
  const tip = [0, -len], l = [-w, -len * 0.72], r = [w, -len * 0.72], bl = [-w * 0.8, 0], br = [w * 0.8, 0];
  const P = (p) => f(p[0]) + ',' + f(p[1]);
  return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + rot + ')">' +
    '<polygon points="' + P(tip) + ' ' + P(l) + ' ' + P(bl) + ' ' + P([0, 8]) + ' ' + P(br) + ' ' + P(r) + '" fill="url(#cg)" stroke="' + c2 + '" stroke-width="1.4"/>' +
    '<polygon points="' + P(tip) + ' ' + P([0, 8]) + ' ' + P(r) + '" fill="#ffffff" fill-opacity=".18"/>' +
    '<line x1="0" y1="' + f(-len) + '" x2="0" y2="8" stroke="#fff" stroke-opacity=".5" stroke-width="1"/></g>';
}
function crystalCorner() {
  const defs = '<linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9fbff"/><stop offset=".5" stop-color="#5cc8ff"/><stop offset="1" stop-color="#1b4fa8"/></linearGradient><filter id="gl"><feGaussianBlur stdDeviation="5"/></filter>';
  let b = '<circle cx="40" cy="40" r="90" fill="#5cc8ff" fill-opacity=".28" filter="url(#gl)"/>';
  b += crystalShard(110, 230, 170, 24, 28, '#d9fbff', '#bff3ff');
  b += crystalShard(70, 240, 210, 30, 12, '#d9fbff', '#bff3ff');
  b += crystalShard(30, 250, 150, 20, -4, '#d9fbff', '#bff3ff');
  b += crystalShard(210, 130, 120, 18, 62, '#d9fbff', '#bff3ff');
  b += crystalShard(240, 70, 130, 22, 80, '#d9fbff', '#bff3ff');
  b += crystalShard(250, 30, 100, 16, 100, '#d9fbff', '#bff3ff');
  return svg(300, 300, b, defs);
}

// ---------- SELVAGEM ----------
function wildPattern() {
  const S = 280, R = rng(5); let b = '';
  for (let k = 0; k < 4; k++) {
    const y0 = 35 + k * 70, amp = 18 + R() * 10, ph = R() * 6; let d = '';
    for (let x = 0; x <= S; x += 10) d += (x ? ' L' : 'M') + x + ' ' + f(y0 + Math.sin(x / 28 + ph) * amp);
    b += '<path d="' + d + '" fill="none" stroke="#a7e08a" stroke-opacity=".10" stroke-width="1.6"/>';
    for (let x = 20; x < S; x += 36) {
      const y = y0 + Math.sin(x / 28 + ph) * amp, rot = R() > 0.5 ? -50 : 50;
      b += '<ellipse cx="' + (x + 6) + '" cy="' + f(y) + '" rx="9" ry="3.6" transform="rotate(' + rot + ' ' + x + ' ' + f(y) + ')" fill="#7ccf5a" fill-opacity=".09"/>';
    }
  }
  return svg(S, S, b);
}
function wildCorner() {
  const R = rng(9); let b = '';
  b += '<path d="M-10 280 C 40 200, 40 120, 120 90 S 230 60, 300 -10" fill="none" stroke="#3b2a1a" stroke-width="16" stroke-linecap="round"/>';
  b += '<path d="M-10 280 C 40 200, 40 120, 120 90 S 230 60, 300 -10" fill="none" stroke="#6b4a2b" stroke-width="9" stroke-linecap="round"/>';
  for (let t = 0.08; t < 0.95; t += 0.09) {
    const x = -10 + t * 310, y = 280 - t * 290 + Math.sin(t * 9) * 30, rot = R() * 360;
    b += '<polygon points="0,-9 4,0 -4,0" transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')" fill="#d9c9a3"/>';
  }
  for (let i = 0; i < 16; i++) {
    const x = 20 + R() * 250, y = 20 + R() * 250, rot = R() * 360;
    b += '<path d="M0 0 C 8 -10, 22 -10, 30 0 C 22 10, 8 10, 0 0Z" transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')" fill="' + (R() > 0.5 ? '#4f9d36' : '#2f7a2a') + '" fill-opacity=".92" stroke="#1d4d1b" stroke-width=".8"/>';
  }
  return svg(300, 300, b);
}

// ---------- BRASA / MORDOR ----------
function emberPattern() {
  const S = 300, R = rng(21); let b = '';
  function crack(x, y, ang, len, depth) {
    let d = 'M' + f(x) + ' ' + f(y), cx = x, cy = y;
    for (let i = 0; i < len; i++) { ang += (R() - 0.5) * 0.9; cx += Math.cos(ang) * 14; cy += Math.sin(ang) * 14; d += ' L' + f(cx) + ' ' + f(cy); if (depth < 2 && R() < 0.22) crack(cx, cy, ang + (R() > 0.5 ? 0.9 : -0.9), len - i - 1, depth + 1); }
    b += '<path d="' + d + '" fill="none" stroke="#ff7a2a" stroke-opacity="' + (0.16 - depth * 0.04) + '" stroke-width="' + (1.6 - depth * 0.4) + '"/>';
  }
  for (let k = 0; k < 5; k++) crack(R() * S, R() * S, R() * 6.28, 9, 0);
  return svg(S, S, b);
}
function emberCorner() {
  const R = rng(3); let b = '<defs><linearGradient id="og" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff7a2a"/><stop offset="1" stop-color="#241109"/></linearGradient></defs>';
  for (let i = 0; i < 9; i++) {
    const x = i * 34 - 10, h = 60 + R() * 180, w = 22 + R() * 20;
    b += '<polygon points="' + f(x) + ',300 ' + f(x + w / 2 + (R() - 0.5) * 12) + ',' + f(300 - h) + ' ' + f(x + w) + ',300" fill="url(#og)" stroke="#ff9a4a" stroke-width="1.2" stroke-opacity=".7"/>';
  }
  for (let i = 0; i < 6; i++) { const y = i * 38; const h = 40 + R() * 120; b += '<polygon points="0,' + f(y) + ' ' + f(h) + ',' + f(y + 16 + R() * 14) + ' 0,' + f(y + 34) + '" fill="#1a0f0a" stroke="#ff7a2a" stroke-opacity=".6" stroke-width="1.1"/>'; }
  return svg(300, 300, b);
}

// ---------- WASTELAND ----------
function wastePattern() {
  const S = 120, hx = 26, hw = hx * Math.sqrt(3); let b = '';
  function hex(cx, cy) { let p = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; p.push(f(cx + Math.cos(a) * hx) + ',' + f(cy + Math.sin(a) * hx)); } return '<polygon points="' + p.join(' ') + '"/>'; }
  for (let r = -1; r < 4; r++) for (let c = -1; c < 4; c++) b += hex(c * hw + (r % 2 ? hw / 2 : 0), r * hx * 1.5);
  return svg(S * 1.5, S * 1.5, '<g fill="none" stroke="#7dff8a" stroke-opacity=".08" stroke-width="1">' + b + '</g>');
}
function wasteCorner() {
  let b = '<defs><pattern id="hz" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="20" fill="#f2c200"/><rect x="10" width="10" height="20" fill="#1b1b1b"/></pattern><linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b6a62"/><stop offset="1" stop-color="#2b2a26"/></linearGradient></defs>';
  b += '<path d="M0 0 H300 V46 H46 V300 H0 Z" fill="url(#mt)" stroke="#12120f" stroke-width="3"/>';
  b += '<rect x="0" y="0" width="300" height="12" fill="url(#hz)" opacity=".85"/><rect x="0" y="0" width="12" height="300" fill="url(#hz)" opacity=".85"/>';
  [[30, 30], [90, 28], [150, 28], [210, 28], [270, 28], [28, 90], [28, 150], [28, 210], [28, 270]].forEach((p) => { b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="#99978a" stroke="#14130f" stroke-width="1.6"/><line x1="' + (p[0] - 3) + '" y1="' + (p[1] - 3) + '" x2="' + (p[0] + 3) + '" y2="' + (p[1] + 3) + '" stroke="#14130f" stroke-width="1.2"/>'; });
  b += '<path d="M60 20 H230" stroke="#7dff8a" stroke-opacity=".55" stroke-width="2"/>';
  return svg(300, 300, b);
}

// ---------- CREED / ANIMUS ----------
function creedPattern() {
  const S = 160, h = S * Math.sqrt(3) / 2; let b = '';
  const R = rng(17);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = c * S + (r % 2 ? S / 2 : 0) - S / 2, y = r * h - h / 2;
    const o = R() < 0.18 ? 0.10 : 0;
    b += '<polygon points="' + f(x) + ',' + f(y + h) + ' ' + f(x + S / 2) + ',' + f(y) + ' ' + f(x + S) + ',' + f(y + h) + '" fill="#fff" fill-opacity="' + o + '"/>';
  }
  return svg(S, h * 2, '<g stroke="#f3f6ff" stroke-opacity=".08" stroke-width="1" fill="none">' + b.replace(/fill="#fff" fill-opacity="[^"]+"/g, '') + '</g>' + b.replace(/<polygon([^>]*)fill="#fff" fill-opacity="0"([^>]*)\/>/g, ''));
}
function creedCorner() {
  let b = '';
  b += '<path d="M0 0 H260 L300 40 V60 H266 L238 32 H60 V238 L88 266 V300 H0 Z" fill="#0d1017" stroke="#e8eef8" stroke-width="2" stroke-opacity=".85"/>';
  b += '<path d="M18 18 H240 M18 18 V240" stroke="#e03a3a" stroke-width="3"/>';
  b += '<polygon points="78,78 104,78 117,100 104,122 78,122 65,100" fill="none" stroke="#e8eef8" stroke-opacity=".7" stroke-width="1.6"/>';
  b += '<polygon points="150,48 170,48 180,64 170,80 150,80 140,64" fill="#e03a3a" fill-opacity=".75"/>';
  return svg(300, 300, b);
}

// ---------- OURO (padrao) ----------
function goldPattern() {
  const S = 120; let b = '';
  b += '<path d="M60 0 L120 60 L60 120 L0 60Z" fill="none" stroke="#f1c75b" stroke-opacity=".08" stroke-width="1"/>';
  b += '<path d="M60 22 L98 60 L60 98 L22 60Z" fill="none" stroke="#f1c75b" stroke-opacity=".06" stroke-width="1"/>';
  b += '<circle cx="60" cy="60" r="2" fill="#f1c75b" fill-opacity=".14"/><circle cx="0" cy="0" r="2" fill="#f1c75b" fill-opacity=".12"/><circle cx="120" cy="0" r="2" fill="#f1c75b" fill-opacity=".12"/><circle cx="0" cy="120" r="2" fill="#f1c75b" fill-opacity=".12"/><circle cx="120" cy="120" r="2" fill="#f1c75b" fill-opacity=".12"/>';
  return svg(S, S, b);
}
function goldCorner() {
  let b = '<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#e0a81f"/><stop offset="1" stop-color="#7a4d08"/></linearGradient></defs>';
  b += '<path d="M6 294 V60 C6 30 30 6 60 6 H294" fill="none" stroke="url(#gg)" stroke-width="5"/>';
  b += '<path d="M20 294 V74 C20 44 44 20 74 20 H294" fill="none" stroke="url(#gg)" stroke-width="1.6" stroke-opacity=".8"/>';
  b += '<path d="M44 44 C 80 44, 100 64, 100 100 C 100 70, 70 50, 44 44Z" fill="url(#gg)"/>';
  b += '<path d="M44 44 C 44 80, 64 100, 100 100 C 70 100, 50 70, 44 44Z" fill="url(#gg)" fill-opacity=".8"/>';
  b += '<polygon points="22,22 40,6 58,22 40,38" fill="url(#gg)" stroke="#3a2504" stroke-width="1"/>';
  b += '<circle cx="150" cy="13" r="3.2" fill="#fff1b8"/><circle cx="13" cy="150" r="3.2" fill="#fff1b8"/>';
  return svg(300, 300, b);
}

// ---------- IMPERIUM (WARHAMMER 40K — Gótico Imperial / Warp) ----------
function imperiumPattern() {
  const S = 140; let b = '';
  b += '<path d="M0 70 Q35 20 70 0 Q105 20 140 70 Q105 120 70 140 Q35 120 0 70Z" fill="none" stroke="#d4af37" stroke-opacity=".09" stroke-width="1.2"/>';
  b += '<path d="M70 0 V140 M0 70 H140" stroke="#a855f7" stroke-opacity=".06" stroke-width="1"/>';
  b += '<polygon points="70,46 94,70 70,94 46,70" fill="none" stroke="#d4af37" stroke-opacity=".11" stroke-width="1"/>';
  return svg(S, S, b);
}
function imperiumCorner() {
  const defs = '<linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e08a"/><stop offset=".5" stop-color="#b88628"/><stop offset="1" stop-color="#3a194a"/></linearGradient>';
  let b = '<path d="M0 0 H280 L250 30 H62 L30 62 V250 L0 280 Z" fill="#12091c" stroke="url(#ig)" stroke-width="3"/>';
  b += '<path d="M16 16 H236 M16 16 V236" stroke="#d4af37" stroke-width="2" stroke-opacity=".85"/>';
  b += '<polygon points="44,44 76,22 92,44 76,66 44,66 22,44" fill="url(#ig)" stroke="#240b30" stroke-width="1.5"/>';
  b += '<circle cx="132" cy="22" r="5" fill="#a855f7" stroke="#f6e08a" stroke-width="1.5"/><circle cx="22" cy="132" r="5" fill="#a855f7" stroke="#f6e08a" stroke-width="1.5"/>';
  b += '<path d="M62 62 L130 62 L110 82 L82 82 L82 110 L62 130 Z" fill="none" stroke="#d4af37" stroke-opacity=".55" stroke-width="1.6"/>';
  return svg(300, 300, b, defs);
}

write('pattern-web', webPattern()); write('corner-web', webCorner('#e9f1ff'));
write('pattern-crystal', crystalPattern()); write('corner-crystal', crystalCorner());
write('pattern-wild', wildPattern()); write('corner-wild', wildCorner());
write('pattern-ember', emberPattern()); write('corner-ember', emberCorner());
write('pattern-waste', wastePattern()); write('corner-waste', wasteCorner());
write('pattern-creed', creedPattern()); write('corner-creed', creedCorner());
write('pattern-imperium', imperiumPattern()); write('corner-imperium', imperiumCorner());
write('pattern-gold', goldPattern()); write('corner-gold', goldCorner());

// ---------- ICONES (game-icons.net, CC BY 3.0) -> sprite inline ----------
const iconsDir = path.join(root, 'assets', 'icons');
const icons = {};
fs.readdirSync(iconsDir).filter((n) => n.endsWith('.svg')).forEach((n) => {
  let s = fs.readFileSync(path.join(iconsDir, n), 'utf8');
  s = s.replace(/<path d="M0 0h512v512H0z"[^>]*>(<\/path>)?/i, '');
  s = s.replace(/<\?xml[^>]*\?>/, '').replace(/ fill="#fff"/g, '').replace(/ fill-opacity="1"/g, '').replace(/ xmlns="[^"]*"/, '');
  s = s.replace(/<svg[^>]*>/, '<svg viewBox="0 0 512 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">');
  icons[n.replace('.svg', '')] = s.replace(/\s*\n\s*/g, '');
});
const js = '/* AUTO-GERADO por tools/build_assets.js. Icones: game-icons.net (CC BY 3.0) - ver assets/CREDITS.md */\n(function (g) { var M = (g.MtgGame = g.MtgGame || {}); M.ICON_SVGS = ' + JSON.stringify(icons) + '; })(window);\n';
fs.writeFileSync(path.join(root, 'src', 'ui', 'icons.js'), js);
console.log('themes:', fs.readdirSync(themesDir).length, 'icons:', Object.keys(icons).length);
