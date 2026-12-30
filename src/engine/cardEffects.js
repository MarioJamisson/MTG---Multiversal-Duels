(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function emit(state, type, data) {
    state.events.push(Object.assign({ type: type, turn: state.turn }, data || {}));
  }

  function log(state, text, kind) {
    state.log.push({ turn: state.turn, text: text, kind: kind || 'info' });
    if (state.log.length > 140) state.log.shift();
  }

  function getCardDef(cardOrPerm) {
    if (!cardOrPerm) return null;
    if (cardOrPerm.isToken && cardOrPerm.tokenData) return cardOrPerm.tokenData;
    return MtgGame.CARDS_BY_ID[cardOrPerm.cardId || cardOrPerm.id] || null;
  }

  function createToken(state, ownerIdx, tokenSpec) {
    const p = state.players[ownerIdx];
    const uid = 'tok-' + (++state.nextUid);
    const tokenDef = {
      id: 'token-' + uid,
      name: tokenSpec.name || 'Ficha de Criatura',
      type: 'Creature',
      typeLine: 'Ficha de Criatura',
      collab: 'Token',
      manaCost: '',
      cmc: 0,
      colors: [],
      colorIdentity: [],
      power: tokenSpec.power || 1,
      toughness: tokenSpec.toughness || 1,
      keywords: (tokenSpec.keywords || []).slice(),
      oracleText: 'Ficha criada em combate.',
      img: '',
      art: '',
      effect: { kind: 'creature' }
    };
    const perm = {
      uid: uid,
      cardId: tokenDef.id,
      owner: ownerIdx,
      tapped: false,
      summoningSick: tokenDef.keywords.indexOf('Haste') === -1,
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
      isCommander: false,
      isToken: true,
      tokenData: tokenDef,
      unblockableTurn: false
    };
    p.battlefield.push(perm);
    emit(state, 'tokenCreated', { owner: ownerIdx, uid: uid, name: tokenDef.name });
    log(state, p.name + ' criou ficha ' + tokenDef.name + ' (' + tokenDef.power + '/' + tokenDef.toughness + ').', 'play');
    return perm;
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
      // Remove from library if present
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
        // Trigger Landfall (Tifa Lockhart) for each land placed onto battlefield!
        p.battlefield.forEach(function (perm) {
          const pd = getCardDef(perm);
          if (pd && pd.name.indexOf('Tifa Lockhart') !== -1) {
            perm.tempPower += 2;
            log(state, 'Aterrissagem: Tifa Lockhart ganhou +2/+0 neste turno!', 'spell');
          }
        });
      } else if (idx < toBattlefield + toHand) {
        p.hand.push(cardInst);
        addedHand++;
        handCardIds.push(cardInst.cardId);
        handUids.push(cardInst.uid);
      }
    });

    // Shuffle library after searching (official MTG rule!)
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

  function addBasicLandToField(state, ownerIdx, count, opts) {
    opts = opts || {};
    const p = state.players[ownerIdx];
    const toBattlefield = opts.toBattlefield !== undefined ? opts.toBattlefield : count;
    const toHand = opts.toHand || 0;
    const totalNeed = Math.max(1, toBattlefield + toHand);
    const sourceName = opts.sourceName || 'Busca de Terrenos';

    const availInLib = getLandChoicesInLibrary(p);

    // Human player gets an interactive Land Choice modal so they choose the exact land(s)!
    if (ownerIdx === 0 && state.interactiveHuman) {
      const candidates = availInLib.slice();
      // If library has 0 lands left, do nothing gracefully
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

    // AI Bot / Non-interactive: smart color-fixing selection!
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
      log(state, target.name + ' bloqueou ' + amount + ' de dano graças à proteção de O Um Anel!', 'spell');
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

  function resolveTriggerBlock(state, ownerIdx, sourcePerm, block, sourceName) {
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
    if (block.damageOpp) {
      dealDamageToPlayer(state, oppIdx, block.damageOpp, sourceName);
    }
    if (block.drain) {
      dealDamageToPlayer(state, oppIdx, block.drain, sourceName);
      healPlayer(state, ownerIdx, block.drain, sourceName);
    }
    if (block.buffSelf && sourcePerm) {
      sourcePerm.countersP += block.buffSelf[0] || 0;
      sourcePerm.countersT += block.buffSelf[1] || 0;
      log(state, sourceName + ' recebeu +' + block.buffSelf[0] + '/+' + block.buffSelf[1] + '!', 'spell');
    }
    if (block.buffTeam) {
      p.battlefield.forEach(function (perm) {
        const d = getCardDef(perm);
        if (d && d.type === 'Creature') {
          perm.countersP += block.buffTeam[0] || 0;
          perm.countersT += block.buffTeam[1] || 0;
        }
      });
      log(state, 'Aliados de ' + p.name + ' receberam +' + block.buffTeam[0] + '/+' + block.buffTeam[1] + ' (' + sourceName + ')!', 'spell');
    }
    if (block.token) {
      createToken(state, ownerIdx, block.token);
    }
    if (block.ramp) {
      addBasicLandToField(state, ownerIdx, block.ramp, { sourceName: sourceName, toBattlefield: block.ramp, toHand: 0 });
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
        log(state, sourceName + ' prendeu em teia/virou ' + tappedCount + ' criatura(s) inimiga(s)!', 'spell');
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
    if (block.destroyWeakest) {
      const target = pickStrongestEnemyCreature(state, oppIdx, false);
      if (target) {
        MtgGame.Engine.destroyPermanent(state, oppIdx, target.uid, false);
      }
    }
    if (block.oppDiscard && opp.hand.length > 0) {
      const disc = opp.hand.pop();
      opp.graveyard.push(disc);
      const dd = MtgGame.CARDS_BY_ID[disc.cardId];
      log(state, opp.name + ' descartou ' + (dd ? dd.name : 'uma carta') + ' (' + sourceName + ').', 'spell');
    }
    if (block.reanimateOrDraw) {
      const reanimated = reanimateTopCreature(state, ownerIdx);
      if (!reanimated) MtgGame.Engine.drawCards(state, ownerIdx, 1);
    }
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

  function resolveSpellEffect(state, casterIdx, cardDef, targetInfo) {
    const p = state.players[casterIdx];
    const oppIdx = 1 - casterIdx;
    const opp = state.players[oppIdx];
    const ef = cardDef.effect || {};

    emit(state, 'spellResolved', { owner: casterIdx, cardId: cardDef.id, name: cardDef.name, kind: ef.kind });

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
          return;
        }
      }
      // Default to opposing player
      dealDamageToPlayer(state, oppIdx, ef.amount, cardDef.name);
      return;
    }

    if (ef.kind === 'destroy' || ef.kind === 'exile') {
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
          if (ef.oppHealPower && st) {
            healPlayer(state, targetOwner, Math.max(0, st.power), cardDef.name);
          }
        } else {
          MtgGame.Engine.destroyPermanent(state, targetOwner, targetPerm.uid, false);
        }
      } else {
        log(state, cardDef.name + ' não encontrou alvo válido.', 'info');
      }
      return;
    }

    if (ef.kind === 'wipe') {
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
      return;
    }

    if (ef.kind === 'counterOrBounce') {
      // If there's a target creature or an attacking enemy creature, bounce it to hand!
      let targetPerm = null;
      if (targetInfo && targetInfo.uid) {
        targetPerm = opp.battlefield.find(function (x) { return x.uid === targetInfo.uid; });
      }
      if (!targetPerm && state.combat && state.combat.attackers.length > 0 && state.activePlayer === oppIdx) {
        const atkUid = state.combat.attackers[0];
        targetPerm = opp.battlefield.find(function (x) { return x.uid === atkUid; });
      }
      if (!targetPerm) {
        targetPerm = pickStrongestEnemyCreature(state, oppIdx, false);
      }
      if (targetPerm) {
        MtgGame.Engine.bouncePermanent(state, oppIdx, targetPerm.uid);
        log(state, cardDef.name + ' anulou o avanço e devolveu ' + getCardDef(targetPerm).name + ' para a mão!', 'spell');
      } else {
        log(state, cardDef.name + ' foi conjurada — energia arcana acumulada (+1 carta).', 'spell');
        MtgGame.Engine.drawCards(state, casterIdx, 1);
      }
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
      return;
    }

    if (ef.kind === 'bounceAllOpp') {
      const uids = opp.battlefield.filter(function (perm) {
        const d = getCardDef(perm);
        return d && d.type === 'Creature';
      }).map(function (x) { return x.uid; });
      uids.forEach(function (u) { MtgGame.Engine.bouncePermanent(state, oppIdx, u); });
      log(state, cardDef.name + ' devolveu todas as criaturas de ' + opp.name + ' para a mão!', 'spell');
      return;
    }

    if (ef.kind === 'pump') {
      let targetPerm = null;
      if (targetInfo && targetInfo.uid) {
        targetPerm = p.battlefield.find(function (x) { return x.uid === targetInfo.uid; });
      }
      if (!targetPerm) {
        // Pick strongest ally creature
        const allies = p.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });
        allies.sort(function (a, b) {
          return MtgGame.Engine.getCreatureStats(state, casterIdx, b).power - MtgGame.Engine.getCreatureStats(state, casterIdx, a).power;
        });
        targetPerm = allies[0] || null;
      }
      if (targetPerm) {
        targetPerm.tempPower += ef.power || 0;
        targetPerm.tempToughness += ef.toughness || 0;
        (ef.grantKeywords || []).forEach(function (kw) {
          if (targetPerm.tempKeywords.indexOf(kw) === -1) targetPerm.tempKeywords.push(kw);
        });
        log(state, getCardDef(targetPerm).name + ' recebeu +' + ef.power + '/+' + ef.toughness + ' (' + cardDef.name + ')!', 'spell');
      }
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
      return;
    }

    if (ef.kind === 'draw') {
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
      return;
    }

    if (ef.kind === 'extraLandDraw') {
      p.maxLandDropsThisTurn = (p.maxLandDropsThisTurn || 1) + (ef.extraLands || 1);
      log(state, p.name + ' pode baixar +' + (ef.extraLands || 1) + ' terreno adicional neste turno (' + cardDef.name + ')!', 'mana');
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
      return;
    }

    if (ef.kind === 'ramp') {
      addBasicLandToField(state, casterIdx, ef.lands || 1, {
        sourceName: cardDef.name,
        toBattlefield: ef.toBattlefield !== undefined ? ef.toBattlefield : (ef.lands || 1),
        toHand: ef.toHand || 0
      });
      if (ef.draw) MtgGame.Engine.drawCards(state, casterIdx, ef.draw);
      return;
    }

    if (ef.kind === 'manaBurst') {
      const col = ef.color || 'B';
      p.floatingMana[col] = (p.floatingMana[col] || 0) + (ef.amount || 3);
      log(state, cardDef.name + ' adicionou +' + (ef.amount || 3) + ' mana ' + col + ' à reserva!', 'mana');
      return;
    }

    if (ef.kind === 'reanimate') {
      if (!reanimateTopCreature(state, casterIdx)) {
        MtgGame.Engine.drawCards(state, casterIdx, 1);
      }
      return;
    }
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
      createToken(state, ownerIdx, { name: ab.name, power: ab.power, toughness: ab.toughness, keywords: ab.keywords || [] });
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
    addBasicLandToField: addBasicLandToField,
    placeChosenLands: placeChosenLands,
    dealDamageToPlayer: dealDamageToPlayer,
    healPlayer: healPlayer,
    pickStrongestEnemyCreature: pickStrongestEnemyCreature,
    resolveTriggerBlock: resolveTriggerBlock,
    resolveSpellEffect: resolveSpellEffect,
    resolvePlaneswalkerAbility: resolvePlaneswalkerAbility
  };
})(window);
