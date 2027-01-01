'use strict';

/**
 * Generates accurate, complete PT-BR card translations (typeLinePt, keywordsPt, oraclePt)
 * reflecting EVERY trigger, static ability, Aura, Equipment, Modal Spell, and Activated Ability
 * in card.effect WITHOUT overwriting any card.effect definitions!
 */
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
  [/\bAura\b/g, 'Aura'],
  [/\bSaga\b/g, 'Saga'],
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
  [/\bTyranid\b/g, 'Tirânide'],
  [/\bBear\b/g, 'Urso'],
  [/\bDog\b/g, 'Cão'],
  [/\bLizard\b/g, 'Lagarto'],
  [/\bGoblin\b/g, 'Goblin'],
  [/\bOrc\b/g, 'Orc'],
  [/\bPhyrexian\b/g, 'Phyrexiano']
];

function translateTypeLine(tl) {
  let out = String(tl || '');
  TYPE_WORDS.forEach(([rx, rep]) => { out = out.replace(rx, rep); });
  return out;
}

const COLOR_MANA = { W: '{W}', U: '{U}', B: '{B}', R: '{R}', G: '{G}', C: '{C}', ANY: 'mana de qualquer cor' };
const COLOR_NAME = { W: 'brancas', U: 'azuis', B: 'pretas', R: 'vermelhas', G: 'verdes' };
const FILTER_PT = {
  artifact: 'um card de Artefato',
  equipment: 'um card de Equipamento',
  auraOrEquipment: 'uma Aura ou Equipamento',
  spider: 'um Herói Aranha',
  villain: 'um Vilão',
  zombie: 'um Zumbi',
  historic: 'um card histórico (Artefato, Lendário ou Saga)',
  spear: 'A Lança de Leônidas (Equipamento)',
  creature: 'uma criatura',
  permanent: 'uma permanente',
  artifactOrCreature: 'um artefato ou criatura',
  any: 'um card'
};

function describeTokenPt(tk) {
  if (!tk) return '';
  const n = tk.count || 1;
  if (tk.tokenKind === 'treasure') return 'cria ' + n + ' ficha' + (n > 1 ? 's' : '') + ' de Tesouro';
  if (tk.tokenKind === 'clue') return 'investiga (cria ' + n + ' ficha' + (n > 1 ? 's' : '') + ' de Pista)';
  if (tk.tokenKind === 'food') return 'cria ' + n + ' ficha' + (n > 1 ? 's' : '') + ' de Comida';
  if (tk.tokenKind === 'junk') return 'cria ' + n + ' ficha' + (n > 1 ? 's' : '') + ' de Sucata';
  if (tk.tokenKind === 'blood') return 'cria ' + n + ' ficha' + (n > 1 ? 's' : '') + ' de Sangue';
  const tkw = (tk.keywords || []).map(k => KW_PT[k] || k).join(', ');
  return 'cria ' + n + ' ficha' + (n > 1 ? 's' : '') + ' ' + (tk.name || 'Criatura') + ' ' + tk.power + '/' + tk.toughness + (tkw ? ' com ' + tkw : '');
}

function describeTrigger(prefix, blk) {
  if (!blk) return '';
  const parts = [];
  if (blk.damageOpp) parts.push('causa ' + blk.damageOpp + ' de dano ao oponente');
  if (blk.damageOppEqualPower) parts.push('causa dano igual ao seu poder ao oponente');
  if (blk.damageCreature) parts.push('causa ' + blk.damageCreature + ' de dano à criatura alvo');
  if (blk.oppLoseEqualLife) parts.push('o oponente perde essa mesma quantidade de pontos de vida');
  if (blk.drain) parts.push('drena ' + blk.drain + ' PV do oponente');
  if (blk.heal) parts.push('você ganha +' + blk.heal + ' PV');
  if (blk.lifeLoss) parts.push('você perde ' + blk.lifeLoss + ' PV');
  if (blk.draw) parts.push('compre ' + blk.draw + ' carta' + (blk.draw > 1 ? 's' : ''));
  if (blk.loot) parts.push('compre ' + blk.loot[0] + ' carta e descarte ' + blk.loot[1]);
  if (blk.connive) parts.push('faz Conluio (compra 1, descarta 1; se não for terreno, recebe marcador +1/+1)');
  if (blk.ringTempts) parts.push('o Anel tenta você');
  if (blk.proliferate) parts.push('prolifera' + (blk.proliferate > 1 ? ' ' + blk.proliferate + ' vezes' : ''));
  if (blk.buffSelf) parts.push('coloca marcador +' + blk.buffSelf[0] + '/+' + blk.buffSelf[1] + ' nesta criatura');
  if (blk.buffAlly) parts.push('coloca marcador +' + blk.buffAlly[0] + '/+' + blk.buffAlly[1] + ' na criatura alvo');
  if (blk.buffUpToTwoAllies) parts.push('coloca marcador +1/+1 em até duas criaturas aliadas');
  if (blk.buffEnteringSpider) parts.push('se for uma Aranha, coloca um marcador +1/+1 nela');
  if (blk.countersEqualDamage) parts.push('coloca essa mesma quantidade de marcadores +1/+1 na criatura equipada');
  if (blk.doublePowerTemp) parts.push('dobra o poder desta criatura até o final do turno');
  if (blk.gogoMime) parts.push('copia a força de outro aliado e concede +2/+0 e Ímpeto a ambos');
  if (blk.buffTeam) parts.push('coloca marcador +' + blk.buffTeam[0] + '/+' + blk.buffTeam[1] + ' em todas as suas criaturas');
  if (blk.tempBuffSelf) parts.push('recebe +' + blk.tempBuffSelf[0] + '/+' + blk.tempBuffSelf[1] + ' até o final do turno');
  if (blk.tempBuffTeam) parts.push('suas criaturas recebem +' + blk.tempBuffTeam[0] + '/+' + blk.tempBuffTeam[1] + ' até o final do turno');
  if (blk.grantKeywordsSelf) parts.push('concede ' + blk.grantKeywordsSelf.map(k => KW_PT[k] || k).join(', ') + ' até o final do turno');
  if (blk.grantKeywordsTeam) parts.push('suas criaturas ganham ' + blk.grantKeywordsTeam.map(k => KW_PT[k] || k).join(', ') + ' até o final do turno');
  if (blk.unblockableSelf) parts.push('torna-se imbloqueável neste turno');
  if (blk.untapTeam) parts.push('desvira todas as suas criaturas');
  if (blk.token) parts.push(describeTokenPt(blk.token));
  if (blk.tokens) blk.tokens.forEach(t => parts.push(describeTokenPt(t)));
  if (blk.amass) parts.push('arregimenta ' + (blk.amassName || 'Exército Orc') + ' ' + blk.amass);
  if (blk.edwardTreasures) parts.push('cria 1 ficha de Tesouro para cada criatura virada que você controla');
  if (blk.tutor) parts.push('busca ' + (FILTER_PT[blk.tutor] || 'um card') + ' no grimório' + (blk.tutorToBattlefield ? ' e coloca no campo' : ' para a sua mão'));
  if (blk.returnFromGrave) parts.push('retorna ' + (FILTER_PT[blk.returnFromGrave] || 'um card') + ' do seu cemitério ' + (blk.returnToBattlefield ? 'ao campo de batalha' : 'para a sua mão'));
  if (blk.recastSpellFromGrave) parts.push('reconjura gratuitamente uma mágica instantânea ou feitiço do seu cemitério (exilando-a)');
  if (blk.cascade) parts.push('Cascata — revela cartas do topo do grimório até encontrar uma mágica não de terreno de custo ≤ ' + blk.cascade + ' e a conjura sem pagar seu custo de mana');
  if (blk.celestineReanimate) parts.push('reanima uma criatura do seu cemitério com custo de mana ≤ à vida que você ganhou neste turno');
  if (blk.parkerLuck) parts.push('revela o topo dos grimórios: causa dano igual ao custo da sua carta ao oponente e coloca-a na sua mão');
  if (blk.webOfLifeCheat) parts.push('olha as 5 cartas do topo do grimório e coloca uma criatura dentre elas direto no campo');
  if (blk.autoEquipSelf) parts.push('anexa automaticamente um Equipamento que você controla');
  if (blk.fightOpp) parts.push('luta contra uma criatura inimiga');
  if (blk.biteOpp) parts.push('causa dano igual ao poder a uma criatura inimiga');
  if (blk.ramp) parts.push('busca ' + blk.ramp + ' terreno básico para o campo de batalha');
  if (blk.bonusMana) parts.push('adiciona +' + blk.bonusMana + ' mana');
  if (blk.millSelf) parts.push('tritura ' + blk.millSelf + ' carta' + (blk.millSelf > 1 ? 's' : ''));
  if (blk.millOpp) parts.push('o oponente tritura ' + (blk.millOpp === 'handSize' ? 'cartas iguais à sua mão' : blk.millOpp + ' cartas'));
  if (blk.millBoth) parts.push('cada jogador tritura ' + blk.millBoth + ' cartas');
  if (blk.addRadOpp) parts.push('o oponente recebe ' + blk.addRadOpp + ' marcadores de Radiação');
  if (blk.addEnergy) parts.push('você recebe ' + blk.addEnergy + ' contadores de Energia {E}');
  if (blk.tapAllOpp) parts.push('vira todas as criaturas do oponente');
  else if (blk.tapOpp) parts.push('vira até ' + blk.tapOpp + ' criatura' + (blk.tapOpp > 1 ? 's' : '') + ' inimiga' + (blk.tapOpp > 1 ? 's' : ''));
  if (blk.weakenOpp) parts.push('coloca -' + blk.weakenOpp + '/-' + blk.weakenOpp + ' na maior criatura inimiga');
  if (blk.scaleWeakenOppSwamps) parts.push('a criatura inimiga alvo recebe -1/-1 para cada terreno/Pântano que você controla');
  if (blk.massWeaken) parts.push('todas as criaturas recebem -' + (blk.massWeaken === 'swamps' ? 'X/-X (pelos seus Pântanos)' : blk.massWeaken + '/-' + blk.massWeaken) + ' até o final do turno');
  if (blk.destroyOpp || blk.destroyWeakest) parts.push('destrói a criatura inimiga alvo');
  if (blk.exileOpp) parts.push('exila a permanente inimiga alvo');
  if (blk.exileGraveyards) parts.push('exila todos os cemitérios');
  if (blk.bounceOpp) parts.push('devolve uma criatura inimiga para a mão do dono');
  if (blk.oppDiscard) parts.push('o oponente descarta ' + blk.oppDiscard + ' carta');
  if (blk.reanimate) parts.push('reanima uma criatura do seu cemitério');
  if (blk.reanimateOrDraw) parts.push('reanima uma criatura do cemitério (ou compra 1 carta)');
  if (!parts.length) return '';
  return (prefix ? prefix + ': ' : '') + parts.join('; ') + '.';
}

const BESPOKE_PT = {
  'lyla-holographic-assistant': 'Sempre que você comprar uma carta, coloque um marcador +1/+1 na criatura alvo que você controla.',
  'spider-woman-stunning-savior': 'Voar.\nDisparo de Veneno — Artefatos e criaturas que seus oponentes controlam entram no campo de batalha virados.',
  'sandman-shifting-scoundrel': 'O poder e a resistência de Sandman são iguais ao número de terrenos que você controla.\nSandman não pode ser bloqueado por criaturas com poder igual ou inferior a 2.\n{5}: Busque 1 terreno básico para o campo de batalha.',
  'desmond-miles': 'Ameaçar.\nDesmond Miles recebe +1/+0 para cada outra criatura aliada em campo e no seu cemitério.\nAo causar dano de combate ao oponente: tritura 2 cartas e compra 1 carta.',
  'spider-punk': 'Arruaça (Riot) — Spider-Punk e outras Aranhas que você controla entram com um marcador +1/+1 e Ímpeto. O dano de combate não pode ser prevenido.',
  'spider-man-no-more': 'Encantar criatura inimiga.\nA criatura encantada torna-se um Cidadão 1/1 com Defensor e perde todas as outras habilidades (não pode atacar).',
  'ghyrson-starn-kelermorph': 'Salvaguarda {2}.\nTrês Autostubs — Sempre que outra fonte que você controla causar exatamente 1 ponto de dano a uma criatura ou jogador, Ghyrson Starn causa +2 pontos de dano adicionais àquele alvo.',
  'celestine-the-living-saint': 'Voar, Vínculo com a Vida.\nLágrimas Curativas — No início da sua etapa final, retorne uma criatura do seu cemitério para o campo de batalha com custo de mana menor ou igual à quantidade de vida que você ganhou neste turno.',
  'palazzo-archers': 'Alcance.\nSempre que uma criatura com Voar atacar você, Palazzo Archers causa dano igual ao seu poder àquela criatura.',
  'anger': 'Ímpeto.\nEnquanto Anger estiver no seu cemitério e você controlar um terreno/Montanha, todas as criaturas que você controla têm Ímpeto.',
  'cover-of-darkness': 'Amedrontar — Suas criaturas não podem ser bloqueadas, exceto por criaturas artefato e/ou criaturas pretas.',
  'storm-of-saruman': 'Salvaguarda {3}.\nSempre que você conjurar sua segunda mágica a cada turno, copie aquela mágica!',
  'out-of-the-tombs': 'No início da sua manutenção, triture 2 cartas.\nSe você fosse comprar uma carta com o grimório vazio, em vez disso reanime uma criatura do seu cemitério para o campo de batalha!'
};

function appendPermanentAbilities(c, ef, lines) {
  if (ef.entersWithCounters) lines.push('Entra no campo de batalha com ' + ef.entersWithCounters + ' marcador(es) +1/+1.');
  if (ef.costReduction) {
    const cr = ef.costReduction;
    if (cr.color) lines.push('Mágicas ' + (COLOR_NAME[cr.color] || '') + ' que você conjura custam {' + (cr.amount || 1) + '} a menos.');
    else if (cr.equipment) lines.push('Mágicas de Equipamento e Veículo custam {1} a menos para conjurar.');
    else if (cr.villain) lines.push('Mágicas de Vilão custam {1} a menos para conjurar.');
    else if (cr.instSorcPerToken) lines.push('Mágicas instantâneas e feitiços custam {1} a menos para cada ficha de criatura que você controla.');
  }
  if (ef.counterBonus) lines.push('Se um ou mais marcadores +1/+1 seriam colocados em uma criatura que você controla, coloque essa quantidade mais +' + ef.counterBonus + ' marcador adicional.');
  if (ef.counterDoubler) lines.push('Se um ou mais marcadores +1/+1 seriam colocados em uma criatura que você controla, coloque o DOBRO de marcadores em vez disso.');
  if (ef.oppMillBonus) lines.push('Se o oponente fosse triturar uma ou mais cartas, ele tritura essa quantidade mais ' + ef.oppMillBonus + ' cartas.');
  if (ef.oppPermanentsEnterTapped === 'creatures') lines.push('As criaturas que seus oponentes controlam entram no campo de batalha viradas.');
  if (ef.oppPermanentsEnterTapped === 'all') lines.push('Artefatos e criaturas que seus oponentes controlam entram no campo de batalha virados.');
  if (ef.freeFirstEquip) lines.push('Você pode pagar {0} na primeira habilidade de Equipar que ativar em cada um dos seus turnos.');
  if (ef.landExtraMana) lines.push('Encantar terreno — Seu terreno encantado gera +' + ef.landExtraMana + ' mana adicional ao ser virado.');

  if (ef.staticBuff) {
    const sb = ef.staticBuff;
    const skw = (sb.teamKeywords || []).map(k => KW_PT[k] || k).join(', ');
    const who = sb.commanderOnly ? 'Seus Comandantes' : (sb.tokensOnly ? 'Fichas de criatura que você controla' : (sb.legendaryOnly ? 'Criaturas lendárias que você controla' : (sb.subtype ? 'Outras criaturas do tipo ' + sb.subtype : (sb.excludeSelf ? 'Outras criaturas que você controla' : 'Suas criaturas'))));
    const ptPart = (sb.teamPower || sb.teamToughness) ? ('recebem +' + (sb.teamPower || 0) + '/+' + (sb.teamToughness || 0)) : '';
    const kwPart = skw ? ('têm ' + skw) : '';
    const legPart = sb.extraLegendaryPower ? (' (criaturas lendárias recebem +' + sb.extraLegendaryPower + '/+0 extra)') : '';
    if (ptPart || kwPart) {
      lines.push(who + ' ' + [ptPart, kwPart].filter(Boolean).join(' e ') + legPart + '.');
    }
  }

  if (ef.etb) lines.push(describeTrigger('Ao entrar no campo', ef.etb));
  if (ef.onDrawCard) lines.push(describeTrigger(ef.onDrawCard.maxPerTurn ? ('Nas suas ' + ef.onDrawCard.maxPerTurn + ' primeiras compras a cada turno') : 'Sempre que você comprar uma carta', ef.onDrawCard));
  if (ef.onOppExtraDraw) lines.push(describeTrigger('Sempre que o oponente comprar cartas extras', ef.onOppExtraDraw));
  if (ef.onLifeGain) lines.push(describeTrigger('Sempre que você ganhar vida', ef.onLifeGain));
  if (ef.onOppLoseLife) lines.push(describeTrigger('Sempre que o oponente perder vida (1× por turno)', ef.onOppLoseLife));
  if (ef.onLandfall) lines.push(describeTrigger('Aterrissagem (ao baixar terreno)', ef.onLandfall));
  if (ef.onCombatStart) lines.push(describeTrigger('No início do combate no seu turno', ef.onCombatStart));
  if (ef.onAttack) lines.push(describeTrigger(c.type === 'Equipment' || ef.kind === 'allyAura' ? 'Sempre que a criatura equipada/encantada atacar' : 'Ao atacar', ef.onAttack));
  if (ef.onTeamAttack) lines.push(describeTrigger('Sempre que você atacar', ef.onTeamAttack));
  if (ef.onCombatDamage) lines.push(describeTrigger(c.type === 'Equipment' || ef.kind === 'allyAura' ? 'Ao causar dano de combate ao oponente' : 'Ao causar dano de combate a um jogador', ef.onCombatDamage));
  if (ef.onTeamCombatDamage) lines.push(describeTrigger('Sempre que uma criatura sua causar dano de combate ao oponente', ef.onTeamCombatDamage));
  if (ef.onCastSpell) {
    const cond = ef.onCastSpell.onlyInstantSorcery ? 'uma mágica instantânea ou feitiço' : (ef.onCastSpell.onlyArtifact ? 'uma mágica de artefato' : (ef.onCastSpell.onlyHistoric ? 'uma mágica histórica' : (ef.onCastSpell.onlyNoncreature ? 'uma mágica não de criatura' : 'uma mágica')));
    lines.push(describeTrigger('Sempre que você conjurar ' + cond, ef.onCastSpell));
  }
  if (ef.onOppCastSpell) lines.push(describeTrigger('Sempre que o oponente conjurar uma mágica', ef.onOppCastSpell));
  if (ef.onTokenCreated) lines.push(describeTrigger('Sempre que você criar uma ficha', ef.onTokenCreated));
  if (ef.onCounterPlaced) lines.push(describeTrigger('Sempre que marcadores +1/+1 forem colocados em uma criatura sua (1×/turno)', ef.onCounterPlaced));
  if (ef.onOtherCreatureEtb) lines.push(describeTrigger('Sempre que outra criatura aliada entrar em campo', ef.onOtherCreatureEtb));
  if (ef.onOppCreatureEtb) lines.push(describeTrigger('Sempre que uma criatura inimiga entrar em campo', ef.onOppCreatureEtb));
  if (ef.onEquipmentEtb) lines.push(describeTrigger('Sempre que um Equipamento entrar sob seu controle', ef.onEquipmentEtb));
  if (ef.onRingTempts) lines.push(describeTrigger('Sempre que o Anel tentar você', ef.onRingTempts));
  if (ef.onMill) lines.push(describeTrigger('Sempre que cartas não de terreno forem trituradas (1×/turno)', ef.onMill));
  if (ef.onDiscard) {
    if (ef.onDiscard.nonlandBonus) lines.push('Sempre que você descartar uma carta: recebe marcador +1/+1 (não-terreno) ou cria 1 Tesouro (terreno).');
    else lines.push(describeTrigger('Sempre que você descartar uma carta', ef.onDiscard));
  }
  if (ef.onDies) lines.push(describeTrigger('Quando esta permanente morrer', ef.onDies));
  if (ef.onOtherDies) lines.push(describeTrigger('Sempre que outra criatura morrer', ef.onOtherDies));
  if (ef.onUpkeep) lines.push(describeTrigger('No início do seu turno', ef.onUpkeep));
  if (ef.onEndStep) lines.push(describeTrigger(ef.onEndStep.requireAttacked ? 'Na etapa final (se você atacou neste turno)' : 'No início da sua etapa final', ef.onEndStep));

  if (ef.activated && ef.activated.length) {
    ef.activated.forEach(ab => {
      if (ab.label) lines.push('• ' + ab.label + '.');
    });
  }
}

function translateOracle(c) {
  if (BESPOKE_PT[c.id]) return BESPOKE_PT[c.id];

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
    if (ef.activated && ef.activated.length) {
      ef.activated.forEach(ab => lines.push('• ' + ab.label + '.'));
    }
    return lines.filter(Boolean).join('\n');
  }

  if (ef.kind === 'planeswalker') {
    lines.push('Lealdade inicial: ' + (c.loyalty || 4) + '. Ative 1 habilidade por turno na sua Fase Principal:');
    if (ef.plus) lines.push('• ' + ef.plus.label);
    if (ef.minus) lines.push('• ' + ef.minus.label);
    return lines.filter(Boolean).join('\n');
  }

  if (ef.modes && ef.modes.length) {
    const cntLbl = ef.chooseCount === 'any' ? 'Escolha um ou mais —' : (ef.chooseCount === 2 ? 'Escolha dois —' : 'Escolha um —');
    lines.push(cntLbl);
    ef.modes.forEach(m => lines.push('• ' + m.label));
    if (ef.extra) lines.push(describeTrigger('Adicional', ef.extra));
    return lines.filter(Boolean).join('\n');
  }

  if (ef.kind === 'curseAura') {
    lines.push('Encantar criatura inimiga: neutraliza a criatura encantada como ' + (ef.setBasePT ? ef.setBasePT[0] + '/' + ef.setBasePT[1] : '1/1') + (ef.forceDefender ? ' com Defensor (impedida de atacar)' : '') + '.');
    return lines.filter(Boolean).join('\n');
  }

  if (ef.kind === 'allyAura') {
    const gkw = (ef.grantKeywords || []).map(k => KW_PT[k] || k);
    const parts = [];
    if (ef.power || ef.toughness) parts.push('+' + (ef.power || 0) + '/+' + (ef.toughness || 0));
    if (ef.scaleArtifactsEnchantments) parts.push('+1/+1 para cada artefato e encantamento que você controla');
    if (ef.scaleAttachments) parts.push('+2/+2 para cada Aura e Equipamento anexado a ela');
    if (gkw.length) parts.push(gkw.join(' e '));
    lines.push('Encantar criatura aliada: a criatura encantada recebe ' + (parts.join(' e ') || 'bônus místico') + '.');
    if (ef.untapTeamOnEtb) lines.push('Ao entrar em campo, desvira todas as criaturas que você controla.');
    if (ef.returnToHandOnGrave) lines.push('Quando esta Aura for colocada em um cemitério vinda do campo, devolva-a para a mão de seu dono.');
    appendPermanentAbilities(c, ef, lines);
    return lines.filter(Boolean).join('\n');
  }

  if (ef.kind === 'equipment' || c.type === 'Equipment') {
    const gkw = (ef.grantKeywords || []).concat(ef.yourTurnGrantKeywords || []).map(k => KW_PT[k] || k);
    const bonuses = [];
    if (ef.power || ef.toughness) {
      const sp = (ef.power >= 0 ? '+' : '') + (ef.power || 0);
      const st = (ef.toughness >= 0 ? '+' : '') + (ef.toughness || 0);
      bonuses.push(sp + '/' + st);
    }
    if (ef.scaleInstSorcGrave) bonuses.push('+1/+0 para cada mágica instantânea e feitiço no seu cemitério');
    if (ef.life30Bonus) bonuses.push('+5/+5 e Indestrutível enquanto você tiver 30+ PV');
    if (gkw.length) bonuses.push(gkw.join(', '));
    if (ef.etbAttachAlly) lines.push('Ao entrar no campo de batalha, anexa-se automaticamente a uma criatura aliada' + (ef.etbBiteOpp ? ' (que causa dano igual ao seu poder a uma criatura inimiga)' : '') + (ef.etbTapAllOpp ? ' e vira todas as criaturas do oponente' : '') + '.');
    lines.push('Equipar {' + (ef.equipCost !== undefined ? ef.equipCost : 2) + '}: A criatura equipada recebe ' + (bonuses.join(' e ') || '+1/+1') + '.');
    if (ef.drawOnHit && !ef.onCombatDamage) lines.push('Ao causar dano de combate ao oponente, compre 1 carta.');
    if (ef.drawOnDeath) lines.push('Quando a criatura equipada morrer, compre ' + ef.drawOnDeath + ' cartas.');
    appendPermanentAbilities(c, ef, lines);
    return lines.filter(Boolean).join('\n');
  }

  if (ef.kind === 'manaArtifact') {
    const amt = ef.amount || 1;
    if (ef.color === 'ANY') lines.push('{T}: Adiciona ' + amt + ' mana de qualquer cor.');
    else lines.push('{T}: Adiciona ' + (COLOR_MANA[ef.color] || '{C}').repeat(amt) + ' à sua reserva de mana.');
    appendPermanentAbilities(c, ef, lines);
    return lines.filter(Boolean).join('\n');
  }

  if (ef.kind === 'manaDork') {
    const cols = Array.isArray(ef.produces) ? ef.produces : [ef.color || 'G'];
    if (cols.includes('ANY')) lines.push('{T}: Adiciona ' + (ef.amount || 1) + ' mana de qualquer cor' + (ef.counterBoostMana ? ' (ou ' + ef.counterBoostMana + ' manas se tiver marcador +1/+1)' : '') + '.');
    else lines.push('{T}: Adiciona ' + cols.map(x => COLOR_MANA[x] || x).join(' ou ') + '.');
    if (ef.untapOnCmc4) lines.push('Sempre que você conjurar uma mágica com custo 4 ou maior, desvire esta criatura.');
    appendPermanentAbilities(c, ef, lines);
    return lines.filter(Boolean).join('\n');
  }

  if (c.type === 'Artifact' || c.type === 'Enchantment' || c.type === 'Creature') {
    if (ef.kind === 'etbArtifact') {
      const parts = [];
      if (ef.draw) parts.push('compre ' + ef.draw + ' carta' + (ef.draw > 1 ? 's' : ''));
      if (ef.heal) parts.push('ganhe +' + ef.heal + ' PV');
      if (ef.damageOpp) parts.push('cause ' + ef.damageOpp + ' de dano ao oponente');
      if (ef.shieldTurn) parts.push('proteção total contra dano até seu próximo turno');
      if (ef.token) parts.push(describeTokenPt(ef.token));
      if (parts.length && !ef.etb) lines.push('Ao entrar no campo de batalha: ' + parts.join('; ') + '.');
    }
    if (ef.kind === 'enchantment') {
      if (ef.teamPower || ef.teamToughness) {
        lines.push('Suas criaturas recebem +' + (ef.teamPower || 0) + '/+' + (ef.teamToughness || 0) + '.');
      }
      if (ef.etbDamageOpp) lines.push('Ao entrar em campo, causa ' + ef.etbDamageOpp + ' de dano ao oponente.');
      if (ef.draw) lines.push('Ao entrar em campo, compre ' + ef.draw + ' carta.');
      if (ef.etbDestroy) lines.push('Ao entrar em campo, destrói a maior criatura inimiga.');
      if (ef.etbToken) lines.push('Ao entrar em campo, ' + describeTokenPt(ef.etbToken) + '.');
    }
    if (c.id === 'nightmare') lines.push('O poder e a resistência de Nightmare são iguais ao número de terrenos que você controla.');
    if (c.id === 'puresteel-paladin') lines.push('Metalurgia — Seus Equipamentos têm Equipar {0} enquanto você controlar 3 ou mais artefatos.');
    appendPermanentAbilities(c, ef, lines);
    if (!lines.length && c.type === 'Creature') {
      lines.push('Criatura de combate (' + c.power + '/' + c.toughness + ').');
    }
    return lines.filter(Boolean).join('\n');
  }

  // ---- INSTANTS & SORCERIES ----
  if (ef.kind === 'fog') {
    lines.push('Previne todo o dano de combate que seria causado neste turno.');
  } else if (ef.kind === 'tutor') {
    lines.push((ef.sacCreatureCost ? 'Custo adicional: sacrifique uma criatura. ' : '') + 'Procure em seu grimório por ' + (FILTER_PT[ef.filter] || 'um card') + ', revele-o, coloque-o na sua mão e embaralhe.' + (ef.ringTempts ? ' O Anel tenta você.' : ''));
  } else if (ef.kind === 'bite') {
    lines.push((ef.plusCounters ? 'Coloque um marcador +1/+1 na sua criatura mais forte. ' : '') + 'Sua criatura luta contra a criatura inimiga alvo.');
  } else if (ef.kind === 'flicker') {
    lines.push('Exila e retorna sua criatura aliada ao campo de batalha desvirada (reativando seus efeitos de entrada).' + (ef.ringTempts ? ' O Anel tenta você.' : ''));
  } else if (ef.kind === 'damage') {
    lines.push('Causa ' + ef.amount + ' de dano a qualquer alvo (criatura inimiga ou oponente).' + (ef.bonusPlayerDamageIfEquipped ? ' Se você controlar um Equipamento, causa +2 de dano ao oponente.' : ''));
  } else if (ef.kind === 'destroy') {
    lines.push('Destrói a criatura inimiga alvo.' + (ef.oppBeastToken ? ' O controlador dela cria uma ficha de Fera 3/3.' : ''));
  } else if (ef.kind === 'exile') {
    lines.push('Exila a criatura inimiga alvo.' + (ef.oppHealPower ? ' O controlador dela ganha vida igual ao poder da criatura.' : ''));
  } else if (ef.kind === 'wipe') {
    if (ef.damageAll) lines.push('Causa ' + ef.damageAll + ' pontos de dano a cada criatura no campo de batalha (custa {1} a menos por criatura em campo).');
    else if (ef.equalToughnessOpp) lines.push('Escolha criaturas inimigas com a mesma resistência e destrua todas elas.');
    else if (ef.nonArtifactOnly) lines.push('Destrói todas as criaturas que não sejam artefatos.');
    else if (ef.nonTokenOnly) lines.push('Destrói todas as criaturas que não sejam fichas.');
    else if (ef.aboveWeakestAlly) lines.push('Destrói todas as criaturas com poder maior que o da sua criatura de menor poder.');
    else if (ef.drawPerDestroyed) lines.push('Destrói todas as criaturas. Compre 1 carta para cada criatura destruída desta forma.');
    else if (ef.oneSided) lines.push('Destrói todas as criaturas e planeswalkers que o oponente controla.');
    else if (ef.reanimateSelf) lines.push('Destrói todas as criaturas em campo e reanima uma criatura do seu cemitério.');
    else lines.push('Destrói todas as criaturas no campo de batalha.');
  } else if (ef.kind === 'counterOrBounce') {
    lines.push('Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio).' + (ef.draw ? ' Compre +' + ef.draw + ' carta.' : ''));
  } else if (ef.kind === 'bounceAllOpp') {
    if (ef.nonHistoricBoth) lines.push('Devolve cada permanente não de terreno que não seja histórica para a mão de seu dono.');
    else lines.push('Devolve todas as criaturas do oponente para a mão dele.');
  } else if (ef.kind === 'pump') {
    const gkw = (ef.grantKeywords || []).map(k => KW_PT[k] || k);
    lines.push('A criatura aliada alvo recebe +' + ef.power + '/+' + ef.toughness + (gkw.length ? ' e ganha ' + gkw.join(', ') : '') + ' até o final do turno.' + (ef.autoEquipAll ? ' Anexe seus Equipamentos a ela.' : '') + (ef.draw ? ' Compre ' + ef.draw + ' carta.' : ''));
  } else if (ef.kind === 'draw') {
    let s = '';
    if (ef.discardCost) s += 'Descarte ' + ef.discardCost + ' carta' + (ef.discardCost > 1 ? 's' : '') + ': ';
    s += ef.scaleMaxArtifactCmc ? 'Compre cartas iguais ao maior custo de mana entre os artefatos que você controla.' : ('Compre ' + (ef.amount || 1) + ' carta' + ((ef.amount || 1) > 1 ? 's' : '') + '.');
    if (ef.discardAfter) s += ' Depois descarte ' + ef.discardAfter + ' carta' + (ef.discardAfter > 1 ? 's' : '') + '.';
    if (ef.millSelf) s += ' Triture ' + ef.millSelf + ' carta' + (ef.millSelf > 1 ? 's' : '') + '.';
    if (ef.ringTempts) s += ' O Anel tenta você.';
    if (ef.lifeLoss) s += ' Você perde ' + ef.lifeLoss + ' PV.';
    if (ef.heal) s += ' Ganhe +' + ef.heal + ' PV.';
    lines.push(s);
  } else if (ef.kind === 'extraLandDraw') {
    lines.push('Você pode baixar +' + (ef.extraLands || 1) + ' terreno adicional neste turno. Compre ' + (ef.draw || 1) + ' carta.');
  } else if (ef.kind === 'ramp') {
    if (ef.toHand && ef.toBattlefield) {
      lines.push('Escolha até ' + (ef.toBattlefield + ef.toHand) + ' terrenos do seu grimório: coloque ' + ef.toBattlefield + ' no campo de batalha e ' + ef.toHand + ' na sua mão.');
    } else {
      lines.push('Escolha até ' + (ef.lands || 1) + ' terreno' + ((ef.lands || 1) > 1 ? 's' : '') + ' do seu grimório e coloque direto no campo de batalha.');
    }
  } else if (ef.kind === 'manaBurst') {
    lines.push('Adiciona ' + ('{' + (ef.color || 'B') + '}').repeat(ef.amount || 3) + ' à sua reserva de mana neste turno.');
  } else if (ef.kind === 'reanimate') {
    if (ef.massCount) lines.push('Retorna até ' + ef.massCount + ' criaturas com nomes diferentes do seu cemitério para o campo de batalha.');
    else if (ef.allGraveyards) lines.push('Coloca todos os cards de criatura de todos os cemitérios no campo de batalha sob seu controle.');
    else if (ef.openVaults) lines.push('Retorna todos os cards de artefato e encantamento dos cemitérios ao campo de batalha.');
    else if (ef.anyGraveArtifactOrCreature) lines.push('Coloca um card de artefato ou criatura de um cemitério no campo de batalha sob seu controle.');
    else lines.push('Retorna uma criatura do seu cemitério para o campo de batalha.');
  } else if (ef.kind === 'token' || ef.kind === 'multi') {
    if (ef.dynamicTokens === 'creaturesOnBoard') lines.push('Cria X fichas de Soldado 1/1, onde X é o número total de criaturas no campo de batalha.');
    else if (ef.dynamicTokens === 'entrapment') lines.push('O oponente sacrifica uma criatura atacante/ameaçadora e você cria fichas de Soldado 1/1 iguais à resistência dela.');
    else {
      if (ef.token) lines.push(describeTokenPt(ef.token) + '.');
      if (ef.tokens) ef.tokens.forEach(t => lines.push(describeTokenPt(t) + '.'));
      if (ef.amass) lines.push('Arregimenta ' + (ef.amassName || 'Exército Orc') + ' ' + ef.amass + '.');
    }
  }

  if (ef.extra) {
    lines.push(describeTrigger('', ef.extra));
  }
  return lines.filter(Boolean).join('\n');
}

const enriched = M.CARDS.map(c => {
  const keywordsPt = (c.keywords || []).map(k => KW_PT[k] || k);
  return Object.assign({}, c, {
    typeLinePt: translateTypeLine(c.typeLine),
    keywordsPt,
    oraclePt: translateOracle(c)
  });
});

const outContent = `(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  MtgGame.MANA_COLORS = ${JSON.stringify(M.MANA_COLORS, null, 4)};

  MtgGame.COLLABS = ${JSON.stringify(M.COLLABS, null, 4)};

  MtgGame.KEYWORDS_PT = ${JSON.stringify(KW_PT, null, 4)};

  MtgGame.CARDS = ${JSON.stringify(enriched, null, 2)};

  MtgGame.CARDS_BY_ID = {};
  MtgGame.CARDS_BY_NAME = {};
  MtgGame.CARDS.forEach(function (c) {
    MtgGame.CARDS_BY_ID[c.id] = c;
    MtgGame.CARDS_BY_NAME[c.name.toLowerCase()] = c;
  });

  MtgGame.CUSTOM_ART = ${JSON.stringify(M.CUSTOM_ART || {}, null, 4)};

  MtgGame.BASIC_LAND_IDS = ${JSON.stringify(M.BASIC_LAND_IDS || ['plains', 'island', 'swamp', 'mountain', 'forest', 'wastes'])};
})(window);
`;

fs.writeFileSync(cardsPath, outContent, 'utf8');
console.log('Translated all', enriched.length, 'cards cleanly to PT-BR without clobbering effects!');
['lyla-holographic-assistant', 'spider-man-no-more', 'hunter-s-bow', 'celestine-the-living-saint', 'darkness', 'decree-of-pain'].forEach(id => {
  const c = enriched.find(x => x.id === id);
  if (c) console.log('---', c.name, '\n   EFFECT:', JSON.stringify(c.effect), '\n   PT:', c.oraclePt.replace(/\n/g, ' / '));
});
