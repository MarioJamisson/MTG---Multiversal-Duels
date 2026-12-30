(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getLayer() {
    let layer = document.getElementById('fx-overlay');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'fx-overlay';
      layer.className = 'fx-overlay';
      document.body.appendChild(layer);
    }
    return layer;
  }

  const KIND = {
    attack: { color: '#ef4444', icon: 'crossed-swords' },
    block: { color: '#38bdf8', icon: 'round-shield' },
    spell: { color: '#a855f7', icon: 'magic-portal' },
    commander: { color: '#f59e0b', icon: 'crown' },
    planeswalker: { color: '#eab308', icon: 'falling-star' },
    turn: { color: '#e0b04a', icon: 'hourglass' },
    lethal: { color: '#dc2626', icon: 'skull-crossed-bones' }
  };

  function showSplashBanner(label, sublabel, kind, durationMs) {
    const layer = getLayer();
    const old = layer.querySelector('.m15-splash');
    if (old) old.remove();
    const k = KIND[kind] || KIND.spell;
    const el = document.createElement('div');
    el.className = 'm15-splash splash-' + (kind || 'spell');
    el.style.setProperty('--splash-color', k.color);
    el.innerHTML =
      '<div class="m15-splash-band"></div>' +
      '<div class="m15-splash-diamond"><div class="m15-splash-diamond-inner">' + MtgGame.icon(k.icon) + '</div></div>' +
      '<div class="m15-splash-label">' + esc(label) + '</div>' +
      (sublabel ? '<div class="m15-splash-sub">' + esc(sublabel) + '</div>' : '');
    layer.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.remove(); }, 260);
    }, durationMs || 900);
  }

  function showCardReveal(cardId, kicker, subtitle, opts) {
    opts = opts || {};
    const card = MtgGame.CARDS_BY_ID[cardId];
    if (!card) return;
    const layer = getLayer();
    const old = layer.querySelector('.fx-card-reveal');
    if (old) old.remove();

    const accent = opts.color || MtgGame.Art.getPrimaryColorHex(card);
    const imgSrc = MtgGame.HoverZoom.getCardImageSrc(card);
    const desc = subtitle || card.oraclePt || card.oracleText || '';
    const isOpp = opts.isOpponent !== false;

    const el = document.createElement('div');
    el.className = 'fx-card-reveal ' + (isOpp ? 'from-opp' : 'from-me');
    el.style.setProperty('--reveal-accent', accent);
    el.innerHTML =
      '<div class="fx-reveal-card">' +
        (imgSrc ? '<img src="' + imgSrc + '" alt="' + esc(card.name) + '"/>' : '') +
      '</div>' +
      '<div class="fx-reveal-info">' +
        '<div class="fx-reveal-kicker">' + (opts.icon ? MtgGame.icon(opts.icon) : MtgGame.icon('magic-portal')) + '<span>' + esc(kicker || 'AÇÃO') + '</span></div>' +
        '<div class="fx-reveal-name">' + esc(card.name) + '</div>' +
        '<div class="fx-reveal-type">' + esc(card.typeLinePt || card.typeLine) + '</div>' +
        '<div class="fx-reveal-desc">' + MtgGame.symbolize(esc(desc)) + '</div>' +
      '</div>';

    layer.appendChild(el);
    const dur = opts.durationMs || 1300;
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { if (el.parentNode) el.remove(); }, 280);
    }, dur);
  }

  function showFloatingText(selector, text, kind) {
    const target = typeof selector === 'string' ? document.querySelector(selector) : selector;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    showFloatingAt(rect.left + rect.width / 2, rect.top + rect.height * 0.35, text, kind);
  }

  function showFloatingAt(x, y, text, kind) {
    const layer = getLayer();
    const el = document.createElement('div');
    el.className = 'fx-float-pop fx-pop-' + (kind || 'damage');
    el.textContent = text;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    layer.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 1050);
  }

  /**
   * Impact shockwave ring + burst sparks at screen coordinates (x, y)
   */
  function spawnImpactBurst(x, y, color) {
    const layer = getLayer();
    const burst = document.createElement('div');
    burst.className = 'fx-impact-burst';
    burst.style.left = x + 'px';
    burst.style.top = y + 'px';
    burst.style.setProperty('--burst-color', color || '#ef4444');
    let sparks = '<div class="fx-impact-ring"></div><div class="fx-impact-flash"></div>';
    for (let i = 0; i < 8; i++) {
      const ang = (i * 45) + Math.round(Math.random() * 16 - 8);
      sparks += '<div class="fx-impact-spark" style="--ang:' + ang + 'deg;"></div>';
    }
    burst.innerHTML = sparks;
    layer.appendChild(burst);
    setTimeout(function () { if (burst.parentNode) burst.remove(); }, 560);
  }

  /**
   * Card Draw Flight Animation: flies a glowing Magic card from Grimório -> Hand/Portrait!
   */
  function animateCardDraw(ownerIdx, cardIds) {
    const pileEl = document.querySelector('#pile-lib-' + ownerIdx);
    const destEl = ownerIdx === 0
      ? (document.querySelector('.hand .hand-card-wrap:last-child') || document.querySelector('.hand'))
      : document.querySelector('#portrait-p1');
    if (!pileEl || !destEl) return;

    const r1 = pileEl.getBoundingClientRect();
    const r2 = destEl.getBoundingClientRect();
    const layer = getLayer();
    const list = (cardIds && cardIds.length) ? cardIds : [null];

    // Glow pulse on the Grimório pile
    pileEl.classList.remove('pile-draw-pulse');
    void pileEl.offsetWidth;
    pileEl.classList.add('pile-draw-pulse');

    list.slice(0, 4).forEach(function (cid, idx) {
      setTimeout(function () {
        const cardDef = (ownerIdx === 0 && cid) ? MtgGame.CARDS_BY_ID[cid] : null;
        const imgSrc = cardDef ? MtgGame.HoverZoom.getCardImageSrc(cardDef) : '';
        const fly = document.createElement('div');
        fly.className = 'fx-draw-flight ' + (ownerIdx === 0 ? 'draw-to-me' : 'draw-to-opp');
        fly.innerHTML =
          '<div class="fx-draw-inner">' +
            '<div class="fx-draw-back">' + MtgGame.icon('spell-book') + '</div>' +
            (imgSrc ? '<div class="fx-draw-front"><img src="' + imgSrc + '" alt=""/></div>' : '') +
          '</div>';

        const startX = r1.left + r1.width / 2 - 44;
        const startY = r1.top + r1.height / 2 - 61;
        const endX = r2.left + r2.width / 2 - 44 + (idx * 14);
        const endY = r2.top + r2.height / 2 - 61;

        fly.style.left = startX + 'px';
        fly.style.top = startY + 'px';
        fly.style.setProperty('--dx', (endX - startX).toFixed(1) + 'px');
        fly.style.setProperty('--dy', (endY - startY).toFixed(1) + 'px');
        layer.appendChild(fly);

        setTimeout(function () { if (fly.parentNode) fly.remove(); }, 620);
      }, idx * 130);
    });
  }

  /**
   * Physical Card Strike / Clash Animation:
   * Launches an attacking card clone straight across the table to SLAM into a blocking creature
   * OR into the opposing Planeswalker portrait, with impact shockwave + shake + damage pop!
   */
  function animateCombatStrikes(strikes, onComplete) {
    if (!strikes || !strikes.length) {
      if (onComplete) onComplete();
      return;
    }
    const layer = getLayer();
    let anyAnimated = false;

    strikes.forEach(function (st, idx) {
      const fromEl = document.querySelector(st.fromSel);
      const toEl = document.querySelector(st.toSel);
      if (!fromEl || !toEl) return;
      anyAnimated = true;

      const delay = idx * 110;
      setTimeout(function () {
        const r1 = fromEl.getBoundingClientRect();
        const r2 = toEl.getBoundingClientRect();
        const dx = (r2.left + r2.width / 2) - (r1.left + r1.width / 2);
        const dy = (r2.top + r2.height / 2) - (r1.top + r1.height / 2);
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        const windX = -dx * 0.14;
        const windY = -dy * 0.14;
        const hitX = dx * 0.86;
        const hitY = dy * 0.86;

        // Dim original card while its physical strike clone flies
        fromEl.style.opacity = '0.22';

        const clone = document.createElement('div');
        clone.className = 'fx-strike-clone';
        const img = fromEl.querySelector('.mtg-card-img');
        if (img && img.src) {
          clone.innerHTML = '<img src="' + img.src + '" alt=""/>';
        } else {
          clone.style.background = '#2a1f16';
        }
        clone.style.left = r1.left + 'px';
        clone.style.top = r1.top + 'px';
        clone.style.width = r1.width + 'px';
        clone.style.height = r1.height + 'px';
        clone.style.setProperty('--wx', windX.toFixed(1) + 'px');
        clone.style.setProperty('--wy', windY.toFixed(1) + 'px');
        clone.style.setProperty('--hx', hitX.toFixed(1) + 'px');
        clone.style.setProperty('--hy', hitY.toFixed(1) + 'px');
        clone.style.setProperty('--tilt', Math.max(-18, Math.min(18, angle * 0.15)).toFixed(1) + 'deg');
        layer.appendChild(clone);

        // Impact moment (~240ms into the 520ms strike animation!)
        setTimeout(function () {
          const ix = r2.left + r2.width / 2;
          const iy = r2.top + r2.height / 2;
          const burstCol = st.isFace ? '#ef4444' : '#fbbf24';
          spawnImpactBurst(ix, iy, burstCol);
          if (st.damage > 0) {
            showFloatingAt(ix, iy - 16, '-' + st.damage + (st.isCommander ? ' CMD' : ''), 'damage');
          }
          if (st.counterDamage > 0) {
            showFloatingAt(r1.left + r1.width / 2, r1.top + r1.height * 0.35, '-' + st.counterDamage, 'damage');
          }
          toEl.classList.remove('anim-hit-recoil');
          void toEl.offsetWidth;
          toEl.classList.add('anim-hit-recoil');
          shakeBoard();
          if (st.isFace) MtgGame.SFX.damage();
          else MtgGame.SFX.attack();
        }, 235);

        setTimeout(function () {
          fromEl.style.opacity = '';
          if (clone.parentNode) clone.remove();
        }, 540);
      }, delay);
    });

    const totalMs = anyAnimated ? (560 + (strikes.length - 1) * 110) : 0;
    setTimeout(function () { if (onComplete) onComplete(); }, totalMs);
  }

  function drawBeam(fromSel, toSel, kind) {
    const fromEl = document.querySelector(fromSel);
    const toEl = document.querySelector(toSel);
    if (!fromEl || !toEl) return;
    const r1 = fromEl.getBoundingClientRect();
    const r2 = toEl.getBoundingClientRect();
    const x1 = r1.left + r1.width / 2, y1 = r1.top + r1.height / 2;
    const x2 = r2.left + r2.width / 2, y2 = r2.top + r2.height / 2;
    const color = kind === 'block' ? '#38bdf8' : (kind === 'spell' ? '#c084fc' : (kind === 'equip' ? '#fbbf24' : '#f97316'));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'combat-beam-svg');
    svg.setAttribute('viewBox', '0 0 ' + window.innerWidth + ' ' + window.innerHeight);
    const d = 'M ' + x1 + ' ' + y1 + ' Q ' + ((x1 + x2) / 2) + ' ' + (((y1 + y2) / 2) - 48) + ' ' + x2 + ' ' + y2;
    svg.innerHTML =
      '<defs><filter id="mtgBeamGlow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="6" stroke-linecap="round" filter="url(#mtgBeamGlow)" class="beam-path"/>' +
      '<circle cx="' + x2 + '" cy="' + y2 + '" r="20" fill="none" stroke="' + color + '" stroke-width="4" class="beam-impact"/>';
    getLayer().appendChild(svg);
    setTimeout(function () { if (svg.parentNode) svg.remove(); }, 820);
  }

  function shakeBoard() {
    const arena = document.querySelector('.arena');
    if (!arena) return;
    arena.classList.remove('arena-shake');
    void arena.offsetWidth;
    arena.classList.add('arena-shake');
  }

  MtgGame.FX = {
    showSplashBanner: showSplashBanner,
    showCardReveal: showCardReveal,
    showFloatingText: showFloatingText,
    showFloatingAt: showFloatingAt,
    spawnImpactBurst: spawnImpactBurst,
    animateCardDraw: animateCardDraw,
    animateCombatStrikes: animateCombatStrikes,
    drawBeam: drawBeam,
    shakeBoard: shakeBoard
  };
})(window);
