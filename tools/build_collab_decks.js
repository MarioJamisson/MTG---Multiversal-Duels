const fs = require('fs');
const path = require('path');

const base = path.join(__dirname, '..');
global.window = global;
require(path.join(base, 'src', 'data', 'cards.js'));
require(path.join(base, 'src', 'data', 'decks.js'));

const M = global.MtgGame;
const CARDS = M.CARDS;

const LAND_BY_COLOR = { W: 'plains', U: 'island', B: 'swamp', R: 'mountain', G: 'forest' };
const COLOR_META = {
  W: { pt: 'Branco', themeTitle: 'Luz & Guarda', style: 'Ordem, Proteção & Combate' },
  U: { pt: 'Azul', themeTitle: 'Arcano & Controle', style: 'Controle, Evasão & Compras' },
  B: { pt: 'Preto', themeTitle: 'Sombras & Dreno', style: 'Remoção, Dreno & Ameaça' },
  R: { pt: 'Vermelho', themeTitle: 'Fúria & Chama', style: 'Agressivo, Dano Direto & Ímpeto' },
  G: { pt: 'Verde', themeTitle: 'Força & Selva', style: 'Aceleração de Mana & Titãs' }
};

const COLLAB_SPECS = [
  { collab: 'Final Fantasy', slug: 'ff', short: 'Final Fantasy' },
  { collab: 'Spider-Man', slug: 'spm', short: 'Spider-Man' },
  { collab: 'Lord of the Rings', slug: 'ltr', short: 'Senhor dos Anéis' },
  { collab: 'Fallout', slug: 'pip', short: 'Fallout' },
  { collab: "Assassin's Creed", slug: 'acr', short: "Assassin's Creed" },
  { collab: 'Warhammer 40K', slug: '40k', short: 'Warhammer 40K' }
];

function isMonoOrColorless(c, col) {
  if (c.type === 'Land') return false;
  const id = c.colorIdentity || [];
  if (id.length === 0) return true;
  return id.every(x => x === col);
}

function buildMonoDeck(spec, col) {
  const cm = COLOR_META[col];
  // 1. Strict mono-color cards from this exact collab
  let primary = CARDS.filter(c => c.collab === spec.collab && c.type !== 'Land' && (c.colorIdentity || []).length === 1 && c.colorIdentity[0] === col);
  // 2. Colorless artifacts/equipment from this collab
  let collabColorless = CARDS.filter(c => c.collab === spec.collab && c.type !== 'Land' && (c.colorIdentity || []).length === 0);
  // 3. Fallback same-color staples/M15 if collab has < 8 unique cards in that color
  let staples = CARDS.filter(c => (c.collab === 'Multiverse Staples' || c.collab === 'Magic 2015') && c.type !== 'Land' && (c.colorIdentity || []).length === 1 && c.colorIdentity[0] === col);

  // Sort for balanced curve: creatures first, then spells/artifacts, lower CMC preferred
  const sortFn = (a, b) => {
    const ca = a.type === 'Creature' ? 0 : (a.type === 'Equipment' || a.type === 'Planeswalker' ? 1 : 2);
    const cb = b.type === 'Creature' ? 0 : (b.type === 'Equipment' || b.type === 'Planeswalker' ? 1 : 2);
    return (a.cmc - b.cmc) || (ca - cb);
  };
  primary.sort(sortFn);
  collabColorless.sort(sortFn);
  staples.sort(sortFn);

  const chosen = [];
  const usedIds = new Set();
  let nonLandCount = 0;
  const TARGET_NONLANDS = 23;

  function addFrom(list, maxCopiesPerCard, limitTo) {
    for (const c of list) {
      if (nonLandCount >= limitTo) break;
      if (usedIds.has(c.id)) continue;
      // Avoid 8+ CMC clutter unless we need slots
      if (c.cmc >= 8 && nonLandCount < limitTo - 2) continue;
      const copies = c.isLegendary ? Math.min(2, maxCopiesPerCard) : maxCopiesPerCard;
      const take = Math.min(copies, limitTo - nonLandCount);
      if (take > 0) {
        chosen.push({ id: c.id, count: take });
        usedIds.add(c.id);
        nonLandCount += take;
      }
    }
  }

  // First pass: 2 copies each of collab mono-color cards for rich variety
  addFrom(primary, 2, 19);
  // Add up to 2 collab colorless artifacts/equipment
  addFrom(collabColorless, 2, Math.min(TARGET_NONLANDS, nonLandCount + 3));
  // Top up from primary (up to 3 copies)
  if (nonLandCount < TARGET_NONLANDS) {
    for (const entry of chosen) {
      if (nonLandCount >= TARGET_NONLANDS) break;
      const c = M.CARDS_BY_ID[entry.id];
      if (c && c.collab === spec.collab && entry.count < 3) {
        entry.count++;
        nonLandCount++;
      }
    }
  }
  // If still short (e.g. a collab with very few cards in one color), top up with same-color staples/M15
  if (nonLandCount < TARGET_NONLANDS) {
    addFrom(staples, 2, TARGET_NONLANDS);
  }
  // Final top up to exact 23
  for (const entry of chosen) {
    if (nonLandCount >= TARGET_NONLANDS) break;
    if (entry.count < 4) { entry.count++; nonLandCount++; }
  }

  // Pick iconic hero card (prefer legendary creature of this collab & color!)
  const hero = primary.find(c => c.isLegendary && c.type === 'Creature')
    || primary.find(c => c.type === 'Creature')
    || primary[0]
    || CARDS.find(c => c.collab === spec.collab && c.type === 'Creature')
    || M.CARDS_BY_ID[chosen[0].id];

  const cardsList = [
    { id: LAND_BY_COLOR[col], count: 16 },
    { id: 'command-tower', count: 1 },
    ...chosen
  ];

  const topNames = chosen.slice(0, 4).map(e => M.CARDS_BY_ID[e.id].name).join(', ');
  return {
    id: `deck-${spec.slug}-${col.toLowerCase()}`,
    mode: 'standard',
    collab: spec.collab,
    name: `${spec.short}: ${cm.pt} (${cm.themeTitle})`,
    archetype: `Mono-${cm.pt} (${col}) · ${cm.style}`,
    colors: [col],
    heroCardId: hero ? hero.id : chosen[0].id,
    unlockedByDefault: true,
    description: `Deck Mono-${cm.pt} oficial de ${spec.short} com ${topNames} e mais cartas temáticas.`,
    cards: cardsList
  };
}

// Build 30 mono-color collab decks!
const monoDecks = [];
for (const spec of COLLAB_SPECS) {
  for (const col of ['W', 'U', 'B', 'R', 'G']) {
    const d = buildMonoDeck(spec, col);
    const v = M.validateDeck(d);
    if (!v.valid) throw new Error(`Invalid deck ${d.id}: ${v.errors.join('; ')}`);
    monoDecks.push(d);
  }
}

// Also build 4 brand-new Commander decks for Warhammer 40K, Assassin's Creed & Doctor Who!
function buildCommanderDeck(id, collab, name, commanderId, archetype, desc) {
  const cmd = M.CARDS_BY_ID[commanderId];
  if (!cmd || !cmd.canBeCommander) throw new Error('Invalid commander: ' + commanderId);
  const cols = cmd.colorIdentity.length ? cmd.colorIdentity : ['W'];
  const allowed = cols;

  // 16 lands distributed across commander's color identity
  const cards = [];
  const perColor = Math.floor(15 / cols.length);
  let landsTotal = 0;
  cols.forEach((c, i) => {
    const n = i === 0 ? (15 - perColor * (cols.length - 1)) : perColor;
    cards.push({ id: LAND_BY_COLOR[c], count: n });
    landsTotal += n;
  });
  cards.push({ id: 'command-tower', count: 1 });
  landsTotal += 1;

  // Pick 23 unique singleton cards matching color identity (prioritizing same collab!)
  const used = new Set([commanderId, 'command-tower', ...Object.values(LAND_BY_COLOR)]);
  const addSingleton = (pool, limit) => {
    for (const c of pool) {
      if (cards.reduce((s, e) => s + e.count, 0) >= limit) break;
      if (used.has(c.id) || c.type === 'Land') continue;
      if (!M.isColorIdentityAllowed(c, allowed)) continue;
      cards.push({ id: c.id, count: 1 });
      used.add(c.id);
    }
  };

  // Must-have EDH staples
  ['sol-ring', 'arcane-signet'].forEach(sid => {
    if (M.CARDS_BY_ID[sid] && !used.has(sid)) { cards.push({ id: sid, count: 1 }); used.add(sid); }
  });

  const collabPool = CARDS.filter(c => c.collab === collab && c.type !== 'Land' && M.isColorIdentityAllowed(c, allowed))
    .sort((a, b) => a.cmc - b.cmc);
  const staplePool = CARDS.filter(c => (c.collab === 'Multiverse Staples' || c.collab === 'Magic 2015' || c.collab === 'Final Fantasy') && c.type !== 'Land' && M.isColorIdentityAllowed(c, allowed))
    .sort((a, b) => a.cmc - b.cmc);

  addSingleton(collabPool, 39);
  addSingleton(staplePool, 39);

  const deck = {
    id, mode: 'commander', collab, name, commanderId, colors: cols, archetype,
    unlockedByDefault: true, description: desc, cards
  };
  const v = M.validateDeck(deck);
  if (!v.valid) throw new Error(`Invalid cmd deck ${id}: ${v.errors.join('; ')}`);
  return deck;
}

const extraCmdDecks = [
  buildCommanderDeck('cmd-marneus', 'Warhammer 40K', 'Marneus Calgar (Imperium 40K)', 'marneus-calgar', 'Esper W/U/B · Astartes & Fichas', 'Comandante: Marneus Calgar (Golpe Duplo). Invoca legiões de Astartes, Celestine e controla a mesa pelo Imperador!'),
  buildCommanderDeck('cmd-magnus', 'Warhammer 40K', 'Magnus the Red (Mil Filhos 40K)', 'magnus-the-red', 'Izzet U/R · Feitiços & Caos Warp', 'Comandante: Magnus the Red (Voar). Cria Spawns do Caos e dispara tempestades arcanas com Ghyrson Starn e Khârn!'),
  buildCommanderDeck('cmd-imotekh', 'Warhammer 40K', 'Imotekh the Stormlord (Necrons)', 'imotekh-the-stormlord', 'Mono-Preto · Legião Necron', 'Comandante: Imotekh the Stormlord. Domina o campo com Illuminor Szeras, remoções implacáveis e Living Death!'),
  buildCommanderDeck('cmd-altair', "Assassin's Creed", "Altaïr Ibn-La'Ahad (Credo Mardu)", 'alta-r-ibn-la-ahad', 'Mardu R/W/B · Assassinos & Lâmina Oculta', 'Comandante: Altaïr Ibn-La\'Ahad (Iniciativa, Ameaçar). Ataca das sombras com Kassandra, Eivor e Hidden Blade!'),
  buildCommanderDeck('cmd-doctor', 'Doctor Who', 'The Thirteenth Doctor (TARDIS)', 'the-thirteenth-doctor', 'Simic G/U · Viagem no Tempo & Valor', 'Comandante: The Thirteenth Doctor. Explora o tempo com K-9, Danny Pink, compras e aceleração de mana!')
];

// Merge original 6 multicolor decks + 30 new mono-color collab decks
const allStandardDecks = [...M.DECKS, ...monoDecks];
const allCommanderDecks = [...M.COMMANDER_DECKS, ...extraCmdDecks];

const outJs = `(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  const BASIC_LAND_IDS = ['plains', 'island', 'swamp', 'mountain', 'forest', 'wastes'];

  /**
   * 36 STANDARD DECKS: 6 Iconic Multicolor Decks + 30 Mono-Color Collab Decks (W/U/B/R/G x 6 Collabs!)
   */
  const DECKS = ${JSON.stringify(allStandardDecks, null, 2)};

  /**
   * 12 COMMANDER (EDH) DECKS — 40 Life, Command Zone, Commander Tax +2, 21 Commander Damage, Singleton!
   */
  const COMMANDER_DECKS = ${JSON.stringify(allCommanderDecks, null, 2)};

  function expandDeckList(deck) {
    const list = [];
    (deck.cards || []).forEach(function (entry) {
      for (let i = 0; i < entry.count; i++) list.push(entry.id);
    });
    return list;
  }

  function isColorIdentityAllowed(card, allowedColors) {
    const idCols = card.colorIdentity || [];
    for (let i = 0; i < idCols.length; i++) {
      if (allowedColors.indexOf(idCols[i]) === -1) return false;
    }
    return true;
  }

  function validateDeck(deck) {
    const errors = [];
    const isCmd = deck.mode === 'commander';
    let cmdCard = null;
    let allowedColors = ['W', 'U', 'B', 'R', 'G'];

    if (isCmd) {
      cmdCard = deck.commanderId ? MtgGame.CARDS_BY_ID[deck.commanderId] : null;
      if (!cmdCard || !cmdCard.canBeCommander) {
        errors.push('Modo Commander exige 1 Criatura Lendária como Comandante.');
      } else {
        allowedColors = cmdCard.colorIdentity.length ? cmdCard.colorIdentity.slice() : ['C'];
      }
    }

    let total = isCmd && cmdCard ? 1 : 0;
    (deck.cards || []).forEach(function (entry) {
      const card = MtgGame.CARDS_BY_ID[entry.id];
      if (!card) {
        errors.push('Carta não encontrada: ' + entry.id);
        return;
      }
      total += entry.count;
      const isBasic = BASIC_LAND_IDS.indexOf(card.id) !== -1;

      if (isCmd) {
        if (!isBasic && entry.count > 1) {
          errors.push('Regra Singleton (Commander): máximo 1 cópia de ' + card.name + '.');
        }
        if (card.id === deck.commanderId) {
          errors.push('O Comandante já fica na Zona de Comando, não no grimório.');
        }
        if (cmdCard && !isBasic && !isColorIdentityAllowed(card, allowedColors)) {
          errors.push(card.name + ' está fora da Identidade de Cor do Comandante (' + allowedColors.join('/') + ').');
        }
      } else {
        if (!isBasic && entry.count > 4) {
          errors.push('Máximo de 4 cópias por carta: ' + card.name + '.');
        }
      }
    });

    if (total < 40 || total > 100) {
      errors.push('O deck precisa ter entre 40 e 100 cartas (atual: ' + total + ').');
    }

    return { valid: errors.length === 0, errors: errors, total: total, allowedColors: allowedColors };
  }

  const DECKS_BY_ID = {};
  DECKS.concat(COMMANDER_DECKS).forEach(function (d) { DECKS_BY_ID[d.id] = d; });

  MtgGame.BASIC_LAND_IDS = BASIC_LAND_IDS;
  MtgGame.DECKS = DECKS;
  MtgGame.COMMANDER_DECKS = COMMANDER_DECKS;
  MtgGame.DECKS_BY_ID = DECKS_BY_ID;
  MtgGame.expandDeckList = expandDeckList;
  MtgGame.isColorIdentityAllowed = isColorIdentityAllowed;
  MtgGame.validateDeck = validateDeck;
})(window);
`;

fs.writeFileSync(path.join(base, 'src', 'data', 'decks.js'), outJs, 'utf8');
console.log('SUCCESS! Standard decks:', allStandardDecks.length, '| Commander decks:', allCommanderDecks.length);
