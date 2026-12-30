(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  let zoomEl = null;
  let touchModalEl = null;
  let inspectorEl = null;
  let inspectorList = [];
  let inspectorIdx = 0;
  let currentTarget = null;
  let longPressTimer = null;

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getCardImageSrc(card) {
    if (!card) return '';
    if (MtgGame.CUSTOM_ART && MtgGame.CUSTOM_ART[card.id]) return MtgGame.CUSTOM_ART[card.id];
    return card.img || '';
  }
  function ensureEl() {
    if (!zoomEl) {
      zoomEl = document.createElement('div');
      zoomEl.id = 'card-hover-zoom';
      zoomEl.className = 'card-hover-zoom';
      document.body.appendChild(zoomEl);
    }
    return zoomEl;
  }

  function buildZoomContent(card, livePT, liveStatus, liveEquip) {
    const imgSrc = getCardImageSrc(card);
    const accent = MtgGame.Art.getPrimaryColorHex(card);
    const typePt = card.typeLinePt || card.typeLine;
    const textPt = card.oraclePt || card.oracleText || 'Terreno básico: vire para gerar mana.';

    let liveHtml = '';
    if (livePT) liveHtml += '<span class="zoom-stat-pill" style="color:#ffd37a;border-color:#ffd37a;">' + esc(livePT) + '</span>';
    if (liveStatus) liveHtml += '<span class="zoom-stat-pill" style="color:#8fd8ff;border-color:#8fd8ff;">' + esc(liveStatus) + '</span>';
    if (card.collab) liveHtml += '<span class="zoom-stat-pill" style="color:' + accent + ';border-color:' + accent + ';">' + esc(card.collab) + ' · ' + esc(card.set) + '</span>';
    if (liveEquip) liveHtml += '<div class="zoom-gears-line">Equipado: ' + esc(liveEquip) + '</div>';

    return {
      colorHex: accent,
      html:
        '<div class="zoom-card-frame">' +
          (imgSrc ? '<img class="zoom-card-img" src="' + imgSrc + '" alt="' + esc(card.name) + '" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';"/>' : '') +
          '<div class="zoom-fallback-card" style="display:' + (imgSrc ? 'none' : 'flex') + ';">' +
            '<div class="zoom-fb-name">' + esc(card.name) + '</div><div class="zoom-fb-sub">' + esc(typePt) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="zoom-info-box">' +
          '<div class="zoom-info-head"><strong>' + esc(card.name) + '</strong><span class="zoom-mana">' + MtgGame.Art.renderManaPips(card.manaCost) + '</span></div>' +
          '<div class="zoom-type-pt">' + esc(typePt) + '</div>' +
          (liveHtml ? '<div class="zoom-live-row">' + liveHtml + '</div>' : '') +
          '<div class="zoom-pt-text">' + MtgGame.symbolize(esc(textPt)) + '</div>' +
          '<div class="zoom-hint">' + MtgGame.icon('magnifying-glass') + ' Clique direito ou tecla Z para ampliar</div>' +
        '</div>'
    };
  }

  function showZoom(cardEl) {
    const card = MtgGame.CARDS_BY_ID[cardEl.getAttribute('data-zoom-card')];
    if (!card) return;
    const el = ensureEl();
    const built = buildZoomContent(card, cardEl.getAttribute('data-zoom-pt'), cardEl.getAttribute('data-zoom-status'), cardEl.getAttribute('data-zoom-equip'));
    el.style.setProperty('--zoom-accent', built.colorHex);
    el.innerHTML = built.html;
    const rect = cardEl.getBoundingClientRect();
    const placeLeft = rect.left + rect.width / 2 > window.innerWidth * 0.5;
    el.classList.toggle('side-left', placeLeft);
    el.classList.toggle('side-right', !placeLeft);
    el.classList.add('visible');
  }
  function hideZoom() { currentTarget = null; if (zoomEl) zoomEl.classList.remove('visible'); }

  function collectList() {
    const seen = {};
    const list = [];
    Array.prototype.forEach.call(document.querySelectorAll('[data-zoom-card],[data-inspect-card]'), function (el) {
      const id = el.getAttribute('data-zoom-card') || el.getAttribute('data-inspect-card');
      if (!id || seen[id] || !MtgGame.CARDS_BY_ID[id]) return;
      seen[id] = true;
      list.push({ id: id, pt: el.getAttribute('data-zoom-pt'), status: el.getAttribute('data-zoom-status'), equip: el.getAttribute('data-zoom-equip') });
    });
    return list;
  }

  function renderInspector() {
    const item = inspectorList[inspectorIdx];
    const card = item && MtgGame.CARDS_BY_ID[item.id];
    if (!card || !inspectorEl) return;
    const accent = MtgGame.Art.getPrimaryColorHex(card);
    const theme = MtgGame.THEMES && (card.collab === 'Final Fantasy' ? 'crystal' : card.collab === 'Spider-Man' ? 'web' : card.collab === 'Lord of the Rings' ? 'ember' : card.collab === 'Fallout' ? 'waste' : card.collab === "Assassin's Creed" ? 'creed' : card.collab === 'Warhammer 40K' ? 'imperium' : card.collab === 'Magic 2015' ? 'wild' : 'gold');
    inspectorEl.setAttribute('data-theme', theme || 'gold');
    inspectorEl.style.setProperty('--zoom-accent', accent);

    const typePt = card.typeLinePt || card.typeLine;
    const textPt = card.oraclePt || card.oracleText || 'Terreno básico: vire para adicionar 1 mana da sua cor.';
    const kwsPt = card.keywordsPt || card.keywords || [];
    const rarityMap = { mythic: 'Mítica', rare: 'Rara', uncommon: 'Incomum', common: 'Comum' };

    let stats = '';
    if (item.pt) stats += '<span class="zoom-stat-pill" style="color:#ffd37a;border-color:#ffd37a;">' + esc(item.pt) + '</span>';
    if (item.status) stats += '<span class="zoom-stat-pill" style="color:#8fd8ff;border-color:#8fd8ff;">' + esc(item.status) + '</span>';
    if (item.equip) stats += '<span class="zoom-stat-pill" style="color:#8fd8ff;border-color:#8fd8ff;">Equipado: ' + esc(item.equip) + '</span>';
    if (card.type === 'Creature' && !item.pt) stats += '<span class="zoom-stat-pill" style="color:#ffd37a;border-color:#ffd37a;">Poder/Resistência: ' + card.power + '/' + card.toughness + '</span>';
    kwsPt.forEach(function (k) { stats += '<span class="zoom-stat-pill" style="color:' + accent + ';border-color:' + accent + ';">' + esc(k) + '</span>'; });
    if (card.canBeCommander) stats += '<span class="zoom-stat-pill" style="color:#ffd37a;border-color:#ffd37a;">Comandante Lendário</span>';

    const baseImg = getCardImageSrc(card);
    const hiImg = baseImg.indexOf('/normal/') !== -1 ? baseImg.replace('/normal/', '/large/') : '';

    inspectorEl.innerHTML =
      (inspectorList.length > 1 ? '<button class="btn btn-icon inspector-nav prev" data-insp="prev" title="Anterior">' + MtgGame.icon('back-forth') + '</button><button class="btn btn-icon inspector-nav next" data-insp="next" title="Próxima">' + MtgGame.icon('back-forth') + '</button>' : '') +
      '<div class="inspector-stage"><div class="inspector-card" id="insp-card">' +
        '<img id="insp-img" src="' + baseImg + '" alt="' + esc(card.name) + '"/>' +
        '<div class="sheen"></div>' +
      '</div></div>' +
      '<div class="inspector-panel">' +
        '<button class="btn btn-icon btn-sm inspector-close" data-insp="close" title="Fechar (Esc)">' + MtgGame.icon('exit-door') + '</button>' +
        '<div class="i-collab">' + esc(card.collab) + ' · ' + esc(card.setName || card.set) + ' · ' + (rarityMap[card.rarity] || esc(card.rarity)) + '</div>' +
        '<h2>' + esc(card.name) + '</h2>' +
        '<div class="i-cost">' + MtgGame.Art.renderManaPips(card.manaCost) + '</div>' +
        '<div class="i-type">' + esc(typePt) + '</div>' +
        '<div class="i-oracle">' + MtgGame.symbolize(esc(textPt)) + '</div>' +
        '<div class="i-stats">' + stats + '</div>' +
        '<div class="i-actions"><a class="btn btn-sm" target="_blank" rel="noopener" href="https://scryfall.com/search?q=!%22' + encodeURIComponent(card.name) + '%22">' + MtgGame.icon('world') + ' Ver no Scryfall</a></div>' +
      '</div>' +
      '<div class="inspector-hint">SETAS PARA NAVEGAR · ESC PARA FECHAR · MOVA O MOUSE SOBRE A CARTA</div>';

    if (hiImg) {
      const targetId = card.id;
      const hiLoader = new Image();
      hiLoader.onload = function () {
        const cur = inspectorList[inspectorIdx];
        const imgNode = inspectorEl && inspectorEl.querySelector('#insp-img');
        if (imgNode && cur && cur.id === targetId) imgNode.src = hiImg;
      };
      hiLoader.src = hiImg;
    }

    const cardEl = inspectorEl.querySelector('#insp-card');
    const stage = inspectorEl.querySelector('.inspector-stage');
    stage.addEventListener('mousemove', function (ev) {
      const r = cardEl.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
      cardEl.style.transform = 'rotateY(' + ((px - 0.5) * 20).toFixed(1) + 'deg) rotateX(' + ((0.5 - py) * 20).toFixed(1) + 'deg)';
      cardEl.style.setProperty('--gx', (px * 100).toFixed(0) + '%');
      cardEl.style.setProperty('--gy', (py * 100).toFixed(0) + '%');
    });
    stage.addEventListener('mouseleave', function () { cardEl.style.transform = ''; });
  }

  function openInspector(startEl) {
    hideZoom();
    hideModalZoom();
    inspectorList = collectList();
    const id = startEl.getAttribute('data-zoom-card') || startEl.getAttribute('data-inspect-card');
    inspectorIdx = Math.max(0, inspectorList.findIndex(function (x) { return x.id === id; }));
    if (!inspectorList.length) return;
    if (!inspectorEl) {
      inspectorEl = document.createElement('div');
      inspectorEl.className = 'inspector';
      inspectorEl.addEventListener('click', function (ev) {
        const act = ev.target.closest && ev.target.closest('[data-insp]');
        if (act) {
          const a = act.getAttribute('data-insp');
          if (a === 'close') closeInspector();
          else if (a === 'prev') stepInspector(-1);
          else if (a === 'next') stepInspector(1);
          return;
        }
        if (ev.target === inspectorEl) closeInspector();
      });
    }
    document.body.appendChild(inspectorEl);
    renderInspector();
  }
  function stepInspector(d) {
    if (!inspectorList.length) return;
    inspectorIdx = (inspectorIdx + d + inspectorList.length) % inspectorList.length;
    renderInspector();
  }
  function closeInspector() { if (inspectorEl && inspectorEl.parentNode) inspectorEl.remove(); }
  function isInspectorOpen() { return !!(inspectorEl && inspectorEl.parentNode); }

  function showModalZoom(cardId, livePT, liveStatus, liveEquip) {
    const card = MtgGame.CARDS_BY_ID[cardId];
    if (!card) return;
    hideModalZoom(); hideZoom();
    const built = buildZoomContent(card, livePT, liveStatus, liveEquip);
    touchModalEl = document.createElement('div');
    touchModalEl.className = 'card-touch-zoom-backdrop';
    touchModalEl.innerHTML = '<div class="card-touch-zoom-inner" style="--zoom-accent:' + built.colorHex + ';">' + built.html + '<button class="btn btn-primary btn-sm" style="width:100%;margin-top:8px;">FECHAR</button></div>';
    touchModalEl.addEventListener('click', hideModalZoom);
    document.body.appendChild(touchModalEl);
  }
  function hideModalZoom() { if (touchModalEl && touchModalEl.parentNode) touchModalEl.remove(); touchModalEl = null; }

  function init() {
    document.addEventListener('mouseover', function (ev) {
      if (window.innerWidth <= 860 || isInspectorOpen()) return;
      const cardEl = ev.target && ev.target.closest ? ev.target.closest('[data-zoom-card]') : null;
      if (!cardEl) { if (currentTarget) hideZoom(); return; }
      if (cardEl === currentTarget) return;
      currentTarget = cardEl;
      showZoom(cardEl);
    });
    document.addEventListener('mouseout', function (ev) {
      if (!currentTarget) return;
      const related = ev.relatedTarget && ev.relatedTarget.closest ? ev.relatedTarget.closest('[data-zoom-card]') : null;
      if (!related) hideZoom();
    });
    document.addEventListener('contextmenu', function (ev) {
      const el = ev.target && ev.target.closest ? ev.target.closest('[data-zoom-card],[data-inspect-card]') : null;
      if (!el) return;
      ev.preventDefault();
      openInspector(el);
    });
    document.addEventListener('click', function (ev) {
      const el = ev.target && ev.target.closest ? ev.target.closest('[data-inspect-card]') : null;
      if (el) { openInspector(el); return; }
      if (currentTarget && !document.body.contains(currentTarget)) hideZoom();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;
      if (isInspectorOpen()) {
        if (ev.key === 'Escape') { closeInspector(); ev.stopPropagation(); ev.preventDefault(); }
        else if (ev.key === 'ArrowLeft') { stepInspector(-1); ev.preventDefault(); }
        else if (ev.key === 'ArrowRight') { stepInspector(1); ev.preventDefault(); }
        return;
      }
      if ((ev.key === 'z' || ev.key === 'Z') && currentTarget) { openInspector(currentTarget); ev.preventDefault(); }
    }, true);

    document.addEventListener('touchstart', function (ev) {
      clearTimeout(longPressTimer);
      const cardEl = ev.target && ev.target.closest ? ev.target.closest('[data-zoom-card]') : null;
      if (!cardEl) return;
      longPressTimer = setTimeout(function () { openInspector(cardEl); }, 380);
    }, { passive: true });
    document.addEventListener('touchend', function () { clearTimeout(longPressTimer); }, { passive: true });
    document.addEventListener('touchmove', function () { clearTimeout(longPressTimer); }, { passive: true });
  }

  MtgGame.HoverZoom = {
    init: init, showZoom: showZoom, hideZoom: hideZoom, showModalZoom: showModalZoom, hideModalZoom: hideModalZoom,
    openInspector: openInspector, closeInspector: closeInspector, isInspectorOpen: isInspectorOpen, getCardImageSrc: getCardImageSrc
  };
  document.addEventListener('DOMContentLoaded', init);
})(window);
