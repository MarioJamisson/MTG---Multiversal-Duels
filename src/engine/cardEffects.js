(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function emit(state, type, data) {
    state.events.push(Object.assign({ type: type, turn: state.turn }, data || {}));
  }

  function log(state, text, kind) {
    state.log.push({ turn: state.turn, text: text, kind: kind || 'info' });
    if (state.log.length > 160) state.log.shift();
  }

  function getCardDef(cardOrPerm) {
    if (!cardOrPerm) return null;
    if (cardOrPerm.isToken && cardOrPerm.tokenData) return cardOrPerm.tokenData;
    return MtgGame.CARDS_BY_ID[cardOrPerm.cardId || cardOrPerm.id] || null;
  }

  const UTILITY_TOKENS = {
    treasure: {
      name: 'Tesouro',
      type: 'Artifact',
      typeLine: 'Ficha de Artefato — Tesouro',
      typeLinePt: 'Ficha de Artefato — Tesouro',
      oracleText: '{T}, Sacrifice this artifact: Add one mana of any color.',
      oraclePt: '{T}, Sacrifique este artefato: Adicione 1 mana de qualquer cor.',
      tokenKind: 'treasure',
      tokenIcon: 'coins',
      tokenColor: '#eab308',
      effect: {
        kind: 'utilityToken',
        tokenKind: 'treasure',
        activated: [{ label: '{T}, Sacrificar: +1 Mana (qualquer cor)', cost: 0, tap: true, sacSelf: true, bonusMana: 1 }]
      }
    },
    clue: {
      name: 'Pista',
      type: 'Artifact',
      typeLine: 'Ficha de Artefato — Pista',
      typeLinePt: 'Ficha de Artefato — Pista',
      oracleText: '{2}, Sacrifice this artifact: Draw a card.',
      oraclePt: '{2}, Sacrifique este artefato: Compre 1 carta.',
      tokenKind: 'clue',
      tokenIcon: 'magnifying-glass',
      tokenColor: '#38bdf8',
      effect: {
        kind: 'utilityToken',
        tokenKind: 'clue',
        activated: [{ label: '{2}, Sacrificar: Comprar 1 carta', cost: 2, tap: false, sacSelf: true, draw: 1 }]
      }
    },
    food: {
      name: 'Comida',
      type: 'Artifact',
      typeLine: 'Ficha de Artefato — Comida',
      typeLinePt: 'Ficha de Artefato — Comida',
      oracleText: '{2}, {T}, Sacrifice this artifact: You gain 3 life.',
      oraclePt: '{2}, {T}, Sacrifique este artefato: Você ganha 3 pontos de vida.',
      tokenKind: 'food',
      tokenIcon: 'heart-plus',
      tokenColor: '#22c55e',
      effect: {
        kind: 'utilityToken',
        tokenKind: 'food',
        activated: [{ label: '{2}, {T}, Sacrificar: Ganhar +3 PV', cost: 2, tap: true, sacSelf: true, heal: 3 }]
      }
    },
    junk: {
      name: 'Sucata',
      type: 'Artifact',
      typeLine: 'Ficha de Artefato — Sucata',
      typeLinePt: 'Ficha de Artefato — Sucata',
      oracleText: '{T}, Sacrifice this artifact: Draw a card.',
      oraclePt: '{T}, Sacrifique este artefato: Compre 1 carta.',
      tokenKind: 'junk',
      tokenIcon: 'cog',
      tokenColor: '#f97316',
      effect: {
        kind: 'utilityToken',
        tokenKind: 'junk',
        activated: [{ label: '{T}, Sacrificar: Comprar 1 carta', cost: 0, tap: true, sacSelf: true, draw: 1 }]
      }
    },
    blood: {
      name: 'Sangue',
      type: 'Artifact',
      typeLine: 'Ficha de Artefato — Sangue',
      typeLinePt: 'Ficha de Artefato — Sangue',
      oracleText: '{1}, {T}, Sacrifice this artifact: Draw a card.',
      oraclePt: '{1}, {T}, Sacrifique este artefato: Compre 1 carta.',
      tokenKind: 'blood',
      tokenIcon: 'flame',
      tokenColor: '#ef4444',
      effect: {
        kind: 'utilityToken',
        tokenKind: 'blood',
        activated: [{ label: '{1}, {T}, Sacrificar: Comprar 1 carta', cost: 1, tap: true, sacSelf: true, draw: 1 }]
      }
    }
  };

  function createSingleToken(state, ownerIdx, tokenSpec, suppressTokenTriggers) {
    const p = state.players[ownerIdx];
    // Prevent runaway token board clutter (soft cap 14 permanents)
    if (p.battlefield.length >= 14) return null;

    const uid = 'tok-' + (++state.nextUid);
    const tkKind = (tokenSpec.tokenKind || '').toLowerCase();
    const util = UTILITY_TOKENS[tkKind] || null;
    let tokenDef;

    if (util) {
      tokenDef = Object.assign({
        id: 'token-' + uid,
        collab: 'Ficha',
        set: 'TOK',
        manaCost: '',
        cmc: 0,
        colors: [],
        colorIdentity: [],
        power: null,
        toughness: null,
        keywords: [],
        keywordsPt: [],
        img: '',
        art: ''
      }, util);
    } else {
      const kws = (tokenSpec.keywords || []).slice();
      const kwPtMap = MtgGame.KEYWORDS_PT || {};
      const kwsPt = kws.map(function (k) { return kwPtMap[k] || k; });
      const pow = tokenSpec.power !== undefined ? tokenSpec.power : 1;
      const tou = tokenSpec.toughness !== undefined ? tokenSpec.toughness : 1;
      tokenDef = {
        id: 'token-' + uid,
        name: tokenSpec.name || 'Ficha de Criatura',
        type: 'Creature',
        typeLine: 'Token Creature — ' + (tokenSpec.name || 'Token'),
        typeLinePt: 'Ficha de Criatura — ' + (tokenSpec.name || 'Criatura'),
        collab: 'Ficha',
        set: 'TOK',
        manaCost: '',
        cmc: 0,
        colors: (tokenSpec.colors || []).slice(),
        colorIdentity: [],
        power: pow,
        toughness: tou,
        keywords: kws,
        keywordsPt: kwsPt,
        oracleText: kws.length ? kws.join(', ') : 'Creature token.',
        oraclePt: kwsPt.length ? ('Ficha de Criatura (' + pow + '/' + tou + ') · ' + kwsPt.join(', ')) : ('Ficha de Criatura (' + pow + '/' + tou + ').'),
        img: '',
        art: '',
        tokenKind: 'creature',
        tokenColor: tokenSpec.color || '#eab308',
        effect: { kind: 'creature' }
      };
    }

    const perm = {
      uid: uid,
      cardId: tokenDef.id,
      owner: ownerIdx,
      tapped: !!tokenSpec.tapped,
      summoningSick: tokenDef.type === 'Creature' ? (tokenDef.keywords.indexOf('Haste') === -1) : false,
      damageMarked: 0,
      countersP: 0,
      countersT: 0,
      tempPower: 0,
      tempToughness: 0,
      tempKeywords: [],
      equipmentUids: [],
      equippedToUid: null,
      loyalty: 0,
      pwUsedThisTurn: false,
      activatedUsed: {},
      isCommander: false,
      isToken: true,
      tokenData: tokenDef,
      unblockableTurn: false
    };
    p.battlefield.push(perm);
    emit(state, 'tokenCreated', { owner: ownerIdx, uid: uid, name: tokenDef.name, tokenKind: tokenDef.tokenKind });
    if (util) {
      log(state, p.name + ' criou ficha de Artefato: ' + tokenDef.name + '.', 'play');
    } else {
      log(state, p.name + ' criou ficha ' + tokenDef.name + ' (' + tokenDef.power + '/' + tokenDef.toughness + (tokenDef.keywordsPt.length ? ' · ' + tokenDef.keywordsPt.join(', ') : '') + ').', 'play');
    }

    // Trigger "whenever you create a token" (e.g. Marneus Calgar!) — guarded against recursion
    if (!suppressTokenTriggers && !state._inTokenTrigger) {
      state._inTokenTrigger = true;
      p.battlefield.slice().forEach(function (other) {
        if (other.uid === perm.uid) return;
        const od = getCardDef(other);
        if (od && od.effect && od.effect.onTokenCreated) {
          resolveTriggerBlock(state, ownerIdx, other, od.effect.onTokenCreated, od.name);
        }
      });
      state._inTokenTrigger = false;
    }

    return perm;
  }

  function createToken(state, ownerIdx, tokenSpec) {
    if (!tokenSpec) return null;
    if (Array.isArray(tokenSpec)) {
      let last = null;
      tokenSpec.forEach(function (s) { last = createToken(state, ownerIdx, s) || last; });
      return last;
    }
    const count = Math.max(1, Math.min(6, tokenSpec.count || 1));
    let lastCreated = null;
    for (let i = 0; i < count; i++) {
      // Only fire "whenever one or more tokens are created" once per batch!
      const created = createSingleToken(state, ownerIdx, tokenSpec, i > 0);
      if (created) lastCreated = created;
    }
    return lastCreated;
  }

  function amassArmy(state, ownerIdx, amount, armyName) {
    const p = state.players[ownerIdx];
    const n = Math.max(1, amount || 1);
    const label = armyName || 'Exército Orc';
    const existing = p.battlefield.find(function (perm) {
      const d = getCardDef(perm);
      return perm.isToken && d && d.name && (d.name.indexOf('Exército') !== -1 || d.name.indexOf('Army') !== -1);
    });
    if (existing) {
      existing.countersP += n;
      existing.countersT += n;
      log(state, 'Arregimentar ' + n + ': ' + getCardDef(existing).name + ' recebeu +' + n + '/+' + n + '!', 'spell');
      return existing;
    }
    return createSingleToken(state, ownerIdx, { name: label, power: n, toughness: n, keywords: [], color: '#b91c1c' }, false);
  }

  function getLandChoicesInLibrary(p) {
    return p.library.filter(function (c) {
      const d = MtgGame.CARDS_BY_ID[c.cardId];
      return d && d.type === 'Land';
    });
  }

  function placeChosenLands(state, ownerIdx, chosenInsts, toBattlefield, toHand, sourceName) {
    const p = state.players[ownerIdx];
    let addedField = 0;
    let addedHand = 0;
    const handCardIds = [];
    const handUids = [];

    chosenInsts.forEach(function (cardInst, idx) {
      const libIdx = p.library.findIndex(function (x) { return x.uid === cardInst.uid; });
      if (libIdx !== -1) p.library.splice(libIdx, 1);

      if (idx < toBattlefield) {
        p.lands.push({
          uid: cardInst.uid,
          cardId: cardInst.cardId,
          owner: ownerIdx,
          tapped: false,
          enteredTurn: state.turn
        });
        addedField++;
        emit(state, 'landPlayed', { owner: ownerIdx, uid: cardInst.uid, cardId: cardInst.cardId, fromRamp: true });
        triggerLandfall(state, ownerIdx);
      } else if (idx < toBattlefield + toHand) {
        p.hand.push(cardInst);
        addedHand++;
        handCardIds.push(cardInst.cardId);
        handUids.push(cardInst.uid);
      }
    });

    for (let i = p.library.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = p.library[i];
      p.library[i] = p.library[j];
      p.library[j] = tmp;
    }

    if (addedHand > 0) {
      emit(state, 'draw', { owner: ownerIdx, count: addedHand, cardIds: handCardIds, uids: handUids });
    }
    if (addedField > 0 || addedHand > 0) {
      const parts = [];
      if (addedField > 0) parts.push('+' + addedField + ' no campo');
      if (addedHand > 0) parts.push('+' + addedHand + ' na mão');
      log(state, p.name + ' buscou terrenos (' + (sourceName || 'Ramp') + '): ' + parts.join(' e ') + '.', 'mana');
      emit(state, 'ramp', { owner: ownerIdx, count: addedField + addedHand });
    }
  }

  function triggerLandfall(state, ownerIdx) {
    const p = state.players[ownerIdx];
    p.battlefield.slice().forEach(function (perm) {
      const pd = getCardDef(perm);
      if (!pd) return;
      if (pd.effect && pd.effect.onLandfall) {
        resolveTriggerBlock(state, ownerIdx, perm, pd.effect.onLandfall, pd.name + ' (Aterrissagem)');
      } else if (pd.name.indexOf('Tifa Lockhart') !== -1) {
        perm.tempPower += 2;
        log(state, 'Aterrissagem: Tifa Lockhart ganhou +2/+0 neste turno!', 'spell');
      }
    });
  }

  function addBasicLandToField(state, ownerIdx, count, opts) {
    opts = opts || {};
    const p = state.players[ownerIdx];
    const toBattlefield = opts.toBattlefield !== undefined ? opts.toBattlefield : count;
    const toHand = opts.toHand || 0;
    const totalNeed = Math.max(1, toBattlefield + toHand);
    const sourceName = opts.sourceName || 'Busca de Terrenos';

    const availInLib = getLandChoicesInLibrary(p);

    if (ownerIdx === 0 && state.interactiveHuman) {
      const candidates = availInLib.slice();
      if (candidates.length === 0) {
        log(state, p.name + ' procurou terrenos (' + sourceName + '), mas não há mais terrenos no grimório.', 'info');
        return;
      }
      const actualNeed = Math.min(totalNeed, candidates.length);
      state.pendingLandChoice = {
        ownerIdx: 0,
        sourceName: sourceName,
        totalCount: actualNeed,
        toBattlefield: Math.min(toBattlefield, actualNeed),
        toHand: Math.max(0, actualNeed - Math.min(toBattlefield, actualNeed)),
        candidates: candidates.map(function (c) { return { uid: c.uid, cardId: c.cardId }; }),
        selectedUids: []
      };
      emit(state, 'landChoiceNeeded', { owner: 0, sourceName: sourceName, count: actualNeed });
      return;
    }

    const ownedCounts = { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0 };
    p.lands.forEach(function (l) {
      const d = MtgGame.CARDS_BY_ID[l.cardId];
      const pr = (d && d.effect && d.effect.produces) || ['C'];
      pr.forEach(function (col) { if (ownedCounts[col] !== undefined) ownedCounts[col]++; });
    });

    const pool = availInLib.slice();
    const chosen = [];
    for (let i = 0; i < totalNeed && pool.length > 0; i++) {
      pool.sort(function (a, b) {
        const da = MtgGame.CARDS_BY_ID[a.cardId];
        const db = MtgGame.CARDS_BY_ID[b.cardId];
        const pa = (da && da.effect && da.effect.produces) || ['C'];
        const pb = (db && db.effect && db.effect.produces) || ['C'];
        const sa = pa.indexOf('ANY') !== -1 ? -1 : Math.min.apply(null, pa.map(function (c) { return ownedCounts[c] || 0; }));
        const sb = pb.indexOf('ANY') !== -1 ? -1 : Math.min.apply(null, pb.map(function (c) { return ownedCounts[c] || 0; }));
        return sa - sb;
      });
      const pick = pool.shift();
      chosen.push(pick);
      const dp = MtgGame.CARDS_BY_ID[pick.cardId];
      const pr = (dp && dp.effect && dp.effect.produces) || ['C'];
      pr.forEach(function (col) { if (ownedCounts[col] !== undefined) ownedCounts[col]++; });
    }

    if (chosen.length > 0) {
      placeChosenLands(state, ownerIdx, chosen, toBattlefield, toHand, sourceName);
    }
  }

  function dealDamageToPlayer(state, targetIdx, amount, sourceName) {
    if (amount <= 0) return;
    const target = state.players[targetIdx];
    if (target.shieldedThisTurn) {
      log(state, target.name + ' bloqueou ' + amount + ' de dano graças à proteção!', 'spell');
      return;
    }
    target.life -= amount;
    emit(state, 'playerDamage', { playerIdx: targetIdx, amount: amount, source: sourceName || '' });
    log(state, (sourceName ? sourceName + ' causou ' : '') + amount + ' de dano em ' + target.name + ' (PV: ' + target.life + ').', 'combat');
  }

  function healPlayer(state, playerIdx, amount, sourceName) {
    if (amount <= 0) return;
    const p = state.players[playerIdx];
    p.life += amount;
    emit(state, 'playerHeal', { playerIdx: playerIdx, amount: amount, source: sourceName || '' });
    log(state, p.name + ' ganhou +' + amount + ' de vida' + (sourceName ? ' (' + sourceName + ')' : '') + ' (PV: ' + p.life + ').', 'heal');
  }

  function pickStrongestEnemyCreature(state, oppIdx, allowHexproof) {
    const opp = state.players[oppIdx];
    const list = opp.battlefield.filter(function (perm) {
      const d = getCardDef(perm);
      if (!d || d.type !== 'Creature') return false;
      if (!allowHexproof && MtgGame.Engine.hasKeyword(state, oppIdx, perm, 'Hexproof')) return false;
      return true;
    });
    if (!list.length) return null;
    list.sort(function (a, b) {
      const pa = MtgGame.Engine.getCreatureStats(state, oppIdx, a);
      const pb = MtgGame.Engine.getCreatureStats(state, oppIdx, b);
      return (pb.power + pb.toughness) - (pa.power + pa.toughness);
    });
    return list[0];
  }

  function pickStrongestAllyCreature(state, ownerIdx) {
    const p = state.players[ownerIdx];
    const allies = p.battlefield.filter(function (x) {
      const d = getCardDef(x);
      return d && d.type === 'Creature';
    });
    if (!allies.length) return null;
    allies.sort(function (a, b) {
      const sa = MtgGame.Engine.getCreatureStats(state, ownerIdx, a);
      const sb = MtgGame.Engine.getCreatureStats(state, ownerIdx, b);
      return (sb.power + (b.isCommander ? 3 : 0)) - (sa.power + (a.isCommander ? 3 : 0));
    });
    return allies[0];
  }

  function reanimateTopCreature(state, ownerIdx) {
    const p = state.players[ownerIdx];
    let bestIdx = -1;
    let bestCmc = -1;
    p.graveyard.forEach(function (c, i) {
      const d = MtgGame.CARDS_BY_ID[c.cardId];
      if (d && d.type === 'Creature' && d.cmc >= bestCmc) {
        bestCmc = d.cmc;
        bestIdx = i;
      }
    });
    if (bestIdx === -1) return false;
    const cardInst = p.graveyard.splice(bestIdx, 1)[0];
    const perm = MtgGame.Engine.putPermanentOnBattlefield(state, ownerIdx, cardInst);
    log(state, p.name + ' reanimou ' + getCardDef(perm).name + ' do cemitério!', 'spell');
    return true;
  }

  /**
   * Executes EVERY effect present in a trigger/ability block (multi-ability safe!).
   */
  function resolveTriggerBlock(state, ownerIdx, sourcePerm, block, sourceName, targetInfo) {
    if (!block) return;
    const p = state.players[ownerIdx];
    const oppIdx = 1 - ownerIdx;
    const opp = state.players[oppIdx];

    if (block.draw) {
      MtgGame.Engine.drawCards(state, ownerIdx, block.draw);
    }
    if (block.heal) {
      healPlayer(state, ownerIdx, block.heal, sourceName);
    }
    if (block.lifeLoss) {
      p.life -= block.lifeLoss;
      emit(state, 'playerDamage', { playerIdx: ownerIdx, amount: block.lifeLoss, source: sourceName || '' });
      log(state, p.name + ' perdeu ' + block.lifeLoss + ' PV (' + sourceName + ').', 'info');
    }
    if (block.damageOpp) {
      dealDamageToPlayer(state, oppIdx, block.damageOpp, sourceName);
    }
    if (block.damageCreature) {
      let tPerm = (targetInfo && targetInfo.type === 'creature')
        ? state.players[targetInfo.ownerIdx].battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : pickStrongestEnemyCreature(state, oppIdx, false);
      const tOwner = (targetInfo && targetInfo.type === 'creature') ? targetInfo.ownerIdx : oppIdx;
      if (tPerm) {
        tPerm.damageMarked += block.damageCreature;
        const st = MtgGame.Engine.getCreatureStats(state, tOwner, tPerm);
        log(state, sourceName + ' causou ' + block.damageCreature + ' de dano em ' + getCardDef(tPerm).name + '!', 'spell');
        emit(state, 'creatureDamage', { owner: tOwner, uid: tPerm.uid, amount: block.damageCreature });
        if (tPerm.damageMarked >= st.toughness) MtgGame.Engine.destroyPermanent(state, tOwner, tPerm.uid, false);
      } else {
        dealDamageToPlayer(state, oppIdx, block.damageCreature, sourceName);
      }
    }
    if (block.drain) {
      dealDamageToPlayer(state, oppIdx, block.drain, sourceName);
      healPlayer(state, ownerIdx, block.drain, sourceName);
    }
    if (block.bonusMana) {
      const col = block.manaColor || 'ANY';
      p.floatingMana[col] = (p.floatingMana[col] || 0) + block.bonusMana;
      log(state, sourceName + ' adicionou +' + block.bonusMana + ' mana' + (col !== 'ANY' ? ' ' + col : '') + '!', 'mana');
    }
    if (block.shieldTurn) {
      p.shieldedThisTurn = true;
      log(state, p.name + ' ganhou proteção contra dano neste turno (' + sourceName + ')!', 'spell');
    }
    if (block.buffSelf) {
      const host = sourcePerm && getCardDef(sourcePerm) && getCardDef(sourcePerm).type === 'Creature'
        ? sourcePerm
        : pickStrongestAllyCreature(state, ownerIdx);
      if (host) {
        host.countersP += block.buffSelf[0] || 0;
        host.countersT += block.buffSelf[1] || 0;
        log(state, getCardDef(host).name + ' recebeu marcador +' + block.buffSelf[0] + '/+' + block.buffSelf[1] + ' (' + sourceName + ')!', 'spell');
      }
    }
    if (block.tempBuffSelf) {
      const host = sourcePerm && getCardDef(sourcePerm) && getCardDef(sourcePerm).type === 'Creature'
        ? sourcePerm
        : pickStrongestAllyCreature(state, ownerIdx);
      if (host) {
        host.tempPower += block.tempBuffSelf[0] || 0;
        host.tempToughness += block.tempBuffSelf[1] || 0;
        log(state, getCardDef(host).name + ' ganhou +' + block.tempBuffSelf[0] + '/+' + block.tempBuffSelf[1] + ' até o fim do turno!', 'spell');
      }
    }
    if (block.grantKeywordsSelf && block.grantKeywordsSelf.length) {
      const host = sourcePerm && getCardDef(sourcePerm) && getCardDef(sourcePerm).type === 'Creature'
        ? sourcePerm
        : pickStrongestAllyCreature(state, ownerIdx);
      if (host) {
        block.grantKeywordsSelf.forEach(function (kw) {
          if (host.tempKeywords.indexOf(kw) === -1) host.tempKeywords.push(kw);
        });
        log(state, getCardDef(host).name + ' ganhou ' + block.grantKeywordsSelf.join(', ') + ' até o fim do turno!', 'spell');
      }
    }
    if (block.buffTeam) {
      let nBuffed = 0;
      p.battlefield.forEach(function (perm) {
        const d = getCardDef(perm);
        if (d && d.type === 'Creature') {
          perm.countersP += block.buffTeam[0] || 0;
          perm.countersT += block.buffTeam[1] || 0;
          nBuffed++;
        }
      });
      if (nBuffed > 0) {
        log(state, 'Aliados de ' + p.name + ' receberam +' + block.buffTeam[0] + '/+' + block.buffTeam[1] + ' (' + sourceName + ')!', 'spell');
      }
    }
    if (block.tempBuffTeam) {
      let nBuffed = 0;
      p.battlefield.forEach(function (perm) {
        const d = getCardDef(perm);
        if (d && d.type === 'Creature') {
          perm.tempPower += block.tempBuffTeam[0] || 0;
          perm.tempToughness += block.tempBuffTeam[1] || 0;
          nBuffed++;
        }
      });
      if (nBuffed > 0) {
        log(state, 'Aliados de ' + p.name + ' ganharam +' + block.tempBuffTeam[0] + '/+' + block.tempBuffTeam[1] + ' até o fim do turno (' + sourceName + ')!', 'spell');
      }
    }
    if (block.grantKeywordsTeam && block.grantKeywordsTeam.length) {
      p.battlefield.forEach(function (perm) {
        const d = getCardDef(perm);
        if (d && d.type === 'Creature') {
          block.grantKeywordsTeam.forEach(function (kw) {
            if (perm.tempKeywords.indexOf(kw) === -1) perm.tempKeywords.push(kw);
          });
        }
      });
      log(state, 'Aliados de ' + p.name + ' ganharam ' + block.grantKeywordsTeam.join(', ') + ' (' + sourceName + ')!', 'spell');
    }
    if (block.unblockableSelf && sourcePerm) {
      sourcePerm.unblockableTurn = true;
      log(state, getCardDef(sourcePerm).name + ' não pode ser bloqueado(a) neste turno!', 'spell');
    }
    if (block.token) {
      const createdTok = createToken(state, ownerIdx, block.token);
      if (block.attachEquipmentToToken && sourcePerm && createdTok && getCardDef(createdTok).type === 'Creature') {
        sourcePerm.equippedToUid = createdTok.uid;
        if (createdTok.equipmentUids.indexOf(sourcePerm.uid) === -1) createdTok.equipmentUids.push(sourcePerm.uid);
        log(state, sourceName + ' se equipou automaticamente em ' + getCardDef(createdTok).name + '!', 'play');
      }
    }
    if (block.tokens && block.tokens.length) {
      block.tokens.forEach(function (ts) { createToken(state, ownerIdx, ts); });
    }
    if (block.amass) {
      amassArmy(state, ownerIdx, block.amass, block.amassName);
    }
    if (block.autoEquipSelf && sourcePerm) {
      const freeEq = p.battlefield.find(function (x) {
        const d = getCardDef(x);
        return d && d.type === 'Equipment' && !x.equippedToUid;
      });
      if (freeEq) {
        freeEq.equippedToUid = sourcePerm.uid;
        if (sourcePerm.equipmentUids.indexOf(freeEq.uid) === -1) sourcePerm.equipmentUids.push(freeEq.uid);
        log(state, sourceName + ' equipou automaticamente ' + getCardDef(freeEq).name + '!', 'play');
      }
    }
    if (block.extraLands) {
      p.maxLandDropsThisTurn = (p.maxLandDropsThisTurn || 1) + block.extraLands;
      log(state, p.name + ' pode baixar +' + block.extraLands + ' terreno extra neste turno (' + sourceName + ')!', 'mana');
    }
    if (block.ramp) {
      addBasicLandToField(state, ownerIdx, block.ramp, {
        sourceName: sourceName,
        toBattlefield: block.rampToHand ? Math.max(0, block.ramp - block.rampToHand) : block.ramp,
        toHand: block.rampToHand || 0
      });
    }
    if (block.tapOpp) {
      let tappedCount = 0;
      opp.battlefield.forEach(function (perm) {
        const d = getCardDef(perm);
        if (tappedCount < block.tapOpp && d && d.type === 'Creature' && !perm.tapped) {
          perm.tapped = true;
          tappedCount++;
        }
      });
      if (tappedCount > 0) {
        log(state, sourceName + ' prendeu/virou ' + tappedCount + ' criatura(s) inimiga(s)!', 'spell');
      }
    }
    if (block.weakenOpp) {
      const target = pickStrongestEnemyCreature(state, oppIdx, true);
      if (target) {
        target.countersP -= block.weakenOpp;
        target.countersT -= block.weakenOpp;
        const st = MtgGame.Engine.getCreatureStats(state, oppIdx, target);
        log(state, sourceName + ' enfraqueceu ' + getCardDef(target).name + ' (-' + block.weakenOpp + '/-' + block.weakenOpp + ').', 'spell');
        if (st.toughness <= 0) MtgGame.Engine.destroyPermanent(state, oppIdx, target.uid, true);
      }
    }
    if (block.destroyWeakest || block.destroyOpp) {
      const target = (targetInfo && targetInfo.uid && targetInfo.ownerIdx === oppIdx)
        ? opp.battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : pickStrongestEnemyCreature(state, oppIdx, false);
      if (target) MtgGame.Engine.destroyPermanent(state, oppIdx, target.uid, false);
    }
    if (block.exileOpp) {
      const target = (targetInfo && targetInfo.uid && targetInfo.ownerIdx === oppIdx)
        ? opp.battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : pickStrongestEnemyCreature(state, oppIdx, false);
      if (target) MtgGame.Engine.exilePermanent(state, oppIdx, target.uid);
    }
    if (block.bounceOpp) {
      const target = pickStrongestEnemyCreature(state, oppIdx, false);
      if (target) {
        MtgGame.Engine.bouncePermanent(state, oppIdx, target.uid);
        log(state, sourceName + ' devolveu ' + getCardDef(target).name + ' para a mão!', 'spell');
      }
    }
    if (block.wipeAll) {
      [0, 1].forEach(function (oi) {
        state.players[oi].battlefield.filter(function (perm) {
          const d = getCardDef(perm);
          return d && d.type === 'Creature';
        }).map(function (x) { return x.uid; }).forEach(function (uid) {
          MtgGame.Engine.destroyPermanent(state, oi, uid, false);
        });
      });
      log(state, sourceName + ' destruiu todas as criaturas!', 'spell');
    }
    if (block.wipeArtifactsEnchantments) {
      [0, 1].forEach(function (oi) {
        state.players[oi].battlefield.filter(function (perm) {
          const d = getCardDef(perm);
          return d && (d.type === 'Artifact' || d.type === 'Enchantment' || d.type === 'Equipment');
        }).map(function (x) { return x.uid; }).forEach(function (uid) {
          MtgGame.Engine.destroyPermanent(state, oi, uid, false);
        });
      });
      log(state, sourceName + ' destruiu artefatos e encantamentos!', 'spell');
    }
    if (block.oppDiscard && opp.hand.length > 0) {
      const disc = opp.hand.pop();
      opp.graveyard.push(disc);
      const dd = MtgGame.CARDS_BY_ID[disc.cardId];
      log(state, opp.name + ' descartou ' + (dd ? dd.name : 'uma carta') + ' (' + sourceName + ').', 'spell');
    }
    if (block.reanimate) {
      reanimateTopCreature(state, ownerIdx);
    }
    if (block.reanimateOrDraw) {
      const reanimated = reanimateTopCreature(state, ownerIdx);
      if (!reanimated) MtgGame.Engine.drawCards(state, ownerIdx, 1);
    }
  }

  function chooseBotModes(state, casterIdx, modes, chooseCount) {
    const p = state.players[casterIdx];
    const oppIdx = 1 - casterIdx;
    const opp = state.players[oppIdx];
    const myCreatures = p.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; }).length;
    const oppCreatures = opp.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; }).length;

    const scored = modes.map(function (m, idx) {
      let s = 10;
      if (m.destroyOpp || m.exileOpp) s += oppCreatures > 0 ? 45 : -20;
      if (m.wipeAll) s += oppCreatures > myCreatures ? 50 : -30;
      if (m.token || m.tokens) s += 30;
      if (m.draw) s += 26;
      if (m.damageOpp || m.damageCreature || m.drain) s += 28;
      if (m.buffTeam || m.tempBuffTeam) s += myCreatures > 0 ? 28 : -10;
      if (m.buffSelf || m.tempBuffSelf || m.grantKeywordsSelf) s += myCreatures > 0 ? 24 : -10;
      if (m.tapOpp || m.bounceOpp) s += oppCreatures > 0 ? 25 : -10;
      if (m.reanimate || m.reanimateOrDraw) s += p.graveyard.length > 0 ? 32 : 0;
      if (m.heal) s += p.life < 12 ? 25 : 10;
      if (m.lifeLoss && p.life <= m.lifeLoss + 2) s -= 40;
      return { idx: idx, score: s };
    });
    scored.sort(function (a, b) { return b.score - a.score; });

    if (chooseCount === 'any') {
      const picks = scored.filter(function (x) { return x.score > 12; }).slice(0, 2).map(function (x) { return x.idx; });
      return picks.length ? picks : [scored[0].idx];
    }
    const maxPicks = Math.min(modes.length, typeof chooseCount === 'number' ? chooseCount : 1);
    return scored.slice(0, maxPicks).map(function (x) { return x.idx; });
  }

  function resolveSpellModes(state, casterIdx, cardDef, modeIndices, targetInfo) {
    const ef = cardDef.effect || {};
    const modes = ef.modes || [];
    (modeIndices || []).forEach(function (idx) {
      const m = modes[idx];
      if (!m) return;
      log(state, cardDef.name + ' → modo escolhido: ' + m.label, 'spell');
      resolveTriggerBlock(state, casterIdx, null, m, cardDef.name, targetInfo);
    });
    if (ef.extra) {
      resolveTriggerBlock(state, casterIdx, null, ef.extra, cardDef.name, targetInfo);
    }
    MtgGame.Engine.checkWinCondition(state);
  }

  function resolveSpellEffect(state, casterIdx, cardDef, targetInfo, chosenModeIndices) {
    const p = state.players[casterIdx];
    const oppIdx = 1 - casterIdx;
    const opp = state.players[oppIdx];
    const ef = cardDef.effect || {};

    emit(state, 'spellResolved', { owner: casterIdx, cardId: cardDef.id, name: cardDef.name, kind: ef.kind });

    // Modal Spells ("Choose one / Choose two / Choose one or more")!
    if (ef.modes && ef.modes.length > 0) {
      if (chosenModeIndices && chosenModeIndices.length > 0) {
        resolveSpellModes(state, casterIdx, cardDef, chosenModeIndices, targetInfo);
        return;
      }
      if (casterIdx === 0 && state.interactiveHuman) {
        state.pendingModalChoice = {
          ownerIdx: 0,
          cardDef: cardDef,
          sourceName: cardDef.name,
          targetInfo: targetInfo || null,
          modes: ef.modes,
          chooseCount: ef.chooseCount || 1,
          selectedIndices: []
        };
        emit(state, 'modalChoiceNeeded', { owner: 0, name: cardDef.name });
        return;
      }
      const aiPicks = chooseBotModes(state, casterIdx, ef.modes, ef.chooseCount || 1);
      resolveSpellModes(state, casterIdx, cardDef, aiPicks, targetInfo);
      return;
    }

    if (ef.kind === 'damage') {
      if (targetInfo && targetInfo.type === 'creature') {
        const tOwner = targetInfo.ownerIdx;
        const perm = state.players[tOwner].battlefield.find(function (x) { return x.uid === targetInfo.uid; });
        if (perm) {
          perm.damageMarked += ef.amount;
          const st = MtgGame.Engine.getCreatureStats(state, tOwner, perm);
          log(state, cardDef.name + ' causou ' + ef.amount + ' de dano em ' + getCardDef(perm).name + '!', 'spell');
          emit(state, 'creatureDamage', { owner: tOwner, uid: perm.uid, amount: ef.amount });
          if (perm.damageMarked >= st.toughness) {
            MtgGame.Engine.destroyPermanent(state, tOwner, perm.uid, false);
          }
        }
      } else {
        dealDamageToPlayer(state, oppIdx, ef.amount, cardDef.name);
      }
    } else if (ef.kind === 'destroy' || ef.kind === 'exile') {
      let targetPerm = null;
      let targetOwner = oppIdx;
      if (targetInfo && targetInfo.uid) {
        targetOwner = targetInfo.ownerIdx;
        targetPerm = state.players[targetOwner].battlefield.find(function (x) { return x.uid === targetInfo.uid; });
      } else {
        targetPerm = pickStrongestEnemyCreature(state, oppIdx, false);
      }
      if (targetPerm) {
        const td = getCardDef(targetPerm);
        const st = td && td.type === 'Creature' ? MtgGame.Engine.getCreatureStats(state, targetOwner, targetPerm) : null;
        if (ef.kind === 'exile') {
          MtgGame.Engine.exilePermanent(state, targetOwner, targetPerm.uid);
          if (ef.oppHealPower && st) healPlayer(state, targetOwner, Math.max(0, st.power), cardDef.name);
        } else {
          MtgGame.Engine.destroyPermanent(state, targetOwner, targetPerm.uid, false);
        }
      } else {
        log(state, cardDef.name + ' não encontrou alvo válido.', 'info');
      }
    } else if (ef.kind === 'wipe') {
      const owners = ef.oneSided ? [oppIdx] : [0, 1];
      owners.forEach(function (oi) {
        const toKill = state.players[oi].battlefield.filter(function (perm) {
          const d = getCardDef(perm);
          return d && d.type === 'Creature';
        }).map(function (x) { return x.uid; });
        toKill.forEach(function (uid) {
          MtgGame.Engine.destroyPermanent(state, oi, uid, false);
        });
      });
      log(state, cardDef.name + ' varreu o campo de batalha!', 'spell');
      if (ef.reanimateSelf) reanimateTopCreature(state, casterIdx);
    } else if (ef.kind === 'counterOrBounce') {
      let targetPerm = null;
      if (targetInfo && targetInfo.uid) {
        targetPerm = opp.battlefield.find(function (x) { return x.uid === targetInfo.uid; });
      }
      if (!targetPerm && state.combat && state.combat.attackers.length > 0 && state.activePlayer === oppIdx) {
        const atkUid = state.combat.attackers[0];
        targetPerm = opp.battlefield.find(function (x) { return x.uid === atkUid; });
      }
      if (!targetPerm) targetPerm = pickStrongestEnemyCreature(state, oppIdx, false);
      if (targetPerm) {
        MtgGame.Engine.bouncePermanent(state, oppIdx, targetPerm.uid);
        log(state, cardDef.name + ' anulou o avanço e devolveu ' + getCardDef(targetPerm).name + ' para a mão!', 'spell');
      } else {
        log(state, cardDef.name + ' foi conjurada — energia arcana acumulada (+1 carta).', 'spell');
        MtgGame.Engine.drawCards(state, casterIdx, 1);
      }
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
    } else if (ef.kind === 'bounceAllOpp') {
      const uids = opp.battlefield.filter(function (perm) {
        const d = getCardDef(perm);
        return d && d.type === 'Creature';
      }).map(function (x) { return x.uid; });
      uids.forEach(function (u) { MtgGame.Engine.bouncePermanent(state, oppIdx, u); });
      log(state, cardDef.name + ' devolveu todas as criaturas de ' + opp.name + ' para a mão!', 'spell');
    } else if (ef.kind === 'pump') {
      let targetPerm = null;
      if (targetInfo && targetInfo.uid) {
        targetPerm = p.battlefield.find(function (x) { return x.uid === targetInfo.uid; });
      }
      if (!targetPerm) targetPerm = pickStrongestAllyCreature(state, casterIdx);
      if (targetPerm) {
        targetPerm.tempPower += ef.power || 0;
        targetPerm.tempToughness += ef.toughness || 0;
        (ef.grantKeywords || []).forEach(function (kw) {
          if (targetPerm.tempKeywords.indexOf(kw) === -1) targetPerm.tempKeywords.push(kw);
        });
        log(state, getCardDef(targetPerm).name + ' recebeu +' + (ef.power || 0) + '/+' + (ef.toughness || 0) + ' (' + cardDef.name + ')!', 'spell');
      }
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
    } else if (ef.kind === 'draw') {
      MtgGame.Engine.drawCards(state, casterIdx, ef.amount || 1);
      if (ef.lifeLoss) {
        p.life -= ef.lifeLoss;
        log(state, p.name + ' perdeu ' + ef.lifeLoss + ' PV por ' + cardDef.name + '.', 'info');
      }
      if (ef.heal) healPlayer(state, casterIdx, ef.heal, cardDef.name);
      if (ef.bonusMana) {
        p.floatingMana.ANY += ef.bonusMana;
        log(state, p.name + ' criou ' + ef.bonusMana + ' Tesouro(s) (+' + ef.bonusMana + ' mana)!', 'mana');
      }
    } else if (ef.kind === 'extraLandDraw') {
      p.maxLandDropsThisTurn = (p.maxLandDropsThisTurn || 1) + (ef.extraLands || 1);
      log(state, p.name + ' pode baixar +' + (ef.extraLands || 1) + ' terreno adicional neste turno (' + cardDef.name + ')!', 'mana');
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
    } else if (ef.kind === 'ramp') {
      addBasicLandToField(state, casterIdx, ef.lands || 1, {
        sourceName: cardDef.name,
        toBattlefield: ef.toBattlefield !== undefined ? ef.toBattlefield : (ef.lands || 1),
        toHand: ef.toHand || 0
      });
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
    } else if (ef.kind === 'manaBurst') {
      const col = ef.color || 'B';
      p.floatingMana[col] = (p.floatingMana[col] || 0) + (ef.amount || 3);
      log(state, cardDef.name + ' adicionou +' + (ef.amount || 3) + ' mana ' + col + ' à reserva!', 'mana');
    } else if (ef.kind === 'reanimate') {
      if (!reanimateTopCreature(state, casterIdx)) {
        MtgGame.Engine.drawCards(state, casterIdx, 1);
      }
    } else if (ef.kind === 'token' || ef.kind === 'multi') {
      if (ef.token) createToken(state, casterIdx, ef.token);
      if (ef.tokens) ef.tokens.forEach(function (t) { createToken(state, casterIdx, t); });
      if (ef.amass) amassArmy(state, casterIdx, ef.amass, ef.amassName);
    }

    // ALWAYS resolve additional multi-ability effects on the spell!
    if (ef.extra) {
      resolveTriggerBlock(state, casterIdx, null, ef.extra, cardDef.name, targetInfo);
    }
  }

  function resolveActivatedAbility(state, ownerIdx, perm, abIdx) {
    const def = getCardDef(perm);
    if (!def || !def.effect || !def.effect.activated) return false;
    const ab = def.effect.activated[abIdx];
    if (!ab) return false;
    if (ab.tap && perm.tapped) return false;
    if (ab.tap && def.type === 'Creature' && perm.summoningSick && !MtgGame.Engine.hasKeyword(state, ownerIdx, perm, 'Haste')) return false;
    if (ab.oncePerTurn && perm.activatedUsed && perm.activatedUsed[abIdx]) return false;

    const costObj = typeof ab.cost === 'object' ? ab.cost : { generic: ab.cost || 0 };
    if (!MtgGame.Engine.canAffordCost(state, ownerIdx, costObj)) return false;
    if (!MtgGame.Engine.payManaCost(state, ownerIdx, costObj)) return false;

    if (ab.tap) perm.tapped = true;
    perm.activatedUsed = perm.activatedUsed || {};
    perm.activatedUsed[abIdx] = true;

    log(state, def.name + ' ativou: ' + ab.label, 'spell');
    emit(state, 'abilityActivated', { owner: ownerIdx, uid: perm.uid, cardId: def.id, name: def.name, label: ab.label });

    if (ab.sacSelf) {
      const p = state.players[ownerIdx];
      const idx = p.battlefield.findIndex(function (x) { return x.uid === perm.uid; });
      if (idx !== -1) {
        p.battlefield.splice(idx, 1);
        if (!perm.isToken) p.graveyard.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
      }
    }

    resolveTriggerBlock(state, ownerIdx, ab.sacSelf ? null : perm, ab, def.name);
    MtgGame.Engine.checkWinCondition(state);
    return true;
  }

  function resolvePlaneswalkerAbility(state, ownerIdx, perm, which) {
    const def = getCardDef(perm);
    if (!def || !def.effect || def.effect.kind !== 'planeswalker') return false;
    if (perm.pwUsedThisTurn) return false;
    const ab = which === 'minus' ? def.effect.minus : def.effect.plus;
    if (!ab) return false;
    if (perm.loyalty + ab.delta < 0) return false;

    perm.loyalty += ab.delta;
    perm.pwUsedThisTurn = true;
    const oppIdx = 1 - ownerIdx;

    log(state, def.name + ' ativou [' + (ab.delta > 0 ? '+' : '') + ab.delta + ']: ' + ab.label, 'planeswalker');
    emit(state, 'planeswalkerAbility', { owner: ownerIdx, uid: perm.uid, cardId: def.id, name: def.name, delta: ab.delta, label: ab.label });

    if (ab.action === 'token') {
      createToken(state, ownerIdx, { name: ab.name, power: ab.power, toughness: ab.toughness, keywords: ab.keywords || [], count: ab.count || 1 });
    } else if (ab.action === 'destroyAndHeal') {
      const t = pickStrongestEnemyCreature(state, oppIdx, false);
      if (t) MtgGame.Engine.destroyPermanent(state, oppIdx, t.uid, false);
      healPlayer(state, ownerIdx, ab.heal || 3, def.name);
    } else if (ab.action === 'draw') {
      MtgGame.Engine.drawCards(state, ownerIdx, ab.amount || 1);
      healPlayer(state, ownerIdx, 1, def.name);
    } else if (ab.action === 'bounce') {
      const t = pickStrongestEnemyCreature(state, oppIdx, false);
      if (t) MtgGame.Engine.bouncePermanent(state, oppIdx, t.uid);
    } else if (ab.action === 'burnPlayer') {
      dealDamageToPlayer(state, oppIdx, ab.amount || 2, def.name);
    } else if (ab.action === 'burnCreature') {
      const t = pickStrongestEnemyCreature(state, oppIdx, false);
      if (t) {
        t.damageMarked += ab.amount || 4;
        const st = MtgGame.Engine.getCreatureStats(state, oppIdx, t);
        if (t.damageMarked >= st.toughness) MtgGame.Engine.destroyPermanent(state, oppIdx, t.uid, false);
      } else {
        dealDamageToPlayer(state, oppIdx, ab.amount || 4, def.name);
      }
    } else if (ab.action === 'drainDiscard') {
      dealDamageToPlayer(state, oppIdx, ab.amount || 2, def.name);
      const opp = state.players[oppIdx];
      if (opp.hand.length > 0) {
        const d = opp.hand.pop();
        opp.graveyard.push(d);
      }
    } else if (ab.action === 'reanimate') {
      if (!reanimateTopCreature(state, ownerIdx)) MtgGame.Engine.drawCards(state, ownerIdx, 1);
    } else if (ab.action === 'buffTeam') {
      state.players[ownerIdx].battlefield.forEach(function (x) {
        const xd = getCardDef(x);
        if (xd && xd.type === 'Creature') {
          x.countersP += ab.power || 1;
          x.countersT += ab.toughness || 1;
        }
      });
      healPlayer(state, ownerIdx, ab.heal || 2, def.name);
    } else if (ab.action === 'ramp') {
      addBasicLandToField(state, ownerIdx, ab.lands || 2, { sourceName: def.name, toBattlefield: ab.lands || 2, toHand: 0 });
    }

    if (perm.loyalty <= 0) {
      MtgGame.Engine.destroyPermanent(state, ownerIdx, perm.uid, true);
    }
    MtgGame.Engine.checkWinCondition(state);
    return true;
  }

  MtgGame.CardEffects = {
    emit: emit,
    log: log,
    getCardDef: getCardDef,
    createToken: createToken,
    amassArmy: amassArmy,
    triggerLandfall: triggerLandfall,
    addBasicLandToField: addBasicLandToField,
    placeChosenLands: placeChosenLands,
    dealDamageToPlayer: dealDamageToPlayer,
    healPlayer: healPlayer,
    pickStrongestEnemyCreature: pickStrongestEnemyCreature,
    pickStrongestAllyCreature: pickStrongestAllyCreature,
    resolveTriggerBlock: resolveTriggerBlock,
    resolveSpellEffect: resolveSpellEffect,
    resolveSpellModes: resolveSpellModes,
    resolveActivatedAbility: resolveActivatedAbility,
    resolvePlaneswalkerAbility: resolvePlaneswalkerAbility
  };
})(window);
