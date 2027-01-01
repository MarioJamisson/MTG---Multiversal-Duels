(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function getCardDef(obj) {
    return MtgGame.CardEffects.getCardDef(obj);
  }

  /**
   * Executes ONE discrete tactical step for the AI bot (so UI can animate turn actions step-by-step!).
   * Returns true if the bot performed an action / phase transition, false if waiting for human.
   */
  function executeBotStep(state, botIdx, difficultyId, personality, opts) {
    if (!state || state.winner !== null) return false;
    opts = opts || {};
    const diff = MtgGame.DIFFICULTIES[difficultyId] || MtgGame.DIFFICULTIES.mage;
    const p = state.players[botIdx];
    const oppIdx = 1 - botIdx;
    const opp = state.players[oppIdx];
    const Engine = MtgGame.Engine;

    // 1. MULLIGAN
    if (state.phase === 'MULLIGAN' && state.mulliganActor === botIdx) {
      const landCount = p.hand.filter(function (c) {
        const d = MtgGame.CARDS_BY_ID[c.cardId];
        return d && d.type === 'Land';
      }).length;
      const shouldMull = !p.mulliganUsed && (landCount < 2 || landCount > 5);
      Engine.resolveMulligan(state, botIdx, shouldMull);
      return true;
    }

    // 2. DEFENDING PHASE (Bot is defending player in DECLARE_BLOCKERS)
    if (state.phase === 'DECLARE_BLOCKERS' && state.activePlayer !== botIdx) {
      // Optional smart instant reaction before blocking
      if (Math.random() < diff.smartInstant) {
        const instantCard = findBestCombatInstant(state, botIdx, oppIdx);
        if (instantCard) {
          const target = pickInstantTarget(state, botIdx, oppIdx, instantCard.def);
          Engine.castCard(state, botIdx, instantCard.inst.uid, { target: target });
          return true;
        }
      }

      // Assign blockers intelligently
      assignBotBlockers(state, botIdx, oppIdx, diff);
      if (!opts.deferCombatResolve) {
        Engine.resolveCombatDamage(state);
      }
      return true;
    }

    // Not bot's active turn -> wait for human
    if (state.activePlayer !== botIdx) return false;

    // 3. MAIN1 or MAIN2
    if (state.phase === 'MAIN1' || state.phase === 'MAIN2') {
      // Step 3a: Play Land if available
      if (p.landDropsUsed < (p.maxLandDropsThisTurn || 1)) {
        const land = p.hand.find(function (c) {
          const d = MtgGame.CARDS_BY_ID[c.cardId];
          return d && d.type === 'Land';
        });
        if (land) {
          Engine.playLand(state, botIdx, land.uid);
          return true;
        }
      }

      // Step 3b: Activate Planeswalker abilities!
      const readyPW = p.battlefield.find(function (perm) {
        const d = getCardDef(perm);
        return d && d.type === 'Planeswalker' && !perm.pwUsedThisTurn;
      });
      if (readyPW) {
        const d = getCardDef(readyPW);
        const oppCreatures = opp.battlefield.filter(function (x) { const xd = getCardDef(x); return xd && xd.type === 'Creature'; });
        const useMinus = d.effect && d.effect.minus && readyPW.loyalty + d.effect.minus.delta >= 1 && (oppCreatures.length > 0 || readyPW.loyalty >= 5);
        MtgGame.CardEffects.resolvePlaneswalkerAbility(state, botIdx, readyPW, useMinus ? 'minus' : 'plus');
        return true;
      }

      // Step 3c: Equip unequipped Equipment onto strongest creature!
      const freeEquip = p.battlefield.find(function (perm) {
        const d = getCardDef(perm);
        if (!d || d.type !== 'Equipment' || perm.equippedToUid) return false;
        const eqCost = Engine.getEffectiveEquipCost ? Engine.getEffectiveEquipCost(state, botIdx, d) : (d.effect && d.effect.equipCost !== undefined ? d.effect.equipCost : 2);
        return Engine.canAffordCost(state, botIdx, { generic: eqCost });
      });
      if (freeEquip) {
        const creatures = p.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });
        if (creatures.length > 0) {
          creatures.sort(function (a, b) {
            const sa = Engine.getCreatureStats(state, botIdx, a);
            const sb = Engine.getCreatureStats(state, botIdx, b);
            return (sb.power + (b.isCommander ? 3 : 0)) - (sa.power + (a.isCommander ? 3 : 0));
          });
          Engine.equipToCreature(state, botIdx, freeEquip.uid, creatures[0].uid);
          return true;
        }
      }

      // Step 3d: Cast Commander from Command Zone if affordable!
      if (state.mode === 'commander' && p.commandZone.length > 0) {
        const cmdInst = p.commandZone[0];
        const cmdDef = MtgGame.CARDS_BY_ID[cmdInst.cardId];
        if (cmdDef && Engine.canCastCardNow(state, botIdx, cmdDef, true)) {
          Engine.castCard(state, botIdx, cmdInst.uid, { fromCommandZone: true });
          return true;
        }
      }

      // Step 3e: Pick best playable spell/creature from hand
      const castChoice = chooseBestCardToCast(state, botIdx, oppIdx, diff, personality);
      if (castChoice) {
        Engine.castCard(state, botIdx, castChoice.inst.uid, { target: castChoice.target });
        return true;
      }

      // Step 3f: Activate ready abilities on permanents (tokens, token makers, draw/burn abilities)
      for (let ai = 0; ai < p.battlefield.length; ai++) {
        const perm = p.battlefield[ai];
        const d = getCardDef(perm);
        if (!d || !d.effect || !d.effect.activated) continue;
        for (let bi = 0; bi < d.effect.activated.length; bi++) {
          const ab = d.effect.activated[bi];
          // Don't waste Treasure if nothing to cast, or Food if full life
          if (ab.bonusMana && !ab.draw && !ab.token) continue;
          if (ab.heal && !ab.draw && !ab.token && p.life >= p.maxLife - 2) continue;
          if (Engine.canActivateAbility(state, botIdx, perm, bi)) {
            if (MtgGame.CardEffects.resolveActivatedAbility(state, botIdx, perm, bi)) return true;
          }
        }
      }

      // Nothing else to cast -> move to Combat (from MAIN1) or End Turn (from MAIN2)
      if (state.phase === 'MAIN1') {
        Engine.enterCombat(state);
        return true;
      } else {
        Engine.endTurn(state);
        return true;
      }
    }

    // 4. DECLARE ATTACKERS
    if (state.phase === 'DECLARE_ATTACKERS') {
      chooseBotAttackers(state, botIdx, oppIdx, diff, personality);
      Engine.confirmAttackers(state);
      return true;
    }

    return false;
  }

  function findBestCombatInstant(state, botIdx, oppIdx) {
    const p = state.players[botIdx];
    const Engine = MtgGame.Engine;
    for (let i = 0; i < p.hand.length; i++) {
      const inst = p.hand[i];
      const def = MtgGame.CARDS_BY_ID[inst.cardId];
      if (!def || def.type !== 'Instant') continue;
      if (!Engine.canCastCardNow(state, botIdx, def, false)) continue;
      const k = def.effect && def.effect.kind;
      if (k === 'destroy' || k === 'exile' || k === 'damage' || k === 'counterOrBounce' || k === 'bounceAllOpp' || k === 'fog') {
        return { inst: inst, def: def };
      }
    }
    return null;
  }

  function pickInstantTarget(state, botIdx, oppIdx, def) {
    const ef = def.effect || {};
    const opp = state.players[oppIdx];
    const Engine = MtgGame.Engine;

    // Prefer attacking creatures first!
    const atkUids = state.combat && state.combat.attackers ? state.combat.attackers : [];
    let candidates = opp.battlefield.filter(function (perm) {
      const d = getCardDef(perm);
      if (!d || d.type !== 'Creature') return false;
      if (Engine.hasKeyword(state, oppIdx, perm, 'Hexproof')) return false;
      return true;
    });

    if (ef.kind === 'damage') {
      // Lethal to opponent player?
      if (opp.life <= ef.amount) return { type: 'player', ownerIdx: oppIdx };
      const killable = candidates.filter(function (perm) {
        return Engine.getCreatureStats(state, oppIdx, perm).toughness - perm.damageMarked <= ef.amount;
      });
      if (killable.length > 0) {
        killable.sort(function (a, b) {
          return Engine.getCreatureStats(state, oppIdx, b).power - Engine.getCreatureStats(state, oppIdx, a).power;
        });
        return { type: 'creature', ownerIdx: oppIdx, uid: killable[0].uid };
      }
      return { type: 'player', ownerIdx: oppIdx };
    }

    if (ef.kind === 'destroy' || ef.kind === 'exile' || ef.kind === 'counterOrBounce' || ef.kind === 'curseAura' || ef.kind === 'bite') {
      if (candidates.length === 0) return null;
      candidates.sort(function (a, b) {
        const aAtk = atkUids.indexOf(a.uid) !== -1 ? 4 : 0;
        const bAtk = atkUids.indexOf(b.uid) !== -1 ? 4 : 0;
        const sa = Engine.getCreatureStats(state, oppIdx, a);
        const sb = Engine.getCreatureStats(state, oppIdx, b);
        return (sb.power + sb.toughness + bAtk + (b.isCommander ? 5 : 0)) - (sa.power + sa.toughness + aAtk + (a.isCommander ? 5 : 0));
      });
      return { type: 'creature', ownerIdx: oppIdx, uid: candidates[0].uid };
    }

    if (ef.kind === 'pump' || ef.kind === 'allyAura' || ef.kind === 'flicker') {
      const allies = state.players[botIdx].battlefield.filter(function (x) {
        const d = getCardDef(x);
        return d && d.type === 'Creature';
      });
      if (!allies.length) return null;
      allies.sort(function (a, b) {
        return Engine.getCreatureStats(state, botIdx, b).power - Engine.getCreatureStats(state, botIdx, a).power;
      });
      return { type: 'creature', ownerIdx: botIdx, uid: allies[0].uid };
    }
    return null;
  }

  function chooseBestCardToCast(state, botIdx, oppIdx, diff, personality) {
    const p = state.players[botIdx];
    const opp = state.players[oppIdx];
    const Engine = MtgGame.Engine;

    const myCreatures = p.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });
    const oppCreatures = opp.battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });

    const candidates = [];
    for (let i = 0; i < p.hand.length; i++) {
      const inst = p.hand[i];
      const def = MtgGame.CARDS_BY_ID[inst.cardId];
      if (!def || def.type === 'Land') continue;
      if (!Engine.canCastCardNow(state, botIdx, def, false)) continue;

      const ef = def.effect || {};
      let score = def.cmc * 10 + 10;
      let target = null;

      if (def.type === 'Planeswalker') score += 38;
      if (ef.kind === 'manaArtifact' || ef.kind === 'manaDork') score += (state.turn <= 4 ? 32 : 8);
      if (ef.kind === 'ramp') score += (state.turn <= 5 ? 28 : 4);
      if (def.type === 'Creature') {
        score += (def.power || 1) * 4 + (def.toughness || 1) * 2 + (personality === 'aggro' ? 12 : 0);
      }
      if (def.type === 'Equipment') {
        score += myCreatures.length > 0 ? 20 : 2;
      }
      if (ef.kind === 'destroy' || ef.kind === 'exile' || ef.kind === 'curseAura') {
        target = pickInstantTarget(state, botIdx, oppIdx, def);
        if (!target) continue; // Don't waste removal with no enemy creatures
        score += 30 + (personality === 'control' ? 15 : 0);
      }
      if (ef.kind === 'bite') {
        if (myCreatures.length === 0 || oppCreatures.length === 0) continue;
        target = pickInstantTarget(state, botIdx, oppIdx, def);
        if (!target) continue;
        score += 32;
      }
      if (ef.kind === 'allyAura') {
        if (myCreatures.length === 0) continue;
        target = pickInstantTarget(state, botIdx, oppIdx, def);
        score += 24;
      }
      if (ef.kind === 'fog') {
        continue; // Save fog for combat defense!
      }
      if (ef.kind === 'tutor') {
        score += 26;
      }
      if (ef.kind === 'wipe') {
        if (ef.oneSided) {
          if (oppCreatures.length < 2) continue;
          score += 55;
        } else {
          if (oppCreatures.length <= myCreatures.length) continue;
          score += 45;
        }
      }
      if (ef.kind === 'damage') {
        target = pickInstantTarget(state, botIdx, oppIdx, def);
        score += (opp.life <= ef.amount ? 100 : (target && target.type === 'creature' ? 28 : 16));
      }
      if (ef.kind === 'token' || ef.kind === 'multi' || (ef.modes && ef.modes.length)) {
        score += 28;
      }
      if (ef.kind === 'pump') {
        if (myCreatures.length === 0 || state.phase === 'MAIN2') continue;
        target = pickInstantTarget(state, botIdx, oppIdx, def);
        score += 18;
      }
      if (ef.kind === 'counterOrBounce') {
        if (oppCreatures.length === 0) continue;
        target = pickInstantTarget(state, botIdx, oppIdx, def);
        score += 22;
      }
      if (ef.kind === 'draw') {
        score += (p.hand.length <= 3 ? 26 : 12);
      }
      if (diff.mistakeRate > 0 && Math.random() < diff.mistakeRate) {
        score += (Math.random() - 0.5) * 35;
      }

      candidates.push({ inst: inst, def: def, score: score, target: target });
    }

    if (!candidates.length) return null;
    candidates.sort(function (a, b) { return b.score - a.score; });
    return candidates[0];
  }

  function chooseBotAttackers(state, botIdx, oppIdx, diff, personality) {
    const p = state.players[botIdx];
    const opp = state.players[oppIdx];
    const Engine = MtgGame.Engine;

    const ready = p.battlefield.filter(function (perm) {
      return Engine.canCreatureAttack(state, botIdx, perm);
    });
    if (!ready.length) return;

    const oppBlockers = opp.battlefield.filter(function (perm) {
      const d = getCardDef(perm);
      return d && d.type === 'Creature' && !perm.tapped;
    });

    const maxOppPow = oppBlockers.reduce(function (m, b) {
      return Math.max(m, Engine.getCreatureStats(state, oppIdx, b).power);
    }, 0);

    // Check total unblocked/alpha strike potential
    const totalPower = ready.reduce(function (sum, a) {
      return sum + Engine.getCreatureStats(state, botIdx, a).power;
    }, 0);
    const alphaStrike = totalPower >= opp.life && ready.length > oppBlockers.length;

    ready.forEach(function (perm) {
      const st = Engine.getCreatureStats(state, botIdx, perm);
      if (st.power <= 0) return;

      const hasFly = Engine.hasKeyword(state, botIdx, perm, 'Flying');
      const hasVig = Engine.hasKeyword(state, botIdx, perm, 'Vigilance');
      const hasMen = Engine.hasKeyword(state, botIdx, perm, 'Menace');
      const hasDT = Engine.hasKeyword(state, botIdx, perm, 'Deathtouch');
      const hasInd = Engine.hasKeyword(state, botIdx, perm, 'Indestructible');

      const validOppBlockers = oppBlockers.filter(function (b) {
        return Engine.canCreatureBlock(state, oppIdx, b, botIdx, perm);
      });

      const unblockable = validOppBlockers.length === 0 || (hasMen && validOppBlockers.length < 2);
      const safeAttack = unblockable || hasInd || hasVig || hasDT || st.toughness > maxOppPow || alphaStrike;
      const aggroAttack = (personality === 'aggro' || personality === 'boss') && st.power >= maxOppPow;

      if (safeAttack || aggroAttack || (diff.mistakeRate > 0 && Math.random() < 0.35)) {
        Engine.toggleAttacker(state, perm.uid);
      }
    });
  }

  function assignBotBlockers(state, botIdx, oppIdx, diff) {
    const p = state.players[botIdx];
    const opp = state.players[oppIdx];
    const Engine = MtgGame.Engine;

    const availBlockers = p.battlefield.filter(function (perm) {
      const d = getCardDef(perm);
      return d && d.type === 'Creature' && !perm.tapped;
    });
    if (!availBlockers.length) return;

    const attackers = state.combat.attackers.map(function (uid) {
      return opp.battlefield.find(function (x) { return x.uid === uid; });
    }).filter(Boolean);

    // Sort attackers by highest threat (power + commander priority)
    attackers.sort(function (a, b) {
      const sa = Engine.getCreatureStats(state, oppIdx, a);
      const sb = Engine.getCreatureStats(state, oppIdx, b);
      return (sb.power + (b.isCommander ? 4 : 0)) - (sa.power + (a.isCommander ? 4 : 0));
    });

    const used = {};
    const incomingTotal = attackers.reduce(function (s, a) { return s + Engine.getCreatureStats(state, oppIdx, a).power; }, 0);
    const inDanger = incomingTotal >= p.life || (state.mode === 'commander' && p.commanderDamageTaken >= 14);

    attackers.forEach(function (atk) {
      const aSt = Engine.getCreatureStats(state, oppIdx, atk);
      const needTwo = Engine.hasKeyword(state, oppIdx, atk, 'Menace');
      const eligible = availBlockers.filter(function (b) {
        return !used[b.uid] && Engine.canCreatureBlock(state, botIdx, b, oppIdx, atk);
      });
      if (eligible.length === 0) return;
      if (needTwo && eligible.length < 2) return;

      // Pick best blocker: survive & kill > trade up > chump if inDanger
      eligible.sort(function (b1, b2) {
        const s1 = Engine.getCreatureStats(state, botIdx, b1);
        const s2 = Engine.getCreatureStats(state, botIdx, b2);
        const k1 = (s1.power >= aSt.toughness || Engine.hasKeyword(state, botIdx, b1, 'Deathtouch')) ? 1 : 0;
        const k2 = (s2.power >= aSt.toughness || Engine.hasKeyword(state, botIdx, b2, 'Deathtouch')) ? 1 : 0;
        const sv1 = s1.toughness > aSt.power ? 2 : 0;
        const sv2 = s2.toughness > aSt.power ? 2 : 0;
        return (sv2 + k2 * 2 - s2.power * 0.1) - (sv1 + k1 * 2 - s1.power * 0.1);
      });

      const pick = eligible[0];
      const pSt = Engine.getCreatureStats(state, botIdx, pick);
      const kills = pSt.power >= aSt.toughness || Engine.hasKeyword(state, botIdx, pick, 'Deathtouch');
      const survives = pSt.toughness > aSt.power || Engine.hasKeyword(state, botIdx, pick, 'Indestructible');

      if (survives || kills || inDanger || (aSt.power >= 4 && Math.random() < diff.smartBlock)) {
        Engine.assignBlocker(state, pick.uid, atk.uid);
        used[pick.uid] = true;
        if (needTwo && eligible[1]) {
          Engine.assignBlocker(state, eligible[1].uid, atk.uid);
          used[eligible[1].uid] = true;
        }
      }
    });
  }

  MtgGame.AI = {
    executeBotStep: executeBotStep
  };
})(window);
