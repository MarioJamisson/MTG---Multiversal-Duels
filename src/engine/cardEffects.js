(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function emit(state, type, data) {
    state.events.push(Object.assign({ type: type, turn: state.turn }, data || {}));
  }

  function log(state, text, kind) {
    state.log.push({ turn: state.turn, text: text, kind: kind || 'info' });
    if (state.log.length > 180) state.log.shift();
  }

  function getCardDef(cardOrPerm) {
    if (!cardOrPerm) return null;
    if (cardOrPerm.isToken && cardOrPerm.tokenData) return cardOrPerm.tokenData;
    return MtgGame.CARDS_BY_ID[cardOrPerm.cardId || cardOrPerm.id] || null;
  }

  function isHistoricDef(def) {
    if (!def) return false;
    if (def.type === 'Artifact' || def.type === 'Equipment' || def.type === 'Planeswalker') return true;
    const tl = (def.typeLine || '').toLowerCase();
    return tl.indexOf('legendary') !== -1 || tl.indexOf('saga') !== -1 || tl.indexOf('artifact') !== -1;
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

    const oppHasTapStatic = state.players[1 - ownerIdx].battlefield.some(function (op) {
      const od = getCardDef(op);
      if (!od || !od.effect || !od.effect.oppPermanentsEnterTapped) return false;
      if (od.effect.oppPermanentsEnterTapped === 'creatures' && tokenDef.type !== 'Creature') return false;
      return tokenDef.type === 'Creature' || tokenDef.type === 'Artifact';
    });

    const perm = {
      uid: uid,
      cardId: tokenDef.id,
      owner: ownerIdx,
      tapped: !!tokenSpec.tapped || oppHasTapStatic,
      summoningSick: tokenDef.type === 'Creature' ? (tokenDef.keywords.indexOf('Haste') === -1) : false,
      damageMarked: 0,
      countersP: 0,
      countersT: 0,
      extraCounters: 0,
      tempPower: 0,
      tempToughness: 0,
      tempKeywords: [],
      equipmentUids: [],
      equippedToUid: null,
      attachedToUid: null,
      attachedOwner: null,
      loyalty: 0,
      pwUsedThisTurn: false,
      activatedUsed: {},
      isCommander: false,
      isToken: true,
      tokenData: tokenDef,
      unblockableTurn: false,
      isRingBearer: false
    };
    p.battlefield.push(perm);
    emit(state, 'tokenCreated', { owner: ownerIdx, uid: uid, name: tokenDef.name, tokenKind: tokenDef.tokenKind });
    if (util) {
      log(state, p.name + ' criou ficha de Artefato: ' + tokenDef.name + '.', 'play');
    } else {
      log(state, p.name + ' criou ficha ' + tokenDef.name + ' (' + tokenDef.power + '/' + tokenDef.toughness + (tokenDef.keywordsPt.length ? ' · ' + tokenDef.keywordsPt.join(', ') : '') + ').', 'play');
    }

    if (!suppressTokenTriggers && !state._inTokenTrigger) {
      state._inTokenTrigger = true;
      p.battlefield.slice().forEach(function (other) {
        if (other.uid === perm.uid) return;
        const od = getCardDef(other);
        if (od && od.effect && od.effect.onTokenCreated) {
          resolveTriggerBlock(state, ownerIdx, other, od.effect.onTokenCreated, od.name);
        }
        if (tokenDef.type === 'Creature' && od && od.effect && od.effect.onOtherCreatureEtb && !od.effect.onOtherCreatureEtb.nontokenOnly) {
          resolveTriggerBlock(state, ownerIdx, other, od.effect.onOtherCreatureEtb, od.name, { enteringPerm: perm });
        }
      });
      // Opponent Authority of the Consuls life gain on enemy creature entering
      if (tokenDef.type === 'Creature') {
        const oppIdx = 1 - ownerIdx;
        state.players[oppIdx].battlefield.slice().forEach(function (op) {
          const od = getCardDef(op);
          if (od && od.effect && od.effect.onOppCreatureEtb) {
            resolveTriggerBlock(state, oppIdx, op, od.effect.onOppCreatureEtb, od.name);
          }
        });
      }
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
    const count = Math.max(1, Math.min(8, tokenSpec.count || 1));
    let lastCreated = null;
    for (let i = 0; i < count; i++) {
      const created = createSingleToken(state, ownerIdx, tokenSpec, i > 0);
      if (created) lastCreated = created;
    }
    return lastCreated;
  }

  /**
   * Centralized +1/+1 counter helper: applies Hardened Scales (+1), Branching Evolution / Earth Crystal (x2),
   * emits UI badge animation, and triggers onCounterPlaced (e.g. Danny Pink)!
   */
  function addPlusCounters(state, ownerIdx, perm, amountP, amountT, sourceName) {
    if (!perm) return 0;
    const def = getCardDef(perm);
    if (!def || def.type !== 'Creature') return 0;
    let pAdd = amountP || 0;
    let tAdd = amountT !== undefined ? amountT : pAdd;
    if (pAdd === 0 && tAdd === 0) return 0;

    const p = state.players[perm.owner !== undefined ? perm.owner : ownerIdx];
    if (pAdd > 0 && tAdd > 0 && p) {
      let bonus = 0;
      let mult = 1;
      p.battlefield.forEach(function (other) {
        const od = getCardDef(other);
        if (!od || !od.effect) return;
        if (od.effect.counterBonus) bonus += od.effect.counterBonus;
        if (od.effect.counterDoubler) mult *= 2;
      });
      pAdd = (pAdd + bonus) * mult;
      tAdd = (tAdd + bonus) * mult;
    }

    perm.countersP = (perm.countersP || 0) + pAdd;
    perm.countersT = (perm.countersT || 0) + tAdd;

    const signP = pAdd >= 0 ? '+' : '';
    const signT = tAdd >= 0 ? '+' : '';
    const lbl = signP + pAdd + '/' + signT + tAdd;
    log(state, def.name + ' recebeu marcador ' + lbl + (sourceName ? ' (' + sourceName + ')' : '') + '!', 'spell');
    emit(state, 'counterAdded', { owner: perm.owner !== undefined ? perm.owner : ownerIdx, uid: perm.uid, pAdd: pAdd, tAdd: tAdd, label: lbl });

    // Trigger "Whenever one or more counters are put on a creature you control" (e.g. Danny Pink)
    if (pAdd > 0 && p && !state._inCounterTrigger) {
      state._inCounterTrigger = true;
      p.battlefield.slice().forEach(function (other) {
        const od = getCardDef(other);
        const trig = od && od.effect && od.effect.onCounterPlaced;
        if (!trig) return;
        if (trig.oncePerCreatureTurn) {
          perm._counterTrigTurn = perm._counterTrigTurn || {};
          if (perm._counterTrigTurn[other.uid] === state.turn) return;
          perm._counterTrigTurn[other.uid] = state.turn;
        }
        resolveTriggerBlock(state, perm.owner !== undefined ? perm.owner : ownerIdx, other, trig, od.name);
      });
      state._inCounterTrigger = false;
    }

    // Check lethal 0 toughness if negative counters were placed
    if (pAdd < 0 || tAdd < 0) {
      const st = MtgGame.Engine.getCreatureStats(state, perm.owner !== undefined ? perm.owner : ownerIdx, perm);
      if (st.toughness <= 0) {
        MtgGame.Engine.destroyPermanent(state, perm.owner !== undefined ? perm.owner : ownerIdx, perm.uid, true);
      }
    }

    return pAdd;
  }

  function proliferate(state, ownerIdx, times, sourceName) {
    const p = state.players[ownerIdx];
    const opp = state.players[1 - ownerIdx];
    const reps = Math.max(1, times || 1);
    let affected = 0;
    for (let r = 0; r < reps; r++) {
      p.battlefield.slice().forEach(function (perm) {
        const d = getCardDef(perm);
        if (!d) return;
        if (d.type === 'Creature' && ((perm.countersP || 0) > 0 || (perm.countersT || 0) > 0)) {
          addPlusCounters(state, ownerIdx, perm, 1, 1, sourceName || 'Proliferar');
          affected++;
        } else if (d.type === 'Planeswalker' && (perm.loyalty || 0) > 0) {
          perm.loyalty += 1;
          affected++;
        } else if ((perm.extraCounters || 0) > 0) {
          perm.extraCounters += 1;
          affected++;
        }
      });
      if ((opp.radCounters || 0) > 0) {
        opp.radCounters += 1;
        affected++;
      }
    }
    log(state, p.name + ' proliferou' + (reps > 1 ? ' ' + reps + '×' : '') + (sourceName ? ' (' + sourceName + ')' : '') + (affected > 0 ? ' — ' + affected + ' permanente(s)/contador(es) ampliados!' : '.'), 'spell');
  }

  function amassArmy(state, ownerIdx, amount, armyName) {
    const p = state.players[ownerIdx];
    const n = Math.max(1, amount || 1);
    const label = armyName || 'Exército Orc';
    const existing = p.battlefield.find(function (perm) {
      const d = getCardDef(perm);
      return perm.isToken && d && d.name && (d.name.indexOf('Exército') !== -1 || d.name.indexOf('Army') !== -1 || d.name.indexOf('Enxame') !== -1);
    });
    if (existing) {
      addPlusCounters(state, ownerIdx, existing, n, n, 'Arregimentar ' + n);
      return existing;
    }
    const created = createSingleToken(state, ownerIdx, { name: label, power: 0, toughness: 0, keywords: [], color: '#b91c1c' }, false);
    if (created) {
      addPlusCounters(state, ownerIdx, created, n, n, 'Arregimentar ' + n);
    }
    return created;
  }

  function millCards(state, targetPlayerIdx, count, sourceName, millerOwnerIdx) {
    const tp = state.players[targetPlayerIdx];
    let n = Math.max(0, count || 0);
    if (n === 0 || tp.library.length === 0) return [];

    // The Water Crystal: "If an opponent would mill one or more cards, they mill that many cards plus four instead."
    if (millerOwnerIdx !== undefined && millerOwnerIdx !== targetPlayerIdx) {
      state.players[millerOwnerIdx].battlefield.forEach(function (perm) {
        const od = getCardDef(perm);
        if (od && od.effect && od.effect.oppMillBonus) {
          n += od.effect.oppMillBonus;
        }
      });
    }

    const milled = [];
    let nonlandCount = 0;
    for (let i = 0; i < n && tp.library.length > 0; i++) {
      const c = tp.library.pop();
      c._milledTurn = state.turn;
      tp.graveyard.push(c);
      milled.push(c);
      const d = MtgGame.CARDS_BY_ID[c.cardId];
      if (d && d.type !== 'Land') nonlandCount++;
    }
    tp.cardsMilledThisTurn = (tp.cardsMilledThisTurn || 0) + milled.length;
    log(state, tp.name + ' triturou ' + milled.length + ' carta(s)' + (sourceName ? ' (' + sourceName + ')' : '') + '.', 'info');

    // Trigger onMill (e.g. Mirelurk Queen, Screeching Scorchbeast)
    if (nonlandCount > 0 && !state._inMillTrigger) {
      state._inMillTrigger = true;
      [0, 1].forEach(function (oi) {
        state.players[oi].battlefield.slice().forEach(function (perm) {
          const pd = getCardDef(perm);
          const trig = pd && pd.effect && pd.effect.onMill;
          if (!trig) return;
          if (trig.selfMillOnly && oi !== targetPlayerIdx) return;
          if (trig.oncePerTurn) {
            if (perm._millTrigTurn === state.turn) return;
            perm._millTrigTurn = state.turn;
          }
          resolveTriggerBlock(state, oi, perm, trig, pd.name);
        });
      });
      state._inMillTrigger = false;
    }
    return milled;
  }

  function discardCards(state, playerIdx, count, sourceName) {
    const p = state.players[playerIdx];
    const discarded = [];
    for (let i = 0; i < (count || 1) && p.hand.length > 0; i++) {
      // Pick smart discard: excess land if player already has >= 4 lands, else highest uncastable or lowest value card
      let pickIdx = p.hand.length - 1;
      if (p.lands.length >= 4) {
        const landIdx = p.hand.findIndex(function (c) { const d = MtgGame.CARDS_BY_ID[c.cardId]; return d && d.type === 'Land'; });
        if (landIdx !== -1) pickIdx = landIdx;
      }
      const inst = p.hand.splice(pickIdx, 1)[0];
      inst._discardedTurn = state.turn;
      p.graveyard.push(inst);
      const def = MtgGame.CARDS_BY_ID[inst.cardId];
      discarded.push(def);
      log(state, p.name + ' descartou ' + (def ? def.name : 'uma carta') + (sourceName ? ' (' + sourceName + ')' : '') + '.', 'info');

      // Fire onDiscard triggers on player's permanents (e.g. Hobgoblin, Mantled Marauder; Green Goblin, Nemesis)
      if (!state._inDiscardTrigger) {
        state._inDiscardTrigger = true;
        const isLand = !!(def && def.type === 'Land');
        p.battlefield.slice().forEach(function (perm) {
          const pd = getCardDef(perm);
          const trig = pd && pd.effect && pd.effect.onDiscard;
          if (!trig) return;
          if (trig.nonlandBonus && !isLand) {
            resolveTriggerBlock(state, playerIdx, perm, trig.nonlandBonus, pd.name);
          } else if (trig.landBonus && isLand) {
            resolveTriggerBlock(state, playerIdx, perm, trig.landBonus, pd.name);
          } else {
            resolveTriggerBlock(state, playerIdx, perm, trig, pd.name);
          }
        });
        state._inDiscardTrigger = false;
      }
    }
    return discarded;
  }

  function conniveCreature(state, ownerIdx, perm, sourceName) {
    MtgGame.Engine.drawCards(state, ownerIdx, 1);
    const disc = discardCards(state, ownerIdx, 1, sourceName || 'Conluio');
    const targetPerm = (perm && getCardDef(perm) && getCardDef(perm).type === 'Creature') ? perm : pickStrongestAllyCreature(state, ownerIdx);
    if (targetPerm && disc.length > 0 && disc[0] && disc[0].type !== 'Land') {
      addPlusCounters(state, ownerIdx, targetPerm, 1, 1, (sourceName || 'Conluio'));
    }
  }

  function ringTemptsYou(state, ownerIdx, sourceName) {
    const p = state.players[ownerIdx];
    p.ringLevel = Math.min(4, (p.ringLevel || 0) + 1);
    p.battlefield.forEach(function (x) { x.isRingBearer = false; });
    const allies = p.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });
    let bearer = null;
    if (allies.length > 0) {
      allies.sort(function (a, b) {
        const sa = MtgGame.Engine.getCreatureStats(state, ownerIdx, a);
        const sb = MtgGame.Engine.getCreatureStats(state, ownerIdx, b);
        return sb.power - sa.power;
      });
      bearer = allies[0];
      bearer.isRingBearer = true;
      log(state, 'O Anel tentou ' + p.name + ' (Nível ' + p.ringLevel + '/4 — ' + getCardDef(bearer).name + ' é o Guardião do Anel)!', 'spell');
    } else {
      log(state, 'O Anel tentou ' + p.name + ' (Nível ' + p.ringLevel + '/4)!', 'spell');
    }

    if (!state._inRingTrigger) {
      state._inRingTrigger = true;
      p.battlefield.slice().forEach(function (perm) {
        const pd = getCardDef(perm);
        if (pd && pd.effect && pd.effect.onRingTempts) {
          resolveTriggerBlock(state, ownerIdx, perm, pd.effect.onRingTempts, pd.name);
        }
      });
      state._inRingTrigger = false;
    }
    return bearer;
  }

  function matchesCardFilter(def, filterKind) {
    if (!def) return false;
    const tl = (def.typeLine || '').toLowerCase();
    switch (filterKind) {
      case 'artifact': return def.type === 'Artifact' || def.type === 'Equipment' || tl.indexOf('artifact') !== -1;
      case 'equipment': return def.type === 'Equipment';
      case 'auraOrEquipment': return def.type === 'Equipment' || (def.type === 'Enchantment' && (def.effect && (def.effect.kind === 'allyAura' || def.effect.kind === 'curseAura')));
      case 'spider': return tl.indexOf('spider') !== -1;
      case 'villain': return tl.indexOf('villain') !== -1 || (def.type === 'Creature' && (def.colors || []).indexOf('B') !== -1);
      case 'zombie': return tl.indexOf('zombie') !== -1 || (def.type === 'Creature' && (def.colors || []).indexOf('B') !== -1);
      case 'historic': return isHistoricDef(def);
      case 'instantSorcery': return def.type === 'Instant' || def.type === 'Sorcery';
      case 'spear': return def.id === 'the-spear-of-leonidas' || def.type === 'Equipment';
      case 'creature': return def.type === 'Creature';
      case 'permanent': return def.type !== 'Instant' && def.type !== 'Sorcery';
      case 'artifactOrCreature': return def.type === 'Creature' || def.type === 'Artifact' || def.type === 'Equipment';
      default: return def.type !== 'Land';
    }
  }

  function tutorToHand(state, ownerIdx, filterKind, sourceName, toBattlefield) {
    const p = state.players[ownerIdx];
    const matches = p.library.filter(function (c) {
      return matchesCardFilter(MtgGame.CARDS_BY_ID[c.cardId], filterKind);
    });
    if (matches.length === 0) {
      // Fallback: draw 1 card if deck had no specific subtype match left
      log(state, p.name + ' buscou no grimório (' + (sourceName || 'Tutor') + '), mas não restavam alvos específicos.', 'info');
      return false;
    }
    // Prefer exact named target (like The Spear of Leonidas), else highest-impact card near current mana
    const availMana = MtgGame.Engine.getTotalAvailableMana(state, ownerIdx) + 2;
    matches.sort(function (a, b) {
      const da = MtgGame.CARDS_BY_ID[a.cardId];
      const db = MtgGame.CARDS_BY_ID[b.cardId];
      if (filterKind === 'spear') {
        if (da.id === 'the-spear-of-leonidas') return -1;
        if (db.id === 'the-spear-of-leonidas') return 1;
      }
      const sa = (da.cmc <= availMana ? 10 : 0) + (da.cmc || 1);
      const sb = (db.cmc <= availMana ? 10 : 0) + (db.cmc || 1);
      return sb - sa;
    });

    const chosen = matches[0];
    const libIdx = p.library.findIndex(function (x) { return x.uid === chosen.uid; });
    if (libIdx !== -1) p.library.splice(libIdx, 1);

    // Shuffle library
    for (let i = p.library.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = p.library[i];
      p.library[i] = p.library[j];
      p.library[j] = tmp;
    }

    const def = MtgGame.CARDS_BY_ID[chosen.cardId];
    if (toBattlefield && def && def.type !== 'Instant' && def.type !== 'Sorcery') {
      const perm = MtgGame.Engine.putPermanentOnBattlefield(state, ownerIdx, chosen);
      emit(state, 'permanentEntered', { owner: ownerIdx, uid: perm.uid, cardId: def.id, type: def.type });
      log(state, p.name + ' buscou ' + def.name + ' no grimório e colocou no campo (' + sourceName + ')!', 'play');
    } else {
      p.hand.push(chosen);
      emit(state, 'draw', { owner: ownerIdx, count: 1, cardIds: [chosen.cardId], uids: [chosen.uid] });
      log(state, p.name + ' buscou ' + (def ? def.name : '1 carta') + ' no grimório para a mão (' + sourceName + ')!', 'draw');
    }
    return true;
  }

  function returnFromGraveyard(state, ownerIdx, filterKind, toBattlefield, maxCmc, sourceName) {
    const p = state.players[ownerIdx];
    const searchBoth = filterKind === 'anyGraveArtifactOrCreature';
    const actualFilter = searchBoth ? 'artifactOrCreature' : (filterKind || 'creature');

    let best = null;
    let bestGrave = null;
    let bestIdx = -1;
    let bestScore = -1;

    const pools = searchBoth ? [p.graveyard, state.players[1 - ownerIdx].graveyard] : [p.graveyard];
    pools.forEach(function (grave) {
      grave.forEach(function (c, idx) {
        const d = MtgGame.CARDS_BY_ID[c.cardId];
        if (!matchesCardFilter(d, actualFilter)) return;
        if (maxCmc !== undefined && maxCmc !== null && (d.cmc || 0) > maxCmc) return;
        const sc = (d.cmc || 0) * 2 + (d.power || 0);
        if (sc > bestScore) {
          bestScore = sc;
          best = c;
          bestGrave = grave;
          bestIdx = idx;
        }
      });
    });

    if (!best || !bestGrave) return false;
    bestGrave.splice(bestIdx, 1);
    const def = MtgGame.CARDS_BY_ID[best.cardId];
    if (toBattlefield && def && def.type !== 'Instant' && def.type !== 'Sorcery') {
      const perm = MtgGame.Engine.putPermanentOnBattlefield(state, ownerIdx, best);
      emit(state, 'permanentEntered', { owner: ownerIdx, uid: perm.uid, cardId: def.id, type: def.type });
      log(state, p.name + ' retornou ' + def.name + ' do cemitério ao campo de batalha' + (sourceName ? ' (' + sourceName + ')' : '') + '!', 'spell');
    } else {
      p.hand.push(best);
      emit(state, 'draw', { owner: ownerIdx, count: 1, cardIds: [best.cardId], uids: [best.uid] });
      log(state, p.name + ' recuperou ' + def.name + ' do cemitério para a mão' + (sourceName ? ' (' + sourceName + ')' : '') + '!', 'draw');
    }
    return true;
  }

  function dealDamageToCreature(state, targetOwnerIdx, targetPerm, amount, sourceName, sourceOwnerIdx, hasDeathtouch) {
    if (!targetPerm || amount <= 0) return;
    let totalDmg = amount;
    // Ghyrson Starn, Kelermorph: "Whenever another source you control deals exactly 1 damage to a permanent or player, Ghyrson Starn deals 2 damage to that permanent or player."
    if (sourceOwnerIdx !== undefined && amount === 1 && !state._inGhyrson) {
      const hasGhyrson = state.players[sourceOwnerIdx].battlefield.some(function (x) {
        const d = getCardDef(x);
        return d && d.effect && d.effect.ghyrsonBonus && d.name !== sourceName;
      });
      if (hasGhyrson) {
        totalDmg += 2;
        log(state, 'Ghyrson Starn (Three Autostubs) adicionou +2 de dano!', 'spell');
      }
    }
    targetPerm.damageMarked = (targetPerm.damageMarked || 0) + totalDmg;
    const st = MtgGame.Engine.getCreatureStats(state, targetOwnerIdx, targetPerm);
    log(state, (sourceName ? sourceName + ' causou ' : '') + totalDmg + ' de dano em ' + getCardDef(targetPerm).name + '!', 'spell');
    emit(state, 'creatureDamage', { owner: targetOwnerIdx, uid: targetPerm.uid, amount: totalDmg });
    if (targetPerm.damageMarked >= st.toughness || (hasDeathtouch && totalDmg > 0)) {
      MtgGame.Engine.destroyPermanent(state, targetOwnerIdx, targetPerm.uid, false);
    }
  }

  function fightOrBite(state, ownerIdx, allyPerm, enemyPerm, isFight, sourceName) {
    const oppIdx = 1 - ownerIdx;
    const myC = allyPerm || pickStrongestAllyCreature(state, ownerIdx);
    const oppC = enemyPerm || pickStrongestEnemyCreature(state, oppIdx, false);
    if (!myC || !oppC) return false;
    const mySt = MtgGame.Engine.getCreatureStats(state, ownerIdx, myC);
    const oppSt = MtgGame.Engine.getCreatureStats(state, oppIdx, oppC);
    const myDT = MtgGame.Engine.hasKeyword(state, ownerIdx, myC, 'Deathtouch');
    const myLL = MtgGame.Engine.hasKeyword(state, ownerIdx, myC, 'Lifelink');

    if (mySt.power > 0) {
      dealDamageToCreature(state, oppIdx, oppC, mySt.power, getCardDef(myC).name + (sourceName ? ' · ' + sourceName : ''), ownerIdx, myDT);
      if (myLL) healPlayer(state, ownerIdx, mySt.power, getCardDef(myC).name);
    }
    if (isFight && oppSt.power > 0) {
      const oppDT = MtgGame.Engine.hasKeyword(state, oppIdx, oppC, 'Deathtouch');
      const oppLL = MtgGame.Engine.hasKeyword(state, oppIdx, oppC, 'Lifelink');
      dealDamageToCreature(state, ownerIdx, myC, oppSt.power, getCardDef(oppC).name, oppIdx, oppDT);
      if (oppLL) healPlayer(state, oppIdx, oppSt.power, getCardDef(oppC).name);
    }
    return true;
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
        const cur = MtgGame.Engine.getCreatureStats(state, ownerIdx, perm).power;
        perm.tempPower += Math.max(2, cur);
        log(state, 'Aterrissagem: Tifa Lockhart dobrou seu poder (+' + Math.max(2, cur) + '/+0) neste turno!', 'spell');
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

  function dealDamageToPlayer(state, targetIdx, amount, sourceName, sourceOwnerIdx) {
    if (amount <= 0) return;
    const target = state.players[targetIdx];
    if (target.shieldedThisTurn) {
      log(state, target.name + ' bloqueou ' + amount + ' de dano graças à proteção!', 'spell');
      return;
    }
    const dealerIdx = sourceOwnerIdx !== undefined ? sourceOwnerIdx : (1 - targetIdx);
    target.life -= amount;
    emit(state, 'playerDamage', { playerIdx: targetIdx, amount: amount, source: sourceName || '' });
    log(state, (sourceName ? sourceName + ' causou ' : '') + amount + ' de dano em ' + target.name + ' (PV: ' + target.life + ').', 'combat');

    // Ghyrson Starn, Kelermorph: "Whenever another source you control deals exactly 1 damage to a permanent or player, Ghyrson Starn deals 2 damage!"
    if (amount === 1 && !state._inGhyrson && state.players[dealerIdx]) {
      const ghyrson = state.players[dealerIdx].battlefield.find(function (x) {
        const d = getCardDef(x);
        return d && d.effect && d.effect.ghyrsonBonus && d.name !== sourceName;
      });
      if (ghyrson) {
        state._inGhyrson = true;
        dealDamageToPlayer(state, targetIdx, 2, 'Ghyrson Starn (Three Autostubs)', dealerIdx);
        state._inGhyrson = false;
      }
    }

    // Trigger onOppLoseLife (e.g. Emet-Selch of the Third Seat)
    if (!state._inOppLoseLife && state.players[dealerIdx]) {
      state._inOppLoseLife = true;
      state.players[dealerIdx].battlefield.slice().forEach(function (perm) {
        const pd = getCardDef(perm);
        const trig = pd && pd.effect && pd.effect.onOppLoseLife;
        if (!trig) return;
        if (trig.oncePerTurn) {
          if (perm._oppLoseLifeTurn === state.turn) return;
          perm._oppLoseLifeTurn = state.turn;
        }
        resolveTriggerBlock(state, dealerIdx, perm, trig, pd.name);
      });
      state._inOppLoseLife = false;
    }
  }

  function healPlayer(state, playerIdx, amount, sourceName) {
    if (amount <= 0) return;
    const p = state.players[playerIdx];
    p.life += amount;
    p.lifeGainedThisTurn = (p.lifeGainedThisTurn || 0) + amount;
    emit(state, 'playerHeal', { playerIdx: playerIdx, amount: amount, source: sourceName || '' });
    log(state, p.name + ' ganhou +' + amount + ' de vida' + (sourceName ? ' (' + sourceName + ')' : '') + ' (PV: ' + p.life + ').', 'heal');

    // Trigger "Whenever you gain life" (MJ, Rising Star; Aerith Gainsborough; Spider-Man, Peter Parker; Sanguine Bond!)
    state._lifeTriggerDepth = state._lifeTriggerDepth || 0;
    if (state._lifeTriggerDepth < 3) {
      state._lifeTriggerDepth++;
      p.battlefield.slice().forEach(function (perm) {
        const pd = getCardDef(perm);
        const trig = pd && pd.effect && pd.effect.onLifeGain;
        if (!trig) return;
        if (trig.oppLoseEqualLife) {
          dealDamageToPlayer(state, 1 - playerIdx, amount, pd.name, playerIdx);
        }
        resolveTriggerBlock(state, playerIdx, perm, trig, pd.name);
      });
      state._lifeTriggerDepth--;
    }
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

  function pickStrongestAllyCreature(state, ownerIdx, excludeUid) {
    const p = state.players[ownerIdx];
    let allies = p.battlefield.filter(function (x) {
      const d = getCardDef(x);
      return d && d.type === 'Creature' && (!excludeUid || x.uid !== excludeUid);
    });
    if (!allies.length && excludeUid) {
      allies = p.battlefield.filter(function (x) {
        const d = getCardDef(x);
        return d && d.type === 'Creature';
      });
    }
    if (!allies.length) return null;
    allies.sort(function (a, b) {
      const sa = MtgGame.Engine.getCreatureStats(state, ownerIdx, a);
      const sb = MtgGame.Engine.getCreatureStats(state, ownerIdx, b);
      const ea = MtgGame.Engine.hasKeyword(state, ownerIdx, a, 'Flying') ? 2 : 0;
      const eb = MtgGame.Engine.hasKeyword(state, ownerIdx, b, 'Flying') ? 2 : 0;
      return (sb.power + eb + (b.isCommander ? 3 : 0)) - (sa.power + ea + (a.isCommander ? 3 : 0));
    });
    return allies[0];
  }

  function pickBestBuffTarget(state, ownerIdx, excludeUid, targetInfo) {
    const p = state.players[ownerIdx];
    if (targetInfo && targetInfo.uid && targetInfo.ownerIdx === ownerIdx) {
      const found = p.battlefield.find(function (x) { return x.uid === targetInfo.uid; });
      if (found && getCardDef(found) && getCardDef(found).type === 'Creature') return found;
    }
    return pickStrongestAllyCreature(state, ownerIdx, excludeUid);
  }

  function reanimateTopCreature(state, ownerIdx, maxCmc) {
    const p = state.players[ownerIdx];
    let bestIdx = -1;
    let bestCmc = -1;
    p.graveyard.forEach(function (c, i) {
      const d = MtgGame.CARDS_BY_ID[c.cardId];
      if (!d || d.type !== 'Creature') return;
      if (maxCmc !== undefined && maxCmc !== null && (d.cmc || 0) > maxCmc) return;
      if ((d.cmc || 0) >= bestCmc) {
        bestCmc = d.cmc || 0;
        bestIdx = i;
      }
    });
    if (bestIdx === -1) return false;
    const cardInst = p.graveyard.splice(bestIdx, 1)[0];
    const perm = MtgGame.Engine.putPermanentOnBattlefield(state, ownerIdx, cardInst);
    emit(state, 'permanentEntered', { owner: ownerIdx, uid: perm.uid, cardId: cardInst.cardId, type: 'Creature' });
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

    if (block.discardCost) {
      if (p.hand.length < block.discardCost) return;
      discardCards(state, ownerIdx, block.discardCost, sourceName);
    }
    if (block.sacCreatureCost) {
      const sacTargets = p.battlefield.filter(function (x) {
        const d = getCardDef(x);
        return d && d.type === 'Creature' && (!sourcePerm || x.uid !== sourcePerm.uid);
      });
      if (sacTargets.length > 0) {
        sacTargets.sort(function (a, b) {
          return MtgGame.Engine.getCreatureStats(state, ownerIdx, a).power - MtgGame.Engine.getCreatureStats(state, ownerIdx, b).power;
        });
        const victim = sacTargets[0];
        const vDef = getCardDef(victim);
        MtgGame.Engine.destroyPermanent(state, ownerIdx, victim.uid, true);
        if (block.manaEqualSacCmc) {
          const addM = Math.max(1, (vDef && vDef.cmc) || 2);
          p.floatingMana.B = (p.floatingMana.B || 0) + addM;
          log(state, sourceName + ' converteu ' + vDef.name + ' em +' + addM + ' mana {B}!', 'mana');
        }
      } else if (block.manaEqualSacCmc) {
        return;
      }
    }

    if (block.millSelf) {
      millCards(state, ownerIdx, block.millSelf, sourceName, ownerIdx);
    }
    if (block.millOpp) {
      const nMill = block.millOpp === 'handSize' ? Math.max(1, p.hand.length) : block.millOpp;
      millCards(state, oppIdx, nMill, sourceName, ownerIdx);
    }
    if (block.millBoth) {
      millCards(state, ownerIdx, block.millBoth, sourceName, ownerIdx);
      millCards(state, oppIdx, block.millBoth, sourceName, ownerIdx);
    }
    if (block.addRadOpp) {
      opp.radCounters = (opp.radCounters || 0) + block.addRadOpp;
      log(state, opp.name + ' recebeu +' + block.addRadOpp + ' marcador(es) de Radiação (' + sourceName + ')!', 'spell');
    }
    if (block.addEnergy) {
      p.energyCounters = (p.energyCounters || 0) + block.addEnergy;
      log(state, p.name + ' ganhou +' + block.addEnergy + ' Energia {E} (' + sourceName + ').', 'mana');
    }

    if (block.draw) {
      MtgGame.Engine.drawCards(state, ownerIdx, block.draw);
    }
    if (block.loot) {
      MtgGame.Engine.drawCards(state, ownerIdx, block.loot[0] || 1);
      discardCards(state, ownerIdx, block.loot[1] || 1, sourceName);
    }
    if (block.connive) {
      conniveCreature(state, ownerIdx, sourcePerm, sourceName);
    }
    if (block.ringTempts) {
      ringTemptsYou(state, ownerIdx, sourceName);
    }
    if (block.proliferate) {
      proliferate(state, ownerIdx, block.proliferate, sourceName);
    }
    if (block.tutor) {
      tutorToHand(state, ownerIdx, block.tutor, sourceName, !!block.tutorToBattlefield);
    }
    if (block.returnFromGrave) {
      returnFromGraveyard(state, ownerIdx, block.returnFromGrave, !!block.returnToBattlefield, block.returnMaxCmc, sourceName);
    }
    if (block.recastSpellFromGrave) {
      const idx = p.graveyard.findIndex(function (c) {
        const d = MtgGame.CARDS_BY_ID[c.cardId];
        return d && (d.type === 'Instant' || d.type === 'Sorcery');
      });
      if (idx !== -1) {
        const spInst = p.graveyard.splice(idx, 1)[0];
        p.exile.push(spInst);
        const spDef = MtgGame.CARDS_BY_ID[spInst.cardId];
        log(state, sourceName + ' reconjurou ' + spDef.name + ' do cemitério (exilada)!', 'spell');
        resolveSpellEffect(state, ownerIdx, spDef, null, null);
      }
    }
    if (block.cascade) {
      const maxMv = block.cascade;
      for (let ci = p.library.length - 1; ci >= 0; ci--) {
        const cd = MtgGame.CARDS_BY_ID[p.library[ci].cardId];
        if (cd && cd.type !== 'Land' && (cd.cmc || 0) <= maxMv) {
          const hitInst = p.library.splice(ci, 1)[0];
          log(state, 'Cascata (' + sourceName + ') revelou e conjurou gratuitamente ' + cd.name + '!', 'spell');
          if (cd.type === 'Instant' || cd.type === 'Sorcery') {
            resolveSpellEffect(state, ownerIdx, cd, null, null);
            p.graveyard.push(hitInst);
          } else {
            const cPerm = MtgGame.Engine.putPermanentOnBattlefield(state, ownerIdx, hitInst);
            emit(state, 'permanentEntered', { owner: ownerIdx, uid: cPerm.uid, cardId: cd.id, type: cd.type });
          }
          break;
        }
      }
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
      dealDamageToPlayer(state, oppIdx, block.damageOpp, sourceName, ownerIdx);
    }
    if (block.damageOppEqualPower && sourcePerm) {
      const stP = MtgGame.Engine.getCreatureStats(state, ownerIdx, sourcePerm);
      if (stP.power > 0) dealDamageToPlayer(state, oppIdx, stP.power, sourceName, ownerIdx);
    }
    if (block.damageCreature) {
      const tPerm = (targetInfo && targetInfo.type === 'creature')
        ? state.players[targetInfo.ownerIdx].battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : pickStrongestEnemyCreature(state, oppIdx, false);
      const tOwner = (targetInfo && targetInfo.type === 'creature') ? targetInfo.ownerIdx : oppIdx;
      if (tPerm) {
        dealDamageToCreature(state, tOwner, tPerm, block.damageCreature, sourceName, ownerIdx, false);
      } else {
        dealDamageToPlayer(state, oppIdx, block.damageCreature, sourceName, ownerIdx);
      }
    }
    if (block.fightOpp || block.biteOpp) {
      fightOrBite(state, ownerIdx, sourcePerm, null, !!block.fightOpp, sourceName);
    }
    if (block.drain) {
      dealDamageToPlayer(state, oppIdx, block.drain, sourceName, ownerIdx);
      healPlayer(state, ownerIdx, block.drain, sourceName);
    }
    if (block.bonusMana) {
      const col = block.manaColor || 'ANY';
      p.floatingMana[col] = (p.floatingMana[col] || 0) + block.bonusMana;
      log(state, sourceName + ' adicionou +' + block.bonusMana + ' mana' + (col !== 'ANY' ? ' ' + col : '') + '!', 'mana');
    }
    if (block.shieldTurn || block.fog) {
      p.shieldedThisTurn = true;
      if (block.fog) state.fogThisTurn = true;
      log(state, p.name + ' preveniu todo o dano de combate neste turno (' + sourceName + ')!', 'spell');
    }
    if (block.buffSelf) {
      const host = sourcePerm && getCardDef(sourcePerm) && getCardDef(sourcePerm).type === 'Creature'
        ? sourcePerm
        : pickStrongestAllyCreature(state, ownerIdx);
      if (host) {
        addPlusCounters(state, ownerIdx, host, block.buffSelf[0] || 0, block.buffSelf[1] || 0, sourceName);
      }
    }
    if (block.buffAlly) {
      const exclude = block.anotherOnly && sourcePerm ? sourcePerm.uid : null;
      const ally = pickBestBuffTarget(state, ownerIdx, exclude, targetInfo);
      if (ally && (!block.anotherOnly || !sourcePerm || ally.uid !== sourcePerm.uid)) {
        addPlusCounters(state, ownerIdx, ally, block.buffAlly[0] || 0, block.buffAlly[1] || 0, sourceName);
      }
    }
    if (block.buffUpToTwoAllies) {
      const first = pickStrongestAllyCreature(state, ownerIdx);
      if (first) {
        addPlusCounters(state, ownerIdx, first, block.buffUpToTwoAllies[0] || 1, block.buffUpToTwoAllies[1] || 1, sourceName);
        const second = pickStrongestAllyCreature(state, ownerIdx, first.uid);
        if (second && second.uid !== first.uid) {
          addPlusCounters(state, ownerIdx, second, block.buffUpToTwoAllies[0] || 1, block.buffUpToTwoAllies[1] || 1, sourceName);
        }
      }
    }
    if (block.buffEnteringSpider && targetInfo && targetInfo.enteringPerm) {
      const ep = targetInfo.enteringPerm;
      const ed = getCardDef(ep);
      if (ed && /spider|aranha/i.test((ed.typeLine || '') + ' ' + (ed.name || ''))) {
        addPlusCounters(state, ownerIdx, ep, 1, 1, sourceName);
      }
    }
    if (block.countersEqualDamage && sourcePerm && targetInfo && targetInfo.combatDamageDealt > 0) {
      addPlusCounters(state, ownerIdx, sourcePerm, targetInfo.combatDamageDealt, targetInfo.combatDamageDealt, sourceName);
    }
    if (block.doublePowerTemp && sourcePerm) {
      const curPow = MtgGame.Engine.getCreatureStats(state, ownerIdx, sourcePerm).power;
      if (curPow > 0) {
        sourcePerm.tempPower += curPow;
        log(state, getCardDef(sourcePerm).name + ' dobrou seu poder (+' + curPow + '/+0) até o fim do turno (' + sourceName + ')!', 'spell');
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
          if (kw === 'Haste') host.summoningSick = false;
        });
        log(state, getCardDef(host).name + ' ganhou ' + block.grantKeywordsSelf.join(', ') + ' até o fim do turno!', 'spell');
      }
    }
    if (block.buffTeam) {
      p.battlefield.slice().forEach(function (perm) {
        const d = getCardDef(perm);
        if (d && d.type === 'Creature') {
          addPlusCounters(state, ownerIdx, perm, block.buffTeam[0] || 0, block.buffTeam[1] || 0, sourceName);
        }
      });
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
            if (kw === 'Haste') perm.summoningSick = false;
          });
        }
      });
      log(state, 'Aliados de ' + p.name + ' ganharam ' + block.grantKeywordsTeam.join(', ') + ' (' + sourceName + ')!', 'spell');
    }
    if (block.untapTeam) {
      p.battlefield.forEach(function (perm) {
        const d = getCardDef(perm);
        if (d && d.type === 'Creature') perm.tapped = false;
      });
      log(state, sourceName + ' desvirou todas as criaturas de ' + p.name + '!', 'spell');
    }
    if (block.unblockableSelf) {
      const host = (sourcePerm && getCardDef(sourcePerm) && getCardDef(sourcePerm).type === 'Creature')
        ? sourcePerm
        : pickStrongestAllyCreature(state, ownerIdx);
      if (host) {
        host.unblockableTurn = true;
        log(state, getCardDef(host).name + ' não pode ser bloqueado(a) neste turno!', 'spell');
      }
    }
    if (block.gogoMime && sourcePerm) {
      const partner = pickStrongestAllyCreature(state, ownerIdx, sourcePerm.uid);
      sourcePerm.tempPower += 2;
      sourcePerm.summoningSick = false;
      if (sourcePerm.tempKeywords.indexOf('Haste') === -1) sourcePerm.tempKeywords.push('Haste');
      if (partner && partner.uid !== sourcePerm.uid) {
        const pSt = MtgGame.Engine.getCreatureStats(state, ownerIdx, partner);
        const sSt = MtgGame.Engine.getCreatureStats(state, ownerIdx, sourcePerm);
        if (pSt.power > sSt.power) sourcePerm.tempPower += (pSt.power - sSt.power);
        partner.tempPower += 2;
        partner.summoningSick = false;
        if (partner.tempKeywords.indexOf('Haste') === -1) partner.tempKeywords.push('Haste');
        log(state, 'Gogo imitou ' + getCardDef(partner).name + ' — ambos ganharam +2/+0 e Ímpeto!', 'spell');
      }
    }
    if (block.celestineReanimate) {
      const maxX = Math.max(0, p.lifeGainedThisTurn || 0);
      if (maxX > 0) {
        reanimateTopCreature(state, ownerIdx, maxX);
      }
    }
    if (block.parkerLuck) {
      let myRev = p.library.length ? p.library.pop() : null;
      let oppRev = opp.library.length ? opp.library[opp.library.length - 1] : null;
      const myCmc = myRev ? ((MtgGame.CARDS_BY_ID[myRev.cardId] && MtgGame.CARDS_BY_ID[myRev.cardId].cmc) || 0) : 0;
      const oppCmc = oppRev ? ((MtgGame.CARDS_BY_ID[oppRev.cardId] && MtgGame.CARDS_BY_ID[oppRev.cardId].cmc) || 0) : 0;
      if (myCmc > 0) dealDamageToPlayer(state, oppIdx, myCmc, 'Parker Luck', ownerIdx);
      if (oppCmc > 0) {
        p.life -= Math.min(oppCmc, Math.max(0, p.life - 1));
      }
      if (myRev) {
        p.hand.push(myRev);
        emit(state, 'draw', { owner: ownerIdx, count: 1, cardIds: [myRev.cardId], uids: [myRev.uid] });
        log(state, 'Parker Luck revelou ' + (MtgGame.CARDS_BY_ID[myRev.cardId] ? MtgGame.CARDS_BY_ID[myRev.cardId].name : 'carta') + ' (custo ' + myCmc + ') para a sua mão!', 'draw');
      }
    }
    if (block.edwardTreasures) {
      const tappedCount = p.battlefield.filter(function (x) {
        const d = getCardDef(x);
        return d && d.type === 'Creature' && x.tapped;
      }).length;
      if (tappedCount > 0) {
        createToken(state, ownerIdx, { tokenKind: 'treasure', count: Math.min(4, tappedCount) });
      }
    }
    if (block.webOfLifeCheat) {
      const top5 = p.library.slice(-5);
      let bestPick = null;
      top5.forEach(function (c) {
        const d = MtgGame.CARDS_BY_ID[c.cardId];
        if (d && d.type === 'Creature') {
          if (!bestPick || (d.cmc || 0) > ((MtgGame.CARDS_BY_ID[bestPick.cardId] && MtgGame.CARDS_BY_ID[bestPick.cardId].cmc) || 0)) {
            bestPick = c;
          }
        }
      });
      if (bestPick) {
        const li = p.library.findIndex(function (x) { return x.uid === bestPick.uid; });
        if (li !== -1) p.library.splice(li, 1);
        const perm = MtgGame.Engine.putPermanentOnBattlefield(state, ownerIdx, bestPick);
        emit(state, 'permanentEntered', { owner: ownerIdx, uid: perm.uid, cardId: bestPick.cardId, type: 'Creature' });
        log(state, sourceName + ' colocou ' + getCardDef(perm).name + ' direto no campo de batalha!', 'play');
      }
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
    if (block.tapAllOpp) {
      let nT = 0;
      opp.battlefield.forEach(function (perm) {
        const d = getCardDef(perm);
        if (d && d.type === 'Creature' && !perm.tapped) { perm.tapped = true; nT++; }
      });
      if (nT > 0) log(state, sourceName + ' virou todas as ' + nT + ' criatura(s) de ' + opp.name + '!', 'spell');
    } else if (block.tapOpp) {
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
        addPlusCounters(state, oppIdx, target, -block.weakenOpp, -block.weakenOpp, sourceName);
      }
    }
    if (block.scaleWeakenOppSwamps) {
      const x = Math.max(1, p.lands.length);
      const target = (targetInfo && targetInfo.uid && targetInfo.ownerIdx === oppIdx)
        ? opp.battlefield.find(function (c) { return c.uid === targetInfo.uid; })
        : pickStrongestEnemyCreature(state, oppIdx, false);
      if (target) {
        target.tempPower -= x;
        target.tempToughness -= x;
        log(state, sourceName + ' deu -' + x + '/-' + x + ' em ' + getCardDef(target).name + '!', 'spell');
        if (MtgGame.Engine.getCreatureStats(state, oppIdx, target).toughness <= 0) {
          MtgGame.Engine.destroyPermanent(state, oppIdx, target.uid, true);
        }
      }
    }
    if (block.massWeaken) {
      const amt = block.massWeaken === 'swamps' ? Math.max(2, p.lands.length) : block.massWeaken;
      [0, 1].forEach(function (oi) {
        state.players[oi].battlefield.slice().forEach(function (perm) {
          const d = getCardDef(perm);
          if (!d || d.type !== 'Creature') return;
          perm.tempPower -= amt;
          perm.tempToughness -= amt;
          if (MtgGame.Engine.getCreatureStats(state, oi, perm).toughness <= 0) {
            MtgGame.Engine.destroyPermanent(state, oi, perm.uid, true);
          }
        });
      });
      log(state, sourceName + ' aplicou -' + amt + '/-' + amt + ' em todas as criaturas!', 'spell');
    }
    if (block.destroyTappedOpp) {
      const tappedEnemies = opp.battlefield.filter(function (x) {
        const d = getCardDef(x);
        return d && d.type === 'Creature' && x.tapped;
      });
      if (tappedEnemies.length > 0) {
        tappedEnemies.sort(function (a, b) {
          return MtgGame.Engine.getCreatureStats(state, oppIdx, b).power - MtgGame.Engine.getCreatureStats(state, oppIdx, a).power;
        });
        MtgGame.Engine.destroyPermanent(state, oppIdx, tappedEnemies[0].uid, false);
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
    if (block.exileGraveyards) {
      const tot = p.graveyard.length + opp.graveyard.length;
      while (p.graveyard.length) p.exile.push(p.graveyard.pop());
      while (opp.graveyard.length) opp.exile.push(opp.graveyard.pop());
      if (tot > 0) log(state, sourceName + ' exilou todas as ' + tot + ' cartas dos cemitérios!', 'spell');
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
      discardCards(state, oppIdx, block.oppDiscard, sourceName);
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
      if (m.buffSelf || m.buffAlly || m.tempBuffSelf || m.grantKeywordsSelf) s += myCreatures > 0 ? 24 : -10;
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

    // Modal Spells ("Choose one / Choose two / Choose one or more")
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
          dealDamageToCreature(state, tOwner, perm, ef.amount, cardDef.name, casterIdx, false);
        }
      } else {
        dealDamageToPlayer(state, oppIdx, ef.amount, cardDef.name, casterIdx);
      }
      if (ef.bonusPlayerDamageIfEquipped) {
        const hasEq = p.battlefield.some(function (x) { const d = getCardDef(x); return d && d.type === 'Equipment'; });
        if (hasEq) dealDamageToPlayer(state, oppIdx, ef.bonusPlayerDamageIfEquipped, cardDef.name, casterIdx);
      }
    } else if (ef.kind === 'bite') {
      const myAlly = pickStrongestAllyCreature(state, casterIdx);
      const enemy = (targetInfo && targetInfo.uid && targetInfo.ownerIdx === oppIdx)
        ? opp.battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : pickStrongestEnemyCreature(state, oppIdx, false);
      if (myAlly && ef.plusCounters) {
        addPlusCounters(state, casterIdx, myAlly, ef.plusCounters[0] || 1, ef.plusCounters[1] || 1, cardDef.name);
      }
      if (myAlly && enemy) {
        fightOrBite(state, casterIdx, myAlly, enemy, !!ef.isFight, cardDef.name);
      }
    } else if (ef.kind === 'fog') {
      p.shieldedThisTurn = true;
      state.fogThisTurn = true;
      log(state, cardDef.name + ': Todo o dano de combate deste turno foi prevenido!', 'spell');
    } else if (ef.kind === 'tutor') {
      if (ef.sacCreatureCost) {
        const sacC = p.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });
        if (sacC.length) {
          sacC.sort(function (a, b) { return MtgGame.Engine.getCreatureStats(state, casterIdx, a).power - MtgGame.Engine.getCreatureStats(state, casterIdx, b).power; });
          MtgGame.Engine.destroyPermanent(state, casterIdx, sacC[0].uid, true);
        }
      }
      if (ef.ringTempts) ringTemptsYou(state, casterIdx, cardDef.name);
      tutorToHand(state, casterIdx, ef.filter || 'any', cardDef.name, !!ef.toBattlefield);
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
          if (ef.oppBeastToken) {
            createToken(state, targetOwner, { name: 'Fera', power: 3, toughness: 3, count: 1, color: '#22c55e' });
          }
        }
      } else {
        log(state, cardDef.name + ' não encontrou alvo válido.', 'info');
      }
    } else if (ef.kind === 'wipe') {
      if (ef.damageAll) {
        [0, 1].forEach(function (oi) {
          state.players[oi].battlefield.filter(function (perm) {
            const d = getCardDef(perm);
            return d && d.type === 'Creature';
          }).slice().forEach(function (perm) {
            dealDamageToCreature(state, oi, perm, ef.damageAll, cardDef.name, casterIdx, false);
          });
        });
      } else {
        const owners = ef.oneSided ? [oppIdx] : [0, 1];
        let minPowerThreshold = -1;
        if (ef.aboveWeakestAlly) {
          const myCs = p.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });
          if (myCs.length) {
            minPowerThreshold = myCs.reduce(function (minP, c) {
              return Math.min(minP, MtgGame.Engine.getCreatureStats(state, casterIdx, c).power);
            }, 99);
          } else {
            minPowerThreshold = 2;
          }
        }
        let equalToughnessTarget = null;
        if (ef.equalToughnessOpp) {
          const counts = {};
          opp.battlefield.forEach(function (perm) {
            const d = getCardDef(perm);
            if (!d || d.type !== 'Creature') return;
            const t = MtgGame.Engine.getCreatureStats(state, oppIdx, perm).toughness;
            counts[t] = (counts[t] || 0) + 1;
          });
          let bestT = null, bestN = 0;
          Object.keys(counts).forEach(function (tStr) {
            const tVal = parseInt(tStr, 10);
            if (counts[tStr] > bestN || (counts[tStr] === bestN && tVal > (bestT || 0))) {
              bestN = counts[tStr];
              bestT = tVal;
            }
          });
          equalToughnessTarget = bestT;
        }

        let destroyedCount = 0;
        owners.forEach(function (oi) {
          const toKill = state.players[oi].battlefield.filter(function (perm) {
            const d = getCardDef(perm);
            if (!d || d.type !== 'Creature') return false;
            if (ef.nonArtifactOnly && isHistoricDef(d) && (d.typeLine || '').toLowerCase().indexOf('artifact') !== -1) return false;
            if (ef.nonTokenOnly && perm.isToken) return false;
            if (ef.nonLegendaryOnly && (d.typeLine || '').toLowerCase().indexOf('legendary') !== -1) return false;
            if (minPowerThreshold >= 0 && MtgGame.Engine.getCreatureStats(state, oi, perm).power <= minPowerThreshold) return false;
            if (equalToughnessTarget !== null && MtgGame.Engine.getCreatureStats(state, oi, perm).toughness !== equalToughnessTarget) return false;
            return true;
          }).map(function (x) { return x.uid; });

          toKill.forEach(function (uid) {
            if (MtgGame.Engine.destroyPermanent(state, oi, uid, false)) destroyedCount++;
          });
        });
        log(state, cardDef.name + ' varreu o campo de batalha (' + destroyedCount + ' criatura(s) destruída(s))!', 'spell');
        if (ef.drawPerDestroyed && destroyedCount > 0) {
          MtgGame.Engine.drawCards(state, casterIdx, Math.min(7, destroyedCount));
        }
        if (ef.reanimateSelf) reanimateTopCreature(state, casterIdx);
      }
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
      if (ef.nonHistoricBoth) {
        [0, 1].forEach(function (oi) {
          const uids = state.players[oi].battlefield.filter(function (perm) {
            const d = getCardDef(perm);
            return d && !isHistoricDef(d);
          }).map(function (x) { return x.uid; });
          uids.forEach(function (u) { MtgGame.Engine.bouncePermanent(state, oi, u); });
        });
        log(state, cardDef.name + ' devolveu todas as permanentes não-históricas para as mãos de seus donos!', 'spell');
      } else {
        const uids = opp.battlefield.filter(function (perm) {
          const d = getCardDef(perm);
          return d && d.type === 'Creature';
        }).map(function (x) { return x.uid; });
        uids.forEach(function (u) { MtgGame.Engine.bouncePermanent(state, oppIdx, u); });
        log(state, cardDef.name + ' devolveu todas as criaturas de ' + opp.name + ' para a mão!', 'spell');
      }
    } else if (ef.kind === 'flicker') {
      const ally = (targetInfo && targetInfo.uid && targetInfo.ownerIdx === casterIdx)
        ? p.battlefield.find(function (x) { return x.uid === targetInfo.uid; })
        : pickStrongestAllyCreature(state, casterIdx);
      if (ally && !ally.isToken) {
        ally.tapped = false;
        ally.damageMarked = 0;
        const ad = getCardDef(ally);
        log(state, cardDef.name + ' piscou ' + ad.name + ' (protegida e pronta)!', 'spell');
        if (ad && ad.effect && ad.effect.etb) {
          resolveTriggerBlock(state, casterIdx, ally, ad.effect.etb, ad.name);
        }
      }
      if (ef.ringTempts) ringTemptsYou(state, casterIdx, cardDef.name);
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
          if (kw === 'Haste') targetPerm.summoningSick = false;
        });
        if (ef.autoEquipAll) {
          p.battlefield.forEach(function (eq) {
            const ed = getCardDef(eq);
            if (ed && ed.type === 'Equipment' && eq.equippedToUid !== targetPerm.uid) {
              if (eq.equippedToUid) {
                const prev = p.battlefield.find(function (x) { return x.uid === eq.equippedToUid; });
                if (prev) prev.equipmentUids = prev.equipmentUids.filter(function (u) { return u !== eq.uid; });
              }
              eq.equippedToUid = targetPerm.uid;
              if (targetPerm.equipmentUids.indexOf(eq.uid) === -1) targetPerm.equipmentUids.push(eq.uid);
            }
          });
        }
        log(state, getCardDef(targetPerm).name + ' recebeu +' + (ef.power || 0) + '/+' + (ef.toughness || 0) + ' (' + cardDef.name + ')!', 'spell');
      }
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
    } else if (ef.kind === 'draw') {
      if (ef.discardCost && p.hand.length > 0) {
        discardCards(state, casterIdx, Math.min(p.hand.length, ef.discardCost), cardDef.name);
      }
      let drawAmt = ef.amount || 1;
      if (ef.scaleMaxArtifactCmc) {
        let maxC = 1;
        p.battlefield.forEach(function (perm) {
          const d = getCardDef(perm);
          if (d && (d.type === 'Artifact' || d.type === 'Equipment')) maxC = Math.max(maxC, d.cmc || 1);
        });
        drawAmt = Math.min(6, maxC);
      }
      MtgGame.Engine.drawCards(state, casterIdx, drawAmt);
      if (ef.discardAfter) {
        discardCards(state, casterIdx, ef.discardAfter, cardDef.name);
      }
      if (ef.millSelf) {
        millCards(state, casterIdx, ef.millSelf, cardDef.name, casterIdx);
      }
      if (ef.ringTempts) {
        ringTemptsYou(state, casterIdx, cardDef.name);
      }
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
      if (ef.massCount) {
        let count = 0;
        const seen = {};
        for (let i = p.graveyard.length - 1; i >= 0 && count < ef.massCount; i--) {
          const d = MtgGame.CARDS_BY_ID[p.graveyard[i].cardId];
          if (d && d.type === 'Creature' && !seen[d.id]) {
            seen[d.id] = true;
            const inst = p.graveyard.splice(i, 1)[0];
            MtgGame.Engine.putPermanentOnBattlefield(state, casterIdx, inst);
            count++;
          }
        }
        log(state, cardDef.name + ' reanimou ' + count + ' criatura(s) do cemitério!', 'spell');
      } else if (ef.allGraveyards) {
        let count = 0;
        [0, 1].forEach(function (oi) {
          const g = state.players[oi].graveyard;
          for (let i = g.length - 1; i >= 0; i--) {
            const d = MtgGame.CARDS_BY_ID[g[i].cardId];
            if (d && d.type === 'Creature' && p.battlefield.length < 14) {
              const inst = g.splice(i, 1)[0];
              MtgGame.Engine.putPermanentOnBattlefield(state, casterIdx, inst);
              count++;
            }
          }
        });
        log(state, cardDef.name + ' ergueu ' + count + ' criatura(s) de todos os cemitérios sob seu controle!', 'spell');
      } else if (ef.openVaults) {
        let count = 0;
        [0, 1].forEach(function (oi) {
          const g = state.players[oi].graveyard;
          for (let i = g.length - 1; i >= 0; i--) {
            const d = MtgGame.CARDS_BY_ID[g[i].cardId];
            if (d && (d.type === 'Artifact' || d.type === 'Equipment' || d.type === 'Enchantment')) {
              const inst = g.splice(i, 1)[0];
              MtgGame.Engine.putPermanentOnBattlefield(state, oi, inst);
              count++;
            }
          }
        });
        log(state, cardDef.name + ' retornou ' + count + ' artefato(s)/encantamento(s) aos campos de batalha!', 'spell');
      } else if (ef.anyGraveArtifactOrCreature) {
        if (!returnFromGraveyard(state, casterIdx, 'anyGraveArtifactOrCreature', true, null, cardDef.name)) {
          MtgGame.Engine.drawCards(state, casterIdx, 1);
        }
      } else {
        if (!reanimateTopCreature(state, casterIdx)) {
          MtgGame.Engine.drawCards(state, casterIdx, 1);
        }
      }
    } else if (ef.kind === 'token' || ef.kind === 'multi') {
      if (ef.dynamicTokens === 'creaturesOnBoard') {
        const totalC = [0, 1].reduce(function (s, oi) {
          return s + state.players[oi].battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; }).length;
        }, 0);
        const cnt = Math.max(2, Math.min(8, totalC));
        createToken(state, casterIdx, Object.assign({}, ef.token || { name: 'Soldado', power: 1, toughness: 1, color: '#f8e7b9' }, { count: cnt }));
      } else if (ef.dynamicTokens === 'entrapment') {
        const enemy = pickStrongestEnemyCreature(state, oppIdx, true);
        let cnt = 2;
        if (enemy) {
          cnt = Math.max(1, Math.min(6, MtgGame.Engine.getCreatureStats(state, oppIdx, enemy).toughness));
          MtgGame.Engine.destroyPermanent(state, oppIdx, enemy.uid, true);
        }
        createToken(state, casterIdx, { name: 'Soldado', power: 1, toughness: 1, count: cnt, color: '#f8e7b9' });
      } else {
        if (ef.token) createToken(state, casterIdx, ef.token);
        if (ef.tokens) ef.tokens.forEach(function (t) { createToken(state, casterIdx, t); });
      }
      if (ef.amass) amassArmy(state, casterIdx, ef.amass, ef.amassName);
    }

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
    if (ab.discardCost && state.players[ownerIdx].hand.length < ab.discardCost) return false;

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
      // Trigger Mirkwood Bats ("create or sacrifice a token")
      if (perm.isToken && !state._inTokenTrigger) {
        state._inTokenTrigger = true;
        p.battlefield.slice().forEach(function (other) {
          const od = getCardDef(other);
          if (od && od.id === 'mirkwood-bats' && od.effect && od.effect.onTokenCreated) {
            resolveTriggerBlock(state, ownerIdx, other, od.effect.onTokenCreated, od.name);
          }
        });
        state._inTokenTrigger = false;
      }
    }

    // Special Lady Octopus cheat artifact from hand
    if (ab.cheatArtifactByCounters) {
      const p = state.players[ownerIdx];
      const maxMv = Math.max(1, (perm.countersP || 0) + (perm.extraCounters || 0));
      const artIdx = p.hand.findIndex(function (c) {
        const d = MtgGame.CARDS_BY_ID[c.cardId];
        return d && (d.type === 'Artifact' || d.type === 'Equipment') && (d.cmc || 0) <= maxMv;
      });
      if (artIdx !== -1) {
        const artInst = p.hand.splice(artIdx, 1)[0];
        const artPerm = MtgGame.Engine.putPermanentOnBattlefield(state, ownerIdx, artInst);
        emit(state, 'permanentEntered', { owner: ownerIdx, uid: artPerm.uid, cardId: artInst.cardId, type: getCardDef(artPerm).type });
        log(state, def.name + ' colocou ' + getCardDef(artPerm).name + ' em campo sem custo de mana!', 'play');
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
      dealDamageToPlayer(state, oppIdx, ab.amount || 2, def.name, ownerIdx);
    } else if (ab.action === 'burnCreature') {
      const t = pickStrongestEnemyCreature(state, oppIdx, false);
      if (t) {
        dealDamageToCreature(state, oppIdx, t, ab.amount || 4, def.name, ownerIdx, false);
      } else {
        dealDamageToPlayer(state, oppIdx, ab.amount || 4, def.name, ownerIdx);
      }
    } else if (ab.action === 'drainDiscard') {
      dealDamageToPlayer(state, oppIdx, ab.amount || 2, def.name, ownerIdx);
      discardCards(state, oppIdx, 1, def.name);
    } else if (ab.action === 'reanimate') {
      if (!reanimateTopCreature(state, ownerIdx)) MtgGame.Engine.drawCards(state, ownerIdx, 1);
    } else if (ab.action === 'buffTeam') {
      state.players[ownerIdx].battlefield.slice().forEach(function (x) {
        const xd = getCardDef(x);
        if (xd && xd.type === 'Creature') {
          addPlusCounters(state, ownerIdx, x, ab.power || 1, ab.toughness || 1, def.name);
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
    isHistoricDef: isHistoricDef,
    createToken: createToken,
    amassArmy: amassArmy,
    addPlusCounters: addPlusCounters,
    proliferate: proliferate,
    millCards: millCards,
    discardCards: discardCards,
    conniveCreature: conniveCreature,
    ringTemptsYou: ringTemptsYou,
    tutorToHand: tutorToHand,
    returnFromGraveyard: returnFromGraveyard,
    fightOrBite: fightOrBite,
    triggerLandfall: triggerLandfall,
    addBasicLandToField: addBasicLandToField,
    placeChosenLands: placeChosenLands,
    dealDamageToPlayer: dealDamageToPlayer,
    dealDamageToCreature: dealDamageToCreature,
    healPlayer: healPlayer,
    pickStrongestEnemyCreature: pickStrongestEnemyCreature,
    pickStrongestAllyCreature: pickStrongestAllyCreature,
    pickBestBuffTarget: pickBestBuffTarget,
    reanimateTopCreature: reanimateTopCreature,
    resolveTriggerBlock: resolveTriggerBlock,
    resolveSpellEffect: resolveSpellEffect,
    resolveSpellModes: resolveSpellModes,
    resolveActivatedAbility: resolveActivatedAbility,
    resolvePlaneswalkerAbility: resolvePlaneswalkerAbility
  };
})(window);
