const fs = require('fs');
const path = require('path');

const cardsPath = path.join(__dirname, '..', 'src', 'data', 'cards.js');
global.window = global;
require(cardsPath);

const M = global.MtgGame;

const KW_PT = {
  'Flying': 'Voar',
  'Reach': 'Alcance',
  'First strike': 'Iniciativa',
  'Double strike': 'Golpe Duplo',
  'Trample': 'Atropelar',
  'Lifelink': 'Vínculo com a Vida',
  'Deathtouch': 'Toque Mortífero',
  'Vigilance': 'Vigilância',
  'Haste': 'Ímpeto',
  'Menace': 'Ameaçar',
  'Indestructible': 'Indestrutível',
  'Hexproof': 'Resistência à Magia',
  'Flash': 'Lampejo',
  'Defender': 'Defensor',
  'Ward': 'Salvaguarda'
};

const TYPE_WORDS = [
  [/\bLegendary Planeswalker\b/g, 'Planeswalker Lendário'],
  [/\bLegendary Artifact Creature\b/g, 'Criatura Artefato Lendária'],
  [/\bLegendary Enchantment Creature\b/g, 'Criatura Encantamento Lendária'],
  [/\bLegendary Creature\b/g, 'Criatura Lendária'],
  [/\bLegendary Artifact\b/g, 'Artefato Lendário'],
  [/\bLegendary Enchantment\b/g, 'Encantamento Lendário'],
  [/\bLegendary Land\b/g, 'Terreno Lendário'],
  [/\bArtifact Creature\b/g, 'Criatura Artefato'],
  [/\bEnchantment Creature\b/g, 'Criatura Encantamento'],
  [/\bBasic Land\b/g, 'Terreno Básico'],
  [/\bCreature\b/g, 'Criatura'],
  [/\bArtifact\b/g, 'Artefato'],
  [/\bEnchantment\b/g, 'Encantamento'],
  [/\bInstant\b/g, 'Mágica Instantânea'],
  [/\bSorcery\b/g, 'Feitiço'],
  [/\bLand\b/g, 'Terreno'],
  [/\bEquipment\b/g, 'Equipamento'],
  [/\bVehicle\b/g, 'Veículo'],
  [/\bInfinity Stone\b/g, 'Joia do Infinito'],
  [/\bPlains\b/g, 'Planície'],
  [/\bIsland\b/g, 'Ilha'],
  [/\bSwamp\b/g, 'Pântano'],
  [/\bMountain\b/g, 'Montanha'],
  [/\bForest\b/g, 'Floresta'],
  [/\bHuman\b/g, 'Humano'],
  [/\bSoldier\b/g, 'Soldado'],
  [/\bMercenary\b/g, 'Mercenário'],
  [/\bSpider\b/g, 'Aranha'],
  [/\bHero\b/g, 'Herói'],
  [/\bVillain\b/g, 'Vilão'],
  [/\bSymbiote\b/g, 'Simbionte'],
  [/\bAssassin\b/g, 'Assassino'],
  [/\bWizard\b/g, 'Mago'],
  [/\bDragon\b/g, 'Dragão'],
  [/\bAngel\b/g, 'Anjo'],
  [/\bDemon\b/g, 'Demônio'],
  [/\bElf\b/g, 'Elfo'],
  [/\bDruid\b/g, 'Druida'],
  [/\bWarrior\b/g, 'Guerreiro'],
  [/\bKnight\b/g, 'Cavaleiro'],
  [/\bMonk\b/g, 'Monge'],
  [/\bCleric\b/g, 'Clérigo'],
  [/\bBird\b/g, 'Ave'],
  [/\bBeast\b/g, 'Fera'],
  [/\bCat\b/g, 'Felino'],
  [/\bRobot\b/g, 'Robô'],
  [/\bMutant\b/g, 'Mutante'],
  [/\bGod\b/g, 'Deus'],
  [/\bShaman\b/g, 'Xamã'],
  [/\bWarlock\b/g, 'Bruxo'],
  [/\bScout\b/g, 'Batedor'],
  [/\bAdvisor\b/g, 'Conselheiro'],
  [/\bScientist\b/g, 'Cientista'],
  [/\bPirate\b/g, 'Pirata'],
  [/\bHalfling\b/g, 'Pequenino'],
  [/\bConstruct\b/g, 'Constructo'],
  [/\bThopter\b/g, 'Tóptero'],
  [/\bNightmare\b/g, 'Pesadelo'],
  [/\bHorse\b/g, 'Cavalo'],
  [/\bCitizen\b/g, 'Cidadão'],
  [/\bBerserker\b/g, 'Furioso'],
  [/\bRogue\b/g, 'Ladino'],
  [/\bArtificer\b/g, 'Artífice'],
  [/\bIllusion\b/g, 'Ilusão'],
  [/\bBoar\b/g, 'Javali'],
  [/\bPeasant\b/g, 'Camponês'],
  [/\bElder\b/g, 'Ancião'],
  [/\bDwarf\b/g, 'Anão'],
  [/\bPilot\b/g, 'Piloto'],
  [/\bShapeshifter\b/g, 'Metamorfo'],
  [/\bWraith\b/g, 'Espectro'],
  [/\bZombie\b/g, 'Zumbi'],
  [/\bInsect\b/g, 'Inseto'],
  [/\bTime Lord\b/g, 'Senhor do Tempo'],
  [/\bDoctor\b/g, 'Doutor'],
  [/\bAstartes\b/g, 'Astartes'],
  [/\bNecron\b/g, 'Necron'],
  [/\bBear\b/g, 'Urso'],
  [/\bDog\b/g, 'Cão'],
  [/\bPhyrexian\b/g, 'Phyrexiano']
];

function translateTypeLine(tl) {
  let out = String(tl || '');
  TYPE_WORDS.forEach(([rx, rep]) => { out = out.replace(rx, rep); });
  return out;
}

const COLOR_MANA = { W: '{W}', U: '{U}', B: '{B}', R: '{R}', G: '{G}', C: '{C}', ANY: 'mana de qualquer cor' };
const COLOR_NAME = { W: 'Branco', U: 'Azul', B: 'Preto', R: 'Vermelho', G: 'Verde', C: 'Incolor' };

function describeTrigger(prefix, blk) {
  if (!blk) return '';
  const parts = [];
  if (blk.damageOpp) parts.push('causa ' + blk.damageOpp + ' de dano ao oponente');
  if (blk.drain) parts.push('drena ' + blk.drain + ' pontos de vida do oponente (ele perde ' + blk.drain + ' PV e você ganha +' + blk.drain + ' PV)');
  if (blk.heal) parts.push('você ganha +' + blk.heal + ' pontos de vida');
  if (blk.draw) parts.push('compre ' + blk.draw + ' carta' + (blk.draw > 1 ? 's' : ''));
  if (blk.buffSelf) parts.push('recebe +' + blk.buffSelf[0] + '/+' + blk.buffSelf[1] + ' permanente');
  if (blk.buffTeam) parts.push('todas as suas criaturas recebem +' + blk.buffTeam[0] + '/+' + blk.buffTeam[1]);
  if (blk.token) {
    const tkw = (blk.token.keywords || []).map(k => KW_PT[k] || k).join(', ');
    parts.push('cria uma ficha ' + blk.token.name + ' ' + blk.token.power + '/' + blk.token.toughness + (tkw ? ' com ' + tkw : ''));
  }
  if (blk.ramp) parts.push('coloca ' + blk.ramp + ' terreno básico no campo de batalha');
  if (blk.tapOpp) parts.push('vira até ' + blk.tapOpp + ' criatura' + (blk.tapOpp > 1 ? 's' : '') + ' inimiga' + (blk.tapOpp > 1 ? 's' : ''));
  if (blk.weakenOpp) parts.push('enfraquece a criatura inimiga mais forte em -' + blk.weakenOpp + '/-' + blk.weakenOpp);
  if (blk.destroyWeakest) parts.push('destrói a maior criatura inimiga');
  if (blk.oppDiscard) parts.push('o oponente descarta 1 carta');
  if (blk.reanimateOrDraw) parts.push('reanima uma criatura do cemitério (ou compra 1 carta)');
  if (!parts.length) return '';
  return prefix + ': ' + parts.join('; ') + '.';
}

function translateOracle(c) {
  const kwsPt = (c.keywords || []).map(k => KW_PT[k] || k);
  const lines = [];
  if (kwsPt.length) lines.push(kwsPt.join(', ') + '.');

  const ef = c.effect || {};

  if (c.type === 'Land') {
    const pr = ef.produces || ['ANY'];
    if (pr.includes('ANY')) {
      lines.push('{T}: Adiciona 1 mana de qualquer cor à sua reserva.');
    } else if (pr.length === 1) {
      lines.push('{T}: Adiciona ' + (COLOR_MANA[pr[0]] || '{C}') + ' à sua reserva de mana.');
    } else {
      lines.push('{T}: Adiciona ' + pr.map(x => COLOR_MANA[x] || x).join(' ou ') + ' à sua reserva de mana.');
    }
    if (ef.etbBuff && ef.etbBuff.unblockable) {
      lines.push('Passagem secreta para ataques furtivos.');
    }
    return lines.join('\n');
  }

  if (ef.kind === 'planeswalker') {
    lines.push('Lealdade inicial: ' + (c.loyalty || 4) + '. Ative 1 habilidade por turno na sua Fase Principal:');
    if (ef.plus) lines.push('• ' + ef.plus.label);
    if (ef.minus) lines.push('• ' + ef.minus.label);
    return lines.join('\n');
  }

  if (ef.kind === 'equipment') {
    const gkw = (ef.grantKeywords || []).map(k => KW_PT[k] || k);
    const bonuses = [];
    if (ef.power || ef.toughness) {
      const sp = (ef.power >= 0 ? '+' : '') + (ef.power || 0);
      const st = (ef.toughness >= 0 ? '+' : '') + (ef.toughness || 0);
      bonuses.push(sp + '/' + st);
    }
    if (gkw.length) bonuses.push(gkw.join(' e '));
    lines.push('Equipar {' + (ef.equipCost !== undefined ? ef.equipCost : 2) + '}: A criatura equipada recebe ' + (bonuses.join(' e ') || '+2/+2') + '.');
    if (ef.drawOnHit) lines.push('Sempre que a criatura equipada causar dano de combate ao oponente, compre 1 carta.');
    if (ef.drawOnDeath) lines.push('Quando a criatura equipada morrer, compre ' + ef.drawOnDeath + ' cartas.');
    return lines.join('\n');
  }

  if (ef.kind === 'manaArtifact') {
    const amt = ef.amount || 1;
    if (ef.color === 'ANY') lines.push('{T}: Adiciona ' + amt + ' mana de qualquer cor.');
    else lines.push('{T}: Adiciona ' + '{C}'.repeat(amt) + ' à sua reserva de mana.');
    return lines.join('\n');
  }

  if (ef.kind === 'manaDork') {
    if (ef.color === 'ANY') lines.push('{T}: Adiciona 1 mana de qualquer cor.');
    else lines.push('{T}: Adiciona ' + (COLOR_MANA[ef.color] || '{G}') + '.');
    return lines.join('\n');
  }

  if (ef.kind === 'etbArtifact') {
    const parts = [];
    if (ef.draw) parts.push('compre ' + ef.draw + ' carta' + (ef.draw > 1 ? 's' : ''));
    if (ef.heal) parts.push('ganhe +' + ef.heal + ' pontos de vida');
    if (ef.damageOpp) parts.push('cause ' + ef.damageOpp + ' de dano ao oponente');
    if (ef.shieldTurn) parts.push('você fica protegido contra todo dano até seu próximo turno');
    if (ef.token) parts.push('cria ficha ' + ef.token.name + ' ' + ef.token.power + '/' + ef.token.toughness);
    if (parts.length) lines.push('Ao entrar no campo de batalha: ' + parts.join('; ') + '.');
    return lines.join('\n');
  }

  if (ef.kind === 'enchantment') {
    if (ef.teamPower || ef.teamToughness) {
      lines.push('Suas criaturas recebem +' + (ef.teamPower || 0) + '/+' + (ef.teamToughness || 0) + ' enquanto este encantamento estiver em campo.');
    }
    if (ef.etbDamageOpp) lines.push('Ao entrar em campo, causa ' + ef.etbDamageOpp + ' de dano ao oponente.');
    if (ef.draw) lines.push('Ao entrar em campo, compre ' + ef.draw + ' carta.');
    if (ef.etbDestroy) lines.push('Ao entrar em campo, destrói a maior criatura inimiga.');
    if (ef.etbToken) lines.push('Ao entrar em campo, cria uma ficha ' + ef.etbToken.name + ' ' + ef.etbToken.power + '/' + ef.etbToken.toughness + '.');
    return lines.join('\n');
  }

  if (ef.kind === 'damage') {
    lines.push('Causa ' + ef.amount + ' de dano a qualquer alvo (criatura inimiga ou jogador oponente).');
    return lines.join('\n');
  }
  if (ef.kind === 'destroy') {
    lines.push('Destrói a criatura alvo.');
    return lines.join('\n');
  }
  if (ef.kind === 'exile') {
    lines.push('Exila a criatura alvo.' + (ef.oppHealPower ? ' O controlador dela ganha vida igual ao poder da criatura.' : ''));
    return lines.join('\n');
  }
  if (ef.kind === 'wipe') {
    if (ef.oneSided) lines.push('Destrói TODAS as criaturas que o oponente controla.');
    else if (ef.reanimateSelf) lines.push('Destrói todas as criaturas em campo e reanima a criatura mais forte do seu cemitério.');
    else lines.push('Destrói TODAS as criaturas no campo de batalha.');
    return lines.join('\n');
  }
  if (ef.kind === 'counterOrBounce') {
    lines.push('Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio).' + (ef.draw ? ' Compre +' + ef.draw + ' carta.' : ''));
    return lines.join('\n');
  }
  if (ef.kind === 'bounceAllOpp') {
    lines.push('Devolve TODAS as criaturas do oponente para a mão dele.');
    return lines.join('\n');
  }
  if (ef.kind === 'pump') {
    const gkw = (ef.grantKeywords || []).map(k => KW_PT[k] || k);
    lines.push('A criatura aliada alvo recebe +' + ef.power + '/+' + ef.toughness + (gkw.length ? ' e ganha ' + gkw.join(', ') : '') + ' até o final do turno.' + (ef.draw ? ' Compre ' + ef.draw + ' carta.' : ''));
    return lines.join('\n');
  }
  if (ef.kind === 'draw') {
    let s = 'Compre ' + (ef.amount || 1) + ' carta' + ((ef.amount || 1) > 1 ? 's' : '') + '.';
    if (ef.lifeLoss) s += ' Você perde ' + ef.lifeLoss + ' pontos de vida.';
    if (ef.heal) s += ' Ganhe +' + ef.heal + ' ponto de vida.';
    if (ef.bonusMana) s += ' Cria ' + ef.bonusMana + ' Tesouros (+' + ef.bonusMana + ' de mana nesta rodada).';
    lines.push(s);
    return lines.join('\n');
  }
  if (ef.kind === 'extraLandDraw') {
    lines.push('Você pode baixar +' + (ef.extraLands || 1) + ' terreno adicional da sua mão neste turno. Compre ' + (ef.draw || 1) + ' carta.');
    return lines.join('\n');
  }
  if (ef.kind === 'ramp') {
    if (ef.toHand && ef.toBattlefield) {
      lines.push('Escolha até ' + (ef.toBattlefield + ef.toHand) + ' terrenos do seu grimório: coloque ' + ef.toBattlefield + ' direto no campo de batalha e ' + ef.toHand + ' na sua mão. Depois embaralhe.');
    } else {
      lines.push('Escolha até ' + (ef.lands || 1) + ' terreno' + ((ef.lands || 1) > 1 ? 's' : '') + ' do seu grimório e coloque direto no campo de batalha. Depois embaralhe.' + (ef.draw ? ' Compre 1 carta.' : ''));
    }
    return lines.join('\n');
  }
  if (ef.kind === 'manaBurst') {
    lines.push('Adiciona ' + '{B}'.repeat(ef.amount || 3) + ' à sua reserva de mana neste turno.');
    return lines.join('\n');
  }
  if (ef.kind === 'reanimate') {
    lines.push('Retorna a criatura mais poderosa do seu cemitério direto para o campo de batalha.');
    return lines.join('\n');
  }

  // Creatures
  if (ef.etb) lines.push(describeTrigger('Ao entrar no campo', ef.etb));
  if (ef.onAttack) lines.push(describeTrigger('Ao atacar', ef.onAttack));
  if (c.id === 'nightmare') lines.push('O poder e a resistência de Nightmare são iguais ao número de terrenos que você controla.');
  if (c.name.includes('Tifa Lockhart')) lines.push('Aterrissagem: Sempre que você baixar um terreno, Tifa recebe +2/+0 até o final do turno.');
  if (!lines.length && c.type === 'Creature') {
    lines.push('Criatura de combate (' + c.power + '/' + c.toughness + ').');
  }
  return lines.join('\n');
}

const enriched = M.CARDS.map(c => {
  const keywordsPt = (c.keywords || []).map(k => KW_PT[k] || k);
  let effect = c.effect;
  if (c.id === 'cultivate') {
    effect = { kind: 'ramp', lands: 2, toBattlefield: 1, toHand: 1 };
  } else if (c.id === 'explore') {
    effect = { kind: 'extraLandDraw', extraLands: 1, draw: 1 };
  } else if (c.id === 'nissa-s-expedition' || c.id === 'harrow') {
    effect = { kind: 'ramp', lands: 2, toBattlefield: 2, toHand: 0 };
  }
  const updated = Object.assign({}, c, { effect });
  return Object.assign(updated, {
    typeLinePt: translateTypeLine(updated.typeLine),
    keywordsPt,
    oraclePt: translateOracle(updated)
  });
});

const outContent = `(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  const MANA_COLORS = ${JSON.stringify(M.MANA_COLORS, null, 2)};

  const COLLABS = ${JSON.stringify(M.COLLABS, null, 2)};

  const KEYWORDS_PT = ${JSON.stringify(KW_PT, null, 2)};

  // 249 Real MTG Cards from Scryfall API + PT-BR Official Translations
  const CARDS = ${JSON.stringify(enriched, null, 2)};

  const CARDS_BY_ID = {};
  const CARDS_BY_NAME = {};
  CARDS.forEach(function (c) {
    CARDS_BY_ID[c.id] = c;
    CARDS_BY_NAME[c.name.toLowerCase()] = c;
  });

  MtgGame.MANA_COLORS = MANA_COLORS;
  MtgGame.COLLABS = COLLABS;
  MtgGame.KEYWORDS_PT = KEYWORDS_PT;
  MtgGame.CARDS = CARDS;
  MtgGame.CARDS_BY_ID = CARDS_BY_ID;
  MtgGame.CARDS_BY_NAME = CARDS_BY_NAME;
  MtgGame.CUSTOM_ART = {};
})(window);
`;

fs.writeFileSync(cardsPath, outContent, 'utf8');
console.log('Translated all', enriched.length, 'cards to PT-BR!');
// Show 6 samples
['cloud-ex-soldier','buster-sword','peter-parker','sephiroth-fabled-soldier','swords-to-plowshares','garruk-apex-predator'].forEach(id => {
  const c = enriched.find(x => x.id === id);
  if (c) console.log('---', c.name, '|', c.typeLinePt, '\n   ', c.oraclePt.replace(/\n/g, ' / '));
});
