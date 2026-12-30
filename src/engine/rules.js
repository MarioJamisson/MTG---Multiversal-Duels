(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function getCardDef(obj) {
    return MtgGame.CardEffects.getCardDef(obj);
  }

  function makePlayer(state, idx, name, deck, mode) {
    const isCommander = mode === 'commander';
    const expanded = MtgGame.expandDeckList(deck);
    const lib = shuffle(expanded).map(function (cid) {
      return { uid: 'c-' + (++state.nextUid), cardId: cid, isCommander: false };
    });

    const commandZone = [];
    if (isCommander && deck.commanderId && MtgGame.CARDS_BY_ID[deck.commanderId]) {
      commandZone.push({
        uid: 'cmd-' + (++state.nextUid),
        cardId: deck.commanderId,
        isCommander: true
      });
    }

    return {
      index: idx,
      name: name,
      deckId: deck.id,
      deckName: deck.name,
      deckColors: (deck.colors || ['R', 'G']).slice(),
      life: isCommander ? 40 : 20,
      maxLife: isCommander ? 40 : 20,
      commanderId: isCommander ? (deck.commanderId || null) : null,
      commanderCasts: 0,
      commanderDamageTaken: 0,
      commandZone: commandZone,
      library: lib,
      hand: [],
      lands: [],
      battlefield: [],
      graveyard: [],
      exile: [],
      landDropsUsed: 0,
      maxLandDropsThisTurn: 1,
      floatingMana: { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0, ANY: 0 },
      shieldedThisTurn: false,
      mulliganUsed: false
    };
  }

  function createGame(opts) {
    const mode = opts.mode || 'standard'; // 'standard' | 'commander'
    const state = {
      mode: mode,
      interactiveHuman: !!opts.interactiveHuman,
      pendingLandChoice: null,
      pendingModalChoice: null,
      turn: 1,
      nextUid: 1,
      firstPlayer: opts.forceFirstPlayer !== undefined ? opts.forceFirstPlayer : (Math.random() < 0.5 ? 0 : 1),
      activePlayer: 0,
      phase: 'MULLIGAN', // MULLIGAN, MAIN1, DECLARE_ATTACKERS, DECLARE_BLOCKERS, MAIN2, GAME_OVER
      mulliganActor: 0,
      winner: null,
      winReason: '',
      players: [],
      combat: {
        attackers: [], // array of attacker uids
        blocks: {}     // { [attackerUid]: [blockerUid, ...] }
      },
      events: [],
      log: []
    };

    state.players.push(makePlayer(state, 0, opts.playerName || 'Planeswalker', opts.playerDeck, mode));
    state.players.push(makePlayer(state, 1, opts.botName || 'Rival', opts.botDeck, mode));
    state.activePlayer = state.firstPlayer;
    state.mulliganActor = state.firstPlayer;

    // Initial draw 7 cards
    drawCards(state, 0, 7, true);
    drawCards(state, 1, 7, true);

    MtgGame.CardEffects.log(
      state,
      'Duelo iniciado (' + (mode === 'commander' ? 'COMMANDER · 40 PV' : 'PADRÃO · 20 PV') + ')! ' +
      state.players[state.firstPlayer].name + ' joga primeiro.',
      'phase'
    );
    MtgGame.CardEffects.emit(state, 'gameStart', { mode: mode, firstPlayer: state.firstPlayer });
    return state;
  }

  function drawCards(state, playerIdx, count, silent) {
    const p = state.players[playerIdx];
    const drawn = [];
    for (let i = 0; i < count; i++) {
      if (p.library.length === 0) {
        state.winner = 1 - playerIdx;
        state.winReason = p.name + ' ficou sem cartas no grimório (Deck Out)!';
        state.phase = 'GAME_OVER';
        MtgGame.CardEffects.log(state, state.winReason, 'win');
        return drawn;
      }
      const c = p.library.pop();
      p.hand.push(c);
      drawn.push(c);
    }
    if (!silent && drawn.length > 0) {
      MtgGame.CardEffects.log(state, p.name + ' comprou ' + drawn.length + ' carta(s).', 'draw');
      MtgGame.CardEffects.emit(state, 'draw', {
        owner: playerIdx,
        count: drawn.length,
        cardIds: drawn.map(function (c) { return c.cardId; }),
        uids: drawn.map(function (c) { return c.uid; })
      });
    }
    return drawn;
  }

  function resolveMulligan(state, playerIdx, takeMulligan) {
    if (state.phase !== 'MULLIGAN') return false;
    const p = state.players[playerIdx];
    if (takeMulligan && !p.mulliganUsed) {
      p.mulliganUsed = true;
      while (p.hand.length) p.library.push(p.hand.pop());
      p.library = shuffle(p.library);
      drawCards(state, playerIdx, 7, true);
      MtgGame.CardEffects.log(state, p.name + ' fez Mulligan e comprou 7 novas cartas!', 'phase');
      // After free mulligan, automatically keep or advance
    } else {
      MtgGame.CardEffects.log(state, p.name + ' manteve a mão inicial.', 'phase');
    }

    if (playerIdx === state.firstPlayer) {
      state.mulliganActor = 1 - state.firstPlayer;
    } else {
      startTurn(state, state.firstPlayer, true);
    }
    return true;
  }

  function startTurn(state, playerIdx, isFirstTurnOfGame) {
    if (state.winner !== null) return;
    state.activePlayer = playerIdx;
    state.phase = 'MAIN1';
    state.combat = { attackers: [], blocks: {} };

    const p = state.players[playerIdx];
    p.landDropsUsed = 0;
    p.maxLandDropsThisTurn = 1;
    p.shieldedThisTurn = false;
    p.floatingMana = { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0, ANY: 0 };

    // Untap step
    p.lands.forEach(function (l) { l.tapped = false; });
    p.battlefield.forEach(function (perm) {
      perm.tapped = false;
      perm.summoningSick = false;
      perm.pwUsedThisTurn = false;
      perm.activatedUsed = {};
      perm.unblockableTurn = false;
    });

    MtgGame.CardEffects.log(state, '━━ Turno ' + state.turn + ' — ' + p.name + ' ━━', 'phase');
    MtgGame.CardEffects.emit(state, 'turnStart', { activePlayer: playerIdx, turn: state.turn });

    // First player skips draw on Turn 1 (standard rule; in Commander everyone draws!)
    if (!isFirstTurnOfGame || state.mode === 'commander') {
      drawCards(state, playerIdx, 1, false);
    }

    // Upkeep / Beginning of Main Phase triggers on permanents!
    p.battlefield.slice().forEach(function (perm) {
      const pd = getCardDef(perm);
      if (pd && pd.effect && pd.effect.onUpkeep) {
        MtgGame.CardEffects.resolveTriggerBlock(state, playerIdx, perm, pd.effect.onUpkeep, pd.name);
      }
    });

    checkWinCondition(state);
  }

  // Compute all available untapped mana sources for a player
  function getAvailableManaSources(state, playerIdx) {
    const p = state.players[playerIdx];
    const sources = [];

    p.lands.forEach(function (l) {
      if (l.tapped) return;
      const d = MtgGame.CARDS_BY_ID[l.cardId];
      const produces = (d && d.effect && d.effect.produces) ? d.effect.produces : ['ANY'];
      sources.push({ kind: 'land', obj: l, produces: produces, amount: 1 });
    });

    p.battlefield.forEach(function (perm) {
      if (perm.tapped) return;
      const d = getCardDef(perm);
      if (!d || !d.effect) return;
      if (d.effect.kind === 'manaArtifact') {
        sources.push({
          kind: 'artifact',
          obj: perm,
          produces: [d.effect.color || 'C'],
          amount: d.effect.amount || 1
        });
      } else if (d.effect.kind === 'manaDork' && !perm.summoningSick) {
        sources.push({
          kind: 'dork',
          obj: perm,
          produces: [d.effect.color || 'G'],
          amount: 1
        });
      }
    });

    return sources;
  }

  function getTotalAvailableMana(state, playerIdx) {
    const p = state.players[playerIdx];
    let total = 0;
    ['W', 'U', 'B', 'R', 'G', 'C', 'ANY'].forEach(function (k) { total += (p.floatingMana[k] || 0); });
    getAvailableManaSources(state, playerIdx).forEach(function (s) { total += s.amount; });
    return total;
  }

  function getEffectiveManaCost(state, playerIdx, cardDef, fromCommandZone) {
    const base = Object.assign({ W: 0, U: 0, B: 0, R: 0, G: 0, C: 0, generic: 0 }, cardDef.mana || {});
    if (fromCommandZone) {
      const tax = state.players[playerIdx].commanderCasts * 2;
      base.generic += tax;
    }
    return base;
  }

  function computeManaPlan(state, playerIdx, costObj) {
    const p = state.players[playerIdx];
    const floatPool = Object.assign({}, p.floatingMana);
    const sources = getAvailableManaSources(state, playerIdx);
    const usedIndices = {};

    const colors = ['W', 'U', 'B', 'R', 'G', 'C'];
    const need = Object.assign({ W: 0, U: 0, B: 0, R: 0, G: 0, C: 0, generic: 0 }, costObj);

    // 1. Satisfy colored costs first (floating exact -> mono source -> dual source -> ANY source -> floating ANY)
    for (let ci = 0; ci < colors.length; ci++) {
      const col = colors[ci];
      let req = need[col] || 0;
      while (req > 0) {
        if ((floatPool[col] || 0) > 0) {
          floatPool[col]--;
          req--;
          continue;
        }
        // Prefer mono-color source matching col
        let pick = -1;
        for (let i = 0; i < sources.length; i++) {
          if (usedIndices[i]) continue;
          const pr = sources[i].produces;
          if (pr.length === 1 && pr[0] === col) { pick = i; break; }
        }
        if (pick === -1) {
          for (let i = 0; i < sources.length; i++) {
            if (usedIndices[i]) continue;
            const pr = sources[i].produces;
            if (pr.indexOf(col) !== -1) { pick = i; break; }
          }
        }
        if (pick === -1) {
          for (let i = 0; i < sources.length; i++) {
            if (usedIndices[i]) continue;
            if (sources[i].produces.indexOf('ANY') !== -1) { pick = i; break; }
          }
        }
        if (pick !== -1) {
          usedIndices[pick] = true;
          req--;
          // If source produces >1 (e.g. Sol Ring), extra goes to floating C
          if (sources[pick].amount > 1) {
            floatPool.C = (floatPool.C || 0) + (sources[pick].amount - 1);
          }
        } else if ((floatPool.ANY || 0) > 0) {
          floatPool.ANY--;
          req--;
        } else {
          return null; // Cannot pay colored cost
        }
      }
    }

    // 2. Satisfy generic cost
    let gen = need.generic || 0;
    // Use floating pool first (C first, then others)
    const floatOrder = ['C', 'W', 'U', 'B', 'R', 'G', 'ANY'];
    for (let fi = 0; fi < floatOrder.length && gen > 0; fi++) {
      const fk = floatOrder[fi];
      while ((floatPool[fk] || 0) > 0 && gen > 0) {
        floatPool[fk]--;
        gen--;
      }
    }

    // Tap remaining sources (prefer C / artifacts / non-ANY lands first)
    const remIndices = [];
    for (let i = 0; i < sources.length; i++) {
      if (!usedIndices[i]) remIndices.push(i);
    }
    remIndices.sort(function (a, b) {
      const sa = sources[a];
      const sb = sources[b];
      const wa = sa.produces[0] === 'C' ? 0 : (sa.produces[0] === 'ANY' ? 3 : (sa.kind === 'dork' ? 2 : 1));
      const wb = sb.produces[0] === 'C' ? 0 : (sb.produces[0] === 'ANY' ? 3 : (sb.kind === 'dork' ? 2 : 1));
      return wa - wb;
    });

    for (let ri = 0; ri < remIndices.length && gen > 0; ri++) {
      const idx = remIndices[ri];
      usedIndices[idx] = true;
      const amt = sources[idx].amount;
      if (amt >= gen) {
        const leftover = amt - gen;
        gen = 0;
        if (leftover > 0) {
          const lc = sources[idx].produces[0] || 'C';
          floatPool[lc] = (floatPool[lc] || 0) + leftover;
        }
      } else {
        gen -= amt;
      }
    }

    if (gen > 0) return null;

    const toTap = Object.keys(usedIndices).map(function (k) { return sources[parseInt(k, 10)].obj; });
    return { toTap: toTap, nextFloat: floatPool };
  }

  function canAffordCost(state, playerIdx, costObj) {
    return !!computeManaPlan(state, playerIdx, costObj);
  }

  function payManaCost(state, playerIdx, costObj) {
    const plan = computeManaPlan(state, playerIdx, costObj);
    if (!plan) return false;
    plan.toTap.forEach(function (obj) { obj.tapped = true; });
    state.players[playerIdx].floatingMana = plan.nextFloat;
    return true;
  }

  function tapLandManually(state, playerIdx, landUid) {
    const p = state.players[playerIdx];
    const land = p.lands.find(function (l) { return l.uid === landUid; });
    if (!land || land.tapped) return false;
    land.tapped = true;
    const d = MtgGame.CARDS_BY_ID[land.cardId];
    const produces = (d && d.effect && d.effect.produces) ? d.effect.produces : ['ANY'];
    const col = produces.length === 1 ? produces[0] : 'ANY';
    p.floatingMana[col] = (p.floatingMana[col] || 0) + 1;
    MtgGame.CardEffects.emit(state, 'manaTap', { owner: playerIdx, color: col });
    return true;
  }

  function playLand(state, playerIdx, handUid) {
    if (state.activePlayer !== playerIdx) return false;
    if (state.phase !== 'MAIN1' && state.phase !== 'MAIN2') return false;
    const p = state.players[playerIdx];
    if (p.landDropsUsed >= (p.maxLandDropsThisTurn || 1)) return false;

    const idx = p.hand.findIndex(function (c) { return c.uid === handUid; });
    if (idx === -1) return false;
    const cardInst = p.hand[idx];
    const def = MtgGame.CARDS_BY_ID[cardInst.cardId];
    if (!def || def.type !== 'Land') return false;

    p.hand.splice(idx, 1);
    p.landDropsUsed += 1;
    p.lands.push({
      uid: cardInst.uid,
      cardId: cardInst.cardId,
      owner: playerIdx,
      tapped: false,
      enteredTurn: state.turn
    });

    MtgGame.CardEffects.log(state, p.name + ' baixou terreno: ' + def.name + '.', 'mana');
    MtgGame.CardEffects.emit(state, 'landPlayed', { owner: playerIdx, uid: cardInst.uid, cardId: def.id });

    // Landfall triggers on all permanents!
    MtgGame.CardEffects.triggerLandfall(state, playerIdx);
    return true;
  }

  function putPermanentOnBattlefield(state, ownerIdx, cardInst) {
    const p = state.players[ownerIdx];
    const def = MtgGame.CARDS_BY_ID[cardInst.cardId];
    const hasHaste = def && def.keywords && def.keywords.indexOf('Haste') !== -1;
    const perm = {
      uid: cardInst.uid,
      cardId: cardInst.cardId,
      owner: ownerIdx,
      tapped: false,
      summoningSick: def && def.type === 'Creature' ? !hasHaste : false,
      damageMarked: 0,
      countersP: 0,
      countersT: 0,
      tempPower: 0,
      tempToughness: 0,
      tempKeywords: [],
      equipmentUids: [],
      equippedToUid: null,
      loyalty: def && def.type === 'Planeswalker' ? (def.loyalty || 4) : 0,
      pwUsedThisTurn: false,
      activatedUsed: {},
      isCommander: !!cardInst.isCommander,
      isToken: false,
      tokenData: null,
      unblockableTurn: false
    };
    p.battlefield.push(perm);

    // ETB effects (supports ALL permanent types + multi-ability blocks!)
    const ef = def && def.effect ? def.effect : {};
    if (ef.etb) {
      MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, perm, ef.etb, def.name);
    }
    if (ef.kind === 'etbArtifact') {
      if (ef.draw) drawCards(state, ownerIdx, ef.draw);
      if (ef.heal) MtgGame.CardEffects.healPlayer(state, ownerIdx, ef.heal, def.name);
      if (ef.damageOpp) MtgGame.CardEffects.dealDamageToPlayer(state, 1 - ownerIdx, ef.damageOpp, def.name);
      if (ef.shieldTurn) p.shieldedThisTurn = true;
      if (ef.token) MtgGame.CardEffects.createToken(state, ownerIdx, ef.token);
    } else if (ef.kind === 'enchantment') {
      if (ef.etbDamageOpp) MtgGame.CardEffects.dealDamageToPlayer(state, 1 - ownerIdx, ef.etbDamageOpp, def.name);
      if (ef.draw) drawCards(state, ownerIdx, ef.draw);
      if (ef.etbToken) MtgGame.CardEffects.createToken(state, ownerIdx, ef.etbToken);
      if (ef.etbDestroy) {
        const t = MtgGame.CardEffects.pickStrongestEnemyCreature(state, 1 - ownerIdx, false);
        if (t) destroyPermanent(state, 1 - ownerIdx, t.uid, false);
      }
    }

    // Trigger "whenever another creature you control enters" (e.g. Samwise Gamgee, Garruk's Packleader, Ayula)
    if (def && def.type === 'Creature' && !state._inEtbTrigger) {
      state._inEtbTrigger = true;
      p.battlefield.slice().forEach(function (other) {
        if (other.uid === perm.uid) return;
        const od = getCardDef(other);
        if (od && od.effect && od.effect.onOtherCreatureEtb) {
          MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, other, od.effect.onOtherCreatureEtb, od.name);
        }
      });
      state._inEtbTrigger = false;
    }

    return perm;
  }

  function canCastCardNow(state, playerIdx, cardDef, fromCommandZone) {
    if (!cardDef || cardDef.type === 'Land') return false;
    const isInstantSpeed = cardDef.type === 'Instant' || (cardDef.keywords && cardDef.keywords.indexOf('Flash') !== -1);
    const isMain = state.activePlayer === playerIdx && (state.phase === 'MAIN1' || state.phase === 'MAIN2');
    const isCombatReact = (state.phase === 'DECLARE_ATTACKERS' || state.phase === 'DECLARE_BLOCKERS') && isInstantSpeed;

    if (!isMain && !isCombatReact) return false;
    const cost = getEffectiveManaCost(state, playerIdx, cardDef, fromCommandZone);
    return canAffordCost(state, playerIdx, cost);
  }

  function castCard(state, playerIdx, cardUid, opts) {
    opts = opts || {};
    const p = state.players[playerIdx];
    const fromCmd = !!opts.fromCommandZone;
    const sourceArr = fromCmd ? p.commandZone : p.hand;
    const idx = sourceArr.findIndex(function (c) { return c.uid === cardUid; });
    if (idx === -1) return false;

    const cardInst = sourceArr[idx];
    const def = MtgGame.CARDS_BY_ID[cardInst.cardId];
    if (!def || !canCastCardNow(state, playerIdx, def, fromCmd)) return false;

    const cost = getEffectiveManaCost(state, playerIdx, def, fromCmd);
    if (!payManaCost(state, playerIdx, cost)) return false;

    sourceArr.splice(idx, 1);
    if (fromCmd) {
      p.commanderCasts += 1;
      MtgGame.CardEffects.emit(state, 'commanderCast', { owner: playerIdx, cardId: def.id, name: def.name, casts: p.commanderCasts });
      MtgGame.CardEffects.log(state, p.name + ' conjurou o COMANDANTE ' + def.name + ' da Zona de Comando!', 'commander');
    } else {
      MtgGame.CardEffects.log(state, p.name + ' conjurou ' + def.name + ' (' + (def.manaCost || def.cmc) + ').', 'play');
    }

    // Trigger "whenever you cast a spell / instant / sorcery / artifact" on existing permanents!
    if (!state._inCastTrigger) {
      state._inCastTrigger = true;
      p.battlefield.slice().forEach(function (other) {
        const od = getCardDef(other);
        const trig = od && od.effect && od.effect.onCastSpell;
        if (!trig) return;
        const isInstSorc = def.type === 'Instant' || def.type === 'Sorcery';
        const isArt = def.type === 'Artifact' || def.type === 'Equipment';
        if (trig.onlyInstantSorcery && !isInstSorc) return;
        if (trig.onlyArtifact && !isArt) return;
        if (trig.onlyNoncreature && def.type === 'Creature') return;
        MtgGame.CardEffects.resolveTriggerBlock(state, playerIdx, other, trig, od.name);
      });
      state._inCastTrigger = false;
    }

    if (def.type === 'Instant' || def.type === 'Sorcery') {
      MtgGame.CardEffects.resolveSpellEffect(state, playerIdx, def, opts.target || null, opts.modeIndices || null);
      p.graveyard.push(cardInst);
    } else {
      const perm = putPermanentOnBattlefield(state, playerIdx, cardInst);
      MtgGame.CardEffects.emit(state, 'permanentEntered', { owner: playerIdx, uid: perm.uid, cardId: def.id, type: def.type });
    }

    checkWinCondition(state);
    return true;
  }

  function equipToCreature(state, playerIdx, equipUid, creatureUid) {
    if (state.activePlayer !== playerIdx || (state.phase !== 'MAIN1' && state.phase !== 'MAIN2')) return false;
    const p = state.players[playerIdx];
    const eq = p.battlefield.find(function (x) { return x.uid === equipUid; });
    const cr = p.battlefield.find(function (x) { return x.uid === creatureUid; });
    if (!eq || !cr) return false;
    const eqDef = getCardDef(eq);
    const crDef = getCardDef(cr);
    if (!eqDef || eqDef.type !== 'Equipment' || !crDef || crDef.type !== 'Creature') return false;

    const eqCost = (eqDef.effect && eqDef.effect.equipCost !== undefined) ? eqDef.effect.equipCost : 2;
    if (!payManaCost(state, playerIdx, { generic: eqCost })) return false;

    // Detach from previous creature if any
    if (eq.equippedToUid) {
      const prev = p.battlefield.find(function (x) { return x.uid === eq.equippedToUid; });
      if (prev) prev.equipmentUids = prev.equipmentUids.filter(function (u) { return u !== eq.uid; });
    }
    eq.equippedToUid = cr.uid;
    if (cr.equipmentUids.indexOf(eq.uid) === -1) cr.equipmentUids.push(eq.uid);

    // If equipment grants Haste, clear summoning sickness
    if (eqDef.effect && eqDef.effect.grantKeywords && eqDef.effect.grantKeywords.indexOf('Haste') !== -1) {
      cr.summoningSick = false;
    }

    MtgGame.CardEffects.log(state, p.name + ' equipou ' + eqDef.name + ' em ' + crDef.name + '!', 'play');
    MtgGame.CardEffects.emit(state, 'equipped', { owner: playerIdx, cardId: eqDef.id, equipName: eqDef.name, creatureName: crDef.name, equipUid: eq.uid, creatureUid: cr.uid });
    return true;
  }

  function hasKeyword(state, ownerIdx, perm, kw) {
    const def = getCardDef(perm);
    if (!def) return false;
    if (def.keywords && def.keywords.indexOf(kw) !== -1) return true;
    if (perm.tempKeywords && perm.tempKeywords.indexOf(kw) !== -1) return true;
    const p = state.players[ownerIdx];
    for (let i = 0; i < (perm.equipmentUids || []).length; i++) {
      const eq = p.battlefield.find(function (x) { return x.uid === perm.equipmentUids[i]; });
      const eqDef = getCardDef(eq);
      if (eqDef && eqDef.effect && eqDef.effect.grantKeywords && eqDef.effect.grantKeywords.indexOf(kw) !== -1) {
        return true;
      }
    }
    // Static anthem/lord keyword grants (e.g. Bastion Protector grants Commander Indestructible!)
    for (let j = 0; j < p.battlefield.length; j++) {
      const other = p.battlefield[j];
      const od = getCardDef(other);
      const sb = od && od.effect && od.effect.staticBuff;
      if (!sb || !sb.teamKeywords || sb.teamKeywords.indexOf(kw) === -1) continue;
      if (sb.excludeSelf && other.uid === perm.uid) continue;
      if (sb.commanderOnly && !perm.isCommander) continue;
      return true;
    }
    return false;
  }

  function getCreatureKeywords(state, ownerIdx, perm) {
    const set = {};
    const def = getCardDef(perm);
    if (def && def.keywords) def.keywords.forEach(function (k) { set[k] = true; });
    if (perm.tempKeywords) perm.tempKeywords.forEach(function (k) { set[k] = true; });
    const p = state.players[ownerIdx];
    (perm.equipmentUids || []).forEach(function (eUid) {
      const eq = p.battlefield.find(function (x) { return x.uid === eUid; });
      const eqDef = getCardDef(eq);
      if (eqDef && eqDef.effect && eqDef.effect.grantKeywords) {
        eqDef.effect.grantKeywords.forEach(function (k) { set[k] = true; });
      }
    });
    p.battlefield.forEach(function (other) {
      const od = getCardDef(other);
      const sb = od && od.effect && od.effect.staticBuff;
      if (!sb || !sb.teamKeywords) return;
      if (sb.excludeSelf && other.uid === perm.uid) return;
      if (sb.commanderOnly && !perm.isCommander) return;
      sb.teamKeywords.forEach(function (k) { set[k] = true; });
    });
    return Object.keys(set);
  }

  function getCreatureStats(state, ownerIdx, perm) {
    const def = getCardDef(perm);
    if (!def || def.type !== 'Creature') return { power: 0, toughness: 0 };
    const p = state.players[ownerIdx];

    let pow = (def.power || 0) + (perm.countersP || 0) + (perm.tempPower || 0);
    let tou = (def.toughness || 1) + (perm.countersT || 0) + (perm.tempToughness || 0);

    // Nightmare scales with Swamps
    if (def.id === 'nightmare') {
      const sw = p.lands.length;
      pow = Math.max(2, sw) + (perm.countersP || 0) + (perm.tempPower || 0);
      tou = Math.max(2, sw) + (perm.countersT || 0) + (perm.tempToughness || 0);
    }

    // Equipment bonuses
    (perm.equipmentUids || []).forEach(function (eUid) {
      const eq = p.battlefield.find(function (x) { return x.uid === eUid; });
      const eqDef = getCardDef(eq);
      if (eqDef && eqDef.effect) {
        pow += eqDef.effect.power || 0;
        tou += eqDef.effect.toughness || 0;
      }
    });

    // Global team enchantments & creature lords/staticBuff
    p.battlefield.forEach(function (other) {
      const od = getCardDef(other);
      if (!od || !od.effect) return;
      if (od.effect.kind === 'enchantment') {
        pow += od.effect.teamPower || 0;
        tou += od.effect.teamToughness || 0;
      }
      if (od.effect.staticBuff) {
        const sb = od.effect.staticBuff;
        if (sb.excludeSelf && other.uid === perm.uid) return;
        if (sb.commanderOnly && !perm.isCommander) return;
        pow += sb.teamPower || 0;
        tou += sb.teamToughness || 0;
      }
    });

    return { power: Math.max(0, pow), toughness: Math.max(1, tou) };
  }

  function destroyPermanent(state, ownerIdx, uid, ignoreIndestructible) {
    const p = state.players[ownerIdx];
    const idx = p.battlefield.findIndex(function (x) { return x.uid === uid; });
    if (idx === -1) return false;
    const perm = p.battlefield[idx];
    if (!ignoreIndestructible && hasKeyword(state, ownerIdx, perm, 'Indestructible')) {
      MtgGame.CardEffects.log(state, getCardDef(perm).name + ' é Indestrutível e sobreviveu!', 'spell');
      return false;
    }

    p.battlefield.splice(idx, 1);
    const def = getCardDef(perm);

    // Detach any equipment attached to this creature
    (perm.equipmentUids || []).forEach(function (eUid) {
      const eq = p.battlefield.find(function (x) { return x.uid === eUid; });
      if (eq) {
        eq.equippedToUid = null;
        const eqDef = getCardDef(eq);
        if (eqDef && eqDef.effect && eqDef.effect.drawOnDeath) {
          drawCards(state, ownerIdx, eqDef.effect.drawOnDeath);
        }
      }
    });

    // Remove from active combat if present
    state.combat.attackers = state.combat.attackers.filter(function (u) { return u !== uid; });
    delete state.combat.blocks[uid];
    Object.keys(state.combat.blocks).forEach(function (au) {
      state.combat.blocks[au] = state.combat.blocks[au].filter(function (bu) { return bu !== uid; });
    });

    if (perm.isCommander && state.mode === 'commander') {
      p.commandZone.push({ uid: perm.uid, cardId: perm.cardId, isCommander: true });
      MtgGame.CardEffects.log(state, def.name + ' (Comandante) retornou à Zona de Comando!', 'commander');
    } else if (!perm.isToken) {
      p.graveyard.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
      MtgGame.CardEffects.log(state, def.name + ' foi destruído(a).', 'combat');
    } else {
      MtgGame.CardEffects.log(state, 'Ficha ' + def.name + ' foi destruída.', 'combat');
    }

    MtgGame.CardEffects.emit(state, 'permanentDestroyed', { owner: ownerIdx, uid: uid, name: def ? def.name : '' });

    // Trigger onDies (self) and onOtherDies (allies)
    if (!state._inDiesTrigger) {
      state._inDiesTrigger = true;
      if (def && def.effect && def.effect.onDies) {
        MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, null, def.effect.onDies, def.name);
      }
      p.battlefield.slice().forEach(function (other) {
        const od = getCardDef(other);
        if (od && od.effect && od.effect.onOtherDies) {
          MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, other, od.effect.onOtherDies, od.name);
        }
      });
      state._inDiesTrigger = false;
    }

    return true;
  }

  function exilePermanent(state, ownerIdx, uid) {
    const p = state.players[ownerIdx];
    const idx = p.battlefield.findIndex(function (x) { return x.uid === uid; });
    if (idx === -1) return false;
    const perm = p.battlefield.splice(idx, 1)[0];
    const def = getCardDef(perm);

    (perm.equipmentUids || []).forEach(function (eUid) {
      const eq = p.battlefield.find(function (x) { return x.uid === eUid; });
      if (eq) eq.equippedToUid = null;
    });

    state.combat.attackers = state.combat.attackers.filter(function (u) { return u !== uid; });
    delete state.combat.blocks[uid];

    if (perm.isCommander && state.mode === 'commander') {
      p.commandZone.push({ uid: perm.uid, cardId: perm.cardId, isCommander: true });
      MtgGame.CardEffects.log(state, def.name + ' foi exilado e voltou à Zona de Comando!', 'commander');
    } else if (!perm.isToken) {
      p.exile.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
      MtgGame.CardEffects.log(state, def.name + ' foi exilado(a)!', 'spell');
    }
    MtgGame.CardEffects.emit(state, 'permanentExiled', { owner: ownerIdx, uid: uid });
    return true;
  }

  function bouncePermanent(state, ownerIdx, uid) {
    const p = state.players[ownerIdx];
    const idx = p.battlefield.findIndex(function (x) { return x.uid === uid; });
    if (idx === -1) return false;
    const perm = p.battlefield.splice(idx, 1)[0];

    (perm.equipmentUids || []).forEach(function (eUid) {
      const eq = p.battlefield.find(function (x) { return x.uid === eUid; });
      if (eq) eq.equippedToUid = null;
    });
    state.combat.attackers = state.combat.attackers.filter(function (u) { return u !== uid; });
    delete state.combat.blocks[uid];

    if (!perm.isToken) {
      p.hand.push({ uid: perm.uid, cardId: perm.cardId, isCommander: perm.isCommander });
    }
    return true;
  }

  function canCreatureAttack(state, ownerIdx, perm) {
    const def = getCardDef(perm);
    if (!def || def.type !== 'Creature') return false;
    if (perm.tapped) return false;
    if (perm.summoningSick && !hasKeyword(state, ownerIdx, perm, 'Haste')) return false;
    if (hasKeyword(state, ownerIdx, perm, 'Defender')) return false;
    return true;
  }

  function canCreatureBlock(state, defIdx, blockerPerm, atkIdx, attackerPerm) {
    const bDef = getCardDef(blockerPerm);
    if (!bDef || bDef.type !== 'Creature' || blockerPerm.tapped) return false;
    if (attackerPerm.unblockableTurn) return false;
    if (hasKeyword(state, atkIdx, attackerPerm, 'Flying')) {
      if (!hasKeyword(state, defIdx, blockerPerm, 'Flying') && !hasKeyword(state, defIdx, blockerPerm, 'Reach')) {
        return false;
      }
    }
    return true;
  }

  function enterCombat(state) {
    if (state.phase !== 'MAIN1') return false;
    const atkIdx = state.activePlayer;
    const eligible = state.players[atkIdx].battlefield.filter(function (p) {
      return canCreatureAttack(state, atkIdx, p);
    });
    if (eligible.length === 0) {
      state.phase = 'MAIN2';
      return true;
    }
    state.phase = 'DECLARE_ATTACKERS';
    state.combat = { attackers: [], blocks: {} };
    MtgGame.CardEffects.emit(state, 'phaseCombat', { activePlayer: atkIdx });
    return true;
  }

  function toggleAttacker(state, permUid) {
    if (state.phase !== 'DECLARE_ATTACKERS') return false;
    const atkIdx = state.activePlayer;
    const perm = state.players[atkIdx].battlefield.find(function (x) { return x.uid === permUid; });
    if (!perm || !canCreatureAttack(state, atkIdx, perm)) return false;

    const i = state.combat.attackers.indexOf(permUid);
    if (i !== -1) state.combat.attackers.splice(i, 1);
    else state.combat.attackers.push(permUid);
    return true;
  }

  function confirmAttackers(state) {
    if (state.phase !== 'DECLARE_ATTACKERS') return false;
    const atkIdx = state.activePlayer;
    const atkPlayer = state.players[atkIdx];

    if (state.combat.attackers.length === 0) {
      state.phase = 'MAIN2';
      return true;
    }

    // Tap attackers (unless Vigilance) and fire onAttack triggers (creature + attached equipment)!
    state.combat.attackers.slice().forEach(function (uid) {
      const perm = atkPlayer.battlefield.find(function (x) { return x.uid === uid; });
      if (!perm) return;
      if (!hasKeyword(state, atkIdx, perm, 'Vigilance')) perm.tapped = true;
      const def = getCardDef(perm);
      if (def && def.effect && def.effect.onAttack) {
        MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, perm, def.effect.onAttack, def.name);
      }
      (perm.equipmentUids || []).forEach(function (eUid) {
        const eq = atkPlayer.battlefield.find(function (x) { return x.uid === eUid; });
        const eqDef = getCardDef(eq);
        if (eqDef && eqDef.effect && eqDef.effect.onAttack) {
          MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, perm, eqDef.effect.onAttack, eqDef.name);
        }
      });
    });

    // Trigger "whenever you attack" permanents (e.g. Caesar, Battle Cry, etc.)
    atkPlayer.battlefield.slice().forEach(function (perm) {
      const pd = getCardDef(perm);
      if (pd && pd.effect && pd.effect.onTeamAttack) {
        MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, perm, pd.effect.onTeamAttack, pd.name);
      }
    });

    MtgGame.CardEffects.log(state, atkPlayer.name + ' declarou ' + state.combat.attackers.length + ' atacante(s)!', 'combat');
    MtgGame.CardEffects.emit(state, 'attackersDeclared', { activePlayer: atkIdx, attackers: state.combat.attackers.slice() });

    checkWinCondition(state);
    if (state.winner !== null) return true;

    state.phase = 'DECLARE_BLOCKERS';
    return true;
  }

  function assignBlocker(state, blockerUid, attackerUid) {
    if (state.phase !== 'DECLARE_BLOCKERS') return false;
    const atkIdx = state.activePlayer;
    const defIdx = 1 - atkIdx;

    // Remove blocker from any previous assignment
    Object.keys(state.combat.blocks).forEach(function (au) {
      state.combat.blocks[au] = state.combat.blocks[au].filter(function (bu) { return bu !== blockerUid; });
    });

    if (!attackerUid) return true; // Unassign

    const atkPerm = state.players[atkIdx].battlefield.find(function (x) { return x.uid === attackerUid; });
    const blkPerm = state.players[defIdx].battlefield.find(function (x) { return x.uid === blockerUid; });
    if (!atkPerm || !blkPerm) return false;
    if (!canCreatureBlock(state, defIdx, blkPerm, atkIdx, atkPerm)) return false;

    state.combat.blocks[attackerUid] = state.combat.blocks[attackerUid] || [];
    state.combat.blocks[attackerUid].push(blockerUid);
    MtgGame.CardEffects.emit(state, 'blockerAssigned', { blockerUid: blockerUid, attackerUid: attackerUid });
    return true;
  }

  function resolveCombatDamage(state) {
    if (state.phase !== 'DECLARE_BLOCKERS') return false;
    const atkIdx = state.activePlayer;
    const defIdx = 1 - atkIdx;
    const atkPlayer = state.players[atkIdx];
    const defPlayer = state.players[defIdx];

    // Enforce Menace (if an attacker with Menace only has 1 blocker, that block is invalid!)
    state.combat.attackers.forEach(function (aUid) {
      const aPerm = atkPlayer.battlefield.find(function (x) { return x.uid === aUid; });
      if (!aPerm) return;
      if (hasKeyword(state, atkIdx, aPerm, 'Menace')) {
        const blks = state.combat.blocks[aUid] || [];
        if (blks.length === 1) {
          state.combat.blocks[aUid] = [];
          MtgGame.CardEffects.log(state, getCardDef(aPerm).name + ' tem Ameaçar (Menace) — precisa de 2 bloqueadores!', 'combat');
        }
      }
    });

    const strikes = ['FIRST', 'REGULAR'];
    const deadSet = { 0: {}, 1: {} };

    strikes.forEach(function (step) {
      state.combat.attackers.forEach(function (aUid) {
        if (deadSet[atkIdx][aUid]) return;
        const aPerm = atkPlayer.battlefield.find(function (x) { return x.uid === aUid; });
        if (!aPerm) return;

        const aFS = hasKeyword(state, atkIdx, aPerm, 'First strike');
        const aDS = hasKeyword(state, atkIdx, aPerm, 'Double strike');
        const aHitsThisStep = (step === 'FIRST') ? (aFS || aDS) : (!aFS || aDS);
        const aStats = getCreatureStats(state, atkIdx, aPerm);
        const aLifelink = hasKeyword(state, atkIdx, aPerm, 'Lifelink');
        const aDeathtouch = hasKeyword(state, atkIdx, aPerm, 'Deathtouch');
        const aTrample = hasKeyword(state, atkIdx, aPerm, 'Trample');

        const blockerUids = (state.combat.blocks[aUid] || []).filter(function (bu) { return !deadSet[defIdx][bu]; });

        if (blockerUids.length === 0) {
          // Unblocked -> hits defending player!
          if (aHitsThisStep && aStats.power > 0) {
            if (!defPlayer.shieldedThisTurn) {
              defPlayer.life -= aStats.power;
              if (aPerm.isCommander && state.mode === 'commander') {
                defPlayer.commanderDamageTaken += aStats.power;
                MtgGame.CardEffects.log(
                  state,
                  'COMANDANTE ' + getCardDef(aPerm).name + ' causou ' + aStats.power + ' de dano! (Dano de Comandante: ' + defPlayer.commanderDamageTaken + '/21)',
                  'commander'
                );
              } else {
                MtgGame.CardEffects.log(state, '' + getCardDef(aPerm).name + ' atingiu ' + defPlayer.name + ' por ' + aStats.power + ' de dano!', 'combat');
              }
              MtgGame.CardEffects.emit(state, 'combatHitPlayer', { attackerUid: aUid, targetIdx: defIdx, amount: aStats.power, isCommander: aPerm.isCommander });
              if (aLifelink) MtgGame.CardEffects.healPlayer(state, atkIdx, aStats.power, getCardDef(aPerm).name);

              // Trigger onCombatDamage (attacker + attached equipment + team enchantments like Reconnaissance Mission!)
              const aDef = getCardDef(aPerm);
              if (aDef && aDef.effect && aDef.effect.onCombatDamage) {
                MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, aPerm, aDef.effect.onCombatDamage, aDef.name);
              }
              (aPerm.equipmentUids || []).forEach(function (eUid) {
                const eq = atkPlayer.battlefield.find(function (x) { return x.uid === eUid; });
                const eqD = getCardDef(eq);
                if (eqD && eqD.effect && eqD.effect.drawOnHit) {
                  drawCards(state, atkIdx, 1);
                  MtgGame.CardEffects.log(state, eqD.name + ' ativou ao causar dano: +1 carta!', 'draw');
                }
                if (eqD && eqD.effect && eqD.effect.onCombatDamage) {
                  MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, aPerm, eqD.effect.onCombatDamage, eqD.name);
                }
              });
              atkPlayer.battlefield.slice().forEach(function (other) {
                const od = getCardDef(other);
                if (od && od.effect && od.effect.onTeamCombatDamage) {
                  MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, other, od.effect.onTeamCombatDamage, od.name);
                }
              });
            }
          }
        } else {
          // Blocked combat!
          let remainingDmg = aHitsThisStep ? aStats.power : 0;
          blockerUids.forEach(function (bUid) {
            const bPerm = defPlayer.battlefield.find(function (x) { return x.uid === bUid; });
            if (!bPerm) return;
            const bStats = getCreatureStats(state, defIdx, bPerm);
            const bFS = hasKeyword(state, defIdx, bPerm, 'First strike');
            const bDS = hasKeyword(state, defIdx, bPerm, 'Double strike');
            const bHitsThisStep = (step === 'FIRST') ? (bFS || bDS) : (!bFS || bDS);
            const bLifelink = hasKeyword(state, defIdx, bPerm, 'Lifelink');
            const bDeathtouch = hasKeyword(state, defIdx, bPerm, 'Deathtouch');

            // Attacker deals damage to blocker
            if (remainingDmg > 0) {
              const lethalNeed = aDeathtouch ? 1 : Math.max(0, bStats.toughness - bPerm.damageMarked);
              const dealt = Math.min(remainingDmg, Math.max(1, lethalNeed));
              bPerm.damageMarked += dealt;
              remainingDmg -= dealt;
              if (aLifelink) MtgGame.CardEffects.healPlayer(state, atkIdx, dealt, getCardDef(aPerm).name);
              if (bPerm.damageMarked >= bStats.toughness || (aDeathtouch && dealt > 0)) {
                deadSet[defIdx][bUid] = true;
              }
            }

            // Blocker deals damage back to attacker
            if (bHitsThisStep && bStats.power > 0) {
              aPerm.damageMarked += bStats.power;
              if (bLifelink) MtgGame.CardEffects.healPlayer(state, defIdx, bStats.power, getCardDef(bPerm).name);
              if (aPerm.damageMarked >= aStats.toughness || (bDeathtouch && bStats.power > 0)) {
                deadSet[atkIdx][aUid] = true;
              }
            }
          });

          // Trample excess damage spills over to defending player!
          if (aTrample && remainingDmg > 0 && !defPlayer.shieldedThisTurn) {
            defPlayer.life -= remainingDmg;
            if (aPerm.isCommander && state.mode === 'commander') {
              defPlayer.commanderDamageTaken += remainingDmg;
            }
            MtgGame.CardEffects.log(state, 'Atropelar (Trample)! ' + getCardDef(aPerm).name + ' atravessou ' + remainingDmg + ' de dano em ' + defPlayer.name + '!', 'combat');
            if (aLifelink) MtgGame.CardEffects.healPlayer(state, atkIdx, remainingDmg, getCardDef(aPerm).name);
            const aDefT = getCardDef(aPerm);
            if (aDefT && aDefT.effect && aDefT.effect.onCombatDamage) {
              MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, aPerm, aDefT.effect.onCombatDamage, aDefT.name);
            }
            atkPlayer.battlefield.slice().forEach(function (other) {
              const od = getCardDef(other);
              if (od && od.effect && od.effect.onTeamCombatDamage) {
                MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, other, od.effect.onTeamCombatDamage, od.name);
              }
            });
          }
        }
      });

      // Destroy creatures killed in FIRST strike step before REGULAR step
      [0, 1].forEach(function (oi) {
        Object.keys(deadSet[oi]).forEach(function (uid) {
          destroyPermanent(state, oi, uid, false);
        });
      });
    });

    state.combat = { attackers: [], blocks: {} };
    checkWinCondition(state);
    if (state.winner === null) {
      state.phase = 'MAIN2';
    }
    return true;
  }

  function endTurn(state) {
    if (state.winner !== null) return false;
    // Clear damage & end-of-turn buffs on all permanents
    [0, 1].forEach(function (oi) {
      const p = state.players[oi];
      p.floatingMana = { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0, ANY: 0 };
      p.battlefield.forEach(function (perm) {
        perm.damageMarked = 0;
        perm.tempPower = 0;
        perm.tempToughness = 0;
        perm.tempKeywords = [];
        perm.unblockableTurn = false;
      });
      // Hand size limit 7 on end step for active player
      if (oi === state.activePlayer) {
        while (p.hand.length > 8) {
          const disc = p.hand.pop();
          p.graveyard.push(disc);
        }
      }
    });

    const nextPlayer = 1 - state.activePlayer;
    if (nextPlayer === state.firstPlayer) {
      state.turn += 1;
    }
    startTurn(state, nextPlayer, false);
    return true;
  }

  function checkWinCondition(state) {
    if (state.winner !== null) return state.winner;
    for (let i = 0; i < 2; i++) {
      const p = state.players[i];
      if (p.life <= 0) {
        state.winner = 1 - i;
        state.winReason = p.name + ' chegou a 0 Pontos de Vida!';
        state.phase = 'GAME_OVER';
        MtgGame.CardEffects.log(state, 'VITÓRIA DE ' + state.players[1 - i].name.toUpperCase() + '! ' + state.winReason, 'win');
        MtgGame.CardEffects.emit(state, 'gameOver', { winner: state.winner, reason: state.winReason });
        return state.winner;
      }
      if (state.mode === 'commander' && p.commanderDamageTaken >= 21) {
        state.winner = 1 - i;
        state.winReason = p.name + ' sofreu 21+ de Dano de Comandante (Regra EDH)!';
        state.phase = 'GAME_OVER';
        MtgGame.CardEffects.log(state, 'VITÓRIA POR DANO DE COMANDANTE! ' + state.winReason, 'win');
        MtgGame.CardEffects.emit(state, 'gameOver', { winner: state.winner, reason: state.winReason });
        return state.winner;
      }
    }
    return null;
  }

  function resolveLandChoice(state, selectedUids) {
    const ch = state.pendingLandChoice;
    if (!ch) return false;
    const p = state.players[ch.ownerIdx];
    const chosen = [];
    (selectedUids || []).forEach(function (uid) {
      const inst = p.library.find(function (c) { return c.uid === uid; });
      if (inst && chosen.indexOf(inst) === -1) chosen.push(inst);
    });
    state.pendingLandChoice = null;
    if (chosen.length > 0) {
      MtgGame.CardEffects.placeChosenLands(state, ch.ownerIdx, chosen, ch.toBattlefield, ch.toHand, ch.sourceName);
    }
    checkWinCondition(state);
    return true;
  }

  function resolveModalChoice(state, selectedIndices) {
    const ch = state.pendingModalChoice;
    if (!ch) return false;
    state.pendingModalChoice = null;
    const picks = (selectedIndices && selectedIndices.length) ? selectedIndices : [0];
    MtgGame.CardEffects.resolveSpellModes(state, ch.ownerIdx, ch.cardDef, picks, ch.targetInfo);
    return true;
  }

  function canActivateAbility(state, ownerIdx, perm, abIdx) {
    const def = getCardDef(perm);
    if (!def || !def.effect || !def.effect.activated) return false;
    const ab = def.effect.activated[abIdx];
    if (!ab) return false;
    if (ab.tap && perm.tapped) return false;
    if (ab.tap && def.type === 'Creature' && perm.summoningSick && !hasKeyword(state, ownerIdx, perm, 'Haste')) return false;
    if (ab.oncePerTurn && perm.activatedUsed && perm.activatedUsed[abIdx]) return false;
    const costObj = typeof ab.cost === 'object' ? ab.cost : { generic: ab.cost || 0 };
    return canAffordCost(state, ownerIdx, costObj);
  }

  function hasAnyReadyAbility(state, ownerIdx, perm) {
    const def = getCardDef(perm);
    if (!def || !def.effect || !def.effect.activated || !def.effect.activated.length) return false;
    for (let i = 0; i < def.effect.activated.length; i++) {
      if (canActivateAbility(state, ownerIdx, perm, i)) return true;
    }
    return false;
  }

  MtgGame.Engine = {
    createGame: createGame,
    drawCards: drawCards,
    resolveMulligan: resolveMulligan,
    resolveLandChoice: resolveLandChoice,
    resolveModalChoice: resolveModalChoice,
    canActivateAbility: canActivateAbility,
    hasAnyReadyAbility: hasAnyReadyAbility,
    startTurn: startTurn,
    getAvailableManaSources: getAvailableManaSources,
    getTotalAvailableMana: getTotalAvailableMana,
    getEffectiveManaCost: getEffectiveManaCost,
    canAffordCost: canAffordCost,
    payManaCost: payManaCost,
    tapLandManually: tapLandManually,
    playLand: playLand,
    putPermanentOnBattlefield: putPermanentOnBattlefield,
    canCastCardNow: canCastCardNow,
    castCard: castCard,
    equipToCreature: equipToCreature,
    hasKeyword: hasKeyword,
    getCreatureKeywords: getCreatureKeywords,
    getCreatureStats: getCreatureStats,
    destroyPermanent: destroyPermanent,
    exilePermanent: exilePermanent,
    bouncePermanent: bouncePermanent,
    canCreatureAttack: canCreatureAttack,
    canCreatureBlock: canCreatureBlock,
    enterCombat: enterCombat,
    toggleAttacker: toggleAttacker,
    confirmAttackers: confirmAttackers,
    assignBlocker: assignBlocker,
    resolveCombatDamage: resolveCombatDamage,
    endTurn: endTurn,
    checkWinCondition: checkWinCondition
  };
})(window);
