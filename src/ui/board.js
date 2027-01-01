(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function esc(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getCardDef(obj) { return MtgGame.CardEffects.getCardDef(obj); }
  const ic = function (n, c) { return MtgGame.icon(n, c); };
  function kwPt(k) { return (MtgGame.KEYWORDS_PT && MtgGame.KEYWORDS_PT[k]) || k; }

  /* ---------------- Carta na mesa ---------------- */
  function renderCardHTML(cardDef, opts) {
    opts = opts || {};
    const cls = ['mtg-card'];
    ['tapped', 'playable', 'selected', 'attacking', 'blocking', 'targetable'].forEach(function (k) { if (opts[k]) cls.push(k); });
    if (opts.sick) cls.push('sick');
    if (opts.commander) cls.push('is-commander');
    if (opts.animEnter) cls.push('anim-enter');
    if (opts.animDraw) cls.push('anim-hand-draw');
    if (opts.animLunge) cls.push(opts.animLunge);

    const accent = MtgGame.Art.getPrimaryColorHex(cardDef);
    const imgSrc = MtgGame.HoverZoom.getCardImageSrc(cardDef);

    let ptHtml = '';
    let zoomPt = '';
    if (cardDef.type === 'Creature') {
      const pow = opts.power !== undefined ? opts.power : cardDef.power;
      const tou = opts.toughness !== undefined ? opts.toughness : cardDef.toughness;
      const dmg = opts.damageMarked || 0;
      const modified = (pow !== cardDef.power || tou !== cardDef.toughness);
      zoomPt = pow + '/' + tou + (dmg > 0 ? ' (-' + dmg + ' de dano)' : '');
      ptHtml = '<div class="pt-badge' + (modified ? ' buffed' : '') + (dmg > 0 ? ' damaged' : '') + '">' + pow + '/' + Math.max(0, tou - dmg) + '</div>';
    } else if (cardDef.type === 'Planeswalker') {
      const loy = opts.loyalty !== undefined ? opts.loyalty : (cardDef.loyalty || 4);
      zoomPt = 'Lealdade ' + loy;
      ptHtml = '<div class="pt-badge loyalty-badge">' + ic('falling-star') + loy + '</div>';
    }

    let tags = '';
    if (opts.attacking) tags += '<span class="card-tag atk">' + ic('crossed-swords') + 'ATACANDO</span>';
    else if (opts.blocking) tags += '<span class="card-tag blk">' + ic('round-shield') + 'BLOQUEIA</span>';
    else if (opts.sick && !opts.tapped) tags += '<span class="card-tag sick">' + ic('hourglass') + 'ENJOO</span>';
    const extra = (opts.keywords || []).filter(function (k) { return (cardDef.keywords || []).indexOf(k) === -1; });
    extra.slice(0, 2).forEach(function (k) { tags += '<span class="card-tag kw">' + esc(kwPt(k)) + '</span>'; });
    tags = tags ? '<div class="card-tags">' + tags + '</div>' : '';

    const crown = opts.commander ? '<div class="cmd-crown" title="Comandante">' + ic('crown') + '</div>' : '';
    const equip = opts.equipNames ? '<div class="equip-badge" title="' + esc(opts.equipNames) + '">' + ic('sword-brandish') + esc(opts.equipNames) + '</div>' : '';

    const isReal = !cardDef.isToken && MtgGame.CARDS_BY_ID[cardDef.id];
    const zoomAttrs = isReal
      ? ' data-zoom-card="' + cardDef.id + '"' +
        (zoomPt ? ' data-zoom-pt="' + esc(zoomPt) + '"' : '') +
        (opts.statusText ? ' data-zoom-status="' + esc(opts.statusText) + '"' : '') +
        (opts.equipNames ? ' data-zoom-equip="' + esc(opts.equipNames) + '"' : '')
      : '';

    const isTokenCard = !imgSrc && (cardDef.collab === 'Ficha' || cardDef.collab === 'Token' || cardDef.tokenKind);
    const tokenColor = cardDef.tokenColor || accent;
    const tokenIconName = cardDef.tokenIcon || (cardDef.type === 'Creature' ? 'crossed-swords' : 'star-formation');
    const tokenKwStr = (cardDef.keywordsPt || []).slice(0, 2).join(' · ');
    const tokenFallback = isTokenCard
      ? ('<div class="mtg-card-fallback token-card-face" style="--tok-col:' + tokenColor + ';">' +
          '<div class="tok-kicker">FICHA</div>' +
          '<div class="tok-icon">' + ic(tokenIconName) + '</div>' +
          '<div class="tok-name">' + esc(cardDef.name) + '</div>' +
          (tokenKwStr ? '<div class="tok-sub">' + esc(tokenKwStr) + '</div>' : (cardDef.effect && cardDef.effect.activated && cardDef.effect.activated[0] ? '<div class="tok-sub">' + esc(cardDef.effect.activated[0].label) + '</div>' : '')) +
        '</div>')
      : ('<div class="mtg-card-fallback">' +
          '<div class="fb-top"><span>' + esc(cardDef.name) + '</span><span>' + MtgGame.Art.renderManaPips(cardDef.manaCost) + '</span></div>' +
          '<div class="fb-art">' + MtgGame.Art.renderCardFallbackSVG(cardDef) + '</div>' +
          '<div class="fb-type">' + esc(cardDef.typeLinePt || cardDef.typeLine || cardDef.type) + '</div>' +
        '</div>');

    return (
      '<div class="' + cls.join(' ') + (imgSrc ? ' has-real-img' : '') + (isTokenCard ? ' is-token-card' : '') + '" style="--card-accent:' + tokenColor + ';" ' + (opts.attrs || '') + zoomAttrs + '>' +
        (imgSrc ? '<img class="mtg-card-img" draggable="false" src="' + imgSrc + '" alt="' + esc(cardDef.name) + '" loading="lazy" onerror="this.style.display=\'none\';this.parentNode.classList.remove(\'has-real-img\');"/>' : '') +
        tokenFallback +
        crown + tags + equip +
        (opts.damageMarked > 0 && cardDef.type === 'Creature' ? '<div class="dmg-chip">-' + opts.damageMarked + '</div>' : '') +
        ptHtml +
      '</div>'
    );
  }

  /* ---------------- Controlador ---------------- */
  function createBoardController(app) {
    let state = null;
    let matchCfg = null;
    let botTimer = null;
    let pendingCast = null;
    let pendingEquipUid = null;
    let pendingBlockerUid = null;
    let openPwUid = null;
    let showLog = false;
    let fastMode = false;
    let mobileZoomMode = false;
    let rivalQuote = '';
    let rewardGranted = null;
    let recentEnteredUids = {};
    let recentLandUids = {};
    let recentLungeUids = {};
    let recentDrawnUids = {};
    let combatAnimating = false;
    let suppressClickAfterDrag = false;
    let activeDrag = null;
    let lastActionDelay = 750;

    function isMobileUI() {
      return window.innerWidth <= 768 || window.innerHeight <= 540 ||
        (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches);
    }

    function clearTimer() { if (botTimer) { clearTimeout(botTimer); botTimer = null; } }

    function startMatch(cfg) {
      clearTimer();
      matchCfg = cfg;
      pendingCast = null; pendingEquipUid = null; pendingBlockerUid = null; openPwUid = null;
      showLog = false; rewardGranted = null;
      recentEnteredUids = {}; recentLandUids = {}; recentLungeUids = {}; recentDrawnUids = {};
      combatAnimating = false;

      const rival = cfg.rival || {
        name: cfg.botName || 'Planeswalker Rival',
        title: MtgGame.DIFFICULTIES[cfg.difficulty].name,
        accent: MtgGame.DIFFICULTIES[cfg.difficulty].color,
        bossCardId: cfg.botDeck.commanderId || cfg.botDeck.heroCardId || 'garruk-apex-predator',
        quotes: { intro: 'Que os planos testemunhem nosso duelo!', play: 'Mana canalizada!', attack: 'Avançar para o combate!', win: 'A vitória é minha.', lose: 'Seu grimório provou ser superior!' }
      };
      matchCfg.rival = rival;
      rivalQuote = rival.quotes.intro;
      matchCfg.themeMe = MtgGame.themeIdForDeck(cfg.playerDeck);
      matchCfg.themeOpp = MtgGame.themeIdForDeck(cfg.botDeck);

      state = MtgGame.Engine.createGame({
        mode: cfg.mode || 'standard',
        interactiveHuman: true,
        playerName: app.getProfile().gamertag || 'Você',
        botName: rival.name,
        playerDeck: cfg.playerDeck,
        botDeck: cfg.botDeck,
        forceFirstPlayer: cfg.forceFirstPlayer
      });
      if (state.phase === 'MULLIGAN' && state.mulliganActor === 1) {
        MtgGame.AI.executeBotStep(state, 1, cfg.difficulty, cfg.personality || 'balanced');
      }
      render();
      scheduleBotIfNeeded(700);
    }

    function stop() {
      clearTimer();
      state = null; pendingCast = null; pendingEquipUid = null; pendingBlockerUid = null; openPwUid = null;
    }

    function processEventsAndSFX() {
      recentEnteredUids = {};
      recentLandUids = {};
      recentLungeUids = {};
      recentDrawnUids = {};
      lastActionDelay = fastMode ? 480 : 880;
      if (!state || !state.events.length) return [];
      const evs = state.events.splice(0, state.events.length);
      const postRenderFX = [];
      const speedMult = fastMode ? 0.55 : 1;

      evs.forEach(function (ev) {
        const isOpp = ev.owner === 1 || ev.activePlayer === 1;

        if (ev.type === 'turnStart') {
          MtgGame.SFX.turnStart();
          const who = ev.activePlayer === 0 ? 'SEU TURNO' : ('TURNO DE ' + state.players[1].name.toUpperCase());
          MtgGame.FX.showSplashBanner(who, 'Turno ' + ev.turn, 'turn', Math.round(780 * speedMult));
          lastActionDelay = Math.max(lastActionDelay, Math.round(1050 * speedMult));
        } else if (ev.type === 'landPlayed') {
          recentLandUids[ev.uid] = true;
          MtgGame.SFX.landPlay();
          if (ev.owner === 1 && ev.cardId) {
            MtgGame.FX.showCardReveal(ev.cardId, state.players[1].name + ' baixou terreno', null, {
              isOpponent: true, icon: 'star-formation', durationMs: Math.round(1150 * speedMult)
            });
            lastActionDelay = Math.max(lastActionDelay, Math.round(1320 * speedMult));
          }
        } else if (ev.type === 'commanderCast') {
          MtgGame.SFX.commander();
          if (ev.cardId) {
            MtgGame.FX.showCardReveal(
              ev.cardId,
              (ev.owner === 1 ? 'COMANDANTE INIMIGO!' : 'SEU COMANDANTE!') + (ev.casts > 1 ? ' (#' + ev.casts + ')' : ''),
              null,
              { isOpponent: ev.owner === 1, icon: 'crown', color: '#f59e0b', durationMs: Math.round(1450 * speedMult) }
            );
          } else {
            MtgGame.FX.showSplashBanner('COMANDANTE', ev.name, 'commander', Math.round(1100 * speedMult));
          }
          lastActionDelay = Math.max(lastActionDelay, Math.round(1600 * speedMult));
        } else if (ev.type === 'permanentEntered') {
          recentEnteredUids[ev.uid] = true;
          const enteredCard = ev.cardId ? MtgGame.CARDS_BY_ID[ev.cardId] : null;
          const isCreatureEnter = enteredCard && enteredCard.typeLine && enteredCard.typeLine.indexOf('Creature') !== -1;
          if (isCreatureEnter) {
            MtgGame.SFX.creaturePlay();
          } else {
            MtgGame.SFX.cardPlay();
          }
          if (ev.owner === 1) {
            if (matchCfg.rival.quotes.play) rivalQuote = matchCfg.rival.quotes.play;
            const kindLabel = ev.type === 'Planeswalker' ? 'Planeswalker Inimigo!' : (ev.type === 'Equipment' ? 'Equipamento Inimigo' : (ev.type === 'Creature' ? 'Oponente invocou criatura' : 'Oponente conjurou'));
            if (ev.cardId) {
              MtgGame.FX.showCardReveal(ev.cardId, kindLabel, null, {
                isOpponent: true, icon: 'magic-portal', durationMs: Math.round(1350 * speedMult)
              });
            }
            lastActionDelay = Math.max(lastActionDelay, Math.round(1500 * speedMult));
          }
        } else if (ev.type === 'equipped') {
          MtgGame.SFX.equip();
          if (ev.owner === 1 && ev.cardId) {
            MtgGame.FX.showCardReveal(ev.cardId, 'Oponente equipou em ' + ev.creatureName, null, {
              isOpponent: true, icon: 'sword-brandish', color: '#38bdf8', durationMs: Math.round(1250 * speedMult)
            });
            lastActionDelay = Math.max(lastActionDelay, Math.round(1400 * speedMult));
          }
          postRenderFX.push(function () {
            MtgGame.FX.drawBeam('[data-perm-uid="' + ev.equipUid + '"]', '[data-perm-uid="' + ev.creatureUid + '"]', 'equip');
          });
        } else if (ev.type === 'planeswalkerAbility') {
          MtgGame.SFX.commander();
          if (ev.cardId) {
            MtgGame.FX.showCardReveal(ev.cardId, 'PLANESWALKER [' + (ev.delta > 0 ? '+' : '') + ev.delta + ']', ev.label, {
              isOpponent: ev.owner === 1, icon: 'falling-star', color: '#eab308', durationMs: Math.round(1400 * speedMult)
            });
          } else {
            MtgGame.FX.showSplashBanner('PLANESWALKER', ev.name + ' [' + (ev.delta > 0 ? '+' : '') + ev.delta + ']', 'planeswalker', Math.round(1000 * speedMult));
          }
          lastActionDelay = Math.max(lastActionDelay, Math.round(1550 * speedMult));
        } else if (ev.type === 'spellResolved') {
          MtgGame.SFX.spell();
          if (ev.owner === 1 && ev.cardId) {
            MtgGame.FX.showCardReveal(ev.cardId, state.players[1].name + ' lançou magia!', null, {
              isOpponent: true, icon: 'lightning-helix', color: '#a855f7', durationMs: Math.round(1400 * speedMult)
            });
            postRenderFX.push(function () {
              MtgGame.FX.drawBeam('#portrait-p1', '#portrait-p0', 'spell');
            });
            lastActionDelay = Math.max(lastActionDelay, Math.round(1550 * speedMult));
          } else if (ev.kind === 'wipe' || ev.kind === 'destroy' || ev.kind === 'exile' || ev.kind === 'damage') {
            MtgGame.FX.showSplashBanner('MAGIA!', ev.name, 'spell', Math.round(800 * speedMult));
          }
        } else if (ev.type === 'attackersDeclared') {
          MtgGame.SFX.attack();
          (ev.attackers || []).forEach(function (u) { recentLungeUids[u] = ev.activePlayer === 1 ? 'anim-lunge-opp' : 'anim-lunge-me'; });
          MtgGame.FX.showSplashBanner(
            ev.activePlayer === 1 ? 'ATAQUE INIMIGO!' : 'SEU ATAQUE!',
            ev.attackers.length + ' criatura(s) em combate',
            'attack',
            Math.round(920 * speedMult)
          );
          if (ev.activePlayer === 1 && matchCfg.rival.quotes.attack) rivalQuote = matchCfg.rival.quotes.attack;
          lastActionDelay = Math.max(lastActionDelay, Math.round(1250 * speedMult));
        } else if (ev.type === 'blockerAssigned') {
          MtgGame.SFX.block();
          postRenderFX.push(function () {
            MtgGame.FX.drawBeam('[data-perm-uid="' + ev.blockerUid + '"]', '[data-perm-uid="' + ev.attackerUid + '"]', 'block');
            MtgGame.FX.showFloatingText('[data-perm-uid="' + ev.attackerUid + '"]', 'BLOQUEADO!', 'block');
          });
        } else if (ev.type === 'combatHitPlayer') {
          MtgGame.SFX.damage();
          postRenderFX.push(function () {
            MtgGame.FX.shakeBoard();
            MtgGame.FX.drawBeam('[data-perm-uid="' + ev.attackerUid + '"]', '#portrait-p' + ev.targetIdx, 'attack');
          });
          lastActionDelay = Math.max(lastActionDelay, Math.round(1050 * speedMult));
        } else if (ev.type === 'playerDamage') {
          MtgGame.SFX.damage();
          postRenderFX.push(function () {
            MtgGame.FX.shakeBoard();
            MtgGame.FX.showFloatingText('#portrait-p' + ev.playerIdx, '-' + ev.amount + ' PV', 'damage');
          });
        } else if (ev.type === 'playerHeal') {
          MtgGame.SFX.heal();
          postRenderFX.push(function () {
            MtgGame.FX.showFloatingText('#portrait-p' + ev.playerIdx, '+' + ev.amount + ' PV', 'heal');
          });
        } else if (ev.type === 'creatureDamage') {
          MtgGame.SFX.creatureHit();
          postRenderFX.push(function () {
            MtgGame.FX.showFloatingText('[data-perm-uid="' + ev.uid + '"]', '-' + ev.amount, 'damage');
          });
        } else if (ev.type === 'permanentDestroyed' || ev.type === 'permanentExiled') {
          MtgGame.SFX.destroy();
          postRenderFX.push(function () {
            MtgGame.FX.showFloatingText('#portrait-p' + ev.owner, ev.type === 'permanentExiled' ? 'EXILADO!' : 'DESTRUÍDO!', 'destroy');
          });
        } else if (ev.type === 'counterAdded') {
          MtgGame.SFX.counter(ev.pAdd >= 0);
          postRenderFX.push(function () {
            MtgGame.FX.showFloatingText('[data-perm-uid="' + ev.uid + '"]', ev.label, ev.pAdd >= 0 ? 'heal' : 'damage');
          });
        } else if (ev.type === 'draw' && ev.count > 0) {
          MtgGame.SFX.cardDraw();
          (ev.uids || []).forEach(function (u) { recentDrawnUids[u] = true; });
          postRenderFX.push(function () {
            MtgGame.FX.animateCardDraw(ev.owner, ev.cardIds || []);
            MtgGame.FX.showFloatingText('#portrait-p' + ev.owner, '+' + ev.count + ' CARTA', 'draw');
          });
        } else if (ev.type === 'tokenCreated') {
          recentEnteredUids[ev.uid] = true;
          MtgGame.SFX.token();
          postRenderFX.push(function () {
            MtgGame.FX.showFloatingText('#portrait-p' + ev.owner, '+FICHA: ' + ev.name, 'draw');
          });
        } else if (ev.type === 'abilityActivated') {
          MtgGame.SFX.spell();
          if (ev.owner === 1 && ev.cardId && MtgGame.CARDS_BY_ID[ev.cardId]) {
            MtgGame.FX.showCardReveal(ev.cardId, 'HABILIDADE ATIVADA', ev.label, {
              isOpponent: true, icon: 'lightning-helix', color: '#38bdf8', durationMs: Math.round(1250 * speedMult)
            });
            lastActionDelay = Math.max(lastActionDelay, Math.round(1350 * speedMult));
          } else {
            postRenderFX.push(function () {
              MtgGame.FX.showFloatingText('[data-perm-uid="' + ev.uid + '"]', ev.name, 'draw');
            });
          }
        } else if (ev.type === 'gameOver') {
          handleMatchEnd();
        }
      });

      return postRenderFX;
    }

    function runPostRenderFX(list) {
      if (!list || !list.length) return;
      requestAnimationFrame(function () {
        list.forEach(function (fn) { try { fn(); } catch (e) {} });
      });
    }

    function handleMatchEnd() {
      if (rewardGranted !== null) return;
      const profile = app.getProfile();
      if (state.winner === 0) {
        MtgGame.SFX.winMatch();
        rivalQuote = matchCfg.rival.quotes.lose || 'Você venceu!';
        profile.wins += 1;
        if (state.mode === 'commander') profile.commanderWins = (profile.commanderWins || 0) + 1;
        profile.gold = (profile.gold || 0) + 250;
        let msg = '+250 de Ouro Planar';
        if (matchCfg.chapterId) {
          const ch = MtgGame.CHAPTERS_BY_ID[matchCfg.chapterId];
          if (ch && profile.beatenChapters.indexOf(ch.id) === -1) {
            profile.beatenChapters.push(ch.id);
            profile.gold += 500;
            msg = ch.rewardText;
          }
          if (ch && ch.rewardDeckId && profile.unlockedDecks.indexOf(ch.rewardDeckId) === -1) profile.unlockedDecks.push(ch.rewardDeckId);
        }
        rewardGranted = msg;
      } else {
        MtgGame.SFX.loseMatch();
        rivalQuote = matchCfg.rival.quotes.win || 'Derrota...';
        profile.losses += 1;
        rewardGranted = '';
      }
      MtgGame.Storage.save(profile);
    }

    function buildCombatStrikes() {
      if (!state || state.phase !== 'DECLARE_BLOCKERS') return [];
      const atkIdx = state.activePlayer;
      const defIdx = 1 - atkIdx;
      const atkP = state.players[atkIdx];
      const defP = state.players[defIdx];
      const strikes = [];

      (state.combat.attackers || []).forEach(function (aUid) {
        const aPerm = atkP.battlefield.find(function (x) { return x.uid === aUid; });
        if (!aPerm) return;
        const aStats = MtgGame.Engine.getCreatureStats(state, atkIdx, aPerm);
        const blockers = (state.combat.blocks[aUid] || []).filter(function (bUid) {
          return defP.battlefield.some(function (x) { return x.uid === bUid; });
        });
        if (blockers.length > 0) {
          const bUid = blockers[0];
          const bPerm = defP.battlefield.find(function (x) { return x.uid === bUid; });
          const bStats = bPerm ? MtgGame.Engine.getCreatureStats(state, defIdx, bPerm) : { power: 0 };
          strikes.push({
            fromSel: '[data-perm-uid="' + aUid + '"]',
            toSel: '[data-perm-uid="' + bUid + '"]',
            isFace: false,
            damage: aStats.power,
            counterDamage: bStats.power,
            isCommander: aPerm.isCommander
          });
        } else {
          strikes.push({
            fromSel: '[data-perm-uid="' + aUid + '"]',
            toSel: '#portrait-p' + defIdx,
            isFace: true,
            damage: aStats.power,
            counterDamage: 0,
            isCommander: aPerm.isCommander
          });
        }
      });
      return strikes;
    }

    function playCombatStrikesThenResolve() {
      if (!state || state.phase !== 'DECLARE_BLOCKERS' || combatAnimating) return;
      combatAnimating = true;
      const strikes = buildCombatStrikes();
      MtgGame.FX.animateCombatStrikes(strikes, function () {
        combatAnimating = false;
        if (!state || state.phase !== 'DECLARE_BLOCKERS') return;
        MtgGame.Engine.resolveCombatDamage(state);
        const fxList = processEventsAndSFX();
        render();
        runPostRenderFX(fxList);
        scheduleBotIfNeeded();
      });
    }

    function scheduleBotIfNeeded(delayOverride) {
      clearTimer();
      if (!state || state.winner !== null || combatAnimating) return;
      const botShouldAct =
        (state.phase === 'MULLIGAN' && state.mulliganActor === 1) ||
        (state.phase === 'DECLARE_BLOCKERS' && state.activePlayer === 0) ||
        (state.activePlayer === 1 && state.phase !== 'DECLARE_BLOCKERS' && state.phase !== 'MULLIGAN');
      if (!botShouldAct) return;
      const delay = delayOverride !== undefined ? delayOverride : lastActionDelay;
      botTimer = setTimeout(function () {
        if (!state || state.winner !== null || combatAnimating) return;
        const wasBotBlocking = (state.phase === 'DECLARE_BLOCKERS' && state.activePlayer === 0);
        const acted = MtgGame.AI.executeBotStep(state, 1, matchCfg.difficulty, matchCfg.personality || 'balanced', { deferCombatResolve: true });
        const fxList = processEventsAndSFX();
        render();
        runPostRenderFX(fxList);
        if (wasBotBlocking && state.phase === 'DECLARE_BLOCKERS' && state.winner === null) {
          // Bot just declared blockers (or cast instant): show blockers briefly, then play physical card-clash strikes!
          botTimer = setTimeout(function () { playCombatStrikesThenResolve(); }, fastMode ? 240 : 420);
          return;
        }
        if (acted && state.winner === null) scheduleBotIfNeeded();
      }, delay);
    }

    function needsTarget(cardDef) {
      const ef = cardDef.effect || {};
      if (ef.modes && ef.modes.length) return false;
      const k = ef.kind;
      return k === 'damage' || k === 'destroy' || k === 'exile' || k === 'pump' || k === 'counterOrBounce' || k === 'allyAura' || k === 'curseAura' || k === 'bite';
    }

    /* ---------- Blocos de UI ---------- */
    function renderManaBox(playerIdx) {
      const p = state.players[playerIdx];
      const total = MtgGame.Engine.getTotalAvailableMana(state, playerIdx);
      let floats = '';
      ['W', 'U', 'B', 'R', 'G', 'C', 'ANY'].forEach(function (k) {
        const n = p.floatingMana[k] || 0;
        for (let i = 0; i < n; i++) floats += MtgGame.manaImg(k === 'ANY' ? 'C' : k);
      });
      return '<div class="manabox" title="Mana disponível agora"><span class="mb-lbl">' + ic('star-formation') + 'MANA</span>' + (floats ? '<span class="floats">' + floats + '</span>' : '') + '<strong>' + total + '</strong></div>';
    }

    function renderPCard(playerIdx) {
      const p = state.players[playerIdx];
      const isBot = playerIdx === 1;
      const isActive = state.activePlayer === playerIdx;
      const artId = isBot ? matchCfg.rival.bossCardId : (matchCfg.playerDeck.commanderId || matchCfg.playerDeck.heroCardId || 'cloud-ex-soldier');
      const canTargetFace = pendingCast && pendingCast.cardDef.effect && pendingCast.cardDef.effect.kind === 'damage' && isBot;
      const theme = isBot ? matchCfg.themeOpp : matchCfg.themeMe;
      return (
        '<div class="pcard' + (isActive ? ' active-turn' : '') + (canTargetFace ? ' targetable-face' : '') + '" data-theme="' + theme + '" id="portrait-p' + playerIdx + '"' + (canTargetFace ? ' data-target-player="' + playerIdx + '"' : '') + '>' +
          '<div class="pcard-top">' +
            '<div class="portrait">' + MtgGame.Art.renderPortraitHtml(artId) + '</div>' +
            '<div class="life' + (p.life <= 8 ? ' low' : '') + '" title="Pontos de vida">' + ic('heart-plus') + '<span>' + p.life + '</span></div>' +
          '</div>' +
          '<div class="pname" title="' + esc(p.name) + '">' + esc(p.name) + '</div>' +
          '<div class="counters">' +
            '<div class="cnt-pill" title="Cartas no Grimório">' + ic('spell-book') + '<span>' + p.library.length + '</span></div>' +
            '<div class="cnt-pill" title="Cartas na Mão">' + ic('card-play') + '<span>' + p.hand.length + '</span></div>' +
            '<div class="cnt-pill" title="Cemitério">' + ic('tombstone') + '<span>' + p.graveyard.length + '</span></div>' +
          '</div>' +
          (state.mode === 'commander'
            ? '<div class="cmd-dmg' + (p.commanderDamageTaken >= 14 ? ' danger' : '') + '" title="21 de dano de Comandante = Derrota">' + ic('crown') + '<span>DANO CMD ' + p.commanderDamageTaken + '/21</span></div>'
            : '') +
          renderManaBox(playerIdx) +
        '</div>'
      );
    }

    function renderZones(playerIdx) {
      const p = state.players[playerIdx];
      const isPlayer = playerIdx === 0;
      const topGrave = p.graveyard.length ? MtgGame.CARDS_BY_ID[p.graveyard[p.graveyard.length - 1].cardId] : null;
      let html = '<div class="zones" data-theme="' + (isPlayer ? matchCfg.themeMe : matchCfg.themeOpp) + '">';
      html += '<div class="zone-row">' +
        '<div class="pile-slot">' +
          '<div class="pile back" id="pile-lib-' + playerIdx + '" title="Grimório">' + ic('spell-book') + '<span class="pile-n">' + p.library.length + '</span></div>' +
          '<div class="pile-lbl">GRIMÓRIO</div>' +
        '</div>' +
        '<div class="pile-slot">' +
          '<div class="pile grave" title="Cemitério">' +
            (topGrave && topGrave.img ? '<img src="' + topGrave.img + '" alt="" data-zoom-card="' + topGrave.id + '"/>' : ic('tombstone')) +
            '<span class="pile-n">' + p.graveyard.length + '</span>' +
          '</div>' +
          '<div class="pile-lbl">CEMITÉRIO</div>' +
        '</div>' +
      '</div>';

      if (state.mode === 'commander') {
        const cmdInst = p.commandZone[0] || null;
        const tax = p.commanderCasts * 2;
        if (!cmdInst) {
          html += '<div class="cmd-zone"><div class="cmd-zone-label">' + ic('crown') + 'ZONA DE COMANDO</div><div class="cmd-zone-empty">Em campo' + (p.commanderCasts > 0 ? ' (' + p.commanderCasts + '×)' : '') + '</div></div>';
        } else {
          const def = MtgGame.CARDS_BY_ID[cmdInst.cardId];
          const playable = isPlayer && MtgGame.Engine.canCastCardNow(state, 0, def, true);
          html += '<div class="cmd-zone' + (playable ? ' can-cast' : '') + '"><div class="cmd-zone-label">' + ic('crown') + 'COMANDANTE' + (tax > 0 ? ' · +' + tax : '') + '</div>' +
            renderCardHTML(def, { commander: true, playable: playable, attrs: isPlayer ? 'data-cast-commander="' + cmdInst.uid + '"' : '' }) + '</div>';
        }
      }
      return html + '</div>';
    }

    function landSymbols(def) {
      const pr = (def.effect && def.effect.produces) || ['ANY'];
      if (pr.indexOf('ANY') !== -1) return { any: true, html: ic('star-formation') };
      return { any: false, duo: pr.length > 1, html: pr.map(function (c) { return MtgGame.manaImg(c); }).join('') };
    }

    function renderLandsRow(ownerIdx) {
      const p = state.players[ownerIdx];
      const isPlayer = ownerIdx === 0;
      if (!p.lands.length) return '<div class="lands-empty">' + (isPlayer ? 'Terrenos: 0 — clique em um terreno da mão para baixar' : 'Terrenos do oponente: 0') + '</div>';
      return p.lands.map(function (l) {
        const def = MtgGame.CARDS_BY_ID[l.cardId];
        if (!def) return '';
        const s = landSymbols(def);
        const pop = recentLandUids[l.uid] ? ' anim-land-pop' : '';
        return '<div class="land-orb' + (s.any ? ' any' : '') + (s.duo ? ' duo' : '') + (l.tapped ? ' tapped' : ' ready') + (isPlayer ? ' mine' : '') + pop + '" data-zoom-card="' + def.id + '" ' + (isPlayer ? 'data-tap-land="' + l.uid + '"' : '') + ' title="' + esc(def.name) + '">' + s.html + '</div>';
      }).join('');
    }

    function renderBattlefieldRow(ownerIdx) {
      const p = state.players[ownerIdx];
      const isPlayer = ownerIdx === 0;
      const Engine = MtgGame.Engine;
      if (p.battlefield.length === 0) return '<div class="bf-empty-hint">' + (isPlayer ? 'Seu Campo de Batalha' : 'Campo de ' + esc(p.name)) + '</div>';

      return p.battlefield.map(function (perm) {
        const def = getCardDef(perm);
        if (!def) return '';
        const stats = def.type === 'Creature' ? Engine.getCreatureStats(state, ownerIdx, perm) : null;
        const kws = def.type === 'Creature' ? Engine.getCreatureKeywords(state, ownerIdx, perm) : [];
        const isAttacking = state.combat.attackers.indexOf(perm.uid) !== -1;
        let isBlocking = false;
        Object.keys(state.combat.blocks).forEach(function (au) { if (state.combat.blocks[au].indexOf(perm.uid) !== -1) isBlocking = true; });
        const equipList = (perm.equipmentUids || []).map(function (eu) {
          const eq = p.battlefield.find(function (x) { return x.uid === eu; });
          const ed = getCardDef(eq);
          return ed ? ed.name : '';
        }).filter(Boolean);
        if (Engine.getAttachedAuras) {
          Engine.getAttachedAuras(state, ownerIdx, perm.uid).forEach(function (a) {
            if (a.def && a.def.name) equipList.push(a.def.name);
          });
        }
        const equipNames = equipList.join(', ');

        let playable = false, targetable = false;
        const selected = (pendingEquipUid === perm.uid || pendingBlockerUid === perm.uid || openPwUid === perm.uid);

        if (pendingCast) {
          const k = pendingCast.cardDef.effect && pendingCast.cardDef.effect.kind;
          if (def.type === 'Creature') {
            if ((k === 'pump' || k === 'allyAura') && isPlayer) targetable = true;
            if ((k === 'damage' || k === 'destroy' || k === 'exile' || k === 'counterOrBounce' || k === 'curseAura' || k === 'bite') && !isPlayer && !Engine.hasKeyword(state, ownerIdx, perm, 'Hexproof')) targetable = true;
          }
        } else if (pendingEquipUid) {
          if (isPlayer && def.type === 'Creature') targetable = true;
        } else if (isPlayer && state.activePlayer === 0 && (state.phase === 'MAIN1' || state.phase === 'MAIN2')) {
          if (def.type === 'Equipment') {
            const c = Engine.getEffectiveEquipCost ? Engine.getEffectiveEquipCost(state, 0, def) : (def.effect && def.effect.equipCost !== undefined ? def.effect.equipCost : 2);
            if (Engine.canAffordCost(state, 0, { generic: c })) playable = true;
          }
          if (def.type === 'Planeswalker' && !perm.pwUsedThisTurn) playable = true;
          if (Engine.hasAnyReadyAbility(state, 0, perm)) playable = true;
        } else if (isPlayer && state.activePlayer === 0 && state.phase === 'DECLARE_ATTACKERS') {
          if (Engine.canCreatureAttack(state, 0, perm)) playable = true;
        } else if (state.activePlayer === 1 && state.phase === 'DECLARE_BLOCKERS') {
          if (isPlayer && def.type === 'Creature' && !perm.tapped) playable = true;
          if (!isPlayer && isAttacking && pendingBlockerUid) {
            const blk = state.players[0].battlefield.find(function (x) { return x.uid === pendingBlockerUid; });
            if (blk && Engine.canCreatureBlock(state, 0, blk, 1, perm)) targetable = true;
          }
        }

        return '<div class="bf-card-slot">' +
          renderCardHTML(def, {
            tapped: perm.tapped, sick: perm.summoningSick, commander: perm.isCommander,
            power: stats ? stats.power : undefined, toughness: stats ? stats.toughness : undefined,
            damageMarked: perm.damageMarked, loyalty: perm.loyalty, keywords: kws, equipNames: equipNames,
            attacking: isAttacking, blocking: isBlocking, playable: playable, targetable: targetable, selected: selected,
            animEnter: !!recentEnteredUids[perm.uid],
            animLunge: recentLungeUids[perm.uid] || '',
            statusText: perm.tapped ? 'Virado' : (perm.summoningSick ? 'Enjoo de invocação' : 'Pronto'),
            attrs: 'data-perm-uid="' + perm.uid + '" data-perm-owner="' + ownerIdx + '"'
          }) + '</div>';
      }).join('');
    }

    function renderPlayerHand() {
      const p = state.players[0];
      const Engine = MtgGame.Engine;
      if (!p.hand.length) return '<div class="hand-empty">Sua mão está vazia</div>';
      return p.hand.map(function (inst) {
        const def = MtgGame.CARDS_BY_ID[inst.cardId];
        if (!def) return '';
        const playable = def.type === 'Land'
          ? (state.activePlayer === 0 && (state.phase === 'MAIN1' || state.phase === 'MAIN2') && p.landDropsUsed < (p.maxLandDropsThisTurn || 1))
          : Engine.canCastCardNow(state, 0, def, false);
        const selected = pendingCast && pendingCast.uid === inst.uid;
        return '<div class="hand-card-wrap">' + renderCardHTML(def, { playable: playable, selected: selected, animDraw: !!recentDrawnUids[inst.uid], attrs: 'data-hand-uid="' + inst.uid + '"' }) + '</div>';
      }).join('');
    }

    function getPhaseInfo() {
      const B = function (id, icon, text, cls) { return { id: id, html: ic(icon) + text, cls: cls }; };
      if (state.phase === 'MULLIGAN') return { label: 'MÃO INICIAL', prompt: 'Avalie suas 7 cartas iniciais.', btn: null };
      if (state.phase === 'GAME_OVER') return { label: 'FIM DE DUELO', prompt: state.winReason, btn: null };
      if (pendingCast) return { label: 'ESCOLHA O ALVO', prompt: 'Clique no alvo de ' + pendingCast.cardDef.name + '.', btn: B('cancel-action', 'padlock', 'CANCELAR', 'btn-danger') };
      if (pendingEquipUid) return { label: 'EQUIPAR', prompt: 'Clique em uma criatura aliada.', btn: B('cancel-action', 'padlock', 'CANCELAR', 'btn-danger') };
      if (state.activePlayer === 1) {
        if (state.phase === 'DECLARE_BLOCKERS') {
          return {
            label: 'DEFENDA-SE', prompt: pendingBlockerUid ? 'Clique no atacante inimigo para bloquear.' : 'Clique em uma criatura sua e depois no atacante inimigo.',
            btn: B('confirm-blocks', 'round-shield', 'RESOLVER COMBATE', 'btn-primary btn-action')
          };
        }
        return { label: 'TURNO DE ' + state.players[1].name.toUpperCase(), prompt: 'Oponente executando jogada…', btn: null };
      }
      if (state.phase === 'MAIN1') {
        const can = state.players[0].battlefield.some(function (x) { return MtgGame.Engine.canCreatureAttack(state, 0, x); });
        return {
          label: 'FASE PRINCIPAL',
          prompt: isMobileUI() ? 'Toque para Zoom · Arraste para cima para Jogar.' : 'Baixe 1 terreno, conjure cartas ou avance ao combate.',
          btn: can ? B('enter-combat', 'crossed-swords', 'IR AO COMBATE', 'btn-primary btn-action') : B('end-turn', 'fast-forward-button', 'PASSAR TURNO', 'btn-gold btn-action')
        };
      }
      if (state.phase === 'DECLARE_ATTACKERS') {
        const n = state.combat.attackers.length;
        return {
          label: 'DECLARAR ATAQUE', prompt: n > 0 ? n + ' criatura(s) pronta(s) para atacar.' : 'Selecione as criaturas que vão atacar.',
          extra: B('attack-all', 'sprint', 'TODAS', 'btn-sm'),
          btn: n > 0 ? B('confirm-attackers', 'crossed-swords', 'ATACAR (' + n + ')', 'btn-danger btn-action') : B('confirm-attackers', 'fast-forward-button', 'PULAR COMBATE', 'btn-gold btn-action')
        };
      }
      if (state.phase === 'MAIN2') return { label: 'SEGUNDA FASE', prompt: 'Conjure cartas restantes ou passe o turno.', btn: B('end-turn', 'fast-forward-button', 'PASSAR TURNO', 'btn-primary btn-action') };
      return { label: state.phase, prompt: '', btn: null };
    }

    function renderMulliganOverlay() {
      if (state.phase !== 'MULLIGAN' || state.mulliganActor !== 0) return '';
      const p = state.players[0];
      return (
        '<div class="m15-modal-backdrop" data-theme="' + matchCfg.themeMe + '"><div class="m15-modal-box">' +
          '<div class="m15-modal-kicker">' + (state.mode === 'commander' ? 'DUELO COMMANDER · 40 PV' : 'DUELO PLANAR · 20 PV') + '</div>' +
          '<h2 class="m15-modal-title">SUA MÃO INICIAL</h2>' +
          '<p class="m15-modal-sub">' + (state.firstPlayer === 0 ? 'Você joga primeiro.' : esc(state.players[1].name) + ' joga primeiro.') + ' Passe o mouse para ler a tradução ou clique direito para zoom 3D.</p>' +
          '<div class="mulligan-hand-row">' + p.hand.map(function (c) { const d = MtgGame.CARDS_BY_ID[c.cardId]; return d ? renderCardHTML(d, {}) : ''; }).join('') + '</div>' +
          '<div class="m15-modal-actions">' +
            '<button class="btn btn-primary btn-lg" id="btn-keep-hand">' + ic('laurel-crown') + 'MANTER MÃO</button>' +
            (!p.mulliganUsed ? '<button class="btn btn-danger btn-lg" id="btn-take-mulligan">' + ic('cycle') + 'MULLIGAN GRÁTIS (7 NOVAS)</button>' : '') +
          '</div></div></div>'
      );
    }

    function renderGameOverOverlay() {
      if (state.winner === null) return '';
      const won = state.winner === 0;
      return (
        '<div class="m15-modal-backdrop" data-theme="' + (won ? matchCfg.themeMe : matchCfg.themeOpp) + '"><div class="m15-modal-box">' +
          '<div class="m15-modal-kicker">' + (state.mode === 'commander' ? 'COMMANDER' : 'DUELO PLANAR') + '</div>' +
          '<h2 class="m15-modal-title">' + ic(won ? 'trophy' : 'skull-crossed-bones') + (won ? 'VITÓRIA' : 'DERROTA') + '</h2>' +
          '<p class="m15-modal-sub">' + esc(state.winReason) + '</p>' +
          '<div class="rival-end-quote">“' + esc(rivalQuote) + '” — ' + esc(state.players[1].name) + '</div>' +
          (won && rewardGranted ? '<div class="reward-banner">' + ic('falling-star') + 'RECOMPENSA: ' + esc(rewardGranted) + '</div>' : '') +
          '<div class="m15-modal-actions">' +
            '<button class="btn btn-primary btn-lg" id="btn-rematch">' + ic('cycle') + 'REVANCHE</button>' +
            '<button class="btn btn-lg" id="btn-exit-match">' + ic('exit-door') + (matchCfg.chapterId ? 'VOLTAR À CAMPANHA' : 'VOLTAR AO MENU') + '</button>' +
          '</div></div></div>'
      );
    }

    function renderLandChoiceOverlay() {
      const ch = state.pendingLandChoice;
      if (!ch) return '';
      const sel = ch.selectedUids || [];
      const destExplain = ch.toHand > 0
        ? ('Escolha até ' + ch.totalCount + ' terrenos: o 1º entra direto no Campo de Batalha e o 2º vai para a sua Mão.')
        : ('Escolha até ' + ch.totalCount + ' terreno' + (ch.totalCount > 1 ? 's' : '') + ' do seu Grimório para colocar direto no Campo de Batalha.');

      return (
        '<div class="m15-modal-backdrop" data-theme="' + matchCfg.themeMe + '">' +
          '<div class="m15-modal-box land-choice-box">' +
            '<div class="m15-modal-kicker">BUSCA DE TERRENOS · ' + esc(ch.sourceName).toUpperCase() + '</div>' +
            '<h2 class="m15-modal-title">' + ic('star-formation') + 'ESCOLHA SEUS TERRENOS (' + sel.length + '/' + ch.totalCount + ')</h2>' +
            '<p class="m15-modal-sub">' + esc(destExplain) + '</p>' +
            '<div class="land-choice-grid">' +
              ch.candidates.map(function (cand) {
                const def = MtgGame.CARDS_BY_ID[cand.cardId];
                if (!def) return '';
                const orderIdx = sel.indexOf(cand.uid);
                const isSel = orderIdx !== -1;
                const destBadge = isSel
                  ? (orderIdx < ch.toBattlefield ? ('#' + (orderIdx + 1) + ' → CAMPO') : ('#' + (orderIdx + 1) + ' → MÃO'))
                  : '';
                return (
                  '<div class="land-pick-slot' + (isSel ? ' picked' : '') + '" data-pick-land-uid="' + cand.uid + '">' +
                    renderCardHTML(def, { selected: isSel }) +
                    (destBadge ? '<div class="land-pick-badge">' + destBadge + '</div>' : '') +
                  '</div>'
                );
              }).join('') +
            '</div>' +
            '<div class="m15-modal-actions">' +
              '<button class="btn btn-primary btn-lg" id="btn-confirm-lands" ' + (sel.length === 0 ? 'disabled' : '') + '>' + ic('laurel-crown') + 'CONFIRMAR (' + sel.length + '/' + ch.totalCount + ')</button>' +
              '<button class="btn btn-gold" id="btn-auto-lands">' + ic('star-formation') + 'ESCOLHA RÁPIDA</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function renderModalChoiceOverlay() {
      const ch = state.pendingModalChoice;
      if (!ch) return '';
      const sel = ch.selectedIndices || [];
      const isAny = ch.chooseCount === 'any';
      const maxC = isAny ? ch.modes.length : (ch.chooseCount || 1);
      const sub = isAny
        ? 'Escolha uma ou mais habilidades abaixo para resolver!'
        : ('Escolha ' + maxC + ' habilidade' + (maxC > 1 ? 's' : '') + ' abaixo para resolver:');

      return (
        '<div class="m15-modal-backdrop" data-theme="' + matchCfg.themeMe + '">' +
          '<div class="m15-modal-box modal-choice-box">' +
            '<div class="m15-modal-kicker">MAGIA MODAL · ' + esc(ch.sourceName).toUpperCase() + '</div>' +
            '<h2 class="m15-modal-title">' + ic('lightning-helix') + 'ESCOLHA ' + (isAny ? 'SUAS HABILIDADES' : (maxC > 1 ? maxC + ' MODOS' : '1 MODO')) + '</h2>' +
            '<p class="m15-modal-sub">' + esc(sub) + '</p>' +
            '<div class="modal-mode-list">' +
              ch.modes.map(function (m, idx) {
                const picked = sel.indexOf(idx) !== -1;
                return (
                  '<button class="modal-mode-btn' + (picked ? ' picked' : '') + '" data-pick-mode="' + idx + '">' +
                    '<span class="mode-num">' + (picked ? '✓' : (idx + 1)) + '</span>' +
                    '<span class="mode-lbl">' + esc(m.label) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
            '<div class="m15-modal-actions">' +
              '<button class="btn btn-primary btn-lg" id="btn-confirm-modes" ' + (sel.length === 0 ? 'disabled' : '') + '>' + ic('laurel-crown') + 'CONFIRMAR (' + sel.length + (isAny ? '' : '/' + maxC) + ')</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function renderAbilityOverlay() {
      if (!openPwUid || !state) return '';
      const perm = state.players[0].battlefield.find(function (x) { return x.uid === openPwUid; });
      if (!perm) return '';
      const def = getCardDef(perm);
      if (!def || !def.effect) return '';
      const Engine = MtgGame.Engine;
      let btns = '';
      if (def.type === 'Planeswalker' && !perm.pwUsedThisTurn) {
        const plus = def.effect.plus, minus = def.effect.minus;
        const canMinus = minus && (perm.loyalty + minus.delta >= 0);
        if (plus) btns += '<button class="modal-mode-btn" data-pw-act="plus" data-pw-uid="' + perm.uid + '"><span class="mode-num">+</span><span class="mode-lbl">' + esc(plus.label) + '</span></button>';
        if (minus) btns += '<button class="modal-mode-btn" ' + (canMinus ? '' : 'disabled') + ' data-pw-act="minus" data-pw-uid="' + perm.uid + '"><span class="mode-num">-</span><span class="mode-lbl">' + esc(minus.label) + '</span></button>';
      }
      if (def.type === 'Equipment') {
        const eqC = Engine.getEffectiveEquipCost ? Engine.getEffectiveEquipCost(state, 0, def) : (def.effect.equipCost !== undefined ? def.effect.equipCost : 2);
        const canEq = Engine.canAffordCost(state, 0, { generic: eqC });
        btns += '<button class="modal-mode-btn" ' + (canEq ? '' : 'disabled') + ' data-start-equip="' + perm.uid + '"><span class="mode-num">' + eqC + '</span><span class="mode-lbl">Equipar em uma criatura aliada (' + eqC + ' mana)</span></button>';
      }
      if (def.effect.activated && def.effect.activated.length) {
        def.effect.activated.forEach(function (ab, idx) {
          const ready = Engine.canActivateAbility(state, 0, perm, idx);
          btns += '<button class="modal-mode-btn" ' + (ready ? '' : 'disabled') + ' data-perm-ab="' + idx + '" data-ab-uid="' + perm.uid + '"><span class="mode-num">' + (idx + 1) + '</span><span class="mode-lbl">' + esc(ab.label) + (ready ? '' : ' (mana/estado indisponível)') + '</span></button>';
        });
      }
      if (!btns) return '';
      return (
        '<div class="m15-modal-backdrop" id="ability-overlay-backdrop" data-theme="' + matchCfg.themeMe + '">' +
          '<div class="m15-modal-box modal-choice-box">' +
            '<div class="m15-modal-kicker">HABILIDADE DE PERMANENTE · MANA DISPONÍVEL: ' + Engine.getTotalAvailableMana(state, 0) + '</div>' +
            '<h2 class="m15-modal-title">' + ic('lightning-helix') + esc(def.name) + '</h2>' +
            '<div class="modal-mode-list">' + btns + '</div>' +
            '<div class="m15-modal-actions">' +
              (!perm.isToken ? '<button class="btn btn-gold" data-zoom-perm="' + perm.uid + '">' + ic('magnifying-glass') + 'AMPLIAR CARTA (ZOOM)</button>' : '') +
              '<button class="btn" id="btn-close-ability">FECHAR</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function renderMobileStrip(playerIdx) {
      const p = state.players[playerIdx];
      const isBot = playerIdx === 1;
      const isActive = state.activePlayer === playerIdx;
      const artId = isBot ? matchCfg.rival.bossCardId : (matchCfg.playerDeck.commanderId || matchCfg.playerDeck.heroCardId || 'cloud-ex-soldier');
      const mana = MtgGame.Engine.getTotalAvailableMana(state, playerIdx);
      const canTargetFace = pendingCast && pendingCast.cardDef.effect && pendingCast.cardDef.effect.kind === 'damage' && isBot;
      const cmdInst = state.mode === 'commander' ? p.commandZone[0] : null;
      const cmdDef = cmdInst ? MtgGame.CARDS_BY_ID[cmdInst.cardId] : null;
      const cmdPlayable = !isBot && cmdDef && MtgGame.Engine.canCastCardNow(state, 0, cmdDef, true);

      return (
        '<div class="mob-hud-strip' + (isActive ? ' active-turn' : '') + (canTargetFace ? ' targetable-face' : '') + '" ' +
          (canTargetFace ? 'data-target-player="' + playerIdx + '"' : '') + '>' +
          '<div class="mob-hud-left">' +
            '<div class="mob-avatar">' + MtgGame.Art.renderPortraitHtml(artId) + '</div>' +
            '<div class="mob-id">' +
              '<div class="mob-name">' + esc(p.name) + '</div>' +
              '<div class="mob-sub">' +
                '<span>' + ic('spell-book') + p.library.length + '</span>' +
                '<span>' + ic('card-play') + p.hand.length + '</span>' +
                '<span>' + ic('tombstone') + p.graveyard.length + '</span>' +
                (state.mode === 'commander' ? '<span class="mob-cmd-d">' + ic('crown') + p.commanderDamageTaken + '/21</span>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="mob-hud-right">' +
            (cmdInst && !isBot
              ? '<button class="btn btn-sm ' + (cmdPlayable ? 'btn-primary' : 'btn-gold') + '" data-cast-commander="' + cmdInst.uid + '" data-zoom-card="' + cmdInst.cardId + '">' + ic('crown') + 'CMD</button>'
              : (cmdInst && isBot ? '<span class="mob-cmd-pill" data-zoom-card="' + cmdInst.cardId + '">' + ic('crown') + 'CMD</span>' : '')) +
            '<div class="mob-mana">' + ic('star-formation') + mana + '</div>' +
            '<div class="mob-life' + (p.life <= 8 ? ' low' : '') + '">' + ic('heart-plus') + p.life + '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function render() {
      const root = document.getElementById('app-view');
      if (!root || !state) return;
      const info = getPhaseInfo();
      const mobMode = isMobileUI();
      const logHtml = state.log.slice(-26).reverse().map(function (e) { return '<div class="log-line log-' + e.kind + '"><span>T' + e.turn + '</span>' + esc(e.text) + '</div>'; }).join('');
      const maxPerms = Math.max(state.players[0].battlefield.length, state.players[1].battlefield.length);
      const dense = maxPerms >= 10 ? ' dense-3' : (maxPerms >= 7 ? ' dense-2' : (maxPerms >= 5 ? ' dense-1' : ''));

      root.innerHTML =
        '<section class="arena' + (state.mode === 'commander' ? ' mode-commander' : '') + dense + (mobileZoomMode ? ' zoom-mode-on' : '') + (mobMode ? ' is-mobile-touch' : '') + '" data-theme="' + matchCfg.themeMe + '">' +
          '<div class="arena-bg"><div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div></div>' +

          '<aside class="side side-left">' + renderPCard(1) + renderPCard(0) + '</aside>' +

          '<main class="table">' +
            '<div class="topline">' +
              '<div class="left">' +
                '<span class="mode-pill">' + ic(state.mode === 'commander' ? 'crown' : 'crossed-swords') + (state.mode === 'commander' ? 'COMMANDER · 40 PV' : 'PADRÃO · 20 PV') + '</span>' +
                '<span class="turn-pill">T' + state.turn + '</span>' +
                '<span class="rival-quote">“' + esc(rivalQuote) + '”</span>' +
              '</div>' +
              '<div class="right">' +
                '<button class="btn btn-sm mob-only-btn ' + (mobileZoomMode ? 'btn-primary' : '') + '" id="btn-mob-zoom" title="Tocar na carta para dar Zoom">' + ic('magnifying-glass') + 'ZOOM</button>' +
                '<button class="btn btn-sm" id="btn-speed" title="Velocidade das animações do oponente">' + ic('sprint') + (fastMode ? 'RÁPIDO' : 'NORMAL') + '</button>' +
                '<button class="btn btn-sm" id="btn-toggle-log">' + ic('scroll-unfurled') + 'LOG</button>' +
                '<button class="btn btn-sm btn-danger" id="btn-concede">' + ic('exit-door') + 'SAIR</button>' +
              '</div>' +
            '</div>' +
            '<div class="mob-strip-wrap mob-opp">' + renderMobileStrip(1) + '</div>' +
            '<div class="lands-row opp-lands" data-theme="' + matchCfg.themeOpp + '">' + renderLandsRow(1) + '</div>' +
            '<div class="bf-row opp-row" data-theme="' + matchCfg.themeOpp + '">' + renderBattlefieldRow(1) + '</div>' +
            '<div class="horizon">' +
              '<div class="phase-steps"><span class="' + (state.phase === 'MAIN1' ? 'active' : '') + '">PRINCIPAL</span><span class="' + (state.phase === 'DECLARE_ATTACKERS' ? 'active' : '') + '">ATAQUE</span><span class="' + (state.phase === 'DECLARE_BLOCKERS' ? 'active' : '') + '">BLOQUEIO</span><span class="' + (state.phase === 'MAIN2' ? 'active' : '') + '">FINAL</span></div>' +
              '<div class="prompt-text"><strong>' + esc(info.label) + '</strong><span>' + esc(info.prompt) + '</span></div>' +
              '<div class="action-btns">' +
                (info.extra ? '<button class="btn ' + info.extra.cls + '" id="' + info.extra.id + '">' + info.extra.html + '</button>' : '') +
                (info.btn ? '<button class="btn ' + info.btn.cls + '" id="' + info.btn.id + '">' + info.btn.html + '</button>' : '') +
              '</div>' +
            '</div>' +
            '<div class="bf-row me-row">' + renderBattlefieldRow(0) + '</div>' +
            '<div class="lands-row me-lands">' + renderLandsRow(0) + '</div>' +
            '<div class="mob-strip-wrap mob-me">' + renderMobileStrip(0) + '</div>' +
            '<div class="hand">' + renderPlayerHand() + '</div>' +
          '</main>' +

          '<aside class="side side-right">' + renderZones(1) + renderZones(0) + '</aside>' +

          (showLog ? '<div class="arena-log-drawer"><div class="log-head">REGISTRO DO DUELO</div>' + logHtml + '</div>' : '') +
          renderMulliganOverlay() + renderLandChoiceOverlay() + renderModalChoiceOverlay() + renderAbilityOverlay() + renderGameOverOverlay() +
        '</section>';

      bindBoardEvents(root);
    }

    function bindBoardEvents(root) {
      const on = function (sel, fn) { const el = root.querySelector(sel); if (el) el.addEventListener('click', fn); };
      const after = function () {
        const fxList = processEventsAndSFX();
        render();
        runPostRenderFX(fxList);
        scheduleBotIfNeeded();
      };

      on('#btn-keep-hand', function () { MtgGame.SFX.click(); MtgGame.Engine.resolveMulligan(state, 0, false); after(); });
      on('#btn-take-mulligan', function () { MtgGame.SFX.click(); MtgGame.Engine.resolveMulligan(state, 0, true); after(); });
      on('#btn-toggle-log', function () { showLog = !showLog; render(); });
      on('#btn-speed', function () { fastMode = !fastMode; MtgGame.SFX.click(); render(); });
      on('#btn-mob-zoom', function () {
        mobileZoomMode = !mobileZoomMode;
        MtgGame.SFX.click();
        app.toast(mobileZoomMode ? 'Modo Zoom ativado: toque em qualquer carta para ampliar!' : 'Modo Zoom desativado.');
        render();
      });

      // Interactive Land Choice modal events
      root.querySelectorAll('[data-pick-land-uid]').forEach(function (el) {
        el.addEventListener('click', function () {
          const ch = state.pendingLandChoice;
          if (!ch) return;
          const uid = el.getAttribute('data-pick-land-uid');
          const idx = ch.selectedUids.indexOf(uid);
          if (idx !== -1) {
            ch.selectedUids.splice(idx, 1);
          } else if (ch.selectedUids.length < ch.totalCount) {
            ch.selectedUids.push(uid);
          } else {
            app.toast('Você já selecionou o máximo de ' + ch.totalCount + ' terreno(s).');
            return;
          }
          MtgGame.SFX.click();
          render();
        });
      });
      on('#btn-confirm-lands', function () {
        const ch = state.pendingLandChoice;
        if (!ch || ch.selectedUids.length === 0) return;
        MtgGame.SFX.manaTap();
        MtgGame.Engine.resolveLandChoice(state, ch.selectedUids.slice());
        const fx = processEventsAndSFX();
        render();
        runPostRenderFX(fx);
      });
      on('#btn-auto-lands', function () {
        const ch = state.pendingLandChoice;
        if (!ch) return;
        const picks = ch.candidates.slice(0, ch.totalCount).map(function (c) { return c.uid; });
        MtgGame.SFX.manaTap();
        MtgGame.Engine.resolveLandChoice(state, picks);
        const fx = processEventsAndSFX();
        render();
        runPostRenderFX(fx);
      });
      // Interactive Modal Spell Choice events
      root.querySelectorAll('[data-pick-mode]').forEach(function (el) {
        el.addEventListener('click', function () {
          const ch = state.pendingModalChoice;
          if (!ch) return;
          const idx = parseInt(el.getAttribute('data-pick-mode'), 10);
          const pos = ch.selectedIndices.indexOf(idx);
          const isAny = ch.chooseCount === 'any';
          const maxC = isAny ? ch.modes.length : (ch.chooseCount || 1);
          if (pos !== -1) {
            ch.selectedIndices.splice(pos, 1);
          } else if (maxC === 1) {
            ch.selectedIndices = [idx];
          } else if (ch.selectedIndices.length < maxC) {
            ch.selectedIndices.push(idx);
          } else {
            app.toast('Você pode escolher no máximo ' + maxC + ' modo(s).');
            return;
          }
          MtgGame.SFX.click();
          render();
        });
      });
      on('#btn-confirm-modes', function () {
        const ch = state.pendingModalChoice;
        if (!ch || ch.selectedIndices.length === 0) return;
        MtgGame.SFX.spell();
        MtgGame.Engine.resolveModalChoice(state, ch.selectedIndices.slice());
        const fx = processEventsAndSFX();
        render();
        runPostRenderFX(fx);
      });

      on('#btn-concede', function () {
        if (confirm('Desistir desta partida e voltar?')) { stop(); app.navigate(matchCfg.chapterId ? 'campaign' : (matchCfg.mode === 'commander' ? 'commander' : 'skirmish')); }
      });
      on('#btn-rematch', function () { MtgGame.SFX.click(); startMatch(matchCfg); });
      on('#btn-exit-match', function () {
        MtgGame.SFX.click();
        const dest = matchCfg.chapterId ? 'campaign' : (matchCfg.mode === 'commander' ? 'commander' : 'home');
        stop(); app.navigate(dest);
      });
      on('#cancel-action', function () { pendingCast = null; pendingEquipUid = null; pendingBlockerUid = null; openPwUid = null; render(); });
      on('#enter-combat', function () { MtgGame.SFX.click(); pendingCast = null; pendingEquipUid = null; openPwUid = null; MtgGame.Engine.enterCombat(state); const fx = processEventsAndSFX(); render(); runPostRenderFX(fx); });
      on('#attack-all', function () {
        MtgGame.SFX.click();
        state.players[0].battlefield.forEach(function (perm) {
          if (MtgGame.Engine.canCreatureAttack(state, 0, perm) && state.combat.attackers.indexOf(perm.uid) === -1) MtgGame.Engine.toggleAttacker(state, perm.uid);
        });
        render();
      });
      on('#confirm-attackers', function () { MtgGame.Engine.confirmAttackers(state); after(); });
      on('#confirm-blocks', function () {
        if (combatAnimating) return;
        pendingBlockerUid = null;
        playCombatStrikesThenResolve();
      });
      on('#end-turn', function () { MtgGame.SFX.click(); pendingCast = null; pendingEquipUid = null; openPwUid = null; MtgGame.Engine.endTurn(state); after(); });

      function executeHandCardPlay(uid, dropTarget) {
        const inst = state.players[0].hand.find(function (c) { return c.uid === uid; });
        if (!inst) return;
        const def = MtgGame.CARDS_BY_ID[inst.cardId];
        if (!def) return;
        if (def.type === 'Land') {
          if (MtgGame.Engine.playLand(state, 0, uid)) { const fx = processEventsAndSFX(); render(); runPostRenderFX(fx); }
          else app.toast('Você só pode baixar 1 terreno por turno, na sua fase principal.');
          return;
        }
        if (!MtgGame.Engine.canCastCardNow(state, 0, def, false)) { app.toast('Mana insuficiente ou fase inválida para ' + def.name + '.'); return; }
        if (needsTarget(def)) {
          const k = def.effect.kind;
          const oppC = state.players[1].battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature' && !MtgGame.Engine.hasKeyword(state, 1, x, 'Hexproof'); });
          const myC = state.players[0].battlefield.filter(function (x) { const d = getCardDef(x); return d && d.type === 'Creature'; });
          // If dragged directly onto a valid target creature or opponent portrait, cast immediately!
          if (dropTarget) {
            if (dropTarget.type === 'player' && k === 'damage' && dropTarget.ownerIdx === 1) {
              MtgGame.Engine.castCard(state, 0, uid, { target: dropTarget });
              const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
              return;
            }
            if (dropTarget.type === 'creature') {
              const validPump = ((k === 'pump' || k === 'allyAura') && dropTarget.ownerIdx === 0);
              const validOpp = ((k === 'damage' || k === 'destroy' || k === 'exile' || k === 'counterOrBounce' || k === 'curseAura' || k === 'bite') && dropTarget.ownerIdx === 1);
              if (validPump || validOpp) {
                MtgGame.Engine.castCard(state, 0, uid, { target: dropTarget });
                const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
                return;
              }
            }
          }
          if ((k === 'pump' || k === 'allyAura' || k === 'bite') && !myC.length) { app.toast('Você precisa de uma criatura aliada em campo.'); return; }
          if ((k === 'destroy' || k === 'exile' || k === 'curseAura' || k === 'bite') && !oppC.length) { app.toast('Nenhuma criatura inimiga disponível como alvo.'); return; }
          if (k === 'counterOrBounce' && !oppC.length) { MtgGame.Engine.castCard(state, 0, uid, {}); const fx = processEventsAndSFX(); render(); runPostRenderFX(fx); return; }
          pendingCast = { uid: uid, cardDef: def, fromCommandZone: false };
          pendingEquipUid = null; openPwUid = null;
          MtgGame.SFX.click(); render();
          return;
        }
        if (MtgGame.Engine.castCard(state, 0, uid, {})) { const fx = processEventsAndSFX(); render(); runPostRenderFX(fx); }
      }

      function executeCommanderCast(uid) {
        const inst = state.players[0].commandZone[0];
        if (!inst || inst.uid !== uid) return;
        const def = MtgGame.CARDS_BY_ID[inst.cardId];
        if (!MtgGame.Engine.canCastCardNow(state, 0, def, true)) {
          const tax = state.players[0].commanderCasts * 2;
          app.toast('Mana insuficiente para ' + def.name + (tax > 0 ? ' (inclui taxa de +' + tax + ')' : '') + '.');
          return;
        }
        if (MtgGame.Engine.castCard(state, 0, uid, { fromCommandZone: true })) { const fx = processEventsAndSFX(); render(); runPostRenderFX(fx); }
      }

      // Mobile & Touch Drag-to-Play (arrastar carta da mão ou Zona de Comando para a mesa!)
      function attachDragHandler(el, kind, uid, cardDef) {
        el.addEventListener('pointerdown', function (ev) {
          if (ev.button && ev.button !== 0) return;
          if (!cardDef) return;
          const startX = ev.clientX;
          const startY = ev.clientY;
          let dragging = false;
          let ghost = null;
          let hintBanner = null;
          const handEl = root.querySelector('.hand');
          const tableEl = root.querySelector('.table');

          function cleanupDrag() {
            if (ghost && ghost.parentNode) ghost.remove();
            if (hintBanner && hintBanner.parentNode) hintBanner.remove();
            el.classList.remove('dragging-source');
            if (tableEl) tableEl.classList.remove('drop-zone-active');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
            activeDrag = null;
          }

          function onMove(mv) {
            const dx = mv.clientX - startX;
            const dy = mv.clientY - startY;
            if (!dragging) {
              // Let horizontal swipes scroll the hand naturally; dragging UPward (or >16px on Commander) starts drag!
              const pulledUp = (kind === 'hand') ? (dy < -16 && Math.abs(dy) > Math.abs(dx) * 0.75) : (Math.hypot(dx, dy) > 14);
              if (!pulledUp) return;
              dragging = true;
              activeDrag = { kind: kind, uid: uid };
              el.classList.add('dragging-source');
              if (tableEl) tableEl.classList.add('drop-zone-active');

              ghost = document.createElement('div');
              ghost.className = 'drag-card-ghost';
              const imgSrc = MtgGame.HoverZoom.getCardImageSrc(cardDef);
              ghost.innerHTML = imgSrc ? '<img src="' + imgSrc + '" alt=""/>' : '<span>' + esc(cardDef.name) + '</span>';
              document.body.appendChild(ghost);

              hintBanner = document.createElement('div');
              hintBanner.className = 'drag-drop-banner';
              hintBanner.textContent = cardDef.type === 'Land' ? 'SOLTE NA MESA PARA BAIXAR TERRENO' : 'SOLTE NA MESA PARA CONJURAR ' + cardDef.name.toUpperCase();
              document.body.appendChild(hintBanner);
              MtgGame.SFX.hover();
            }
            if (dragging && ghost) {
              mv.preventDefault();
              ghost.style.left = mv.clientX + 'px';
              ghost.style.top = mv.clientY + 'px';
            }
          }

          function onUp(up) {
            if (!dragging) { cleanupDrag(); return; }
            suppressClickAfterDrag = true;
            setTimeout(function () { suppressClickAfterDrag = false; }, 120);

            const cx = up.clientX;
            const cy = up.clientY;
            const handRect = handEl ? handEl.getBoundingClientRect() : null;
            const droppedInZone = kind === 'commander'
              ? true
              : (!handRect || cy < handRect.top - 8);

            // Detect direct drop onto creature or opponent portrait
            let dropTarget = null;
            if (ghost) ghost.style.display = 'none';
            const els = document.elementsFromPoint ? document.elementsFromPoint(cx, cy) : [];
            for (let i = 0; i < els.length; i++) {
              const permEl = els[i].closest ? els[i].closest('[data-perm-uid]') : null;
              if (permEl) {
                dropTarget = { type: 'creature', ownerIdx: parseInt(permEl.getAttribute('data-perm-owner'), 10), uid: permEl.getAttribute('data-perm-uid') };
                break;
              }
              const faceEl = els[i].closest ? els[i].closest('#portrait-p1, .mob-opp .mob-hud-strip') : null;
              if (faceEl) {
                dropTarget = { type: 'player', ownerIdx: 1 };
                break;
              }
            }

            cleanupDrag();
            if (droppedInZone) {
              if (kind === 'hand') executeHandCardPlay(uid, dropTarget);
              else if (kind === 'commander') executeCommanderCast(uid);
            }
          }

          window.addEventListener('pointermove', onMove, { passive: false });
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);
        });
      }

      root.querySelectorAll('[data-hand-uid]').forEach(function (el) {
        const uid = el.getAttribute('data-hand-uid');
        const inst = state.players[0].hand.find(function (c) { return c.uid === uid; });
        const def = inst ? MtgGame.CARDS_BY_ID[inst.cardId] : null;
        if (def) attachDragHandler(el, 'hand', uid, def);

        el.addEventListener('click', function () {
          if (suppressClickAfterDrag) return;
          // On Mobile: tapping a card ALWAYS opens full-screen Zoom! Drag upward to play!
          if (isMobileUI() || mobileZoomMode) {
            MtgGame.HoverZoom.openInspector(el);
            return;
          }
          executeHandCardPlay(uid, null);
        });
      });

      root.querySelectorAll('[data-cast-commander]').forEach(function (el) {
        const uid = el.getAttribute('data-cast-commander');
        const inst = state.players[0].commandZone[0];
        const def = inst ? MtgGame.CARDS_BY_ID[inst.cardId] : null;
        if (def) attachDragHandler(el, 'commander', uid, def);

        el.addEventListener('click', function () {
          if (suppressClickAfterDrag) return;
          if (isMobileUI() && el.classList.contains('mtg-card')) {
            MtgGame.HoverZoom.openInspector(el);
            return;
          }
          if (mobileZoomMode) { MtgGame.HoverZoom.openInspector(el); return; }
          executeCommanderCast(uid);
        });
      });

      root.querySelectorAll('[data-tap-land]').forEach(function (el) {
        el.addEventListener('click', function () {
          if (MtgGame.Engine.tapLandManually(state, 0, el.getAttribute('data-tap-land'))) { MtgGame.SFX.manaTap(); render(); }
        });
      });

      root.querySelectorAll('[data-target-player]').forEach(function (el) {
        el.addEventListener('click', function () {
          if (!pendingCast) return;
          MtgGame.Engine.castCard(state, 0, pendingCast.uid, { target: { type: 'player', ownerIdx: parseInt(el.getAttribute('data-target-player'), 10) } });
          pendingCast = null; const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
        });
      });

      on('#btn-close-ability', function () { openPwUid = null; MtgGame.SFX.click(); render(); });
      const abBg = root.querySelector('#ability-overlay-backdrop');
      if (abBg) abBg.addEventListener('click', function (ev) { if (ev.target === abBg) { openPwUid = null; render(); } });

      root.querySelectorAll('[data-pw-act]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          const perm = state.players[0].battlefield.find(function (x) { return x.uid === btn.getAttribute('data-pw-uid'); });
          if (perm && MtgGame.CardEffects.resolvePlaneswalkerAbility(state, 0, perm, btn.getAttribute('data-pw-act'))) {
            openPwUid = null; const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
          }
        });
      });

      root.querySelectorAll('[data-perm-ab]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          const uid = btn.getAttribute('data-ab-uid');
          const abIdx = parseInt(btn.getAttribute('data-perm-ab'), 10);
          const perm = state.players[0].battlefield.find(function (x) { return x.uid === uid; });
          if (perm && MtgGame.CardEffects.resolveActivatedAbility(state, 0, perm, abIdx)) {
            openPwUid = null; const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
          }
        });
      });

      root.querySelectorAll('[data-start-equip]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          pendingEquipUid = btn.getAttribute('data-start-equip');
          openPwUid = null;
          MtgGame.SFX.click();
          render();
        });
      });

      root.querySelectorAll('[data-zoom-perm]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          const pUid = btn.getAttribute('data-zoom-perm');
          const cardEl = root.querySelector('[data-perm-uid="' + pUid + '"]');
          openPwUid = null;
          render();
          if (cardEl) MtgGame.HoverZoom.openInspector(cardEl);
        });
      });

      root.querySelectorAll('[data-perm-uid]').forEach(function (el) {
        el.addEventListener('click', function () {
          if (suppressClickAfterDrag) return;
          if (mobileZoomMode) { MtgGame.HoverZoom.openInspector(el); return; }
          const uid = el.getAttribute('data-perm-uid');
          const ownerIdx = parseInt(el.getAttribute('data-perm-owner'), 10);
          const perm = state.players[ownerIdx].battlefield.find(function (x) { return x.uid === uid; });
          if (!perm) return;
          const def = getCardDef(perm);

          if (pendingCast) {
            if (!el.classList.contains('targetable')) return;
            MtgGame.Engine.castCard(state, 0, pendingCast.uid, { target: { type: 'creature', ownerIdx: ownerIdx, uid: uid } });
            pendingCast = null; const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
            return;
          }
          if (pendingEquipUid) {
            if (ownerIdx === 0 && def.type === 'Creature' && MtgGame.Engine.equipToCreature(state, 0, pendingEquipUid, uid)) {
              pendingEquipUid = null; const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
            }
            return;
          }
          if (ownerIdx === 0 && state.activePlayer === 0 && (state.phase === 'MAIN1' || state.phase === 'MAIN2')) {
            const hasActivated = def.effect && def.effect.activated && def.effect.activated.length > 0;
            if (def.type === 'Planeswalker' && !perm.pwUsedThisTurn) {
              openPwUid = openPwUid === uid ? null : uid; MtgGame.SFX.click(); render(); return;
            }
            if (hasActivated) {
              // Single-click fast activation for Utility Tokens (Tesouro/Pista/Comida/Sucata) on desktop; popup on multi-ability or mobile!
              if (perm.isToken && def.effect.activated.length === 1 && MtgGame.Engine.canActivateAbility(state, 0, perm, 0)) {
                if (MtgGame.CardEffects.resolveActivatedAbility(state, 0, perm, 0)) {
                  openPwUid = null; const fx = processEventsAndSFX(); render(); runPostRenderFX(fx); return;
                }
              }
              openPwUid = openPwUid === uid ? null : uid; MtgGame.SFX.click(); render(); return;
            }
            if (def.type === 'Equipment') {
              const c = MtgGame.Engine.getEffectiveEquipCost ? MtgGame.Engine.getEffectiveEquipCost(state, 0, def) : (def.effect && def.effect.equipCost !== undefined ? def.effect.equipCost : 2);
              if (!MtgGame.Engine.canAffordCost(state, 0, { generic: c })) { app.toast('Equipar ' + def.name + ' custa ' + c + ' de mana.'); return; }
              pendingEquipUid = uid; openPwUid = null; MtgGame.SFX.click(); render();
              return;
            }
          }
          if (ownerIdx === 0 && state.activePlayer === 0 && state.phase === 'DECLARE_ATTACKERS') {
            if (MtgGame.Engine.toggleAttacker(state, uid)) { MtgGame.SFX.click(); render(); }
            return;
          }
          if (state.activePlayer === 1 && state.phase === 'DECLARE_BLOCKERS') {
            if (ownerIdx === 0 && def.type === 'Creature' && !perm.tapped) {
              pendingBlockerUid = pendingBlockerUid === uid ? null : uid; MtgGame.SFX.click(); render();
            } else if (ownerIdx === 1 && pendingBlockerUid && state.combat.attackers.indexOf(uid) !== -1) {
              if (MtgGame.Engine.assignBlocker(state, pendingBlockerUid, uid)) {
                pendingBlockerUid = null; const fx = processEventsAndSFX(); render(); runPostRenderFX(fx);
              } else {
                app.toast('Essa criatura não pode bloquear (precisa de Voar ou Alcance contra Voar).');
              }
            }
            return;
          }
          // On mobile: tapping any battlefield card outside combat/targeting opens full-screen Zoom!
          if (isMobileUI()) {
            MtgGame.HoverZoom.openInspector(el);
          }
        });
      });
    }

    return { startMatch: startMatch, stop: stop, getState: function () { return state; } };
  }

  MtgGame.UI = { esc: esc, renderCardHTML: renderCardHTML, createBoardController: createBoardController };
})(window);
