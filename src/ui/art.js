(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function renderManaPips(manaCost) {
    if (!manaCost) return '';
    const tokens = String(manaCost).match(/\{[^}]+\}/g) || [];
    return '<span class="mana-cost">' + tokens.map(function (t) { return MtgGame.manaImg(t); }).join('') + '</span>';
  }

  function getPrimaryColorHex(card) {
    if (!card) return '#d4a443';
    const cols = card.colors && card.colors.length ? card.colors : (card.colorIdentity || []);
    if (cols.length > 1) return '#e0b64a';
    if (cols.length === 1 && MtgGame.MANA_COLORS[cols[0]]) return MtgGame.MANA_COLORS[cols[0]].hex;
    return '#9aa5b4';
  }

  function renderCardFallbackSVG(card) {
    const hex = getPrimaryColorHex(card);
    return (
      '<svg viewBox="0 0 160 110" class="card-fb-svg" xmlns="http://www.w3.org/2000/svg">' +
        '<defs><radialGradient id="g_' + card.id + '" cx="50%" cx="45%" r="60%">' +
          '<stop offset="0%" stop-color="' + hex + '" stop-opacity="0.45"/>' +
          '<stop offset="100%" stop-color="#0b0d12" stop-opacity="0.96"/>' +
        '</radialGradient></defs>' +
        '<rect width="160" height="110" fill="url(#g_' + card.id + ')"/>' +
        '<polygon points="80,14 114,55 80,96 46,55" fill="none" stroke="' + hex + '" stroke-width="2" opacity="0.7"/>' +
      '</svg>'
    );
  }

  function renderPortraitHtml(cardId, accent) {
    const card = cardId ? MtgGame.CARDS_BY_ID[cardId] : null;
    return card && card.art
      ? '<img class="portrait-art-img" src="' + card.art + '" alt="" draggable="false" onerror="this.style.display=\'none\'"/>'
      : MtgGame.icon('chess-king', 'portrait-fallback');
  }

  MtgGame.Art = {
    renderManaPips: renderManaPips,
    getPrimaryColorHex: getPrimaryColorHex,
    renderCardFallbackSVG: renderCardFallbackSVG,
    renderPortraitHtml: renderPortraitHtml,
    symbolize: function (t) { return MtgGame.symbolize(t); }
  };
})(window);
