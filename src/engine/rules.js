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
      mulliganUsed: false,
      cardsDrawnThisTurn: 0,
      lifeGainedThisTurn: 0,
      spellsCastThisTurn: 0,
      creaturesDiedThisTurn: 0,
      cardsMilledThisTurn: 0,
      attackedThisTurn: false,
      freeEquipsLeft: 0,
      radCounters: 0,
      energyCounters: 0,
      ringLevel: 0
    };
  }

  function createGame(opts) {
    const mode = opts.mode || 'standard';
    const state = {
      mode: mode,
      interactiveHuman: !!opts.interactiveHuman,
      pendingLandChoice: null,
      pendingModalChoice: null,
      turn: 1,
      nextUid: 1,
      firstPlayer: opts.forceFirstPlayer !== undefined ? opts.forceFirstPlayer : (Math.random() < 0.5 ? 0 : 1),
      activePlayer: 0,
      phase: 'MULLIGAN',
      mulliganActor: 0,
      winner: null,
      winReason: '',
      fogThisTurn: false,
      players: [],
      combat: {
        attackers: [],
        blocks: {}
      },
      events: [],
      log: []
    };

    state.players.push(makePlayer(state, 0, opts.playerName || 'Planeswalker', opts.playerDeck, mode));
    state.players.push(makePlayer(state, 1, opts.botName || 'Rival', opts.botDeck, mode));
    state.activePlayer = state.firstPlayer;
    state.mulliganActor = state.firstPlayer;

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
        // Out of the Tombs replacement effect: reanimate a creature instead of decking out!
        const hasOutOfTombs = p.battlefield.some(function (perm) { return perm.cardId === 'out-of-the-tombs'; });
        if (hasOutOfTombs && MtgGame.CardEffects.reanimateTopCreature(state, playerIdx)) {
          continue;
        }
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

      // Fire per-card draw triggers (Lyla, Holographic Assistant; Chasm Skulker; Lady Octopus; Orcish Bowmasters; Tataru Taru)
      state._drawTriggerDepth = state._drawTriggerDepth || 0;
      if (state._drawTriggerDepth < 6) {
        state._drawTriggerDepth++;
        for (let di = 0; di < drawn.length; di++) {
          p.cardsDrawnThisTurn = (p.cardsDrawnThisTurn || 0) + 1;
          p.battlefield.slice().forEach(function (perm) {
            const pd = getCardDef(perm);
            const trig = pd && pd.effect && pd.effect.onDrawCard;
            if (!trig) return;
            if (trig.maxPerTurn && p.cardsDrawnThisTurn > trig.maxPerTurn) return;
            MtgGame.CardEffects.resolveTriggerBlock(state, playerIdx, perm, trig, pd.name);
          });

          const oppIdx = 1 - playerIdx;
          const opp = state.players[oppIdx];
          const isExtraOrOffTurn = (state.activePlayer !== playerIdx) || (p.cardsDrawnThisTurn > 1);
          if (isExtraOrOffTurn) {
            opp.battlefield.slice().forEach(function (perm) {
              const pd = getCardDef(perm);
              const oTrig = pd && pd.effect && pd.effect.onOppExtraDraw;
              if (!oTrig) return;
              MtgGame.CardEffects.resolveTriggerBlock(state, oppIdx, perm, oTrig, pd.name);
            });
          }
        }
        state._drawTriggerDepth--;
      }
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
    state.fogThisTurn = false;
    state.combat = { attackers: [], blocks: {} };

    const p = state.players[playerIdx];
    p.landDropsUsed = 0;
    p.maxLandDropsThisTurn = 1;
    p.shieldedThisTurn = false;
    p.cardsDrawnThisTurn = 0;
    p.lifeGainedThisTurn = 0;
    p.spellsCastThisTurn = 0;
    p.creaturesDiedThisTurn = 0;
    p.cardsMilledThisTurn = 0;
    p.attackedThisTurn = false;
    p.floatingMana = { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0, ANY: 0 };

    // Forge Anew grants 1 free equip per turn
    const hasForgeAnew = p.battlefield.some(function (perm) {
      const d = getCardDef(perm);
      return d && d.effect && d.effect.freeFirstEquip;
    });
    p.freeEquipsLeft = hasForgeAnew ? 1 : 0;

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

    // Wild Wasteland: skips normal draw step and draws 2 on upkeep
    const hasWildWasteland = p.battlefield.some(function (perm) { return perm.cardId === 'wild-wasteland'; });

    if ((!isFirstTurnOfGame || state.mode === 'commander') && !hasWildWasteland) {
      drawCards(state, playerIdx, 1, false);
    }

    // Upkeep / Beginning of Main Phase triggers on permanents
    p.battlefield.slice().forEach(function (perm) {
      const pd = getCardDef(perm);
      if (pd && pd.effect && pd.effect.onUpkeep) {
        MtgGame.CardEffects.resolveTriggerBlock(state, playerIdx, perm, pd.effect.onUpkeep, pd.name);
      }
    });

    // Fallout Radiation resolution at beginning of precombat main phase
    if ((p.radCounters || 0) > 0 && state.winner === null) {
      const rads = p.radCounters;
      const milled = MtgGame.CardEffects.millCards(state, playerIdx, rads, 'Radiação', 1 - playerIdx);
      let nonlands = 0;
      milled.forEach(function (c) {
        const d = MtgGame.CARDS_BY_ID[c.cardId];
        if (d && d.type !== 'Land') nonlands++;
      });
      if (nonlands > 0) {
        p.radCounters = Math.max(0, p.radCounters - nonlands);
        p.life -= nonlands;
        MtgGame.CardEffects.emit(state, 'playerDamage', { playerIdx: playerIdx, amount: nonlands, source: 'Radiação' });
        MtgGame.CardEffects.log(state, 'Radiação: ' + p.name + ' perdeu ' + nonlands + ' PV (' + p.radCounters + ' rad restantes).', 'combat');
      }
    }

    checkWinCondition(state);
  }

  function getAvailableManaSources(state, playerIdx) {
    const p = state.players[playerIdx];
    const sources = [];

    // Wild Growth adds extra {G} to your first untapped land!
    let wildGrowthCount = 0;
    p.battlefield.forEach(function (perm) {
      const d = getCardDef(perm);
      if (d && d.effect && d.effect.landExtraMana) wildGrowthCount += d.effect.landExtraMana;
    });

    p.lands.forEach(function (l, idx) {
      if (l.tapped) return;
      const d = MtgGame.CARDS_BY_ID[l.cardId];
      const produces = (d && d.effect && d.effect.produces) ? d.effect.produces : ['ANY'];
      const extra = (idx === 0 && wildGrowthCount > 0) ? wildGrowthCount : 0;
      sources.push({ kind: 'land', obj: l, produces: produces, amount: 1 + extra });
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
      } else if (d.effect.kind === 'manaDork' && (!perm.summoningSick || hasKeyword(state, playerIdx, perm, 'Haste'))) {
        let amt = d.effect.amount || 1;
        if (d.effect.counterBoostMana && (perm.countersP || 0) > 0) {
          amt = d.effect.counterBoostMana;
        }
        const cols = Array.isArray(d.effect.produces) ? d.effect.produces : [d.effect.color || 'G'];
        sources.push({
          kind: 'dork',
          obj: perm,
          produces: cols,
          amount: amt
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
    const p = state.players[playerIdx];
    const opp = state.players[1 - playerIdx];
    const base = Object.assign({ W: 0, U: 0, B: 0, R: 0, G: 0, C: 0, generic: 0 }, cardDef.mana || {});
    if (fromCommandZone) {
      base.generic += p.commanderCasts * 2;
    }

    let reduction = 0;
    const tl = (cardDef.typeLine || '').toLowerCase();
    const cols = cardDef.colors || [];

    // Self-contained cost reductions
    if (cardDef.id === 'blasphemous-act') {
      const totalC = [0, 1].reduce(function (s, oi) {
        return s + state.players[oi].battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; }).length;
      }, 0);
      reduction += totalC;
    } else if (cardDef.id === 'grim-reaper-s-sprint' && (p.creaturesDiedThisTurn || 0) > 0) {
      reduction += 3;
    } else if (cardDef.id === 'cavern-hoard-dragon') {
      const oppArts = opp.battlefield.filter(function (x) {
        const d = getCardDef(x);
        return d && (d.type === 'Artifact' || d.type === 'Equipment');
      }).length;
      reduction += oppArts;
    }

    // Permanent static cost reducers (Crystals, Cid, Tombstone, Magnus the Red)
    p.battlefield.forEach(function (perm) {
      const d = getCardDef(perm);
      const cr = d && d.effect && d.effect.costReduction;
      if (!cr) return;
      if (cr.color && cols.indexOf(cr.color) !== -1) reduction += (cr.amount || 1);
      else if (cr.equipment && (cardDef.type === 'Equipment' || tl.indexOf('vehicle') !== -1)) reduction += (cr.amount || 1);
      else if (cr.villain && tl.indexOf('villain') !== -1) reduction += (cr.amount || 1);
      else if (cr.instSorcPerToken && (cardDef.type === 'Instant' || cardDef.type === 'Sorcery')) {
        const tokCount = p.battlefield.filter(function (x) { return x.isToken && getCardDef(x) && getCardDef(x).type === 'Creature'; }).length;
        reduction += tokCount;
      }
    });

    if (reduction > 0) {
      base.generic = Math.max(0, (base.generic || 0) - reduction);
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

    for (let ci = 0; ci < colors.length; ci++) {
      const col = colors[ci];
      let req = need[col] || 0;
      while (req > 0) {
        if ((floatPool[col] || 0) > 0) {
          floatPool[col]--;
          req--;
          continue;
        }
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
          if (sources[pick].amount > 1) {
            const extraCol = sources[pick].produces[0] || 'C';
            floatPool[extraCol] = (floatPool[extraCol] || 0) + (sources[pick].amount - 1);
          }
        } else if ((floatPool.ANY || 0) > 0) {
          floatPool.ANY--;
          req--;
        } else {
          return null;
        }
      }
    }

    let gen = need.generic || 0;
    const floatOrder = ['C', 'W', 'U', 'B', 'R', 'G', 'ANY'];
    for (let fi = 0; fi < floatOrder.length && gen > 0; fi++) {
      const fk = floatOrder[fi];
      while ((floatPool[fk] || 0) > 0 && gen > 0) {
        floatPool[fk]--;
        gen--;
      }
    }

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

    MtgGame.CardEffects.triggerLandfall(state, playerIdx);
    return true;
  }

  function getAttachedAuras(state, targetOwnerIdx, targetUid) {
    const res = [];
    [0, 1].forEach(function (oi) {
      state.players[oi].battlefield.forEach(function (perm) {
        if (perm.attachedToUid === targetUid && perm.attachedOwner === targetOwnerIdx) {
          res.push({ auraPerm: perm, auraOwner: oi, def: getCardDef(perm) });
        }
      });
    });
    return res;
  }

  function putPermanentOnBattlefield(state, ownerIdx, cardInst, targetInfo) {
    const p = state.players[ownerIdx];
    const oppIdx = 1 - ownerIdx;
    const opp = state.players[oppIdx];
    const def = MtgGame.CARDS_BY_ID[cardInst.cardId];
    const ef = def && def.effect ? def.effect : {};

    // Check if opponent controls Spider-Woman, Stunning Savior or Authority of the Consuls
    const entersTappedFromOpp = opp.battlefield.some(function (op) {
      const od = getCardDef(op);
      if (!od || !od.effect || !od.effect.oppPermanentsEnterTapped) return false;
      if (od.effect.oppPermanentsEnterTapped === 'creatures') return def && def.type === 'Creature';
      return def && (def.type === 'Creature' || def.type === 'Artifact' || def.type === 'Equipment');
    });

    const perm = {
      uid: cardInst.uid,
      cardId: cardInst.cardId,
      owner: ownerIdx,
      tapped: entersTappedFromOpp,
      summoningSick: def && def.type === 'Creature' ? true : false,
      damageMarked: 0,
      countersP: ef.entersWithCounters || 0,
      countersT: ef.entersWithCounters || 0,
      extraCounters: ef.entersWithExtraCounters || 0,
      tempPower: 0,
      tempToughness: 0,
      tempKeywords: [],
      equipmentUids: [],
      equippedToUid: null,
      attachedToUid: null,
      attachedOwner: null,
      loyalty: def && def.type === 'Planeswalker' ? (def.loyalty || 4) : 0,
      pwUsedThisTurn: false,
      activatedUsed: {},
      isCommander: !!cardInst.isCommander,
      isToken: false,
      tokenData: null,
      unblockableTurn: false,
      isRingBearer: false
    };
    p.battlefield.push(perm);

    // Clear summoning sickness if creature has Haste (natively or via static effect like Anger / Rising of the Day / Spider-Punk)
    if (def && def.type === 'Creature' && hasKeyword(state, ownerIdx, perm, 'Haste')) {
      perm.summoningSick = false;
    }
    // Spider-Punk Riot: Spiders enter with +1/+1 counter or Haste!
    if (def && def.type === 'Creature') {
      const hasSpiderPunk = p.battlefield.some(function (other) {
        return other.cardId === 'spider-punk';
      });
      const isSpider = /spider/i.test(def.typeLine || '');
      if (def.id === 'spider-punk' || (hasSpiderPunk && isSpider)) {
        MtgGame.CardEffects.addPlusCounters(state, ownerIdx, perm, 1, 1, 'Spider-Punk (Riot)');
        perm.summoningSick = false;
      }
    }

    // Handle Aura attachments (curseAura on enemy creature, allyAura on ally creature)
    if (ef.kind === 'curseAura') {
      const enemyTarget = (targetInfo && targetInfo.uid && targetInfo.ownerIdx === oppIdx)
        ? opp.battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : MtgGame.CardEffects.pickStrongestEnemyCreature(state, oppIdx, false);
      if (enemyTarget) {
        perm.attachedToUid = enemyTarget.uid;
        perm.attachedOwner = oppIdx;
        MtgGame.CardEffects.log(state, def.name + ' encantou e neutralizou ' + getCardDef(enemyTarget).name + '!', 'spell');
      }
    } else if (ef.kind === 'allyAura') {
      const allyTarget = (targetInfo && targetInfo.uid && targetInfo.ownerIdx === ownerIdx)
        ? p.battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : MtgGame.CardEffects.pickStrongestAllyCreature(state, ownerIdx);
      if (allyTarget) {
        perm.attachedToUid = allyTarget.uid;
        perm.attachedOwner = ownerIdx;
        if (ef.grantKeywords && ef.grantKeywords.indexOf('Haste') !== -1) {
          allyTarget.summoningSick = false;
        }
        MtgGame.CardEffects.log(state, def.name + ' encantou ' + getCardDef(allyTarget).name + '!', 'play');
      }
      if (ef.untapTeamOnEtb) {
        p.battlefield.forEach(function (c) {
          const cd = getCardDef(c);
          if (cd && cd.type === 'Creature') c.tapped = false;
        });
      }
    }

    // Handle Equipment ETB auto-attach (Hidden Footblade, Hookblade, Hunter's Bow, Assassin Gauntlet, Mithril Coat, Hidden Blade)
    if (def && def.type === 'Equipment' && ef.etbAttachAlly) {
      let host = null;
      if (ef.preferLegendary) {
        host = p.battlefield.find(function (x) {
          const xd = getCardDef(x);
          return xd && xd.type === 'Creature' && /legendary/i.test(xd.typeLine || '');
        });
      }
      if (!host) host = MtgGame.CardEffects.pickStrongestAllyCreature(state, ownerIdx);
      if (host) {
        perm.equippedToUid = host.uid;
        if (host.equipmentUids.indexOf(perm.uid) === -1) host.equipmentUids.push(perm.uid);
        if (ef.grantKeywords && ef.grantKeywords.indexOf('Haste') !== -1) host.summoningSick = false;
        (ef.etbTempKeywords || []).forEach(function (kw) {
          if (host.tempKeywords.indexOf(kw) === -1) host.tempKeywords.push(kw);
        });
        MtgGame.CardEffects.log(state, def.name + ' se equipou ao entrar em ' + getCardDef(host).name + '!', 'play');
        if (ef.etbBiteOpp) {
          MtgGame.CardEffects.fightOrBite(state, ownerIdx, host, null, false, def.name);
        }
      }
      if (ef.etbTapAllOpp) {
        MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, perm, { tapAllOpp: true }, def.name);
      }
    }

    // ETB effects
    if (ef.etb) {
      MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, perm, ef.etb, def.name, targetInfo);
    }
    if (ef.kind === 'etbArtifact') {
      if (ef.draw) drawCards(state, ownerIdx, ef.draw);
      if (ef.heal) MtgGame.CardEffects.healPlayer(state, ownerIdx, ef.heal, def.name);
      if (ef.damageOpp) MtgGame.CardEffects.dealDamageToPlayer(state, oppIdx, ef.damageOpp, def.name, ownerIdx);
      if (ef.shieldTurn) p.shieldedThisTurn = true;
      if (ef.token) MtgGame.CardEffects.createToken(state, ownerIdx, ef.token);
    } else if (ef.kind === 'enchantment') {
      if (ef.etbDamageOpp) MtgGame.CardEffects.dealDamageToPlayer(state, oppIdx, ef.etbDamageOpp, def.name, ownerIdx);
      if (ef.draw) drawCards(state, ownerIdx, ef.draw);
      if (ef.etbToken) MtgGame.CardEffects.createToken(state, ownerIdx, ef.etbToken);
      if (ef.etbDestroy) {
        const t = MtgGame.CardEffects.pickStrongestEnemyCreature(state, oppIdx, false);
        if (t) destroyPermanent(state, oppIdx, t.uid, false);
      }
    }

    // Trigger "whenever another creature you control enters" (Samwise, Packleader, Aunt May, Ayula, Guardian Project, Mentor of the Meek, Prowler)
    if (def && def.type === 'Creature' && !state._inEtbTrigger) {
      state._inEtbTrigger = true;
      const eStats = getCreatureStats(state, ownerIdx, perm);
      p.battlefield.slice().forEach(function (other) {
        if (other.uid === perm.uid) return;
        const od = getCardDef(other);
        const trig = od && od.effect && od.effect.onOtherCreatureEtb;
        if (!trig) return;
        if (trig.minPower && eStats.power < trig.minPower) return;
        if (trig.maxPower && eStats.power > trig.maxPower) return;
        if (trig.subtype && (def.typeLine || '').toLowerCase().indexOf(trig.subtype) === -1) return;
        MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, other, trig, od.name, { enteringPerm: perm });
      });
      // Opponent triggers on enemy creature entering (e.g. Authority of the Consuls, Soul's Attendant)
      opp.battlefield.slice().forEach(function (op) {
        const od = getCardDef(op);
        if (od && od.effect && od.effect.onOppCreatureEtb) {
          MtgGame.CardEffects.resolveTriggerBlock(state, oppIdx, op, od.effect.onOppCreatureEtb, od.name);
        }
      });
      state._inEtbTrigger = false;
    }

    // Puresteel Paladin: "Whenever an Equipment you control enters, draw a card."
    if (def && def.type === 'Equipment' && !state._inEqEtb) {
      state._inEqEtb = true;
      p.battlefield.slice().forEach(function (other) {
        if (other.uid === perm.uid) return;
        const od = getCardDef(other);
        if (od && od.effect && od.effect.onEquipmentEtb) {
          MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, other, od.effect.onEquipmentEtb, od.name);
        }
      });
      state._inEqEtb = false;
    }

    return perm;
  }

  function canCastCardNow(state, playerIdx, cardDef, fromCommandZone) {
    if (!cardDef || cardDef.type === 'Land') return false;
    if (cardDef.id === 'spider-man-2099' && state.turn <= 3) return false;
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
    p.spellsCastThisTurn = (p.spellsCastThisTurn || 0) + 1;

    if (fromCmd) {
      p.commanderCasts += 1;
      MtgGame.CardEffects.emit(state, 'commanderCast', { owner: playerIdx, cardId: def.id, name: def.name, casts: p.commanderCasts });
      MtgGame.CardEffects.log(state, p.name + ' conjurou o COMANDANTE ' + def.name + ' da Zona de Comando!', 'commander');
    } else {
      MtgGame.CardEffects.log(state, p.name + ' conjurou ' + def.name + ' (' + (def.manaCost || def.cmc) + ').', 'play');
    }

    // Trigger "whenever you cast a spell / instant / sorcery / artifact / historic / 2nd spell" on existing permanents
    if (!state._inCastTrigger) {
      state._inCastTrigger = true;
      p.battlefield.slice().forEach(function (other) {
        const od = getCardDef(other);
        if (!od || !od.effect) return;
        // Spider-Manifestation: untap when casting MV >= 4
        if (od.effect.untapOnCmc4 && (def.cmc || 0) >= 4) {
          other.tapped = false;
        }
        const trig = od.effect.onCastSpell;
        if (!trig) return;
        const isInstSorc = def.type === 'Instant' || def.type === 'Sorcery';
        const isArt = def.type === 'Artifact' || def.type === 'Equipment';
        const isHist = MtgGame.CardEffects.isHistoricDef(def);
        if (trig.onlyInstantSorcery && !isInstSorc) return;
        if (trig.onlyArtifact && !isArt) return;
        if (trig.onlyHistoric && !isHist) return;
        if (trig.onlyNoncreature && def.type === 'Creature') return;
        if (trig.secondSpellOnly && p.spellsCastThisTurn !== 2) return;
        if (trig.oncePerTurn) {
          if (other._castTrigTurn === state.turn) return;
          other._castTrigTurn = state.turn;
        }
        MtgGame.CardEffects.resolveTriggerBlock(state, playerIdx, other, trig, od.name);
      });
      // Opponent triggers on player casting spell (e.g. Sauron, the Dark Lord -> Amass Orcs 1!)
      const oppIdx = 1 - playerIdx;
      state.players[oppIdx].battlefield.slice().forEach(function (op) {
        const od = getCardDef(op);
        if (od && od.effect && od.effect.onOppCastSpell) {
          MtgGame.CardEffects.resolveTriggerBlock(state, oppIdx, op, od.effect.onOppCastSpell, od.name);
        }
      });
      state._inCastTrigger = false;
    }

    if (def.type === 'Instant' || def.type === 'Sorcery') {
      MtgGame.CardEffects.resolveSpellEffect(state, playerIdx, def, opts.target || null, opts.modeIndices || null);
      // Storm of Saruman copies your 2nd spell!
      if (p.spellsCastThisTurn === 2 && p.battlefield.some(function (x) { return x.cardId === 'storm-of-saruman'; })) {
        MtgGame.CardEffects.log(state, 'Storm of Saruman copiou ' + def.name + '!', 'spell');
        MtgGame.CardEffects.resolveSpellEffect(state, playerIdx, def, opts.target || null, opts.modeIndices || null);
      }
      const oppHasRestInPeace = [0, 1].some(function (oi) {
        return state.players[oi].battlefield.some(function (x) { return x.cardId === 'rest-in-peace'; });
      });
      if (oppHasRestInPeace) p.exile.push(cardInst);
      else p.graveyard.push(cardInst);
    } else {
      const perm = putPermanentOnBattlefield(state, playerIdx, cardInst, opts.target || null);
      MtgGame.CardEffects.emit(state, 'permanentEntered', { owner: playerIdx, uid: perm.uid, cardId: def.id, type: def.type });
    }

    checkWinCondition(state);
    return true;
  }

  function getEffectiveEquipCost(state, playerIdx, eqDef) {
    const p = state.players[playerIdx];
    // Puresteel Paladin Metalcraft: Equip {0} if you control 3+ artifacts/equipments!
    const hasMetalcraftFree = p.battlefield.some(function (perm) {
      return perm.cardId === 'puresteel-paladin';
    }) && p.battlefield.filter(function (perm) {
      const d = getCardDef(perm);
      return d && (d.type === 'Artifact' || d.type === 'Equipment');
    }).length >= 3;
    if (hasMetalcraftFree) return 0;
    if ((p.freeEquipsLeft || 0) > 0) return 0;
    return (eqDef.effect && eqDef.effect.equipCost !== undefined) ? eqDef.effect.equipCost : 2;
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

    const eqCost = getEffectiveEquipCost(state, playerIdx, eqDef);
    if (!payManaCost(state, playerIdx, { generic: eqCost })) return false;
    if (eqCost === 0 && (p.freeEquipsLeft || 0) > 0) p.freeEquipsLeft--;

    if (eq.equippedToUid) {
      const prev = p.battlefield.find(function (x) { return x.uid === eq.equippedToUid; });
      if (prev) prev.equipmentUids = prev.equipmentUids.filter(function (u) { return u !== eq.uid; });
    }
    eq.equippedToUid = cr.uid;
    if (cr.equipmentUids.indexOf(eq.uid) === -1) cr.equipmentUids.push(eq.uid);

    if (hasKeyword(state, playerIdx, cr, 'Haste')) {
      cr.summoningSick = false;
    }

    MtgGame.CardEffects.log(state, p.name + ' equipou ' + eqDef.name + ' em ' + crDef.name + '!', 'play');
    MtgGame.CardEffects.emit(state, 'equipped', { owner: playerIdx, cardId: eqDef.id, equipName: eqDef.name, creatureName: crDef.name, equipUid: eq.uid, creatureUid: cr.uid });
    return true;
  }

  function hasKeyword(state, ownerIdx, perm, kw) {
    const def = getCardDef(perm);
    if (!def) return false;
    const p = state.players[ownerIdx];

    // Check attached curseAuras (e.g. Spider-Man No More strips abilities and forces Defender!)
    const auras = getAttachedAuras(state, ownerIdx, perm.uid);
    let stripped = false;
    for (let ai = 0; ai < auras.length; ai++) {
      const ad = auras[ai].def;
      const aef = ad && ad.effect;
      if (!aef) continue;
      if (aef.kind === 'curseAura') {
        if (aef.forceDefender && kw === 'Defender') return true;
        if (aef.stripAbilities) stripped = true;
      } else if (aef.kind === 'allyAura') {
        if (aef.grantKeywords && aef.grantKeywords.indexOf(kw) !== -1) return true;
      }
    }

    if (!stripped && def.keywords && def.keywords.indexOf(kw) !== -1) return true;
    if (perm.tempKeywords && perm.tempKeywords.indexOf(kw) !== -1) return true;

    // Turn-active static keywords (Cid, Freeflier Pilot has Flying on your turn; Spartan Veteran has First strike on your turn)
    if (!stripped && state.activePlayer === ownerIdx && def.effect && def.effect.yourTurnKeywords && def.effect.yourTurnKeywords.indexOf(kw) !== -1) {
      return true;
    }
    // Agent Frank Horrigan has Indestructible if he attacked this turn
    if (!stripped && def.id === 'agent-frank-horrigan' && kw === 'Indestructible' && p.attackedThisTurn) {
      return true;
    }

    for (let i = 0; i < (perm.equipmentUids || []).length; i++) {
      const eq = p.battlefield.find(function (x) { return x.uid === perm.equipmentUids[i]; });
      const eqDef = getCardDef(eq);
      const eef = eqDef && eqDef.effect;
      if (!eef) continue;
      if (eef.grantKeywords && eef.grantKeywords.indexOf(kw) !== -1) return true;
      if (eef.yourTurnGrantKeywords && state.activePlayer === ownerIdx && eef.yourTurnGrantKeywords.indexOf(kw) !== -1) return true;
      if (eef.life30Bonus && p.life >= 30 && kw === 'Indestructible') return true;
    }

    // Anger in graveyard grants Haste if you control a land/Mountain!
    if (kw === 'Haste' && p.lands.length > 0 && p.graveyard.some(function (c) { return c.cardId === 'anger'; })) {
      return true;
    }

    for (let j = 0; j < p.battlefield.length; j++) {
      const other = p.battlefield[j];
      const od = getCardDef(other);
      const sb = od && od.effect && od.effect.staticBuff;
      if (!sb || !sb.teamKeywords || sb.teamKeywords.indexOf(kw) === -1) continue;
      if (sb.excludeSelf && other.uid === perm.uid) continue;
      if (sb.commanderOnly && !perm.isCommander) continue;
      if (sb.tokensOnly && !perm.isToken) continue;
      if (sb.legendaryOnly && !/legendary/i.test(def.typeLine || '')) continue;
      return true;
    }
    return false;
  }

  function getCreatureKeywords(state, ownerIdx, perm) {
    const all = ['Flying', 'Reach', 'First strike', 'Double strike', 'Trample', 'Lifelink', 'Deathtouch', 'Vigilance', 'Haste', 'Menace', 'Indestructible', 'Hexproof', 'Defender', 'Ward'];
    return all.filter(function (kw) { return hasKeyword(state, ownerIdx, perm, kw); });
  }

  function getCreatureStats(state, ownerIdx, perm) {
    const def = getCardDef(perm);
    if (!def || def.type !== 'Creature') return { power: 0, toughness: 0 };
    const p = state.players[ownerIdx];

    let baseP = def.power || 0;
    let baseT = def.toughness || 1;

    // Dynamic base P/T creatures
    if (def.id === 'nightmare' || def.id === 'sandman-shifting-scoundrel') {
      const landCnt = Math.max(1, p.lands.length);
      baseP = landCnt;
      baseT = landCnt;
    }

    // Check attached Auras first (Spider-Man No More sets base P/T to 1/1; All That Glitters, Rancor, With Great Power add bonuses)
    let auraP = 0;
    let auraT = 0;
    const auras = getAttachedAuras(state, ownerIdx, perm.uid);
    auras.forEach(function (a) {
      const aef = a.def && a.def.effect;
      if (!aef) return;
      if (aef.kind === 'curseAura' && aef.setBasePT) {
        baseP = aef.setBasePT[0];
        baseT = aef.setBasePT[1];
      } else if (aef.kind === 'allyAura') {
        auraP += aef.power || 0;
        auraT += aef.toughness || 0;
        if (aef.scaleArtifactsEnchantments) {
          const aeCnt = p.battlefield.filter(function (x) {
            const xd = getCardDef(x);
            return xd && (xd.type === 'Artifact' || xd.type === 'Equipment' || xd.type === 'Enchantment');
          }).length;
          auraP += aeCnt;
          auraT += aeCnt;
        }
        if (aef.scaleAttachments) {
          const attCnt = (perm.equipmentUids ? perm.equipmentUids.length : 0) + auras.length;
          auraP += attCnt * 2;
          auraT += attCnt * 2;
        }
      }
    });

    let pow = baseP + auraP + (perm.countersP || 0) + (perm.tempPower || 0);
    let tou = baseT + auraT + (perm.countersT || 0) + (perm.tempToughness || 0);

    // Desmond Miles: +1/+0 for each other Assassin/creature you control and Assassin/creature card in your graveyard
    if (def.id === 'desmond-miles') {
      const otherAllies = p.battlefield.filter(function (x) {
        const xd = getCardDef(x);
        return x.uid !== perm.uid && xd && xd.type === 'Creature';
      }).length;
      const graveCre = p.graveyard.filter(function (c) {
        const cd = MtgGame.CARDS_BY_ID[c.cardId];
        return cd && cd.type === 'Creature';
      }).length;
      pow += otherAllies + graveCre;
    }

    // Ring-bearer bonus at Ring level >= 3
    if (perm.isRingBearer && (p.ringLevel || 0) >= 2) {
      pow += 1;
    }

    // Equipment bonuses
    (perm.equipmentUids || []).forEach(function (eUid) {
      const eq = p.battlefield.find(function (x) { return x.uid === eUid; });
      const eqDef = getCardDef(eq);
      const eef = eqDef && eqDef.effect;
      if (eef) {
        pow += eef.power || 0;
        tou += eef.toughness || 0;
        if (eef.scaleInstSorcGrave) {
          const spellsInGrave = p.graveyard.filter(function (c) {
            const cd = MtgGame.CARDS_BY_ID[c.cardId];
            return cd && (cd.type === 'Instant' || cd.type === 'Sorcery');
          }).length;
          pow += spellsInGrave;
        }
        if (eef.life30Bonus && p.life >= 30) {
          pow += 5;
          tou += 5;
        }
      }
    });

    // Global team enchantments & creature lords/staticBuff
    const isLeg = /legendary/i.test(def.typeLine || '') || perm.isCommander;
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
        if (sb.tokensOnly && !perm.isToken) return;
        if (sb.legendaryOnly && !isLeg) return;
        if (sb.subtype && (def.typeLine || '').toLowerCase().indexOf(sb.subtype) === -1) return;
        pow += sb.teamPower || 0;
        tou += sb.teamToughness || 0;
        if (sb.extraLegendaryPower && isLeg) pow += sb.extraLegendaryPower;
      }
    });

    return { power: Math.max(0, pow), toughness: tou };
  }

  function cleanupDetachedAuras(state, deadOwnerIdx, deadUid) {
    [0, 1].forEach(function (oi) {
      const pl = state.players[oi];
      for (let i = pl.battlefield.length - 1; i >= 0; i--) {
        const perm = pl.battlefield[i];
        if (perm.attachedToUid === deadUid && perm.attachedOwner === deadOwnerIdx) {
          pl.battlefield.splice(i, 1);
          const ad = getCardDef(perm);
          if (ad && ad.effect && ad.effect.onDies) {
            MtgGame.CardEffects.resolveTriggerBlock(state, oi, null, ad.effect.onDies, ad.name);
          }
          if (ad && ad.effect && ad.effect.returnToHandOnGrave) {
            pl.hand.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
            MtgGame.CardEffects.log(state, ad.name + ' retornou para a mão de ' + pl.name + '!', 'draw');
          } else if (!perm.isToken) {
            pl.graveyard.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
          }
        }
      }
    });
  }

  function destroyPermanent(state, ownerIdx, uid, ignoreIndestructible) {
    const p = state.players[ownerIdx];
    const idx = p.battlefield.findIndex(function (x) { return x.uid === uid; });
    if (idx === -1) return false;
    const perm = p.battlefield[idx];
    const statsNow = getCardDef(perm) && getCardDef(perm).type === 'Creature' ? getCreatureStats(state, ownerIdx, perm) : null;
    if (!ignoreIndestructible && (!statsNow || statsNow.toughness > 0) && hasKeyword(state, ownerIdx, perm, 'Indestructible')) {
      MtgGame.CardEffects.log(state, getCardDef(perm).name + ' é Indestrutível e sobreviveu!', 'spell');
      return false;
    }

    p.battlefield.splice(idx, 1);
    const def = getCardDef(perm);
    if (def && def.type === 'Creature') {
      p.creaturesDiedThisTurn = (p.creaturesDiedThisTurn || 0) + 1;
      state.players[1 - ownerIdx].creaturesDiedThisTurn = (state.players[1 - ownerIdx].creaturesDiedThisTurn || 0) + 1;
    }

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

    // Clean up any Auras attached to this permanent
    cleanupDetachedAuras(state, ownerIdx, uid);

    state.combat.attackers = state.combat.attackers.filter(function (u) { return u !== uid; });
    delete state.combat.blocks[uid];
    Object.keys(state.combat.blocks).forEach(function (au) {
      state.combat.blocks[au] = state.combat.blocks[au].filter(function (bu) { return bu !== uid; });
    });

    const hasRestInPeace = [0, 1].some(function (oi) {
      return state.players[oi].battlefield.some(function (x) { return x.cardId === 'rest-in-peace'; });
    });

    if (perm.isCommander && state.mode === 'commander') {
      p.commandZone.push({ uid: perm.uid, cardId: perm.cardId, isCommander: true });
      MtgGame.CardEffects.log(state, def.name + ' (Comandante) retornou à Zona de Comando!', 'commander');
    } else if (def && def.effect && def.effect.returnToHandOnGrave && !hasRestInPeace) {
      p.hand.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
      MtgGame.CardEffects.log(state, def.name + ' retornou do cemitério para a mão!', 'draw');
    } else if (!perm.isToken) {
      if (hasRestInPeace) p.exile.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
      else p.graveyard.push({ uid: perm.uid, cardId: perm.cardId, isCommander: false });
      MtgGame.CardEffects.log(state, def.name + ' foi destruído(a).', 'combat');
    } else {
      MtgGame.CardEffects.log(state, 'Ficha ' + def.name + ' foi destruída.', 'combat');
    }

    MtgGame.CardEffects.emit(state, 'permanentDestroyed', { owner: ownerIdx, uid: uid, name: def ? def.name : '' });

    // Costume Closet: whenever a modified creature you control leaves the battlefield, put a +1/+1 counter on Costume Closet
    const wasModified = (perm.countersP || 0) > 0 || (perm.equipmentUids && perm.equipmentUids.length > 0) || aurasCount(perm);
    if (wasModified) {
      p.battlefield.forEach(function (other) {
        if (other.cardId === 'costume-closet') other.extraCounters = (other.extraCounters || 0) + 1;
      });
    }

    // Trigger onDies (self) and onOtherDies (allies & opponents like Morbid Opportunist / Sephiroth)
    if (!state._inDiesTrigger && !hasRestInPeace) {
      state._inDiesTrigger = true;
      if (def && def.effect && def.effect.onDies) {
        // Chasm Skulker creates X 1/1 Squids where X = its +1/+1 counters!
        if (def.id === 'chasm-skulker') {
          const sqCnt = Math.max(1, Math.min(6, perm.countersP || 1));
          MtgGame.CardEffects.createToken(state, ownerIdx, { name: 'Lula', power: 1, toughness: 1, count: sqCnt, color: '#38bdf8' });
        } else {
          MtgGame.CardEffects.resolveTriggerBlock(state, ownerIdx, null, def.effect.onDies, def.name);
        }
      }
      [0, 1].forEach(function (oi) {
        state.players[oi].battlefield.slice().forEach(function (other) {
          const od = getCardDef(other);
          const trig = od && od.effect && od.effect.onOtherDies;
          if (!trig) return;
          if (trig.allyOnly && oi !== ownerIdx) return;
          if (trig.nontokenOnly && perm.isToken) return;
          if (trig.oncePerTurn) {
            if (other._diesTrigTurn === state.turn) return;
            other._diesTrigTurn = state.turn;
          }
          MtgGame.CardEffects.resolveTriggerBlock(state, oi, other, trig, od.name);
        });
      });
      state._inDiesTrigger = false;
    }

    return true;
  }

  function aurasCount(perm) {
    return !!(perm && perm._hadAura);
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
    cleanupDetachedAuras(state, ownerIdx, uid);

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
    cleanupDetachedAuras(state, ownerIdx, uid);

    state.combat.attackers = state.combat.attackers.filter(function (u) { return u !== uid; });
    delete state.combat.blocks[uid];

    if (perm.isCommander && state.mode === 'commander') {
      p.commandZone.push({ uid: perm.uid, cardId: perm.cardId, isCommander: true });
    } else if (!perm.isToken) {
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
    const aDef = getCardDef(attackerPerm);
    if (!bDef || bDef.type !== 'Creature' || blockerPerm.tapped) return false;
    if (attackerPerm.unblockableTurn) return false;
    if (hasKeyword(state, atkIdx, attackerPerm, 'Flying')) {
      if (!hasKeyword(state, defIdx, blockerPerm, 'Flying') && !hasKeyword(state, defIdx, blockerPerm, 'Reach')) {
        return false;
      }
    }
    // Sandman, Shifting Scoundrel: can't be blocked by creatures with power 2 or less!
    if (aDef && aDef.id === 'sandman-shifting-scoundrel') {
      if (getCreatureStats(state, defIdx, blockerPerm).power <= 2) return false;
    }
    // The Balrog, Durin's Bane: can't be blocked except by legendary creatures!
    if (aDef && aDef.id === 'the-balrog-durin-s-bane') {
      if (!/legendary/i.test(bDef.typeLine || '') && !blockerPerm.isCommander) return false;
    }
    // Ring-bearer: can't be blocked by creatures with greater power!
    if (attackerPerm.isRingBearer) {
      const aPow = getCreatureStats(state, atkIdx, attackerPerm).power;
      const bPow = getCreatureStats(state, defIdx, blockerPerm).power;
      if (bPow > aPow) return false;
    }
    // Cover of Darkness (Fear): can't be blocked except by artifact or black creatures!
    if (state.players[atkIdx].battlefield.some(function (x) { return x.cardId === 'cover-of-darkness'; })) {
      const isBlackOrArt = ((bDef.colors || []).indexOf('B') !== -1) || /artifact/i.test(bDef.typeLine || '');
      if (!isBlackOrArt) return false;
    }
    return true;
  }

  function enterCombat(state) {
    if (state.phase !== 'MAIN1') return false;
    const atkIdx = state.activePlayer;
    const atkPlayer = state.players[atkIdx];

    // Fire "At the beginning of combat on your turn" BEFORE checking eligible attackers so Haste tokens/buffs can attack!
    atkPlayer.battlefield.slice().forEach(function (perm) {
      const pd = getCardDef(perm);
      if (pd && pd.effect && pd.effect.onCombatStart) {
        MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, perm, pd.effect.onCombatStart, pd.name);
      }
    });

    const eligible = atkPlayer.battlefield.filter(function (p) {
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
    const defIdx = 1 - atkIdx;
    const atkPlayer = state.players[atkIdx];
    const defPlayer = state.players[defIdx];

    if (state.combat.attackers.length === 0) {
      state.phase = 'MAIN2';
      return true;
    }

    atkPlayer.attackedThisTurn = true;
    const hasReconnaissance = atkPlayer.battlefield.some(function (x) { return x.cardId === 'reconnaissance'; });

    state.combat.attackers.slice().forEach(function (uid) {
      const perm = atkPlayer.battlefield.find(function (x) { return x.uid === uid; });
      if (!perm) return;
      if (!hasKeyword(state, atkIdx, perm, 'Vigilance') && !hasReconnaissance) {
        perm.tapped = true;
        // Spider-Gwen, Free Spirit: "Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card."
        if (perm.cardId === 'spider-gwen-free-spirit' && atkPlayer.hand.length > 0) {
          MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, perm, { discardCost: 1, draw: 1 }, 'Spider-Gwen, Free Spirit');
        }
      }
      if (perm.isRingBearer && (atkPlayer.ringLevel || 0) >= 2 && atkPlayer.hand.length > 0) {
        MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, perm, { loot: [1, 1] }, 'O Um Anel');
      }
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
      getAttachedAuras(state, atkIdx, perm.uid).forEach(function (a) {
        if (a.def && a.def.effect && a.def.effect.onAttack) {
          MtgGame.CardEffects.resolveTriggerBlock(state, a.auraOwner, perm, a.def.effect.onAttack, a.def.name);
        }
      });

      // Palazzo Archers on defender side shoots attacking Flyers!
      if (hasKeyword(state, atkIdx, perm, 'Flying')) {
        defPlayer.battlefield.slice().forEach(function (arch) {
          if (arch.cardId === 'palazzo-archers') {
            const archPow = getCreatureStats(state, defIdx, arch).power;
            if (archPow > 0) {
              MtgGame.CardEffects.dealDamageToCreature(state, atkIdx, perm, archPow, 'Palazzo Archers', defIdx, false);
            }
          }
        });
      }
    });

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

    Object.keys(state.combat.blocks).forEach(function (au) {
      state.combat.blocks[au] = state.combat.blocks[au].filter(function (bu) { return bu !== blockerUid; });
    });

    if (!attackerUid) return true;

    const atkPerm = state.players[atkIdx].battlefield.find(function (x) { return x.uid === attackerUid; });
    const blkPerm = state.players[defIdx].battlefield.find(function (x) { return x.uid === blockerUid; });
    if (!atkPerm || !blkPerm) return false;
    if (!canCreatureBlock(state, defIdx, blkPerm, atkIdx, atkPerm)) return false;

    state.combat.blocks[attackerUid] = state.combat.blocks[attackerUid] || [];
    state.combat.blocks[attackerUid].push(blockerUid);
    MtgGame.CardEffects.emit(state, 'blockerAssigned', { blockerUid: blockerUid, attackerUid: attackerUid });
    return true;
  }

  function fireCombatHitTriggers(state, atkIdx, aPerm, damageDealt) {
    const atkPlayer = state.players[atkIdx];
    const hitCtx = { combatDamageDealt: damageDealt };
    const aDef = getCardDef(aPerm);
    if (aDef && aDef.effect && aDef.effect.onCombatDamage) {
      MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, aPerm, aDef.effect.onCombatDamage, aDef.name, hitCtx);
    }
    (aPerm.equipmentUids || []).forEach(function (eUid) {
      const eq = atkPlayer.battlefield.find(function (x) { return x.uid === eUid; });
      const eqD = getCardDef(eq);
      if (!eqD || !eqD.effect) return;
      if (eqD.effect.drawOnHit && !eqD.effect.onCombatDamage) {
        drawCards(state, atkIdx, 1);
        MtgGame.CardEffects.log(state, eqD.name + ' ativou ao causar dano: +1 carta!', 'draw');
      }
      if (eqD.effect.onCombatDamage) {
        MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, aPerm, eqD.effect.onCombatDamage, eqD.name, hitCtx);
      }
    });
    getAttachedAuras(state, atkIdx, aPerm.uid).forEach(function (a) {
      if (a.def && a.def.effect && a.def.effect.onCombatDamage) {
        MtgGame.CardEffects.resolveTriggerBlock(state, a.auraOwner, aPerm, a.def.effect.onCombatDamage, a.def.name, hitCtx);
      }
    });
    atkPlayer.battlefield.slice().forEach(function (other) {
      const od = getCardDef(other);
      if (od && od.effect && od.effect.onTeamCombatDamage) {
        MtgGame.CardEffects.resolveTriggerBlock(state, atkIdx, other, od.effect.onTeamCombatDamage, od.name, hitCtx);
      }
    });
  }

  function resolveCombatDamage(state) {
    if (state.phase !== 'DECLARE_BLOCKERS') return false;
    const atkIdx = state.activePlayer;
    const defIdx = 1 - atkIdx;
    const atkPlayer = state.players[atkIdx];
    const defPlayer = state.players[defIdx];

    if (state.fogThisTurn && !atkPlayer.battlefield.some(function (x) { return x.cardId === 'spider-punk'; })) {
      MtgGame.CardEffects.log(state, 'Todo o dano de combate foi prevenido neste turno!', 'spell');
      state.combat = { attackers: [], blocks: {} };
      state.phase = 'MAIN2';
      return true;
    }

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
              fireCombatHitTriggers(state, atkIdx, aPerm, aStats.power);
            }
          }
        } else {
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

            if (bHitsThisStep && bStats.power > 0) {
              aPerm.damageMarked += bStats.power;
              if (bLifelink) MtgGame.CardEffects.healPlayer(state, defIdx, bStats.power, getCardDef(bPerm).name);
              if (aPerm.damageMarked >= aStats.toughness || (bDeathtouch && bStats.power > 0)) {
                deadSet[atkIdx][aUid] = true;
              }
            }
          });

          if (aTrample && remainingDmg > 0 && !defPlayer.shieldedThisTurn) {
            defPlayer.life -= remainingDmg;
            if (aPerm.isCommander && state.mode === 'commander') {
              defPlayer.commanderDamageTaken += remainingDmg;
            }
            MtgGame.CardEffects.log(state, 'Atropelar (Trample)! ' + getCardDef(aPerm).name + ' atravessou ' + remainingDmg + ' de dano em ' + defPlayer.name + '!', 'combat');
            if (aLifelink) MtgGame.CardEffects.healPlayer(state, atkIdx, remainingDmg, getCardDef(aPerm).name);
            fireCombatHitTriggers(state, atkIdx, aPerm, remainingDmg);
          }
        }
      });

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
    const actP = state.players[state.activePlayer];

    // Fire End Step triggers BEFORE clearing turn tracking (Celestine, the Living Saint; Parker Luck; Edward Kenway; Rose; Spider-Man 2099; The Animus)
    actP.battlefield.slice().forEach(function (perm) {
      const pd = getCardDef(perm);
      const trig = pd && pd.effect && pd.effect.onEndStep;
      if (!trig) return;
      if (trig.requireAttacked && !actP.attackedThisTurn) return;
      MtgGame.CardEffects.resolveTriggerBlock(state, state.activePlayer, perm, trig, pd.name);
    });

    checkWinCondition(state);
    if (state.winner !== null) return true;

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
      if (oi === state.activePlayer) {
        while (p.hand.length > 8) {
          MtgGame.CardEffects.discardCards(state, oi, 1, 'Limite de Mão');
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
    if (ab.discardCost && state.players[ownerIdx].hand.length < ab.discardCost) return false;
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
    getEffectiveEquipCost: getEffectiveEquipCost,
    getAttachedAuras: getAttachedAuras,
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
