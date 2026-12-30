(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  /* ---------- Icones (SVG inline, currentColor) ---------- */
  function icon(name, cls) {
    const raw = MtgGame.ICON_SVGS && MtgGame.ICON_SVGS[name];
    if (!raw) return '<span class="ico ' + (cls || '') + '"></span>';
    return '<span class="ico ' + (cls || '') + '">' + raw + '</span>';
  }

  /* ---------- Temas visuais por tipo de deck ---------- */
  const THEMES = {
    gold: {
      id: 'gold', name: 'Planeswalker', scene: 'gold', pattern: 'gold', icon: 'laurel-crown',
      showcase: ['garruk-apex-predator', 'serra-angel', 'shivan-dragon']
    },
    crystal: {
      id: 'crystal', name: 'Cristal de Gaia', scene: 'crystal', pattern: 'crystal', icon: 'crystal-shine',
      showcase: ['cloud-ex-soldier', 'buster-sword', 'aerith-gainsborough']
    },
    void: {
      id: 'void', name: 'Anjo de Uma Asa', scene: 'void', pattern: 'crystal', icon: 'feather',
      showcase: ['sephiroth-fabled-soldier', 'kefka-court-mage', 'summon-bahamut']
    },
    web: {
      id: 'web', name: 'Teia do Aranhaverso', scene: 'web', pattern: 'web', icon: 'spider-web',
      showcase: ['peter-parker', 'miles-morales', 'cosmic-spider-man']
    },
    symbiote: {
      id: 'symbiote', name: 'Simbionte', scene: 'symbiote', pattern: 'web', icon: 'claw-slashes',
      showcase: ['eddie-brock', 'carnage-crimson-chaos', 'green-goblin-nemesis']
    },
    wild: {
      id: 'wild', name: 'Caçada Selvagem', scene: 'wild', pattern: 'wild', icon: 'wolf-head',
      showcase: ['garruk-apex-predator', 'nissa-worldwaker', 'garruk-s-packleader']
    },
    ember: {
      id: 'ember', name: 'Chamas de Mordor', scene: 'ember', pattern: 'ember', icon: 'ring',
      showcase: ['sauron-the-dark-lord', 'the-one-ring', 'the-balrog-durin-s-bane']
    },
    waste: {
      id: 'waste', name: 'Terra Devastada', scene: 'waste', pattern: 'waste', icon: 'radioactive',
      showcase: ['dogmeat-ever-loyal', 't-45-power-armor', 'liberty-prime-recharged']
    },
    creed: {
      id: 'creed', name: 'Irmandade', scene: 'creed', pattern: 'creed', icon: 'feather',
      showcase: ['ezio-auditore-da-firenze', 'hidden-blade', 'alta-r-ibn-la-ahad']
    },
    imperium: {
      id: 'imperium', name: 'Império 40K', scene: 'imperium', pattern: 'imperium', icon: 'swords-emblem',
      showcase: ['marneus-calgar', 'magnus-the-red', 'celestine-the-living-saint']
    }
  };

  const THEME_BY_DECK = {
    'deck-ff-midgar': 'crystal',
    'deck-spm-web': 'web',
    'deck-m15-garruk': 'wild',
    'deck-spm-symbiote': 'symbiote',
    'deck-ltr-ring': 'ember',
    'deck-ff-sephiroth': 'void',
    'cmd-cloud': 'crystal',
    'cmd-spiderman': 'web',
    'cmd-venom': 'symbiote',
    'cmd-sephiroth': 'void',
    'cmd-sauron': 'ember',
    'cmd-dogmeat': 'waste',
    'cmd-ezio': 'creed'
  };
  const THEME_BY_COLLAB = {
    'Final Fantasy': 'crystal', 'Spider-Man': 'web', 'Lord of the Rings': 'ember',
    'Fallout': 'waste', "Assassin's Creed": 'creed', 'Warhammer 40K': 'imperium',
    'Doctor Who': 'crystal', 'Magic 2015': 'wild'
  };

  function themeIdForDeck(deck) {
    if (!deck) return 'gold';
    if (THEME_BY_DECK[deck.id]) return THEME_BY_DECK[deck.id];
    if (deck.collab && THEME_BY_COLLAB[deck.collab]) return THEME_BY_COLLAB[deck.collab];
    return 'gold';
  }

  /* ---------- Simbolos de mana oficiais (Scryfall, assets locais) ---------- */
  function manaSymbolFile(token) {
    return String(token).replace(/[{}]/g, '').replace('/', '').toUpperCase();
  }
  function manaImg(token, cls) {
    const file = manaSymbolFile(token);
    return '<img class="msym ' + (cls || '') + '" src="assets/mana/' + file + '.svg" alt="' + file + '" draggable="false" onerror="this.replaceWith(document.createTextNode(\'' + file + '\'))"/>';
  }
  function symbolize(text) {
    return String(text || '').replace(/\{([^}]+)\}/g, function (m) { return manaImg(m, 'inline'); });
  }

  MtgGame.icon = icon;
  MtgGame.THEMES = THEMES;
  MtgGame.themeIdForDeck = themeIdForDeck;
  MtgGame.manaImg = manaImg;
  MtgGame.symbolize = symbolize;
})(window);
