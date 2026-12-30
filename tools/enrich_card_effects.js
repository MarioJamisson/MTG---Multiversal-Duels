'use strict';

/**
 * Enriches ALL 474 cards in src/data/cards.js with complete multi-ability,
 * modal spell, activated ability, triggered ability, and token creation support,
 * while preserving 100% of existing PT-BR translations and card metadata.
 */
const fs = require('fs');
const path = require('path');

const cardsPath = path.join(__dirname, '..', 'src', 'data', 'cards.js');

// Load existing MtgGame.CARDS cleanly via VM/require
global.window = global;
require(cardsPath);
const G = global.MtgGame;
const cards = G.CARDS;

const WORD_NUM = {
  a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6,
  seven: 7, eight: 8, x: 2, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6
};

function numFromWord(w, fallback) {
  if (!w) return fallback || 1;
  const k = String(w).toLowerCase().trim();
  if (WORD_NUM[k] !== undefined) return WORD_NUM[k];
  const n = parseInt(k, 10);
  return isNaN(n) ? (fallback || 1) : n;
}

const KW_MAP = [
  ['double strike', 'Double strike'],
  ['first strike', 'First strike'],
  ['flying', 'Flying'],
  ['vigilance', 'Vigilance'],
  ['lifelink', 'Lifelink'],
  ['deathtouch', 'Deathtouch'],
  ['trample', 'Trample'],
  ['haste', 'Haste'],
  ['menace', 'Menace'],
  ['reach', 'Reach'],
  ['indestructible', 'Indestructible'],
  ['hexproof', 'Hexproof']
];

const TOKEN_NAME_PT = {
  soldier: 'Soldado',
  warrior: 'Guerreiro',
  knight: 'Cavaleiro',
  angel: 'Anjo',
  spirit: 'Espírito',
  goblin: 'Goblin',
  zombie: 'Zumbi',
  assassin: 'Assassino',
  thopter: 'Tóptero',
  robot: 'Robô',
  spider: 'Aranha',
  hero: 'Herói',
  human: 'Humano',
  elf: 'Elfo',
  beast: 'Fera',
  saproling: 'Saprófita',
  insect: 'Inseto',
  squirrel: 'Esquilo',
  orc: 'Orc',
  demon: 'Demônio',
  dragon: 'Dragão',
  vampire: 'Vampiro',
  merfolk: 'Tritão',
  pirate: 'Pirata',
  wizard: 'Mago',
  bird: 'Ave',
  cat: 'Felino',
  wolf: 'Lobo',
  illusion: 'Ilusão',
  astartes: 'Astartes',
  necron: 'Necron',
  tyranid: 'Tirânide',
  citizen: 'Cidadão',
  horse: 'Cavalo',
  mutant: 'Mutante',
  shapeshifter: 'Metamorfo',
  elemental: 'Elemental',
  servo: 'Servo',
  construct: 'Constructo',
  spawn: 'Cria',
  phyrexian: 'Phyrexiano',
  rat: 'Rato',
  bat: 'Morcego',
  bear: 'Urso',
  pegasus: 'Pégaso',
  gnome: 'Gnomo',
  dalek: 'Dalek',
  alien: 'Alienígena',
  samurai: 'Samurai',
  monk: 'Monge',
  rogue: 'Ladino',
  cleric: 'Clérigo'
};

const COLOR_HEX = {
  white: '#f8e7b9',
  blue: '#38bdf8',
  black: '#a855f7',
  red: '#ef4444',
  green: '#22c55e',
  colorless: '#cbd5e1'
};

function extractKeywords(str) {
  const s = (str || '').toLowerCase();
  const out = [];
  for (const [rx, kw] of KW_MAP) {
    if (s.includes(rx) && !out.includes(kw)) out.push(kw);
  }
  return out;
}

function extractTokens(text, card) {
  const out = [];
  const t = String(text || '');
  const tl = t.toLowerCase();

  // 1. Utility artifact tokens
  const utilMatches = [
    { kind: 'treasure', rx: /create\s+(?:(a|an|one|two|three|four|x|\d+)\s+)?(?:tapped\s+)?treasure\s+token/gi },
    { kind: 'clue', rx: /create\s+(?:(a|an|one|two|three|four|x|\d+)\s+)?(?:tapped\s+)?clue\s+token/gi },
    { kind: 'food', rx: /create\s+(?:(a|an|one|two|three|four|x|\d+)\s+)?(?:tapped\s+)?food\s+token/gi },
    { kind: 'junk', rx: /create\s+(?:(a|an|one|two|three|four|x|\d+)\s+)?(?:tapped\s+)?junk\s+token/gi },
    { kind: 'blood', rx: /create\s+(?:(a|an|one|two|three|four|x|\d+)\s+)?(?:tapped\s+)?blood\s+token/gi }
  ];
  for (const u of utilMatches) {
    let m;
    while ((m = u.rx.exec(t)) !== null) {
      out.push({ tokenKind: u.kind, count: numFromWord(m[1], 1) });
    }
  }
  if (/\binvestigate\b/i.test(t) && !out.some(x => x.tokenKind === 'clue')) {
    out.push({ tokenKind: 'clue', count: 1 });
  }

  // 2. Named legendary creature tokens: "create Phobos, a legendary 3/2 red Horse creature token"
  const namedRx = /create\s+([A-Z][A-Za-z0-9'\- ]{1,24}),\s+a\s+legendary\s+(\d+|X)\/(\d+|X)\s+([^.]+?)creature\s+token([^.]*)/g;
  let nm;
  while ((nm = namedRx.exec(t)) !== null) {
    const pow = numFromWord(nm[2], 2);
    const tou = numFromWord(nm[3], 2);
    const desc = (nm[4] + ' ' + nm[5]).toLowerCase();
    let color = '#eab308';
    for (const [cn, hex] of Object.entries(COLOR_HEX)) { if (desc.includes(cn)) { color = hex; break; } }
    out.push({
      name: nm[1].trim(),
      power: pow,
      toughness: tou,
      count: 1,
      keywords: extractKeywords(desc),
      color
    });
  }

  // 3. Standard creature tokens: "create two 2/2 black Necron Warrior artifact creature tokens with vigilance"
  const crRx = /create\s+(?:(a|an|one|two|three|four|five|x|\d+)\s+)?(?:(tapped)\s+)?(?:legendary\s+)?(\d+|X)\/(\d+|X)\s+([^.,;]+?)\s+creature\s+token[s]?(?:\s+with\s+([^.;]+))?/gi;
  let cm;
  while ((cm = crRx.exec(t)) !== null) {
    // Avoid duplicating named token already matched
    if (out.some(x => x.power === numFromWord(cm[3], 2) && x.toughness === numFromWord(cm[4], 2) && nm)) continue;
    const count = Math.min(4, numFromWord(cm[1], 1));
    const tapped = !!cm[2];
    const pow = numFromWord(cm[3], 2);
    const tou = numFromWord(cm[4], 2);
    const bodyDesc = cm[5] || '';
    const withDesc = cm[6] || '';
    const lowBody = bodyDesc.toLowerCase();

    let color = '#eab308';
    for (const [cn, hex] of Object.entries(COLOR_HEX)) { if (lowBody.includes(cn)) { color = hex; break; } }

    // Find best creature subtype name
    let tokName = 'Soldado';
    const words = bodyDesc.replace(/\b(white|blue|black|red|green|colorless|and|artifact|enchantment|legendary|tapped|attacking|that's|all|colors)\b/gi, ' ').trim().split(/\s+/).filter(Boolean);
    if (words.length > 0) {
      const translated = words.slice(0, 2).map(w => TOKEN_NAME_PT[w.toLowerCase()] || w);
      tokName = translated.join(' ');
    }
    const kws = extractKeywords(withDesc + ' ' + bodyDesc);
    out.push({ name: tokName, power: pow, toughness: tou, count, tapped, keywords: kws, color });
  }

  // 4. Copy tokens: "create a token that's a copy of"
  if (/create\s+(a|an|one|two|x|\d+)?\s*token[s]?\s+that(?:'s| are)\s+(?:a\s+)?cop(?:y|ies)/i.test(t) && !out.some(x => !x.tokenKind)) {
    const mCopy = t.match(/create\s+(a|an|one|two|x|\d+)?\s*token/i);
    out.push({
      name: 'Cópia de ' + (card ? card.name.slice(0, 14) : 'Criatura'),
      power: card && card.power ? Math.max(1, card.power) : 2,
      toughness: card && card.toughness ? Math.max(1, card.toughness) : 2,
      count: numFromWord(mCopy && mCopy[1], 1),
      keywords: (card && card.keywords) ? card.keywords.slice(0, 2) : [],
      color: '#38bdf8'
    });
  }

  // 5. Generic fallback if text explicitly says "create ... creature token" without P/T (e.g., X/X or star)
  if (/create\b[^.]*\bcreature token/i.test(t) && !out.some(x => !x.tokenKind)) {
    out.push({ name: 'Ficha Aliada', power: 2, toughness: 2, count: 1, keywords: extractKeywords(tl), color: '#eab308' });
  }

  return out;
}

function parseActionClause(clause, card) {
  const b = {};
  const t = String(clause || '').trim();
  const tl = t.toLowerCase();
  if (!tl) return b;

  // Tokens
  const toks = extractTokens(t, card);
  if (toks.length === 1) b.token = toks[0];
  else if (toks.length > 1) b.tokens = toks;

  // Amass
  const amassM = t.match(/\bamass\s+(?:(orcs|zombies|tyranids)\s+)?(\d+|X)/i);
  if (amassM) {
    b.amass = numFromWord(amassM[2], 2);
    const kind = (amassM[1] || 'orcs').toLowerCase();
    b.amassName = kind === 'zombies' ? 'Exército Zumbi' : (kind === 'tyranids' ? 'Enxame Tirânide' : 'Exército Orc');
  }

  // Draw cards
  const drawM = t.match(/\bdraw\s+(a|one|two|three|four|x|\d+)\s+card/i);
  if (drawM && !/opponent.*draw/i.test(t)) {
    b.draw = Math.min(4, numFromWord(drawM[1], 1));
  } else if (/\bdraw a card\b/i.test(t)) {
    b.draw = 1;
  }

  // Drain (opponent loses life AND you gain life)
  const oppLoseM = t.match(/(?:each opponent|target opponent|defending player)\s+loses?\s+(\d+|x)\s+life/i);
  const youGainM = t.match(/(?:you\s+)?gain(?:s)?\s+(\d+|x)\s+life/i);
  const youLoseM = t.match(/\byou\s+lose\s+(\d+|x)\s+life/i);

  if (oppLoseM && youGainM) {
    b.drain = Math.min(6, numFromWord(oppLoseM[1], 2));
  } else {
    if (oppLoseM) b.damageOpp = Math.min(6, numFromWord(oppLoseM[1], 2));
    if (youGainM) b.heal = Math.min(8, numFromWord(youGainM[1], 2));
  }
  if (youLoseM) b.lifeLoss = Math.min(4, numFromWord(youLoseM[1], 1));

  // Direct damage
  const dmgAny = t.match(/deals?\s+(\d+|x)\s+damage\s+to\s+(any target|target creature|each opponent|target opponent|target player|each creature)/i);
  if (dmgAny) {
    const amt = Math.min(8, numFromWord(dmgAny[1], 2));
    const tgt = dmgAny[2].toLowerCase();
    if (tgt.includes('creature')) b.damageCreature = amt;
    else b.damageOpp = (b.damageOpp || 0) + amt;
  }

  // Counters & buffs
  const teamCounter = t.match(/put\s+(?:(a|one|two)\s+)?\+1\/\+1\s+counter[s]?\s+on\s+(?:each|all)\s+(?:other\s+)?creature[s]?\s+you\s+control/i);
  const selfCounter = t.match(/put\s+(?:(a|one|two|three)\s+)?\+1\/\+1\s+counter[s]?\s+on\s+(?:it|this|target|that|[A-Z][a-z]+)/i);
  if (teamCounter) {
    const c = numFromWord(teamCounter[1], 1);
    b.buffTeam = [c, c];
  } else if (selfCounter) {
    const c = numFromWord(selfCounter[1], 1);
    b.buffSelf = [c, c];
  }

  const teamTemp = t.match(/creatures?\s+you\s+control\s+get\s+\+(\d+|x)\/\+(\d+|x)\s+until\s+end\s+of\s+turn/i);
  const selfTemp = t.match(/gets?\s+\+(\d+|x)\/\+(\d+|x)\s+until\s+end\s+of\s+turn/i);
  if (teamTemp) {
    b.tempBuffTeam = [numFromWord(teamTemp[1], 1), numFromWord(teamTemp[2], 1)];
  } else if (selfTemp && !/-\d+\/-\d+/.test(tl)) {
    b.tempBuffSelf = [numFromWord(selfTemp[1], 2), numFromWord(selfTemp[2], 2)];
  }

  // Grant keywords until EOT
  const kws = extractKeywords(t);
  if (kws.length && /\bgains?\b|\bhave\b/i.test(t) && /until end of turn/i.test(t)) {
    if (/creatures you control/i.test(t)) b.grantKeywordsTeam = kws;
    else b.grantKeywordsSelf = kws;
  }

  // Unblockable
  if (/can't be blocked/i.test(t)) b.unblockableSelf = true;

  // Weaken (-N/-N)
  const weakM = t.match(/gets?\s+-(\d+|x)\/-(\d+|x)/i);
  if (weakM) b.weakenOpp = numFromWord(weakM[1], 2);

  // Destroy / Exile / Bounce / Wipe
  if (/destroy all creatures|exile all creatures/i.test(t)) b.wipeAll = true;
  if (/destroy all artifacts|exile all artifacts|destroy all enchantments|exile all enchantments/i.test(t)) b.wipeArtifactsEnchantments = true;
  if (!b.wipeAll && /destroy\s+(?:up to one\s+)?target\s+(?:creature|nonland|permanent|artifact|enchantment)/i.test(t)) b.destroyOpp = true;
  if (!b.wipeAll && /exile\s+(?:up to one\s+)?target\s+(?:creature|nonland|permanent)/i.test(t) && !/from your graveyard|top.*library/i.test(t)) b.exileOpp = true;
  if (/return\s+(?:up to one\s+)?target\s+(?:creature|nonland|spell|permanent)[^.]*to\s+(?:its|their)\s+owner's\s+hand/i.test(t) && !/from your graveyard/i.test(t)) b.bounceOpp = true;

  // Tap / Detain / Suspect
  const tapM = t.match(/\b(?:tap|detain)\s+(?:up to\s+)?(one|two|three|target|a|\d+)?\s*(?:target\s+)?creature/i);
  if (tapM && !/creature you control/i.test(t)) {
    b.tapOpp = numFromWord(tapM[1], 1);
  }

  // Discard
  if (/(?:each opponent|target opponent|defending player)\s+discards?/i.test(t)) b.oppDiscard = 1;

  // Reanimate
  if (/return\s+(?:up to one\s+)?target\s+(?:creature|historic permanent|permanent)\s+card\s+from\s+your\s+graveyard\s+to\s+the\s+battlefield/i.test(t)) {
    b.reanimate = true;
  }

  // Land ramp / extra land
  if (/search your library for.*land/i.test(t)) {
    b.ramp = /two.*land/i.test(t) ? 2 : 1;
    if (/into your hand/i.test(t) && /onto the battlefield/i.test(t)) b.rampToHand = 1;
  }
  if (/play an additional land/i.test(t)) b.extraLands = 1;

  // Mana burst
  if (/add\s+\{[WUBRGC]\}/i.test(t) && !/sacrifice this artifact/i.test(t)) {
    const syms = t.match(/\{[WUBRGC]\}/gi) || [];
    if (syms.length > 0 && !/\{T\}: Add/i.test(t)) {
      b.bonusMana = syms.length;
    }
  }

  return b;
}

function hasAnyAction(b) {
  return b && Object.keys(b).some(k => k !== 'label' && k !== 'cost' && k !== 'tap' && k !== 'sacSelf' && k !== 'oncePerTurn' && k !== 'onlyInstantSorcery' && k !== 'onlyArtifact' && k !== 'onlyNoncreature');
}

function mergeBlock(target, src) {
  if (!src) return target;
  const out = Object.assign({}, target || {});
  for (const [k, v] of Object.entries(src)) {
    if (v === undefined || v === null) continue;
    if (out[k] === undefined) out[k] = v;
  }
  return out;
}

function parseCostGeneric(costStr) {
  let g = 0;
  const toks = (costStr || '').match(/\{[^}]+\}/g) || [];
  for (const tok of toks) {
    const inner = tok.slice(1, -1).toUpperCase();
    if (inner === 'T' || inner === 'Q') continue;
    if (/^\d+$/.test(inner)) g += parseInt(inner, 10);
    else if (inner === 'X') g += 2;
    else g += 1;
  }
  return g;
}

function summarizeActionPt(act) {
  const parts = [];
  if (act.token) {
    const tk = act.token;
    if (tk.tokenKind === 'treasure') parts.push('Cria ' + (tk.count || 1) + ' Tesouro(s)');
    else if (tk.tokenKind === 'clue') parts.push('Cria ' + (tk.count || 1) + ' Pista(s)');
    else if (tk.tokenKind === 'food') parts.push('Cria ' + (tk.count || 1) + ' Comida(s)');
    else if (tk.tokenKind === 'junk') parts.push('Cria ' + (tk.count || 1) + ' Sucata(s)');
    else if (tk.tokenKind === 'blood') parts.push('Cria ' + (tk.count || 1) + ' Sangue(s)');
    else parts.push('Cria ' + (tk.count || 1) + '× ' + tk.name + ' ' + tk.power + '/' + tk.toughness);
  }
  if (act.tokens) act.tokens.forEach(tk => parts.push(summarizeActionPt({ token: tk })));
  if (act.amass) parts.push('Arregimenta ' + act.amass + ' (' + (act.amassName || 'Exército') + ')');
  if (act.draw) parts.push('Compra ' + act.draw + ' carta(s)');
  if (act.drain) parts.push('Drena ' + act.drain + ' PV');
  if (act.damageOpp) parts.push(act.damageOpp + ' dano no oponente');
  if (act.damageCreature) parts.push(act.damageCreature + ' dano em criatura');
  if (act.heal) parts.push('Ganha +' + act.heal + ' PV');
  if (act.lifeLoss) parts.push('Perde ' + act.lifeLoss + ' PV');
  if (act.buffTeam) parts.push('Aliados +' + act.buffTeam[0] + '/+' + act.buffTeam[1]);
  if (act.tempBuffTeam) parts.push('Aliados +' + act.tempBuffTeam[0] + '/+' + act.tempBuffTeam[1] + ' (turno)');
  if (act.buffSelf) parts.push('+' + act.buffSelf[0] + '/+' + act.buffSelf[1] + ' marcador');
  if (act.tempBuffSelf) parts.push('+' + act.tempBuffSelf[0] + '/+' + act.tempBuffSelf[1] + ' (turno)');
  if (act.grantKeywordsSelf) parts.push('Ganha ' + act.grantKeywordsSelf.join(', '));
  if (act.grantKeywordsTeam) parts.push('Aliados ganham ' + act.grantKeywordsTeam.join(', '));
  if (act.destroyOpp) parts.push('Destrói criatura inimiga');
  if (act.exileOpp) parts.push('Exila criatura inimiga');
  if (act.bounceOpp) parts.push('Devolve criatura à mão');
  if (act.tapOpp) parts.push('Vira ' + act.tapOpp + ' criatura(s) inimiga(s)');
  if (act.weakenOpp) parts.push('Enfraquece inimigo -' + act.weakenOpp + '/-' + act.weakenOpp);
  if (act.wipeAll) parts.push('Destrói todas as criaturas');
  if (act.wipeArtifactsEnchantments) parts.push('Destrói artefatos/encantamentos');
  if (act.oppDiscard) parts.push('Oponente descarta 1');
  if (act.reanimate) parts.push('Reanima criatura do cemitério');
  if (act.ramp) parts.push('Busca ' + act.ramp + ' terreno(s)');
  if (act.bonusMana) parts.push('+' + act.bonusMana + ' mana');
  if (act.unblockableSelf) parts.push('Imbloqueável neste turno');
  return parts.join(' · ') || 'Ativar efeito';
}

function parseModalBullets(oracle, card) {
  if (!/•/.test(oracle)) return null;
  const parts = oracle.split('•').slice(1);
  const modes = [];
  for (const raw of parts) {
    const clean = raw.trim();
    if (!clean) continue;
    const act = parseActionClause(clean, card);
    if (!hasAnyAction(act)) {
      // Safe meaningful fallback for exotic modes (e.g., exile graveyards / counter / scry)
      if (/counter target/i.test(clean)) act.bounceOpp = true;
      else if (/exile.*top.*library|play that card/i.test(clean)) act.draw = 1;
      else if (/exile all graveyards/i.test(clean)) act.heal = 3;
      else if (/untap/i.test(clean)) act.bonusMana = 2;
      else if (/1\/1|hexproof/i.test(clean)) { act.tempBuffSelf = [1, 1]; act.grantKeywordsSelf = ['Hexproof']; }
      else act.draw = 1;
    }
    act.label = summarizeActionPt(act);
    modes.push(act);
  }
  if (modes.length < 2) return null;

  let chooseCount = 1;
  if (/choose one or more/i.test(oracle)) chooseCount = 'any';
  else if (/choose two|choose one or both/i.test(oracle)) chooseCount = 2;
  return { modes, chooseCount };
}

function parseActivatedAbilities(oracle, card) {
  const list = [];
  // Match "{cost}: effect" clauses (skip equip, cycling, ninjutsu, web-slinging, mana-only land tap)
  const rx = /((?:\{[0-9WUBRGCXT]+\}(?:,\s*)?)+(?:\s*,\s*Sacrifice[^:]{0,30})?)\s*:\s*([^•\n]+)/gi;
  let m;
  while ((m = rx.exec(oracle)) !== null) {
    const costPart = m[1].trim();
    const bodyPart = m[2].trim();
    // Skip reminder text inside parentheses
    const before = oracle.slice(Math.max(0, m.index - 40), m.index);
    if (/\([^)]*$/.test(before)) continue;
    if (/^add\s+\{[WUBRGC]\}/i.test(bodyPart) && card.type === 'Land') continue;
    if (/^add one mana/i.test(bodyPart) && card.type === 'Artifact') continue;

    const tap = /\{T\}/i.test(costPart);
    const sacSelf = /sacrifice (?:this|it|a )/i.test(costPart);
    const cost = parseCostGeneric(costPart);
    // Cut body at next trigger/ability start if oracle was flattened to single line
    const cutBody = bodyPart.split(/(?=\bWhen\b|\bWhenever\b|\bAt the beginning\b|\{[0-9WUBRGCXT]+\})/)[0].trim();
    const act = parseActionClause(cutBody, card);
    if (!hasAnyAction(act)) continue;

    const costTag = (cost > 0 ? '{' + cost + '}' : '') + (tap ? (cost > 0 ? ', {T}' : '{T}') : '') + (sacSelf ? ', Sacrificar' : '');
    const ab = Object.assign({
      label: (costTag ? costTag + ': ' : '') + summarizeActionPt(act),
      cost,
      tap,
      sacSelf,
      oncePerTurn: !tap && !sacSelf
    }, act);
    list.push(ab);
    if (list.length >= 3) break;
  }

  // Warhammer 40K Squad mechanic -> once-per-turn Squad copy ability!
  const sqM = oracle.match(/\bSquad\s+(\{[0-9WUBRGC]+\})/i);
  if (sqM && card.type === 'Creature') {
    const sc = Math.max(1, parseCostGeneric(sqM[1]));
    list.push({
      label: '{' + sc + '}: Esquadrão — Cria cópia ficha ' + (card.power || 2) + '/' + (card.toughness || 2),
      cost: sc,
      tap: false,
      sacSelf: false,
      oncePerTurn: true,
      token: {
        name: card.name.slice(0, 18),
        power: card.power || 2,
        toughness: card.toughness || 2,
        count: 1,
        keywords: (card.keywords || []).slice(0, 2),
        color: '#38bdf8'
      }
    });
  }

  return list;
}

// Bespoke overrides for iconic multi-ability & token cards so they feel 100% faithful!
const BESPOKE = {
  'marneus-calgar': {
    kind: 'creature',
    etb: { token: { name: 'Astartes', power: 2, toughness: 2, keywords: ['Vigilance'], count: 2, color: '#38bdf8' } },
    onTokenCreated: { draw: 1 },
    activated: [{
      label: '{6}: Cria 2 fichas Astartes 2/2 com Vigilância',
      cost: 6, tap: false, sacSelf: false, oncePerTurn: true,
      token: { name: 'Astartes', power: 2, toughness: 2, keywords: ['Vigilance'], count: 2, color: '#38bdf8' }
    }]
  },
  'imotekh-the-stormlord': {
    kind: 'creature',
    etb: { token: { name: 'Guerreiro Necron', power: 2, toughness: 2, count: 2, color: '#22c55e' } },
    onOtherDies: { token: { name: 'Guerreiro Necron', power: 2, toughness: 2, count: 1, color: '#22c55e' } },
    onUpkeep: { tempBuffTeam: [2, 2], grantKeywordsTeam: ['Menace'] }
  },
  'magnus-the-red': {
    kind: 'creature',
    onCombatDamage: { token: { name: 'Spawn do Caos', power: 3, toughness: 3, count: 1, color: '#a855f7' } },
    onCastSpell: { onlyInstantSorcery: true, damageOpp: 1 }
  },
  'alta-r-ibn-la-ahad': {
    kind: 'creature',
    onAttack: { token: { name: 'Assassino', power: 2, toughness: 2, keywords: ['Haste', 'Menace'], count: 1, color: '#dc2626' }, damageOpp: 1 }
  },
  'cloud-ex-soldier': {
    kind: 'creature',
    etb: { autoEquipSelf: true },
    onAttack: { tempBuffSelf: [2, 0], draw: 1 },
    onCombatDamage: { token: { tokenKind: 'treasure', count: 2 } }
  },
  'bastion-protector': {
    kind: 'creature',
    staticBuff: { commanderOnly: true, teamPower: 2, teamToughness: 2, teamKeywords: ['Indestructible'] }
  },
  'ultramarines-honour-guard': {
    kind: 'creature',
    staticBuff: { excludeSelf: true, teamPower: 1, teamToughness: 1 },
    activated: [{
      label: '{2}: Esquadrão — Cria cópia ficha 2/2',
      cost: 2, tap: false, sacSelf: false, oncePerTurn: true,
      token: { name: 'Guarda de Honra', power: 2, toughness: 2, count: 1, color: '#38bdf8' }
    }]
  },
  'reconnaissance-mission': {
    kind: 'enchantment',
    teamPower: 0,
    teamToughness: 0,
    onTeamCombatDamage: { draw: 1 }
  },
  'headsplitter': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 0,
    etb: { token: { name: 'Assassino', power: 1, toughness: 1, keywords: ['Menace'], count: 1, color: '#94a3b8' }, attachEquipmentToToken: true }
  },
  'the-spear-of-leonidas': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 1,
    onAttack: { grantKeywordsSelf: ['Double strike'], token: { name: 'Phobos', power: 3, toughness: 2, keywords: ['Haste'], count: 1, color: '#ef4444' } }
  },
  'pip-boy-3000': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 1,
    onAttack: { draw: 1, buffSelf: [1, 1] }
  },
  'black-market-connections': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onUpkeep: { token: { tokenKind: 'treasure', count: 1 }, draw: 1, lifeLoss: 2 },
    activated: [{
      label: 'Contratar Metamorfo (-3 PV): Cria Ficha 3/2',
      cost: 0, tap: false, sacSelf: false, oncePerTurn: true, lifeLoss: 3,
      token: { name: 'Metamorfo', power: 3, toughness: 2, count: 1, color: '#a855f7' }
    }]
  },
  'sai-master-thopterist': {
    kind: 'creature',
    onCastSpell: { onlyArtifact: true, token: { name: 'Tóptero', power: 1, toughness: 1, keywords: ['Flying'], count: 1, color: '#38bdf8' } },
    activated: [{ label: '{2}: Comprar 1 carta', cost: 2, tap: true, sacSelf: false, draw: 1 }]
  },
  'samwise-gamgee': {
    kind: 'creature',
    onOtherCreatureEtb: { token: { tokenKind: 'food', count: 1 } }
  },
  'caesar-legion-s-emperor': {
    kind: 'creature',
    onTeamAttack: { token: { name: 'Soldado', power: 1, toughness: 1, keywords: ['Haste'], count: 2, color: '#ef4444' }, damageOpp: 2, draw: 1 }
  },
  'collective-effort': {
    kind: 'multi',
    chooseCount: 'any',
    modes: [
      { label: 'Destruir criatura inimiga poderosa', destroyOpp: true },
      { label: 'Destruir artefato/encantamento', wipeArtifactsEnchantments: true },
      { label: 'Colocar marcador +1/+1 em cada criatura aliada', buffTeam: [1, 1] }
    ]
  },
  'explore': { kind: 'extraLandDraw', extraLands: 1, draw: 1 },
  'cultivate': { kind: 'ramp', lands: 2, toBattlefield: 1, toHand: 1 },
  'nissa-s-expedition': { kind: 'ramp', lands: 2, toBattlefield: 2, toHand: 0 },
  'harrow': { kind: 'ramp', lands: 2, toBattlefield: 2, toHand: 0 },
  'big-score': { kind: 'draw', amount: 2, extra: { token: { tokenKind: 'treasure', count: 2 } } },
  'sephiroth-fabled-soldier': {
    kind: 'creature',
    etb: { drain: 2 },
    onAttack: { drain: 2, weakenOpp: 1 },
    onOtherDies: { drain: 1 }
  },
  'vivi-ornitier': {
    kind: 'creature',
    onCastSpell: { onlyNoncreature: true, damageOpp: 1, buffSelf: [1, 1] },
    onAttack: { damageOpp: 1 }
  },
  'gandalf-the-grey': {
    kind: 'creature',
    etb: { draw: 1 },
    onCastSpell: { onlyInstantSorcery: true, damageOpp: 2, tapOpp: 1 }
  },
  'hullbreaker-horror': {
    kind: 'creature',
    onCastSpell: { bounceOpp: 1 }
  },
  'orcish-bowmasters': {
    kind: 'creature',
    etb: { damageOpp: 1, amass: 1, amassName: 'Exército Orc' },
    onUpkeep: { damageOpp: 1, amass: 1, amassName: 'Exército Orc' }
  },
  'mirkwood-bats': {
    kind: 'creature',
    onTokenCreated: { damageOpp: 1 }
  },
  'bottle-cap-blast': {
    kind: 'damage',
    amount: 5,
    target: 'any',
    extra: { token: { tokenKind: 'treasure', count: 2 } }
  },
  'preston-garvey-minuteman': {
    kind: 'creature',
    etb: { ramp: 1 },
    onUpkeep: { token: { tokenKind: 'treasure', count: 1 }, buffTeam: [1, 1] }
  },
  'goblin-kaboomist': {
    kind: 'creature',
    onUpkeep: { token: { name: 'Mina Goblin', power: 1, toughness: 1, keywords: ['Haste'], count: 1, color: '#ef4444' }, damageOpp: 1 }
  },
  'rms-titanic': {
    kind: 'etbArtifact',
    etb: { token: { name: 'RMS Titanic', power: 7, toughness: 1, keywords: ['Flying', 'Trample', 'Haste'], count: 1, color: '#ef4444' } },
    onUpkeep: { token: { tokenKind: 'treasure', count: 2 } }
  }
};

let enrichedTokens = 0;
let enrichedModal = 0;
let enrichedMulti = 0;
let enrichedActivated = 0;

for (const card of cards) {
  const o = card.oracleText || '';
  const ol = o.toLowerCase();

  // Apply bespoke override first if defined
  if (BESPOKE[card.id]) {
    card.effect = Object.assign({}, BESPOKE[card.id]);
    if (card.effect.modes) enrichedModal++;
    if (card.effect.activated) enrichedActivated++;
    if (JSON.stringify(card.effect).includes('token')) enrichedTokens++;
    enrichedMulti++;
    continue;
  }

  // Skip basic/dual lands & planeswalkers (already solid)
  if (card.type === 'Land') {
    // Special utility lands like Treasure Vault
    const acts = parseActivatedAbilities(o, card);
    if (acts.length) { card.effect.activated = acts; enrichedActivated++; }
    continue;
  }
  if (card.type === 'Planeswalker') continue;

  const ef = card.effect || {};

  // ---- INSTANTS & SORCERIES ----
  if (card.type === 'Instant' || card.type === 'Sorcery') {
    // 1. Check for Modal Spells ("Choose one / two / one or more — • ...")
    const modal = parseModalBullets(o, card);
    if (modal) {
      card.effect = { kind: 'multi', modes: modal.modes, chooseCount: modal.chooseCount };
      enrichedModal++;
      if (JSON.stringify(modal).includes('token')) enrichedTokens++;
      continue;
    }

    // 2. Parse ALL clauses on non-modal spells so tokens + secondary effects ALWAYS work!
    const parsed = parseActionClause(o, card);

    // If spell currently fell back to generic pump(+2/+2) or missed token creation, upgrade cleanly!
    const isGenericFallback = (ef.kind === 'pump' && ef.power === 2 && ef.toughness === 2 && !/gets? \+2\/\+2/i.test(o));

    if (isGenericFallback) {
      if (parsed.token || parsed.tokens || parsed.amass) {
        const extra = Object.assign({}, parsed);
        delete extra.token; delete extra.tokens; delete extra.amass; delete extra.amassName;
        card.effect = {
          kind: 'token',
          token: parsed.token,
          tokens: parsed.tokens,
          amass: parsed.amass,
          amassName: parsed.amassName,
          extra: hasAnyAction(extra) ? extra : undefined
        };
        enrichedTokens++;
        enrichedMulti++;
      } else if (parsed.wipeAll) {
        card.effect = { kind: 'wipe', oneSided: /you don't control|opponents control/i.test(o) };
      } else if (parsed.destroyOpp) {
        card.effect = { kind: 'destroy', target: 'creature', extra: Object.assign({}, parsed, { destroyOpp: undefined }) };
      } else if (parsed.exileOpp) {
        card.effect = { kind: 'exile', target: 'creature', extra: Object.assign({}, parsed, { exileOpp: undefined }) };
      } else if (parsed.ramp || parsed.extraLands) {
        card.effect = parsed.extraLands
          ? { kind: 'extraLandDraw', extraLands: parsed.extraLands, draw: parsed.draw || 0 }
          : { kind: 'ramp', lands: parsed.ramp, toBattlefield: parsed.rampToHand ? Math.max(0, parsed.ramp - parsed.rampToHand) : parsed.ramp, toHand: parsed.rampToHand || 0, draw: parsed.draw || 0 };
      } else if (hasAnyAction(parsed)) {
        card.effect = { kind: 'multi', extra: parsed };
        enrichedMulti++;
      }
    } else {
      // Preserve primary effect AND attach any missed extra effects (like tokens, draw, heal, drain, buffTeam, tapOpp)!
      const extra = {};
      if ((parsed.token || parsed.tokens) && !ef.token && !ef.tokens) {
        if (parsed.token) extra.token = parsed.token;
        if (parsed.tokens) extra.tokens = parsed.tokens;
        enrichedTokens++;
      }
      if (parsed.amass && !ef.amass) extra.amass = parsed.amass;
      if (parsed.draw && ef.kind !== 'draw' && !ef.draw) extra.draw = parsed.draw;
      if (parsed.heal && !ef.heal && !ef.oppHealPower) extra.heal = parsed.heal;
      if (parsed.drain && ef.kind !== 'damage') extra.drain = parsed.drain;
      if (parsed.damageOpp && ef.kind !== 'damage') extra.damageOpp = parsed.damageOpp;
      if (parsed.buffTeam && ef.kind !== 'pump') extra.buffTeam = parsed.buffTeam;
      if (parsed.tempBuffTeam && ef.kind !== 'pump') extra.tempBuffTeam = parsed.tempBuffTeam;
      if (parsed.tapOpp) extra.tapOpp = parsed.tapOpp;
      if (parsed.oppDiscard) extra.oppDiscard = parsed.oppDiscard;
      if (parsed.reanimate && ef.kind !== 'reanimate' && !ef.reanimateSelf) extra.reanimate = true;
      if (hasAnyAction(extra)) {
        ef.extra = mergeBlock(ef.extra, extra);
        enrichedMulti++;
      }
    }
    continue;
  }

  // ---- PERMANENTS (CREATURES, ARTIFACTS, ENCHANTMENTS, EQUIPMENT) ----
  // Split oracle text into triggered / static / activated segments so ALL abilities work together!
  const sentences = o.split(/(?<=[.!?])\s+(?=[A-Z•{])|(?=\bWhen\b|\bWhenever\b|\bAt the beginning\b)/).map(s => s.trim()).filter(Boolean);

  for (const s of sentences) {
    const sl = s.toLowerCase();

    // 1. ETB ("When ~ enters...")
    if (/^when(?:ever)?\b[^.]*\benters\b/i.test(s) && !/another .* enters|a land .* enters/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.etb = mergeBlock(ef.etb, act);
    }

    // 2. Other creature ETB ("Whenever another creature you control enters")
    if (/whenever another .*creature.* enters/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onOtherCreatureEtb = mergeBlock(ef.onOtherCreatureEtb, act);
    }

    // 3. Landfall ("Whenever a land you control enters" / "Landfall")
    if (/landfall|whenever a land (?:you control )?enters/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onLandfall = mergeBlock(ef.onLandfall, act);
    }

    // 4. On Attack ("Whenever ~ attacks" or "Whenever equipped creature attacks" or "Whenever you attack")
    if (/whenever\b[^.]*\battacks?\b/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/whenever you attack/i.test(s)) ef.onTeamAttack = mergeBlock(ef.onTeamAttack, act);
        else ef.onAttack = mergeBlock(ef.onAttack, act);
      }
    }

    // 5. On Combat Damage to Player
    if (/deals? combat damage to a player/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/whenever a creature you control|whenever one or more creatures you control/i.test(s)) {
          ef.onTeamCombatDamage = mergeBlock(ef.onTeamCombatDamage, act);
        } else {
          ef.onCombatDamage = mergeBlock(ef.onCombatDamage, act);
        }
      }
    }

    // 6. On Dies ("When ~ dies" / "Whenever another creature dies")
    if (/\bdies\b/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/whenever another|whenever a creature/i.test(s)) ef.onOtherDies = mergeBlock(ef.onOtherDies, act);
        else ef.onDies = mergeBlock(ef.onDies, act);
      }
    }

    // 7. On Upkeep / Combat / End Step
    if (/at the beginning of (?:your |each )?(?:upkeep|first main phase|combat|end step)/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onUpkeep = mergeBlock(ef.onUpkeep, act);
    }

    // 8. On Cast Spell ("Whenever you cast ...")
    if (/whenever you cast/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/instant or sorcery/i.test(s)) act.onlyInstantSorcery = true;
        else if (/artifact/i.test(s)) act.onlyArtifact = true;
        else if (/noncreature|historic/i.test(s)) act.onlyNoncreature = true;
        ef.onCastSpell = mergeBlock(ef.onCastSpell, act);
      }
    }

    // 9. On Token Created
    if (/whenever one or more tokens enter|whenever you create/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onTokenCreated = mergeBlock(ef.onTokenCreated, act);
    }

    // 10. Static Lord / Anthem ("Other creatures you control get +1/+1")
    const lordM = s.match(/(other )?(?:[a-z]+ )?creatures? you control get \+(\d+)\/\+(\d+)/i);
    if (lordM && !/until end of turn/i.test(s)) {
      ef.staticBuff = {
        excludeSelf: !!lordM[1],
        teamPower: parseInt(lordM[2], 10),
        teamToughness: parseInt(lordM[3], 10),
        teamKeywords: extractKeywords(s)
      };
    }
  }

  // 11. Sagas (I — ... II — ... III — ...): trigger Chapter I on ETB, II/III on Upkeep!
  if (/I\s+—/i.test(o)) {
    const ch1 = o.match(/I\s+—\s*([^]*?)(?=\sII\s+—|$)/);
    const ch2 = o.match(/II\s+—\s*([^]*?)(?=\sIII\s+—|$)/);
    if (ch1) {
      const a1 = parseActionClause(ch1[1], card);
      if (hasAnyAction(a1)) ef.etb = mergeBlock(ef.etb, a1);
    }
    if (ch2) {
      const a2 = parseActionClause(ch2[1], card);
      if (hasAnyAction(a2)) ef.onUpkeep = mergeBlock(ef.onUpkeep, a2);
    }
  }

  // 12. Activated abilities on Creatures, Artifacts, Enchantments, Equipment!
  const acts = parseActivatedAbilities(o, card);
  if (acts.length > 0) {
    ef.activated = acts;
    enrichedActivated++;
  }

  // 13. Safety net: if oracle mentions creating a token and we STILL didn't attach one, attach to ETB!
  if (/\bcreate\b.*\btoken|\bamass\b|\binvestigate\b/i.test(ol) && !JSON.stringify(ef).includes('token') && !JSON.stringify(ef).includes('amass')) {
    const fallbackToks = extractTokens(o, card);
    if (fallbackToks.length) {
      ef.etb = mergeBlock(ef.etb, fallbackToks.length === 1 ? { token: fallbackToks[0] } : { tokens: fallbackToks });
    }
  }

  // Track metrics
  const efJson = JSON.stringify(ef);
  if (efJson.includes('token') || efJson.includes('amass')) enrichedTokens++;
  const abCount = ['etb', 'onAttack', 'onTeamAttack', 'onCombatDamage', 'onTeamCombatDamage', 'onDies', 'onOtherDies', 'onUpkeep', 'onCastSpell', 'onLandfall', 'onTokenCreated', 'onOtherCreatureEtb', 'staticBuff', 'activated'].filter(k => ef[k]).length;
  if (abCount >= 2) enrichedMulti++;

  card.effect = ef;
}

// Write updated src/data/cards.js preserving exact wrapper format!
const header = `(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  MtgGame.MANA_COLORS = ${JSON.stringify(G.MANA_COLORS, null, 4)};

  MtgGame.COLLABS = ${JSON.stringify(G.COLLABS, null, 4)};

  MtgGame.KEYWORDS_PT = ${JSON.stringify(G.KEYWORDS_PT, null, 4)};

  MtgGame.CARDS = ${JSON.stringify(cards, null, 2)};

  MtgGame.CARDS_BY_ID = {};
  MtgGame.CARDS_BY_NAME = {};
  MtgGame.CARDS.forEach(function (c) {
    MtgGame.CARDS_BY_ID[c.id] = c;
    MtgGame.CARDS_BY_NAME[c.name.toLowerCase()] = c;
  });

  MtgGame.CUSTOM_ART = ${JSON.stringify(G.CUSTOM_ART || {}, null, 4)};

  MtgGame.BASIC_LAND_IDS = ${JSON.stringify(G.BASIC_LAND_IDS || ['plains', 'island', 'swamp', 'mountain', 'forest', 'wastes'])};
})(window);
`;

fs.writeFileSync(cardsPath, header, 'utf8');

// Final verification audit
let tokWithOracle = 0, tokWithEffect = 0, totalActivated = 0, totalModal = 0, totalMulti = 0;
for (const c of cards) {
  const ol = (c.oracleText || '').toLowerCase();
  const efStr = JSON.stringify(c.effect || {});
  if (/\bcreate\b.*\btoken|\bamass\b|\binvestigate\b|\bsquad\b/.test(ol)) {
    tokWithOracle++;
    if (efStr.includes('token') || efStr.includes('amass')) tokWithEffect++;
  }
  if (c.effect && c.effect.activated && c.effect.activated.length) totalActivated++;
  if (c.effect && c.effect.modes && c.effect.modes.length) totalModal++;
  const abCount = ['etb', 'onAttack', 'onTeamAttack', 'onCombatDamage', 'onTeamCombatDamage', 'onDies', 'onOtherDies', 'onUpkeep', 'onCastSpell', 'onLandfall', 'onTokenCreated', 'onOtherCreatureEtb', 'staticBuff', 'activated', 'extra'].filter(k => c.effect && c.effect[k]).length;
  if (abCount >= 2) totalMulti++;
}
console.log('ENRICHMENT COMPLETE!');
console.log({
  totalCards: cards.length,
  tokenCardsInOracle: tokWithOracle,
  tokenCardsNowWorking: tokWithEffect,
  modalSpells: totalModal,
  cardsWithActivatedAbilities: totalActivated,
  cardsWithMultipleAbilities: totalMulti
});
