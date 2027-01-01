'use strict';

/**
 * Enriches ALL 474 cards in src/data/cards.js with complete multi-ability,
 * triggered ability (onDrawCard, onLifeGain, onCombatStart, onEndStep, onMill, onDiscard, onRingTempts),
 * Aura (allyAura / curseAura), Equipment, Tutor, Proliferate, Modal Spell, Activated Ability, and Token support.
 */
const fs = require('fs');
const path = require('path');

const cardsPath = path.join(__dirname, '..', 'src', 'data', 'cards.js');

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
  ['hexproof', 'Hexproof'],
  ['ward', 'Ward']
];

const TOKEN_NAME_PT = {
  soldier: 'Soldado', warrior: 'Guerreiro', knight: 'Cavaleiro', angel: 'Anjo',
  spirit: 'Espírito', goblin: 'Goblin', zombie: 'Zumbi', assassin: 'Assassino',
  thopter: 'Tóptero', robot: 'Robô', spider: 'Aranha', hero: 'Herói',
  human: 'Humano', elf: 'Elfo', beast: 'Fera', saproling: 'Saprófita',
  insect: 'Inseto', squirrel: 'Esquilo', orc: 'Orc', demon: 'Demônio',
  dragon: 'Dragão', vampire: 'Vampiro', merfolk: 'Tritão', pirate: 'Pirata',
  wizard: 'Mago', bird: 'Ave', cat: 'Felino', wolf: 'Lobo',
  illusion: 'Ilusão', astartes: 'Astartes', necron: 'Necron', tyranid: 'Tirânide',
  citizen: 'Cidadão', horse: 'Cavalo', mutant: 'Mutante', shapeshifter: 'Metamorfo',
  elemental: 'Elemental', servo: 'Servo', construct: 'Constructo', spawn: 'Cria',
  phyrexian: 'Phyrexiano', rat: 'Rato', bat: 'Morcego', bear: 'Urso',
  pegasus: 'Pégaso', gnome: 'Gnomo', dalek: 'Dalek', alien: 'Alienígena',
  samurai: 'Samurai', monk: 'Monge', rogue: 'Ladino', cleric: 'Clérigo', squid: 'Lula'
};

const COLOR_HEX = {
  white: '#f8e7b9', blue: '#38bdf8', black: '#a855f7',
  red: '#ef4444', green: '#22c55e', colorless: '#cbd5e1'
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

  const namedRx = /create\s+([A-Z][A-Za-z0-9'\- ]{1,24}),\s+a\s+legendary\s+(\d+|X)\/(\d+|X)\s+([^.]+?)creature\s+token([^.]*)/g;
  let nm;
  while ((nm = namedRx.exec(t)) !== null) {
    const pow = numFromWord(nm[2], 2);
    const tou = numFromWord(nm[3], 2);
    const desc = (nm[4] + ' ' + nm[5]).toLowerCase();
    let color = '#eab308';
    for (const [cn, hex] of Object.entries(COLOR_HEX)) { if (desc.includes(cn)) { color = hex; break; } }
    out.push({ name: nm[1].trim(), power: pow, toughness: tou, count: 1, keywords: extractKeywords(desc), color });
  }

  const crRx = /create\s+(?:(a|an|one|two|three|four|five|x|\d+)\s+)?(?:(tapped)\s+)?(?:legendary\s+)?(\d+|X)\/(\d+|X)\s+([^.,;]+?)\s+creature\s+token[s]?(?:\s+with\s+([^.;]+))?/gi;
  let cm;
  while ((cm = crRx.exec(t)) !== null) {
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

    let tokName = 'Soldado';
    const words = bodyDesc.replace(/\b(white|blue|black|red|green|colorless|and|artifact|enchantment|legendary|tapped|attacking|that's|all|colors)\b/gi, ' ').trim().split(/\s+/).filter(Boolean);
    if (words.length > 0) {
      const translated = words.slice(0, 2).map(w => TOKEN_NAME_PT[w.toLowerCase()] || w);
      tokName = translated.join(' ');
    }
    const kws = extractKeywords(withDesc + ' ' + bodyDesc);
    out.push({ name: tokName, power: pow, toughness: tou, count, tapped, keywords: kws, color });
  }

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

  const toks = extractTokens(t, card);
  if (toks.length === 1) b.token = toks[0];
  else if (toks.length > 1) b.tokens = toks;

  const amassM = t.match(/\bamass\s+(?:(orcs|zombies|tyranids)\s+)?(\d+|X)/i);
  if (amassM) {
    b.amass = numFromWord(amassM[2], 2);
    const kind = (amassM[1] || 'orcs').toLowerCase();
    b.amassName = kind === 'zombies' ? 'Exército Zumbi' : (kind === 'tyranids' ? 'Enxame Tirânide' : 'Exército Orc');
  }

  if (/\bproliferate\s+twice\b/i.test(t)) b.proliferate = 2;
  else if (/\bproliferate\b/i.test(t)) b.proliferate = 1;

  if (/\bconnive[s]?\b/i.test(t)) b.connive = true;
  if (/the ring tempts you/i.test(t)) b.ringTempts = true;

  const millM = t.match(/\bmill[s]?\s+(a|one|two|three|four|five|\d+)\s+card/i);
  if (millM) {
    const mn = numFromWord(millM[1], 2);
    if (/each player/i.test(t)) b.millBoth = mn;
    else if (/opponent|target player/i.test(t)) b.millOpp = mn;
    else b.millSelf = mn;
  }

  const drawM = t.match(/\bdraw\s+(a|one|two|three|four|x|\d+)\s+card/i);
  if (drawM && !/opponent.*draw/i.test(t)) {
    b.draw = Math.min(4, numFromWord(drawM[1], 1));
  } else if (/\bdraw a card\b/i.test(t) && !/whenever you draw a card/i.test(t)) {
    b.draw = 1;
  }

  const oppLoseM = t.match(/(?:each opponent|target opponent|defending player)\s+loses?\s+(\d+|x)\s+life/i);
  const youGainM = t.match(/(?:you\s+)?gain(?:s)?\s+(\d+|x)\s+life/i);
  const youLoseM = t.match(/\byou\s+lose\s+(\d+|x)\s+life/i);

  if (oppLoseM && youGainM) {
    b.drain = Math.min(6, numFromWord(oppLoseM[1], 2));
  } else {
    if (oppLoseM) b.damageOpp = Math.min(6, numFromWord(oppLoseM[1], 2));
    if (youGainM && !/whenever you gain life/i.test(t)) b.heal = Math.min(8, numFromWord(youGainM[1], 2));
  }
  if (youLoseM) b.lifeLoss = Math.min(4, numFromWord(youLoseM[1], 1));

  const dmgAny = t.match(/deals?\s+(\d+|x)\s+damage\s+to\s+(any target|target creature|each opponent|target opponent|target player|each creature)/i);
  if (dmgAny) {
    const amt = Math.min(8, numFromWord(dmgAny[1], 2));
    const tgt = dmgAny[2].toLowerCase();
    if (tgt.includes('creature')) b.damageCreature = amt;
    else b.damageOpp = (b.damageOpp || 0) + amt;
  }

  const teamCounter = t.match(/put\s+(?:(a|one|two)\s+)?\+1\/\+1\s+counter[s]?\s+on\s+(?:each|all)\s+(?:other\s+)?creature[s]?\s+you\s+control/i);
  const targetCounter = t.match(/put\s+(?:(a|one|two|three)\s+)?\+1\/\+1\s+counter[s]?\s+on\s+(?:another\s+)?target\s+creature/i);
  const selfCounter = t.match(/put\s+(?:(a|one|two|three)\s+)?\+1\/\+1\s+counter[s]?\s+on\s+(?:it|this|[A-Z][a-z]+)/i);
  if (teamCounter) {
    const c = numFromWord(teamCounter[1], 1);
    b.buffTeam = [c, c];
  } else if (targetCounter) {
    const c = numFromWord(targetCounter[1], 1);
    b.buffAlly = [c, c];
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

  const kws = extractKeywords(t);
  if (kws.length && /\bgains?\b|\bhave\b/i.test(t) && /until end of turn/i.test(t)) {
    if (/creatures you control/i.test(t)) b.grantKeywordsTeam = kws;
    else b.grantKeywordsSelf = kws;
  }

  if (/can't be blocked/i.test(t)) b.unblockableSelf = true;

  const weakM = t.match(/gets?\s+-(\d+|x)\/-(\d+|x)/i);
  if (weakM) b.weakenOpp = numFromWord(weakM[1], 2);

  if (/destroy all creatures|exile all creatures/i.test(t)) b.wipeAll = true;
  if (/destroy all artifacts|exile all artifacts|destroy all enchantments|exile all enchantments/i.test(t)) b.wipeArtifactsEnchantments = true;
  if (!b.wipeAll && /destroy\s+(?:up to one\s+)?target\s+(?:creature|nonland|permanent|artifact|enchantment)/i.test(t)) b.destroyOpp = true;
  if (!b.wipeAll && /exile\s+(?:up to one\s+)?target\s+(?:creature|nonland|permanent|artifact)/i.test(t) && !/from your graveyard|top.*library|creature you control/i.test(t)) b.exileOpp = true;
  if (/return\s+(?:up to one\s+)?target\s+(?:creature|nonland|spell|permanent)[^.]*to\s+(?:its|their)\s+owner's\s+hand/i.test(t) && !/from your graveyard/i.test(t)) b.bounceOpp = true;

  const tapM = t.match(/\b(?:tap|detain)\s+(?:up to\s+)?(one|two|three|target|a|\d+)?\s*(?:target\s+)?creature/i);
  if (tapM && !/creature you control/i.test(t)) {
    b.tapOpp = numFromWord(tapM[1], 1);
  }

  if (/(?:each opponent|target opponent|defending player)\s+discards?/i.test(t)) b.oppDiscard = 1;

  if (/return\s+(?:up to one\s+)?target\s+(?:creature|historic permanent|permanent)\s+card[^.]*from\s+your\s+graveyard\s+to\s+the\s+battlefield/i.test(t)) {
    b.reanimate = true;
  }

  if (/search your library for.*land/i.test(t)) {
    b.ramp = /two.*land/i.test(t) ? 2 : 1;
    if (/into your hand/i.test(t) && /onto the battlefield/i.test(t)) b.rampToHand = 1;
  }
  if (/play an additional land/i.test(t)) b.extraLands = 1;

  if (/add\s+\{[WUBRGC]\}/i.test(t) && !/sacrifice this artifact/i.test(t)) {
    const syms = t.match(/\{[WUBRGC]\}/gi) || [];
    if (syms.length > 0 && !/\{T\}: Add/i.test(t)) {
      b.bonusMana = syms.length;
    }
  }

  return b;
}

function hasAnyAction(b) {
  return b && Object.keys(b).some(k => !['label', 'cost', 'tap', 'sacSelf', 'oncePerTurn', 'onlyInstantSorcery', 'onlyArtifact', 'onlyHistoric', 'onlyNoncreature'].includes(k));
}

function mergeBlock(target, src) {
  if (!src) return target;
  const out = Object.assign({}, target || {});
  for (const [k, v] of Object.entries(src)) {
    if (v === undefined || v === null) continue;
    if (out[k] === undefined || (k === 'draw' && v > out[k])) out[k] = v;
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
  if (act.proliferate) parts.push('Prolifera' + (act.proliferate > 1 ? ' ' + act.proliferate + '×' : ''));
  if (act.connive) parts.push('Conluio (+1 compra, descarta 1, +1/+1)');
  if (act.ringTempts) parts.push('O Anel tenta você');
  if (act.draw) parts.push('Compra ' + act.draw + ' carta(s)');
  if (act.drain) parts.push('Drena ' + act.drain + ' PV');
  if (act.damageOpp) parts.push(act.damageOpp + ' dano no oponente');
  if (act.damageCreature) parts.push(act.damageCreature + ' dano em criatura');
  if (act.heal) parts.push('Ganha +' + act.heal + ' PV');
  if (act.lifeLoss) parts.push('Perde ' + act.lifeLoss + ' PV');
  if (act.buffTeam) parts.push('Aliados +' + act.buffTeam[0] + '/+' + act.buffTeam[1]);
  if (act.tempBuffTeam) parts.push('Aliados +' + act.tempBuffTeam[0] + '/+' + act.tempBuffTeam[1] + ' (turno)');
  if (act.buffAlly) parts.push('+' + act.buffAlly[0] + '/+' + act.buffAlly[1] + ' em criatura aliada');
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
      if (/counter target/i.test(clean)) act.bounceOpp = true;
      else if (/exile.*top.*library|play that card/i.test(clean)) act.draw = 1;
      else if (/exile all graveyards/i.test(clean)) act.exileGraveyards = true;
      else if (/untap/i.test(clean)) act.untapTeam = true;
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
  const rx = /((?:\{[0-9WUBRGCXT]+\}(?:,\s*)?)+(?:\s*,\s*Sacrifice[^:]{0,30})?)\s*:\s*([^•\n]+)/gi;
  let m;
  while ((m = rx.exec(oracle)) !== null) {
    const costPart = m[1].trim();
    const bodyPart = m[2].trim();
    const before = oracle.slice(Math.max(0, m.index - 40), m.index);
    if (/\([^)]*$/.test(before)) continue;
    if (/^add\s+\{[WUBRGC]\}/i.test(bodyPart) && card.type === 'Land') continue;
    if (/^add one mana/i.test(bodyPart) && card.type === 'Artifact') continue;

    const tap = /\{T\}/i.test(costPart);
    const sacSelf = /sacrifice (?:this|it|a )/i.test(costPart);
    const cost = parseCostGeneric(costPart);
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

// ============================================================================
// COMPREHENSIVE BESPOKE CARD MECHANICS FOR ALL COLLAB & COMMANDER DECKS
// ============================================================================
const BESPOKE = {
  // --- DRAW-TRIGGER & CARD ADVANTAGE CARDS ---
  'lyla-holographic-assistant': {
    kind: 'creature',
    onDrawCard: { buffAlly: [1, 1] }
  },
  'chasm-skulker': {
    kind: 'creature',
    onDrawCard: { buffSelf: [1, 1] },
    onDies: { token: { name: 'Lula', power: 1, toughness: 1, count: 2, color: '#38bdf8' } }
  },
  'lady-octopus-inspired-inventor': {
    kind: 'creature',
    onDrawCard: { buffSelf: [1, 1], maxPerTurn: 2 },
    activated: [{
      label: '{T}: Conjurar Artefato da mão sem pagar mana (custo ≤ marcadores)',
      cost: 0, tap: true, sacSelf: false, oncePerTurn: false,
      cheatArtifactByCounters: true
    }]
  },
  'orcish-bowmasters': {
    kind: 'creature',
    etb: { damageOpp: 1, amass: 1, amassName: 'Exército Orc' },
    onOppExtraDraw: { damageOpp: 1, amass: 1, amassName: 'Exército Orc' }
  },
  'tataru-taru': {
    kind: 'creature',
    etb: { draw: 1 },
    onOppExtraDraw: { token: { tokenKind: 'treasure', count: 1 } }
  },

  // --- LIFEGAIN-TRIGGER & LIFEGAIN SYNERGY CARDS ---
  'mj-rising-star': {
    kind: 'creature',
    onLifeGain: { buffSelf: [1, 1] }
  },
  'aerith-gainsborough': {
    kind: 'creature',
    onLifeGain: { buffSelf: [1, 1] },
    onDies: { buffTeam: [2, 2] }
  },
  'spider-man-peter-parker': {
    kind: 'creature',
    onLifeGain: { buffAlly: [1, 1] },
    activated: [{
      label: '{2}: Ganha Indestrutível até o fim do turno',
      cost: 2, tap: false, sacSelf: false, oncePerTurn: true,
      grantKeywordsSelf: ['Indestructible']
    }]
  },
  'sanguine-bond': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onLifeGain: { oppLoseEqualLife: true }
  },
  'celestine-the-living-saint': {
    kind: 'creature',
    onEndStep: { celestineReanimate: true }
  },
  'aunt-may': {
    kind: 'creature',
    onOtherCreatureEtb: { heal: 1, buffEnteringSpider: true }
  },
  'soul-s-attendant': {
    kind: 'creature',
    onOtherCreatureEtb: { heal: 1 },
    onOppCreatureEtb: { heal: 1 }
  },

  // --- SPIDER-MAN COLLAB CARDS ---
  'spider-woman-stunning-savior': {
    kind: 'creature',
    oppPermanentsEnterTapped: 'all'
  },
  'sandman-shifting-scoundrel': {
    kind: 'creature',
    activated: [{
      label: '{5}: Buscar 1 terreno básico direto para o campo',
      cost: 5, tap: false, sacSelf: false, oncePerTurn: true,
      ramp: 1
    }]
  },
  'spider-punk': {
    kind: 'creature'
  },
  'spider-man-2099': {
    kind: 'creature',
    onEndStep: { damageOppEqualPower: true }
  },
  'spider-man-2099-miguel-o-hara': {
    kind: 'creature',
    etb: { bounceOpp: true },
    onTeamCombatDamage: { draw: 1 }
  },
  'spider-gwen-free-spirit': {
    kind: 'creature',
    activated: [{
      label: '{T}, Descartar 1: Comprar 1 carta',
      cost: 0, tap: true, sacSelf: false, oncePerTurn: false,
      discardCost: 1, draw: 1
    }]
  },
  'spider-man-web-slinger': {
    kind: 'creature',
    etb: { tapOpp: 1 }
  },
  'tombstone-career-criminal': {
    kind: 'creature',
    etb: { returnFromGrave: 'villain' },
    costReduction: { villain: true, amount: 1 }
  },
  'chameleon-master-of-disguise': {
    kind: 'creature',
    etb: { buffSelf: [1, 1], draw: 1 }
  },
  'lizard-connors-s-curse': {
    kind: 'creature',
    etb: { buffAlly: [1, 1] }
  },
  'superior-spider-man': {
    kind: 'creature',
    etb: { buffSelf: [1, 1], draw: 1 }
  },
  'black-cat-cunning-thief': {
    kind: 'creature',
    etb: { draw: 2 }
  },
  'hobgoblin-mantled-marauder': {
    kind: 'creature',
    onDiscard: { tempBuffSelf: [2, 0] }
  },
  'green-goblin-nemesis': {
    kind: 'creature',
    onDiscard: {
      nonlandBonus: { buffSelf: [1, 1] },
      landBonus: { token: { tokenKind: 'treasure', count: 1 } }
    }
  },
  'prowler-clawed-thief': {
    kind: 'creature',
    onOtherCreatureEtb: { connive: true }
  },
  'miles-morales': {
    kind: 'creature',
    etb: { buffUpToTwoAllies: [1, 1] },
    activated: [{
      label: '{6}: Transformar em Ultimate Spider-Man (+2/+2 e Voar)',
      cost: 6, tap: false, sacSelf: false, oncePerTurn: true,
      buffSelf: [2, 2], grantKeywordsSelf: ['Flying']
    }]
  },
  'peter-parker': {
    kind: 'creature',
    etb: { token: { name: 'Aranha', power: 2, toughness: 1, keywords: ['Reach'], count: 1, color: '#22c55e' } },
    activated: [{
      label: '{4}: Transformar em Amazing Spider-Man (+2/+2 e Vigilância)',
      cost: 4, tap: false, sacSelf: false, oncePerTurn: true,
      buffSelf: [2, 2], grantKeywordsSelf: ['Vigilance']
    }]
  },
  'spectacular-spider-man': {
    kind: 'creature',
    activated: [
      { label: '{1}: Ganha Voar até o fim do turno', cost: 1, tap: false, sacSelf: false, oncePerTurn: true, grantKeywordsSelf: ['Flying'] },
      { label: '{1}, Sacrificar: Aliados ganham Resistência à Magia e Indestrutível', cost: 1, tap: false, sacSelf: true, oncePerTurn: false, grantKeywordsTeam: ['Hexproof', 'Indestructible'] }
    ]
  },
  'spider-ham-peter-porker': {
    kind: 'creature',
    etb: { token: { tokenKind: 'food', count: 1 } },
    staticBuff: { excludeSelf: true, teamPower: 1, teamToughness: 1 }
  },
  'spiders-man-heroic-horde': {
    kind: 'creature',
    etb: { heal: 3, token: { name: 'Aranha', power: 2, toughness: 1, count: 2, keywords: ['Reach'], color: '#22c55e' } }
  },
  'agent-venom': {
    kind: 'creature',
    onOtherDies: { allyOnly: true, nontokenOnly: true, draw: 1, lifeLoss: 1 }
  },
  'ara-a-heart-of-the-spider': {
    kind: 'creature',
    onTeamAttack: { buffAlly: [1, 1] },
    onTeamCombatDamage: { draw: 1 }
  },
  'eddie-brock': {
    kind: 'creature',
    etb: { returnFromGrave: 'creature', returnToBattlefield: true, returnMaxCmc: 2 },
    activated: [{
      label: '{6}: Transformar em Venom (+2/+2, Ameaçar e comprar 1)',
      cost: 6, tap: false, sacSelf: false, oncePerTurn: true,
      buffSelf: [2, 2], draw: 1
    }]
  },
  'silver-sable-mercenary-leader': {
    kind: 'creature',
    etb: { buffAlly: [1, 1], anotherOnly: true },
    onAttack: { grantKeywordsSelf: ['Lifelink'] }
  },
  'carnage-crimson-chaos': {
    kind: 'creature',
    etb: { returnFromGrave: 'creature', returnToBattlefield: true, returnMaxCmc: 3 },
    onAttack: { damageOpp: 2 }
  },
  'morlun-devourer-of-spiders': {
    kind: 'creature',
    entersWithCounters: 2,
    etb: { damageOpp: 2 }
  },
  'mysterio-master-of-illusion': {
    kind: 'creature',
    etb: { token: { name: 'Ilusão Vilão', power: 3, toughness: 3, count: 2, color: '#38bdf8' } }
  },
  'spider-uk': {
    kind: 'creature',
    onEndStep: { draw: 1, heal: 2 }
  },
  'cosmic-spider-man': {
    kind: 'creature',
    onCombatStart: { grantKeywordsTeam: ['Flying', 'First strike', 'Trample', 'Lifelink', 'Haste'] }
  },
  'venom-eddie-brock': {
    kind: 'creature',
    onOtherDies: { buffSelf: [1, 1], draw: 1, oncePerTurn: true }
  },
  'radioactive-spider': {
    kind: 'creature',
    activated: [{
      label: '{2}, Sacrificar: Buscar Herói Aranha no grimório',
      cost: 2, tap: false, sacSelf: true, oncePerTurn: false,
      tutor: 'spider'
    }]
  },
  'spider-manifestation': {
    kind: 'manaDork',
    produces: ['R', 'G'],
    amount: 1,
    untapOnCmc4: true
  },
  'spider-man-no-more': {
    kind: 'curseAura',
    setBasePT: [1, 1],
    forceDefender: true,
    stripAbilities: true
  },
  'with-great-power': {
    kind: 'allyAura',
    power: 0, toughness: 0,
    scaleAttachments: true
  },
  'parker-luck': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onEndStep: { parkerLuck: true }
  },
  'costume-closet': {
    kind: 'etbArtifact',
    entersWithExtraCounters: 2,
    activated: [{
      label: '{T}: Colocar marcador +1/+1 em criatura aliada',
      cost: 0, tap: true, sacSelf: false, oncePerTurn: false,
      buffAlly: [1, 1]
    }]
  },
  'peter-parker-s-camera': {
    kind: 'etbArtifact',
    entersWithExtraCounters: 3,
    activated: [{
      label: '{2}, {T}: Copiar efeito (+1/+1 aliado e comprar 1 carta)',
      cost: 2, tap: true, sacSelf: false, oncePerTurn: false,
      buffAlly: [1, 1], draw: 1
    }]
  },
  'pumpkin-bombs': {
    kind: 'etbArtifact',
    activated: [{
      label: '{T}, Descartar 2: Comprar 3 cartas e causar 2 de dano',
      cost: 0, tap: true, sacSelf: false, oncePerTurn: false,
      discardCost: 2, draw: 3, damageOpp: 2
    }]
  },
  'interdimensional-web-watch': {
    kind: 'manaArtifact',
    amount: 2, color: 'ANY',
    etb: { draw: 2 }
  },
  'web-of-life-and-destiny': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onCombatStart: { webOfLifeCheat: true }
  },
  'spider-verse': {
    kind: 'enchantment',
    teamPower: 1, teamToughness: 1,
    onCastSpell: { oncePerTurn: true, token: { name: 'Aranha do Multiverso', power: 2, toughness: 2, keywords: ['Haste', 'Reach'], count: 1, color: '#ef4444' } }
  },
  'behold-the-sinister-six': {
    kind: 'reanimate',
    massCount: 6
  },
  'hide-on-the-ceiling': {
    kind: 'flicker'
  },
  'kapow': {
    kind: 'bite',
    isFight: true,
    plusCounters: [1, 1]
  },
  'unstable-experiment': {
    kind: 'draw',
    amount: 1,
    extra: { connive: true }
  },
  'romantic-rendezvous': {
    kind: 'draw',
    discardCost: 1,
    amount: 2
  },
  'risky-research': {
    kind: 'draw',
    amount: 2,
    lifeLoss: 2,
    millSelf: 1
  },
  'amazing-acrobatics': {
    kind: 'multi',
    chooseCount: 2,
    modes: [
      { label: 'Anular/devolver ameaça inimiga para a mão', bounceOpp: true },
      { label: 'Virar até 2 criaturas inimigas', tapOpp: 2 }
    ]
  },
  'heroes-hangout': {
    kind: 'multi',
    chooseCount: 1,
    modes: [
      { label: 'Encontro — Comprar 1 carta adicional', draw: 1 },
      { label: 'Patrulha — Criatura aliada recebe +1/+0 e Iniciativa', tempBuffSelf: [1, 0], grantKeywordsSelf: ['First strike'] }
    ]
  },
  'secret-identity': {
    kind: 'multi',
    chooseCount: 1,
    modes: [
      { label: 'Ocultar — Criatura aliada ganha Resistência à Magia', grantKeywordsSelf: ['Hexproof'] },
      { label: 'Revelar — Criatura aliada ganha +2/+2, Voar e Vigilância', tempBuffSelf: [2, 2], grantKeywordsSelf: ['Flying', 'Vigilance'] }
    ]
  },

  // --- ASSASSIN'S CREED COLLAB CARDS ---
  'desmond-miles': {
    kind: 'creature',
    onCombatDamage: { millSelf: 2, draw: 1 }
  },
  'senu-keen-eyed-protector': {
    kind: 'creature',
    activated: [{
      label: '{T}: Ganhar +2 PV e comprar 1 carta',
      cost: 0, tap: true, sacSelf: false, oncePerTurn: false,
      heal: 2, draw: 1
    }]
  },
  'alexios-deimos-of-kosmos': {
    kind: 'creature',
    onUpkeep: { buffSelf: [1, 1], grantKeywordsSelf: ['Haste'] }
  },
  'roshan-hidden-magister': {
    kind: 'creature',
    staticBuff: { excludeSelf: true, teamPower: 1, teamToughness: 0, teamKeywords: ['Menace'] }
  },
  'haytham-kenway': {
    kind: 'creature',
    etb: { exileOpp: true },
    staticBuff: { excludeSelf: true, subtype: 'knight', teamPower: 2, teamToughness: 2 }
  },
  'layla-hassan': {
    kind: 'creature',
    etb: { returnFromGrave: 'historic' },
    onTeamCombatDamage: { returnFromGrave: 'historic' }
  },
  'kassandra-eagle-bearer': {
    kind: 'creature',
    etb: { tutor: 'spear', tutorToBattlefield: true },
    onTeamCombatDamage: { draw: 1 }
  },
  'edward-kenway': {
    kind: 'creature',
    onEndStep: { edwardTreasures: true }
  },
  'ezio-blade-of-vengeance': {
    kind: 'creature',
    onTeamCombatDamage: { draw: 1 }
  },
  'ezio-auditore-da-firenze': {
    kind: 'creature',
    onCombatDamage: { drain: 2, draw: 1 }
  },
  'alta-r-ibn-la-ahad': {
    kind: 'creature',
    onAttack: { token: { name: 'Assassino', power: 2, toughness: 2, keywords: ['Haste', 'Menace'], count: 1, color: '#dc2626' }, damageOpp: 1 }
  },
  'basim-ibn-ishaq': {
    kind: 'creature',
    onCastSpell: { onlyHistoric: true, oncePerTurn: true, draw: 1, unblockableSelf: true },
    onCombatDamage: { buffSelf: [1, 1] }
  },
  'leonardo-da-vinci': {
    kind: 'creature',
    activated: [
      { label: '{3}, {T}: Comprar 1, descartar 1 e criar Tóptero 1/1 Voar', cost: 3, tap: true, sacSelf: false, oncePerTurn: false, loot: [1, 1], token: { name: 'Tóptero', power: 1, toughness: 1, keywords: ['Flying'], count: 1, color: '#38bdf8' } },
      { label: '{5}: Aliados recebem +2/+2 até o fim do turno', cost: 5, tap: false, sacSelf: false, oncePerTurn: true, tempBuffTeam: [2, 2] }
    ]
  },
  'loyal-inventor': {
    kind: 'creature',
    etb: { tutor: 'artifact' }
  },
  'palazzo-archers': {
    kind: 'creature'
  },
  'royal-assassin': {
    kind: 'creature',
    activated: [{
      label: '{T}: Destruir criatura inimiga virada',
      cost: 0, tap: true, sacSelf: false, oncePerTurn: false,
      destroyTappedOpp: true
    }]
  },
  'tax-collector': {
    kind: 'creature',
    etb: { tapOpp: 2 }
  },
  'labyrinth-adversary': {
    kind: 'creature',
    onTeamAttack: { tapOpp: 1 }
  },
  'spartan-veteran': {
    kind: 'creature',
    yourTurnKeywords: ['First strike'],
    activated: [{ label: '{2}: +1/+0 até o fim do turno', cost: 2, tap: false, sacSelf: false, oncePerTurn: true, tempBuffSelf: [1, 0] }]
  },
  'hidden-footblade': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 0,
    grantKeywords: ['Haste'],
    etbAttachAlly: true,
    etbTempKeywords: ['First strike']
  },
  'hookblade': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 0,
    yourTurnGrantKeywords: ['Flying'],
    etbAttachAlly: true
  },
  'hunter-s-bow': {
    kind: 'equipment',
    equipCost: 1, power: 0, toughness: 0,
    grantKeywords: ['Reach', 'Ward'],
    etbAttachAlly: true,
    etbBiteOpp: true
  },
  'assassin-gauntlet': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 1,
    etbAttachAlly: true,
    etbTapAllOpp: true,
    onCombatDamage: { loot: [1, 1] }
  },
  'hidden-blade': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 0,
    grantKeywords: ['First strike', 'Deathtouch'],
    etbAttachAlly: true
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
  'caduceus-staff-of-hermes': {
    kind: 'equipment',
    equipCost: 2, power: 0, toughness: 0,
    grantKeywords: ['Lifelink'],
    life30Bonus: true
  },
  'reconnaissance': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    staticBuff: { excludeSelf: false, teamPower: 0, teamToughness: 0, teamKeywords: ['Vigilance'] },
    activated: [{ label: '{0}: Desvirar todas as suas criaturas', cost: 0, tap: false, sacSelf: false, oncePerTurn: true, untapTeam: true }]
  },
  'cover-of-darkness': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0
  },
  'haystack': {
    kind: 'etbArtifact',
    activated: [{
      label: '{2}, {T}: Proteger criatura aliada (Resistência à Magia e Indestrutível)',
      cost: 2, tap: true, sacSelf: false, oncePerTurn: false,
      grantKeywordsSelf: ['Hexproof', 'Indestructible']
    }]
  },
  'rest-in-peace': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    etb: { exileGraveyards: true }
  },
  'coastal-piracy': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onTeamCombatDamage: { draw: 1 }
  },
  'reconnaissance-mission': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onTeamCombatDamage: { draw: 1 }
  },
  'crystal-skull-isu-spyglass': {
    kind: 'manaArtifact',
    amount: 1, color: 'U',
    onUpkeep: { draw: 1 }
  },
  'the-animus': {
    kind: 'etbArtifact',
    onEndStep: { buffAlly: [1, 1] },
    activated: [{ label: '{T}: Fortalecer criatura aliada (+2/+2 neste turno)', cost: 0, tap: true, sacSelf: false, oncePerTurn: false, tempBuffSelf: [2, 2] }]
  },
  'ballad-of-the-black-flag': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    etb: { millSelf: 3, returnFromGrave: 'historic' },
    onUpkeep: { millSelf: 3, returnFromGrave: 'historic' }
  },
  'fall-of-the-first-civilization': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    etb: { draw: 2 },
    onUpkeep: { exileOpp: true }
  },
  'the-aesir-escape-valhalla': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    etb: { heal: 3 },
    onUpkeep: { buffAlly: [2, 2] }
  },
  'desynchronization': {
    kind: 'bounceAllOpp',
    nonHistoricBoth: true
  },
  'misthios-s-fury': {
    kind: 'damage',
    amount: 3, target: 'any',
    bonusPlayerDamageIfEquipped: 2
  },
  'battlefield-improvisation': {
    kind: 'pump',
    power: 2, toughness: 2,
    autoEquipAll: true
  },
  'monastery-raid': {
    kind: 'draw',
    amount: 2
  },
  'viewpoint-synchronization': {
    kind: 'ramp',
    lands: 2, toBattlefield: 2, toHand: 0
  },

  // --- WARHAMMER 40K COLLAB CARDS ---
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
    onCombatStart: { tempBuffSelf: [2, 2], grantKeywordsSelf: ['Menace'] }
  },
  'magnus-the-red': {
    kind: 'creature',
    costReduction: { instSorcPerToken: true },
    onCombatDamage: { token: { name: 'Spawn do Caos', power: 3, toughness: 3, count: 1, color: '#a855f7' } },
    onCastSpell: { onlyInstantSorcery: true, damageOpp: 1 }
  },
  'ghyrson-starn-kelermorph': {
    kind: 'creature',
    ghyrsonBonus: true
  },
  'illuminor-szeras': {
    kind: 'creature',
    activated: [{
      label: '{T}, Sacrificar outra criatura: Gerar mana {B} igual ao custo dela',
      cost: 0, tap: true, sacSelf: false, oncePerTurn: false,
      sacCreatureCost: true, manaEqualSacCmc: true
    }]
  },
  'kh-rn-the-betrayer': {
    kind: 'creature',
    onAttack: { draw: 1 }
  },
  'vexilus-praetor': {
    kind: 'creature',
    staticBuff: { commanderOnly: true, teamPower: 0, teamToughness: 0, teamKeywords: ['Hexproof', 'Indestructible'] }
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
  'sister-of-silence': {
    kind: 'creature',
    etb: { bounceOpp: true, draw: 1 }
  },
  'lord-of-change': {
    kind: 'creature',
    etb: { draw: 3 }
  },
  'loyal-apprentice': {
    kind: 'creature',
    onCombatStart: { token: { name: 'Tóptero', power: 1, toughness: 1, keywords: ['Flying', 'Haste'], count: 1, color: '#cbd5e1' } }
  },
  'their-name-is-death': {
    kind: 'wipe',
    nonArtifactOnly: true
  },
  'decree-of-pain': {
    kind: 'wipe',
    drawPerDestroyed: true
  },
  'fell-the-mighty': {
    kind: 'wipe',
    aboveWeakestAlly: true
  },
  'deploy-to-the-front': {
    kind: 'token',
    dynamicTokens: 'creaturesOnBoard',
    token: { name: 'Soldado', power: 1, toughness: 1, color: '#f8e7b9' }
  },
  'entrapment-maneuver': {
    kind: 'token',
    dynamicTokens: 'entrapment'
  },
  'and-they-shall-know-no-fear': {
    kind: 'multi',
    extra: { tempBuffTeam: [1, 0], grantKeywordsTeam: ['Indestructible'] }
  },
  'beacon-of-unrest': {
    kind: 'reanimate',
    anyGraveArtifactOrCreature: true
  },
  'fabricate': {
    kind: 'tutor',
    filter: 'artifact'
  },
  'darkness': {
    kind: 'fog'
  },
  'defile': {
    kind: 'multi',
    extra: { scaleWeakenOppSwamps: true }
  },
  'mutilate': {
    kind: 'multi',
    extra: { massWeaken: 'swamps' }
  },
  'out-of-the-tombs': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onUpkeep: { millSelf: 2 }
  },

  // --- FINAL FANTASY COLLAB CARDS ---
  'cloud-ex-soldier': {
    kind: 'creature',
    etb: { autoEquipSelf: true },
    onAttack: { tempBuffSelf: [2, 0], draw: 1 },
    onCombatDamage: { token: { tokenKind: 'treasure', count: 2 } }
  },
  'cloud-midgar-mercenary': {
    kind: 'creature',
    etb: { tutor: 'equipment' }
  },
  'tifa-lockhart': {
    kind: 'creature',
    onLandfall: { doublePowerTemp: true }
  },
  'sephiroth-fabled-soldier': {
    kind: 'creature',
    etb: { drain: 2 },
    onAttack: { drain: 2, weakenOpp: 1 },
    onOtherDies: { drain: 1 }
  },
  'vivi-ornitier': {
    kind: 'creature',
    onCastSpell: { onlyNoncreature: true, damageOpp: 1, buffSelf: [1, 1] },
    activated: [{ label: '{0}: Gerar +2 mana elemental (1× por turno)', cost: 0, tap: false, sacSelf: false, oncePerTurn: true, bonusMana: 2 }]
  },
  'cid-freeflier-pilot': {
    kind: 'creature',
    yourTurnKeywords: ['Flying'],
    costReduction: { equipment: true, amount: 1 },
    activated: [{
      label: '{2}, {T}: Recuperar Equipamento do cemitério para a mão',
      cost: 2, tap: true, sacSelf: false, oncePerTurn: false,
      returnFromGrave: 'equipment'
    }]
  },
  'emet-selch-of-the-third-seat': {
    kind: 'creature',
    onOppLoseLife: { oncePerTurn: true, recastSpellFromGrave: true }
  },
  'gogo-mysterious-mime': {
    kind: 'creature',
    onCombatStart: { gogoMime: true }
  },
  'ultima-origin-of-oblivion': {
    kind: 'creature',
    onAttack: { bonusMana: 2, manaColor: 'C' }
  },
  'cecil-dark-knight': {
    kind: 'creature',
    onCombatDamage: { lifeLoss: 1, buffSelf: [1, 1] }
  },
  'bugenhagen-wise-elder': {
    kind: 'manaDork',
    color: 'ANY', amount: 1,
    onUpkeep: { draw: 1 }
  },
  'zack-fair': {
    kind: 'creature',
    entersWithCounters: 1,
    activated: [{
      label: '{1}, Sacrificar: Aliado recebe +1/+1 e Indestrutível',
      cost: 1, tap: false, sacSelf: true, oncePerTurn: false,
      buffAlly: [1, 1], grantKeywordsSelf: ['Indestructible']
    }]
  },
  'the-fire-crystal': {
    kind: 'etbArtifact',
    costReduction: { color: 'R', amount: 1 },
    staticBuff: { excludeSelf: false, teamPower: 0, teamToughness: 0, teamKeywords: ['Haste'] },
    activated: [{ label: '{6}, {T}: Criar ficha Reflexo Ígneo 3/3 com Ímpeto', cost: 6, tap: true, sacSelf: false, oncePerTurn: false, token: { name: 'Reflexo Ígneo', power: 3, toughness: 3, keywords: ['Haste'], count: 1, color: '#ef4444' } }]
  },
  'the-water-crystal': {
    kind: 'etbArtifact',
    costReduction: { color: 'U', amount: 1 },
    oppMillBonus: 4,
    activated: [{ label: '{6}, {T}: Oponente tritura cartas iguais à sua mão', cost: 6, tap: true, sacSelf: false, oncePerTurn: false, millOpp: 'handSize' }]
  },
  'the-earth-crystal': {
    kind: 'etbArtifact',
    costReduction: { color: 'G', amount: 1 },
    counterDoubler: true,
    activated: [{ label: '{6}, {T}: Colocar +2/+2 em criatura aliada', cost: 6, tap: true, sacSelf: false, oncePerTurn: false, buffAlly: [2, 2] }]
  },
  'the-darkness-crystal': {
    kind: 'etbArtifact',
    costReduction: { color: 'B', amount: 1 },
    onOtherDies: { heal: 2 },
    activated: [{ label: '{6}, {T}: Reanimar criatura com +2/+2', cost: 6, tap: true, sacSelf: false, oncePerTurn: false, reanimate: true, buffAlly: [2, 2] }]
  },

  // --- LORD OF THE RINGS COLLAB CARDS ---
  'sauron-the-dark-lord': {
    kind: 'creature',
    onOppCastSpell: { amass: 1, amassName: 'Exército Orc' },
    onTeamCombatDamage: { ringTempts: true, draw: 1 }
  },
  'nazg-l': {
    kind: 'creature',
    etb: { ringTempts: true },
    onRingTempts: { buffSelf: [1, 1] }
  },
  'gollum-patient-plotter': {
    kind: 'creature',
    onDies: { ringTempts: true }
  },
  'samwise-the-stouthearted': {
    kind: 'creature',
    etb: { returnFromGrave: 'permanent', ringTempts: true }
  },
  'samwise-gamgee': {
    kind: 'creature',
    onOtherCreatureEtb: { token: { tokenKind: 'food', count: 1 } }
  },
  'delighted-halfling': {
    kind: 'manaDork',
    color: 'ANY', amount: 1
  },
  'gandalf-the-grey': {
    kind: 'creature',
    etb: { draw: 1 },
    onCastSpell: { onlyInstantSorcery: true, damageOpp: 3, tapOpp: 1 }
  },
  'gandalf-friend-of-the-shire': {
    kind: 'creature',
    onRingTempts: { draw: 1 }
  },
  'boromir-warden-of-the-tower': {
    kind: 'creature',
    activated: [{
      label: 'Sacrificar Boromir: Aliados ganham Indestrutível e O Anel tenta você',
      cost: 0, tap: false, sacSelf: true, oncePerTurn: false,
      grantKeywordsTeam: ['Indestructible'], ringTempts: true
    }]
  },
  'mirkwood-bats': {
    kind: 'creature',
    onTokenCreated: { damageOpp: 1 }
  },
  'call-of-the-ring': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onUpkeep: { ringTempts: true },
    onRingTempts: { lifeLoss: 2, draw: 1 }
  },
  'one-ring-to-rule-them-all': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    etb: { ringTempts: true, millBoth: 2 },
    onUpkeep: { damageOpp: 3 }
  },
  'storm-of-saruman': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0
  },
  'forge-anew': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    freeFirstEquip: true,
    etb: { returnFromGrave: 'equipment', returnToBattlefield: true }
  },
  'flowering-of-the-white-tree': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    staticBuff: { excludeSelf: false, teamPower: 1, teamToughness: 1, extraLegendaryPower: 1, teamKeywords: [] }
  },
  'rising-of-the-day': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    staticBuff: { excludeSelf: false, teamPower: 0, teamToughness: 0, extraLegendaryPower: 1, teamKeywords: ['Haste'] }
  },
  'glamdring': {
    kind: 'equipment',
    equipCost: 3, power: 0, toughness: 0,
    grantKeywords: ['First strike'],
    scaleInstSorcGrave: true,
    onCombatDamage: { draw: 1 }
  },
  'and-ril-flame-of-the-west': {
    kind: 'equipment',
    equipCost: 2, power: 3, toughness: 1,
    onAttack: { token: { name: 'Espírito', power: 1, toughness: 1, count: 2, tapped: true, keywords: ['Flying'], color: '#f8e7b9' } }
  },
  'mithril-coat': {
    kind: 'equipment',
    equipCost: 3, power: 0, toughness: 0,
    grantKeywords: ['Indestructible'],
    etbAttachAlly: true,
    preferLegendary: true
  },
  'bilbo-s-ring': {
    kind: 'equipment',
    equipCost: 3, power: 0, toughness: 0,
    grantKeywords: ['Hexproof'],
    onAttack: { unblockableSelf: true, draw: 1, lifeLoss: 1 }
  },
  'ringsight': {
    kind: 'tutor',
    filter: 'any',
    ringTempts: true
  },
  'diabolic-intent': {
    kind: 'tutor',
    filter: 'any',
    sacCreatureCost: true
  },
  'sauron-s-ransom': {
    kind: 'draw',
    amount: 2,
    millSelf: 2,
    ringTempts: true
  },
  'fact-or-fiction': {
    kind: 'draw',
    amount: 2,
    millSelf: 3
  },
  'slip-on-the-ring': {
    kind: 'flicker',
    ringTempts: true
  },

  // --- FALLOUT & DOCTOR WHO COLLAB CARDS ---
  'caesar-legion-s-emperor': {
    kind: 'creature',
    onTeamAttack: { token: { name: 'Soldado', power: 1, toughness: 1, keywords: ['Haste'], count: 2, color: '#ef4444' }, damageOpp: 2, draw: 1 }
  },
  'dogmeat-ever-loyal': {
    kind: 'creature',
    etb: { millSelf: 5, returnFromGrave: 'auraOrEquipment' },
    onTeamAttack: { token: { tokenKind: 'junk', count: 1 } }
  },
  'rose-cutthroat-raider': {
    kind: 'creature',
    onEndStep: { requireAttacked: true, token: { tokenKind: 'junk', count: 1 } }
  },
  'preston-garvey-minuteman': {
    kind: 'creature',
    etb: { ramp: 1 },
    onCombatStart: { untapTeam: true, buffAlly: [1, 1] }
  },
  'codsworth-handy-helper': {
    kind: 'manaDork',
    color: 'W', amount: 2,
    staticBuff: { commanderOnly: true, teamPower: 0, teamToughness: 0, teamKeywords: ['Ward'] },
    activated: [{ label: '{T}: Equipar Equipamento aliado grátis', cost: 0, tap: true, sacSelf: false, oncePerTurn: false, autoEquipSelf: true }]
  },
  'yes-man-personal-securitron': {
    kind: 'creature',
    activated: [{ label: '{T}: Comprar 2 cartas', cost: 0, tap: true, sacSelf: false, oncePerTurn: false, draw: 2 }],
    onDies: { token: { name: 'Soldado', power: 1, toughness: 1, count: 2, tapped: true, color: '#f8e7b9' } }
  },
  'assaultron-dominator': {
    kind: 'creature',
    etb: { addEnergy: 2 },
    onTeamAttack: { buffAlly: [1, 1] }
  },
  'vexing-radgull': {
    kind: 'creature',
    onCombatDamage: { addRadOpp: 2, proliferate: 1 }
  },
  'mirelurk-queen': {
    kind: 'creature',
    etb: { addRadOpp: 2 },
    onMill: { oncePerTurn: true, draw: 1, buffSelf: [1, 1] }
  },
  'screeching-scorchbeast': {
    kind: 'creature',
    onAttack: { addRadOpp: 2 },
    onMill: { oncePerTurn: true, token: { name: 'Zumbi Mutante', power: 2, toughness: 2, count: 1, color: '#a855f7' } }
  },
  'agent-frank-horrigan': {
    kind: 'creature',
    etb: { proliferate: 2 },
    onAttack: { proliferate: 2 }
  },
  'pip-boy-3000': {
    kind: 'equipment',
    equipCost: 2, power: 1, toughness: 1,
    onAttack: { loot: [1, 1], buffSelf: [1, 1] }
  },
  'power-fist': {
    kind: 'equipment',
    equipCost: 2, power: 0, toughness: 0,
    grantKeywords: ['Trample'],
    onCombatDamage: { countersEqualDamage: true }
  },
  'rancor': {
    kind: 'allyAura',
    power: 2, toughness: 0,
    grantKeywords: ['Trample'],
    returnToHandOnGrave: true
  },
  'all-that-glitters': {
    kind: 'allyAura',
    power: 0, toughness: 0,
    scaleArtifactsEnchantments: true
  },
  'grim-reaper-s-sprint': {
    kind: 'allyAura',
    power: 2, toughness: 2,
    grantKeywords: ['Haste'],
    untapTeamOnEtb: true
  },
  'sticky-fingers': {
    kind: 'allyAura',
    power: 0, toughness: 0,
    grantKeywords: ['Menace'],
    onCombatDamage: { token: { tokenKind: 'treasure', count: 1 } },
    onDies: { draw: 1 }
  },
  'nerd-rage': {
    kind: 'allyAura',
    power: 1, toughness: 1,
    etb: { draw: 2 },
    onAttack: { tempBuffSelf: [3, 3] }
  },
  'shiny-impetus': {
    kind: 'allyAura',
    power: 2, toughness: 2,
    onAttack: { token: { tokenKind: 'treasure', count: 1 } }
  },
  'wild-growth': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    landExtraMana: 1
  },
  'intangible-virtue': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    staticBuff: { tokensOnly: true, teamPower: 1, teamToughness: 1, teamKeywords: ['Vigilance'] }
  },
  'hardened-scales': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    counterBonus: 1
  },
  'branching-evolution': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    counterDoubler: true
  },
  'inexorable-tide': {
    kind: 'enchantment',
    teamPower: 0, teamToughness: 0,
    onCastSpell: { proliferate: 1 }
  },
  'radstorm': {
    kind: 'multi',
    extra: { proliferate: 2 }
  },
  'nuclear-fallout': {
    kind: 'multi',
    extra: { massWeaken: 3, addRadOpp: 2 }
  },
  'v-a-t-s': {
    kind: 'wipe',
    oneSided: true,
    equalToughnessOpp: true
  },
  'hour-of-reckoning': {
    kind: 'wipe',
    nonTokenOnly: true
  },
  'open-the-vaults': {
    kind: 'reanimate',
    openVaults: true
  },
  'rise-of-the-dark-realms': {
    kind: 'reanimate',
    allGraveyards: true
  },
  'bottle-cap-blast': {
    kind: 'damage',
    amount: 5, target: 'any',
    extra: { token: { tokenKind: 'treasure', count: 2 } }
  },
  'danny-pink': {
    kind: 'creature',
    onAttack: { buffAlly: [1, 1], anotherOnly: true },
    onCounterPlaced: { oncePerCreatureTurn: true, draw: 1 }
  },
  'the-thirteenth-doctor': {
    kind: 'creature',
    onCastSpell: { buffAlly: [1, 1] },
    onEndStep: { untapTeam: true }
  },
  'k-9-mark-i': {
    kind: 'creature',
    staticBuff: { excludeSelf: true, legendaryOnly: true, teamPower: 0, teamToughness: 0, teamKeywords: ['Ward'] },
    activated: [{ label: '{2}, {T}: Criatura aliada fica imbloqueável neste turno', cost: 2, tap: true, sacSelf: false, oncePerTurn: false, unblockableSelf: true }]
  },
  'rms-titanic': {
    kind: 'etbArtifact',
    etb: { token: { name: 'RMS Titanic', power: 7, toughness: 1, keywords: ['Flying', 'Trample', 'Haste'], count: 1, color: '#ef4444' } },
    onUpkeep: { token: { tokenKind: 'treasure', count: 2 } }
  },

  // --- STAPLES & CORE SET CARDS ---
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
    activated: [{ label: '{2}, {T}: Comprar 1 carta', cost: 2, tap: true, sacSelf: false, draw: 1 }]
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
  'big-score': { kind: 'draw', discardCost: 1, amount: 2, extra: { token: { tokenKind: 'treasure', count: 2 } } },
  'unexpected-windfall': { kind: 'draw', discardCost: 1, amount: 2, extra: { token: { tokenKind: 'treasure', count: 2 } } },
  'cathartic-reunion': { kind: 'draw', discardCost: 2, amount: 3 },
  'thrill-of-possibility': { kind: 'draw', discardCost: 1, amount: 2 },
  'laughing-mad': { kind: 'draw', discardCost: 1, amount: 2 },
  'faithless-looting': { kind: 'draw', amount: 2, discardAfter: 2 },
  'thirst-for-knowledge': { kind: 'draw', amount: 3, discardAfter: 1 },
  'pull-from-tomorrow': { kind: 'draw', amount: 3, discardAfter: 1 },
  'one-with-the-machine': { kind: 'draw', amount: 3, scaleMaxArtifactCmc: true },
  'consider': { kind: 'draw', amount: 1, millSelf: 1 },
  'preordain': { kind: 'draw', amount: 1 },
  'borne-upon-a-wind': { kind: 'draw', amount: 1 },
  'reprieve': { kind: 'counterOrBounce', draw: 1 },
  'arcane-denial': { kind: 'counterOrBounce', draw: 1 },
  'pact-of-negation': { kind: 'counterOrBounce', draw: 0 },
  'swan-song': { kind: 'counterOrBounce', draw: 0 },
  'saruman-s-trickery': { kind: 'counterOrBounce', draw: 0, extra: { amass: 1, amassName: 'Exército Orc' } },
  'beast-within': { kind: 'destroy', target: 'creature', oppBeastToken: true },
  'toxic-deluge': { kind: 'multi', extra: { lifeLoss: 3, massWeaken: 3 } },
  'exsanguinate': { kind: 'multi', extra: { drain: 4 } },
  'hullbreaker-horror': { kind: 'creature', onCastSpell: { bounceOpp: 1 } },
  'goblin-kaboomist': { kind: 'creature', onUpkeep: { token: { name: 'Mina Goblin', power: 1, toughness: 1, keywords: ['Haste'], count: 1, color: '#ef4444' }, damageOpp: 1 } },
  'goblin-rabblemaster': {
    kind: 'creature',
    onCombatStart: { token: { name: 'Goblin', power: 1, toughness: 1, count: 1, keywords: ['Haste'], color: '#ef4444' } },
    onAttack: { tempBuffSelf: [2, 0] }
  },
  'stitcher-s-supplier': { kind: 'creature', etb: { millSelf: 3 }, onDies: { millSelf: 3 } },
  'incubation-druid': {
    kind: 'manaDork', color: 'ANY', amount: 1, counterBoostMana: 3,
    activated: [{ label: '{5}: Adaptar 3 (+3/+3 marcadores, passa a gerar 3 manas)', cost: 5, tap: false, sacSelf: false, oncePerTurn: true, buffSelf: [3, 3] }]
  },
  'snapcaster-mage': { kind: 'creature', etb: { recastSpellFromGrave: true } },
  'morbid-opportunist': { kind: 'creature', onOtherDies: { oncePerTurn: true, draw: 1 } },
  'mentor-of-the-meek': { kind: 'creature', onOtherCreatureEtb: { maxPower: 2, draw: 1 } },
  'puresteel-paladin': { kind: 'creature', onEquipmentEtb: { draw: 1 } },
  'garruk-s-packleader': { kind: 'creature', onOtherCreatureEtb: { minPower: 3, draw: 1 } },
  'guardian-project': { kind: 'enchantment', teamPower: 0, teamToughness: 0, onOtherCreatureEtb: { draw: 1 } },
  'authority-of-the-consuls': { kind: 'enchantment', teamPower: 0, teamToughness: 0, oppPermanentsEnterTapped: 'creatures', onOppCreatureEtb: { heal: 1 } },
  'propaganda': { kind: 'enchantment', teamPower: 0, teamToughness: 0, onUpkeep: { tapOpp: 1 } },
  'fraying-sanity': { kind: 'enchantment', teamPower: 0, teamToughness: 0, onEndStep: { millOpp: 4 } },
  'wild-wasteland': { kind: 'enchantment', teamPower: 0, teamToughness: 0, onUpkeep: { draw: 2 } },
  'struggle-for-project-purity': { kind: 'enchantment', teamPower: 0, teamToughness: 0, onUpkeep: { draw: 2 } },
  'stolen-strategy': { kind: 'enchantment', teamPower: 0, teamToughness: 0, onUpkeep: { draw: 1 } },
  'lord-of-the-undead': {
    kind: 'creature',
    staticBuff: { excludeSelf: true, subtype: 'zombie', teamPower: 1, teamToughness: 1 },
    activated: [{ label: '{2}, {T}: Recuperar Zumbi do cemitério para a mão', cost: 2, tap: true, sacSelf: false, oncePerTurn: false, returnFromGrave: 'zombie' }]
  },
  'rummaging-goblin': {
    kind: 'creature',
    activated: [{ label: '{T}, Descartar 1: Comprar 1 carta', cost: 0, tap: true, sacSelf: false, oncePerTurn: false, discardCost: 1, draw: 1 }]
  },
  'frenzied-goblin': { kind: 'creature', onAttack: { tapOpp: 1 } },
  'combat-celebrant': { kind: 'creature', onAttack: { untapTeam: true, tempBuffTeam: [1, 0] } },
  'ayula-queen-among-bears': { kind: 'creature', onOtherCreatureEtb: { buffSelf: [2, 2], fightOpp: true } },
  'anger': { kind: 'creature' },
  'heralds-of-tzeentch': { kind: 'creature', etb: { cascade: 4 } },
  'marvin-murderous-mimic': {
    kind: 'creature',
    activated: [{ label: '{2}, {T}: Imitar habilidade aliada (+1/+1 e comprar 1 carta)', cost: 2, tap: true, sacSelf: false, oncePerTurn: false, buffSelf: [1, 1], draw: 1 }]
  },
  'shadow-of-the-goblin': {
    kind: 'enchantment',
    teamPower: 1, teamToughness: 0,
    onUpkeep: { discardCost: 1, draw: 1, damageOpp: 1 }
  },
  'the-master-multiplied': {
    kind: 'creature',
    onAttack: { token: { name: 'The Master', power: 4, toughness: 3, keywords: ['Haste'], count: 1, color: '#ef4444' } }
  },
  'sun-titan': { kind: 'creature', etb: { returnFromGrave: 'permanent', returnToBattlefield: true, returnMaxCmc: 3 }, onAttack: { returnFromGrave: 'permanent', returnToBattlefield: true, returnMaxCmc: 3 } },
  'forgotten-ancient': { kind: 'creature', onCastSpell: { buffSelf: [1, 1] }, onOppCastSpell: { buffSelf: [1, 1] } }
};

let enrichedTokens = 0;
let enrichedModal = 0;
let enrichedMulti = 0;
let enrichedActivated = 0;

for (const card of cards) {
  const o = card.oracleText || '';
  const ol = o.toLowerCase();

  if (BESPOKE[card.id]) {
    card.effect = JSON.parse(JSON.stringify(BESPOKE[card.id]));
    if (card.effect.modes) enrichedModal++;
    if (card.effect.activated) enrichedActivated++;
    if (JSON.stringify(card.effect).includes('token') || JSON.stringify(card.effect).includes('amass')) enrichedTokens++;
    enrichedMulti++;
    continue;
  }

  if (card.type === 'Land') {
    const acts = parseActivatedAbilities(o, card);
    if (acts.length) { card.effect.activated = acts; enrichedActivated++; }
    continue;
  }
  if (card.type === 'Planeswalker') continue;

  const ef = card.effect || {};

  // ---- INSTANTS & SORCERIES ----
  if (card.type === 'Instant' || card.type === 'Sorcery') {
    const modal = parseModalBullets(o, card);
    if (modal) {
      card.effect = { kind: 'multi', modes: modal.modes, chooseCount: modal.chooseCount };
      enrichedModal++;
      if (JSON.stringify(modal).includes('token')) enrichedTokens++;
      continue;
    }

    const parsed = parseActionClause(o, card);
    const isGenericFallback = (ef.kind === 'pump' && ef.power === 2 && ef.toughness === 2 && !/gets? \+2\/\+2/i.test(o));

    if (isGenericFallback) {
      if (/counter target/i.test(o)) {
        card.effect = { kind: 'counterOrBounce', draw: parsed.draw || 0 };
      } else if (/search your library for/i.test(o) && !parsed.ramp) {
        card.effect = { kind: 'tutor', filter: /artifact/i.test(o) ? 'artifact' : 'any' };
      } else if (parsed.token || parsed.tokens || parsed.amass) {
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
      const extra = {};
      if ((parsed.token || parsed.tokens) && !ef.token && !ef.tokens) {
        if (parsed.token) extra.token = parsed.token;
        if (parsed.tokens) extra.tokens = parsed.tokens;
        enrichedTokens++;
      }
      if (parsed.amass && !ef.amass) extra.amass = parsed.amass;
      if (parsed.proliferate && !ef.proliferate) extra.proliferate = parsed.proliferate;
      if (parsed.ringTempts && !ef.ringTempts) extra.ringTempts = true;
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

  // ---- EQUIPMENT PARSING ----
  if (card.type === 'Equipment') {
    const ptM = o.match(/equipped creature gets ([+-]\d+)\/([+-]\d+)/i);
    if (ptM) {
      ef.power = parseInt(ptM[1], 10);
      ef.toughness = parseInt(ptM[2], 10);
    }
    const eqM = o.match(/equip\s+\{(\d+)\}/i);
    if (eqM) ef.equipCost = parseInt(eqM[1], 10);
    const hasM = o.match(/equipped creature (?:gets [+-]\d+\/[+-]\d+ and )?has ([^.]+)/i);
    if (hasM) {
      const kws = extractKeywords(hasM[1]);
      if (kws.length) ef.grantKeywords = kws;
    }
    if (/when (?:this equipment|[a-z ]+) enters, attach it to (?:up to one )?target/i.test(o)) {
      ef.etbAttachAlly = true;
    }
  }

  // ---- PERMANENTS (CREATURES, ARTIFACTS, ENCHANTMENTS, EQUIPMENT) ----
  const sentences = o.split(/(?<=[.!?])\s+(?=[A-Z•{])|(?=\bWhen\b|\bWhenever\b|\bAt the beginning\b)/).map(s => s.trim()).filter(Boolean);

  for (const s of sentences) {
    if (/^when(?:ever)?\b[^.]*\benters\b/i.test(s) && !/another .* enters|a land .* enters|opponent.*enters/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.etb = mergeBlock(ef.etb, act);
    }
    if (/whenever another .*creature.* enters/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onOtherCreatureEtb = mergeBlock(ef.onOtherCreatureEtb, act);
    }
    if (/whenever you draw a card/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onDrawCard = mergeBlock(ef.onDrawCard, act);
    }
    if (/whenever you gain life/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onLifeGain = mergeBlock(ef.onLifeGain, act);
    }
    if (/landfall|whenever a land (?:you control )?enters/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onLandfall = mergeBlock(ef.onLandfall, act);
    }
    if (/whenever\b[^.]*\battacks?\b/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/whenever you attack/i.test(s)) ef.onTeamAttack = mergeBlock(ef.onTeamAttack, act);
        else ef.onAttack = mergeBlock(ef.onAttack, act);
      }
    }
    if (/deals? combat damage to (?:a player|an opponent)/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/whenever a creature you control|whenever one or more creatures you control/i.test(s)) {
          ef.onTeamCombatDamage = mergeBlock(ef.onTeamCombatDamage, act);
        } else {
          ef.onCombatDamage = mergeBlock(ef.onCombatDamage, act);
        }
      }
    }
    if (/\bdies\b/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/whenever another|whenever a creature/i.test(s)) ef.onOtherDies = mergeBlock(ef.onOtherDies, act);
        else ef.onDies = mergeBlock(ef.onDies, act);
      }
    }
    if (/at the beginning of combat/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onCombatStart = mergeBlock(ef.onCombatStart, act);
    } else if (/at the beginning of (?:your |each )?end step/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onEndStep = mergeBlock(ef.onEndStep, act);
    } else if (/at the beginning of (?:your |each )?(?:upkeep|first main phase)/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onUpkeep = mergeBlock(ef.onUpkeep, act);
    }
    if (/whenever you cast/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) {
        if (/instant or sorcery/i.test(s)) act.onlyInstantSorcery = true;
        else if (/artifact/i.test(s)) act.onlyArtifact = true;
        else if (/historic/i.test(s)) act.onlyHistoric = true;
        else if (/noncreature/i.test(s)) act.onlyNoncreature = true;
        ef.onCastSpell = mergeBlock(ef.onCastSpell, act);
      }
    }
    if (/whenever one or more tokens enter|whenever you create/i.test(s)) {
      const act = parseActionClause(s, card);
      if (hasAnyAction(act)) ef.onTokenCreated = mergeBlock(ef.onTokenCreated, act);
    }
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

  const acts = parseActivatedAbilities(o, card);
  if (acts.length > 0) {
    ef.activated = acts;
    enrichedActivated++;
  }

  if (/\bcreate\b.*\btoken|\bamass\b|\binvestigate\b/i.test(ol) && !JSON.stringify(ef).includes('token') && !JSON.stringify(ef).includes('amass')) {
    const fallbackToks = extractTokens(o, card);
    if (fallbackToks.length) {
      ef.etb = mergeBlock(ef.etb, fallbackToks.length === 1 ? { token: fallbackToks[0] } : { tokens: fallbackToks });
    }
  }

  const efJson = JSON.stringify(ef);
  if (efJson.includes('token') || efJson.includes('amass')) enrichedTokens++;
  card.effect = ef;
}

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
console.log('ENRICHMENT COMPLETE! Bespoke definitions:', Object.keys(BESPOKE).length, 'Total cards:', cards.length);
