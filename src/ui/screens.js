(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  function esc(str) {
    return MtgGame.UI.esc(str);
  }

  const ic = function (n, c) { return MtgGame.icon(n, c); };

  function cardArt(cardId) {
    const c = MtgGame.CARDS_BY_ID[cardId];
    return c ? (c.art || c.img) : '';
  }

  function deckHeroId(d) {
    if (!d) return 'cloud-ex-soldier';
    if (d.commanderId && MtgGame.CARDS_BY_ID[d.commanderId]) return d.commanderId;
    if (d.heroCardId && MtgGame.CARDS_BY_ID[d.heroCardId]) return d.heroCardId;
    const first = (d.cards || []).find(function (e) {
      const c = MtgGame.CARDS_BY_ID[e.id];
      return c && c.type !== 'Land' && (c.art || c.img);
    });
    return first ? first.id : 'cloud-ex-soldier';
  }

  function renderDeckBoxTile(d, dataAttr, isSelected, isCmd, opts) {
    opts = opts || {};
    const heroId = deckHeroId(d);
    const artUrl = cardArt(heroId);
    const pips = (d.colors || []).slice(0, 5).map(function (c) { return MtgGame.manaImg(c, 'inline'); }).join('');
    return (
      '<button class="m15-choice deck-box-card' + (isSelected ? ' selected' : '') + '" ' + dataAttr + '="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">' +
        '<div class="deck-box-bg" style="background-image:url(\'' + artUrl + '\');"></div>' +
        '<div class="deck-box-scrim"></div>' +
        (isSelected && opts.showEquippedSeal ? '<div class="deck-equipped-ribbon">' + ic('laurel-crown') + ' EQUIPADO</div>' : '') +
        '<div class="deck-box-thumb" style="background-image:url(\'' + artUrl + '\');" data-zoom-card="' + heroId + '"></div>' +
        '<div class="deck-box-info">' +
          '<div class="deck-box-top">' +
            '<span class="deck-box-badge">' + (isCmd ? ic('crown') + ' CMD' : esc(d.collab || 'Padrão')) + '</span>' +
            (pips ? '<span class="deck-box-pips">' + pips + '</span>' : '') +
          '</div>' +
          '<div class="choice-title">' + esc(d.name) + '</div>' +
          '<div class="choice-sub">' + esc(d.archetype) + '</div>' +
        '</div>' +
      '</button>'
    );
  }

  const PLANE_SIGNATURES = {
    'ch-shandalar': {
      roman: 'I', shortPlane: 'SHANDALAR', icon: 'wolf-head', theme: 'wild',
      coords: 'PLANO ORIGEM · M15', aura: 'Feras Primordiais & Maldição do Véu'
    },
    'ch-midgar': {
      roman: 'II', shortPlane: 'MIDGAR', icon: 'crystal-shine', theme: 'crystal',
      coords: 'SETOR 7 · REATOR MAKO', aura: 'Lifestream, Equipamentos & Limit Break'
    },
    'ch-newyork': {
      roman: 'III', shortPlane: 'NOVA YORK', icon: 'claw-slashes', theme: 'symbiote',
      coords: 'TERRA-616 · TORRE OSCORP', aura: 'Simbiontes, Teias & Caos Urbano'
    },
    'ch-mordor': {
      roman: 'IV', shortPlane: 'MORDOR', icon: 'ring', theme: 'ember',
      coords: 'BARAD-DÛR · MONTANHA DA PERDIÇÃO', aura: 'O Um Anel, Nazgûl & Chamas Sombrias'
    },
    'ch-wasteland': {
      roman: 'V', shortPlane: 'WASTELAND', icon: 'radioactive', theme: 'waste',
      coords: 'COMMONWEALTH · VAULT-TEC', aura: 'Duelo Commander · 40 PV & Zona de Comando'
    },
    'ch-vortex': {
      roman: 'VI', shortPlane: 'O VÓRTICE', icon: 'feather', theme: 'void',
      coords: 'CONVERGÊNCIA FINAL · SUPERNOVA', aura: 'Chefe Supremo · Arquimago Nível 4'
    }
  };

  const COLLAB_ICONS = {
    'ALL': 'magic-portal',
    'Final Fantasy': 'crystal-shine',
    'Spider-Man': 'spider-web',
    'Lord of the Rings': 'ring',
    'Fallout': 'radioactive',
    "Assassin's Creed": 'feather',
    'Warhammer 40K': 'swords-emblem',
    'Magic 2015': 'wolf-head',
    'Doctor Who': 'hourglass'
  };

  function deckSignatureCards(deck, excludeId, maxCount) {
    if (!deck || !deck.cards) return [];
    const seen = {};
    if (excludeId) seen[excludeId] = true;
    const list = [];
    deck.cards.forEach(function (entry) {
      const c = MtgGame.CARDS_BY_ID[entry.id];
      if (!c || c.type === 'Land' || seen[c.id]) return;
      seen[c.id] = true;
      list.push(c);
    });
    list.sort(function (a, b) {
      const sa = (a.isLegendary ? 10 : 0) + (a.rarity === 'mythic' ? 5 : (a.rarity === 'rare' ? 3 : 0)) + (a.cmc || 0);
      const sb = (b.isLegendary ? 10 : 0) + (b.rarity === 'mythic' ? 5 : (b.rarity === 'rare' ? 3 : 0)) + (b.cmc || 0);
      return sb - sa;
    });
    return list.slice(0, maxCount || 4);
  }

  /**
   * MODO HISTÓRIA — ATLAS PLANAR & ARSENAL CONTEXTUAL
   */
  function renderCampaign(app, campState) {
    campState = campState || {};
    const profile = app.getProfile();
    const chapters = MtgGame.CAMPAIGN_CHAPTERS;

    const stdDecks = MtgGame.Storage.getStandardDecks(profile).filter(function (d) {
      return d.id === 'deck-custom-std' || d.unlockedByDefault || profile.unlockedDecks.indexOf(d.id) !== -1;
    });
    const cmdDecks = MtgGame.Storage.getCommanderDecks(profile);

    if (!stdDecks.some(function (d) { return d.id === profile.selectedDeckId; })) {
      profile.selectedDeckId = stdDecks[0].id;
      MtgGame.Storage.save(profile);
    }
    if (!cmdDecks.some(function (d) { return d.id === profile.selectedCommanderDeckId; })) {
      profile.selectedCommanderDeckId = cmdDecks[0].id;
      MtgGame.Storage.save(profile);
    }

    const isChapterUnlocked = function (ch) {
      return ch.stage === 1 || profile.beatenChapters.indexOf(chapters[ch.stage - 2].id) !== -1;
    };
    const isChapterBeaten = function (ch) {
      return profile.beatenChapters.indexOf(ch.id) !== -1;
    };

    // Determine active frontier chapter (first unlocked & unbeaten, or final chapter if all conquered)
    let frontierCh = chapters[chapters.length - 1];
    for (let i = 0; i < chapters.length; i++) {
      if (isChapterUnlocked(chapters[i]) && !isChapterBeaten(chapters[i])) {
        frontierCh = chapters[i];
        break;
      }
    }

    if (!campState.selectedChapterId || !MtgGame.CHAPTERS_BY_ID[campState.selectedChapterId]) {
      campState.selectedChapterId = frontierCh.id;
    }

    const activeCh = MtgGame.CHAPTERS_BY_ID[campState.selectedChapterId] || frontierCh;
    const activeSig = PLANE_SIGNATURES[activeCh.id] || PLANE_SIGNATURES['ch-shandalar'];
    const activeUnlocked = isChapterUnlocked(activeCh);
    const activeBeaten = isChapterBeaten(activeCh);
    const prevCh = activeCh.stage > 1 ? chapters[activeCh.stage - 2] : null;
    const activeDiff = MtgGame.DIFFICULTIES[activeCh.difficulty];
    const bossDeck = MtgGame.DECKS_BY_ID[activeCh.deckId];
    const bossCard = MtgGame.CARDS_BY_ID[activeCh.bossCardId];
    const bossThreats = deckSignatureCards(bossDeck, activeCh.bossCardId, 4);

    // Contextual deck binding: Chapter 5 uses Commander (40 PV), Chapters 1-4 & 6 use Standard (20 PV)
    const chapterNeedsCmd = activeCh.mode === 'commander';
    const equippedDeck = chapterNeedsCmd
      ? (cmdDecks.find(function (d) { return d.id === profile.selectedCommanderDeckId; }) || cmdDecks[0])
      : (stdDecks.find(function (d) { return d.id === profile.selectedDeckId; }) || stdDecks[0]);
    const equippedHeroId = deckHeroId(equippedDeck);
    const equippedHeroCard = MtgGame.CARDS_BY_ID[equippedHeroId];
    const equippedTheme = MtgGame.themeIdForDeck(equippedDeck);
    const equippedKeyCards = deckSignatureCards(equippedDeck, equippedHeroId, 3);
    const equippedPips = (equippedDeck.colors || []).map(function (c) { return MtgGame.manaImg(c, 'inline'); }).join('');

    // Progress metrics for Planar Track
    const beatenCount = chapters.filter(isChapterBeaten).length;
    let highestUnlockedIdx = 0;
    chapters.forEach(function (c, idx) { if (isChapterUnlocked(c)) highestUnlockedIdx = idx; });
    const trackFillPct = Math.round((highestUnlockedIdx / Math.max(1, chapters.length - 1)) * 100);

    // 1. Planar Constellation Nodes (I -> VI)
    const nodesHtml = chapters.map(function (ch) {
      const sig = PLANE_SIGNATURES[ch.id] || PLANE_SIGNATURES['ch-shandalar'];
      const unlocked = isChapterUnlocked(ch);
      const beaten = isChapterBeaten(ch);
      const isFocused = ch.id === activeCh.id;
      const isFrontier = ch.id === frontierCh.id && !beaten;
      const artUrl = cardArt(ch.bossCardId);

      let stateClass = beaten ? 'is-beaten' : (isFrontier ? 'is-frontier' : (unlocked ? 'is-unlocked' : 'is-locked'));
      let statusLabel = beaten
        ? (ic('laurel-crown') + ' CONQUISTADO')
        : (isFrontier ? (ic('magic-portal') + ' ALVO ATUAL') : (unlocked ? 'ABERTO' : (ic('padlock') + ' SELADO')));

      return (
        '<button class="planar-node ' + stateClass + (isFocused ? ' is-active' : '') + '" ' +
          'data-select-chapter="' + ch.id + '" data-theme="' + sig.theme + '" title="' + esc(ch.plane + ' — ' + ch.name) + '">' +
          '<div class="pnode-top-tags">' +
            '<span class="pnode-roman">PLANO ' + sig.roman + '</span>' +
            (ch.mode === 'commander' ? '<span class="pnode-mode-chip cmd">' + ic('crown') + ' 40 PV</span>' : (ch.stage === 6 ? '<span class="pnode-mode-chip boss">FINAL</span>' : '')) +
          '</div>' +
          '<div class="pnode-medallion-wrap">' +
            '<div class="pnode-medallion" style="background-image:url(\'' + artUrl + '\');"></div>' +
            '<div class="pnode-sigil">' + ic(sig.icon) + '</div>' +
          '</div>' +
          '<div class="pnode-plane">' + esc(sig.shortPlane) + '</div>' +
          '<div class="pnode-boss">' + esc(ch.name) + '</div>' +
          '<div class="pnode-status">' + statusLabel + '</div>' +
        '</button>'
      );
    }).join('');

    // 2. Boss Threats Strip
    const bossThreatsHtml = bossThreats.map(function (c) {
      return (
        '<div class="stage-mini-card" data-zoom-card="' + c.id + '" data-inspect-card="' + c.id + '" title="' + esc(c.name) + '">' +
          '<img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy"/>' +
          '<span>' + esc(c.name) + '</span>' +
        '</div>'
      );
    }).join('');

    // 3. Player Equipped Deck Signature Strip
    const playerKeyHtml = equippedKeyCards.map(function (c) {
      return (
        '<div class="stage-mini-card" data-zoom-card="' + c.id + '" data-inspect-card="' + c.id + '" title="' + esc(c.name) + '">' +
          '<img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy"/>' +
          '<span>' + esc(c.name) + '</span>' +
        '</div>'
      );
    }).join('');

    // 4. Contextual Armory Filtering
    const armoryFormat = campState.armoryFormatOverride || (chapterNeedsCmd ? 'commander' : 'standard');
    const armoryIsCmd = armoryFormat === 'commander';
    const rawPool = armoryIsCmd ? cmdDecks : stdDecks;
    const collabFilter = campState.collabFilter || 'ALL';
    const colorFilter = campState.colorFilter || 'ALL';
    const searchQ = (campState.search || '').trim().toLowerCase();

    // Available collabs in current format pool
    const collabCounts = { ALL: rawPool.length };
    rawPool.forEach(function (d) {
      const k = d.collab || 'Magic 2015';
      collabCounts[k] = (collabCounts[k] || 0) + 1;
    });
    const collabOrder = ['ALL', 'Final Fantasy', 'Spider-Man', 'Lord of the Rings', 'Fallout', "Assassin's Creed", 'Warhammer 40K', 'Magic 2015', 'Doctor Who']
      .filter(function (c) { return c === 'ALL' || collabCounts[c] > 0; });

    const filteredDecks = rawPool.filter(function (d) {
      if (collabFilter !== 'ALL' && d.collab !== collabFilter) return false;
      if (colorFilter !== 'ALL' && (!d.colors || d.colors.indexOf(colorFilter) === -1)) return false;
      if (searchQ) {
        const hay = ((d.name || '') + ' ' + (d.archetype || '') + ' ' + (d.collab || '') + ' ' + (d.description || '')).toLowerCase();
        if (hay.indexOf(searchQ) === -1) return false;
      }
      return true;
    });

    const activePickAttr = armoryIsCmd ? 'data-pick-camp-cmd' : 'data-pick-camp-deck';
    const activeSelectedId = armoryIsCmd ? profile.selectedCommanderDeckId : profile.selectedDeckId;
    const armoryCardsHtml = filteredDecks.length
      ? filteredDecks.map(function (d) {
          return renderDeckBoxTile(d, activePickAttr, d.id === activeSelectedId, armoryIsCmd, { showEquippedSeal: true });
        }).join('')
      : '<div class="armory-empty">' + ic('magnifying-glass') + ' Nenhum grimório encontrado com esses filtros. <button class="btn btn-sm btn-gold" data-camp-clear-filters="1">Limpar Filtros</button></div>';

    const armoryOpen = campState.armoryOpen !== false;

    return (
      '<div class="container camp-atlas-wrap">' +
        /* ---- CABEÇALHO DA ODISSEIA PLANAR ---- */
        '<div class="camp-atlas-head">' +
          '<div class="camp-title-block">' +
            '<div class="m15-page-kicker">' + ic('treasure-map') + ' MAGIC 2015 · ODISSEIA PELO MULTIVERSO</div>' +
            '<h2 class="section-title">CAÇADA PLANAR: CRÔNICAS DOS SEIS MUNDOS</h2>' +
          '</div>' +
          '<div class="camp-progress-cluster">' +
            '<div class="camp-progress-pill" title="Planos conquistados na campanha">' +
              '<div class="cpp-top"><span>' + ic('laurel-crown') + ' PROGRESSO PLANAR</span><strong>' + beatenCount + ' / ' + chapters.length + ' CONQUISTADOS</strong></div>' +
              '<div class="cpp-bar"><div class="cpp-fill" style="width:' + Math.round((beatenCount / chapters.length) * 100) + '%;"></div></div>' +
            '</div>' +
            '<button class="btn btn-sm btn-danger" data-reset-progress="1" title="Reiniciar progresso da campanha">' + ic('cycle') + ' RESETAR</button>' +
          '</div>' +
        '</div>' +

        /* ---- TRILHA DE CONSTELAÇÃO DOS 6 PLANOS ---- */
        '<section class="planar-constellation" aria-label="Seleção de Capítulo">' +
          '<div class="planar-conduit"><div class="planar-conduit-fill" style="width:' + trackFillPct + '%;"></div></div>' +
          '<div class="planar-nodes-row">' + nodesHtml + '</div>' +
        '</section>' +

        /* ---- PALCO CINEMATOGRÁFICO DE CONFRONTO (PLANO & CHEFE vs SEU GRIMÓRIO EQUIPADO) ---- */
        '<section class="planar-stage ' + (activeUnlocked ? 'stage-unlocked' : 'stage-locked') + (activeBeaten ? ' stage-beaten' : '') + '" data-theme="' + activeSig.theme + '">' +
          '<div class="stage-backdrop-art" style="background-image:url(\'' + cardArt(activeCh.bossCardId) + '\');"></div>' +
          '<div class="stage-pattern-layer"></div>' +
          '<div class="stage-corner tl"></div><div class="stage-corner tr"></div><div class="stage-corner bl"></div><div class="stage-corner br"></div>' +
          '<div class="stage-watermark-sigil">' + ic(activeSig.icon) + '</div>' +

          '<div class="stage-nav-arrows">' +
            '<button class="btn btn-sm btn-icon" data-camp-step="-1" title="Plano Anterior (←)" ' + (activeCh.stage <= 1 ? 'disabled' : '') + '>‹</button>' +
            '<span class="stage-coords">' + ic(activeSig.icon) + ' ' + esc(activeSig.coords) + '</span>' +
            '<button class="btn btn-sm btn-icon" data-camp-step="1" title="Próximo Plano (→)" ' + (activeCh.stage >= chapters.length ? 'disabled' : '') + '>›</button>' +
          '</div>' +

          '<div class="stage-theater-grid">' +
            /* ALA ESQUERDA: O PLANO & GUARDIÃO INIMIGO */
            '<div class="stage-wing boss-wing">' +
              '<div class="wing-meta-pills">' +
                '<span class="stage-realm-pill">' + esc(activeCh.realmTag) + '</span>' +
                '<span class="stage-diff-pill" style="--diff-c:' + activeDiff.color + ';">' + ic('skull-crossed-bones') + ' IA: ' + esc(activeDiff.name) + ' · ' + esc(activeDiff.badge) + '</span>' +
                (chapterNeedsCmd
                  ? '<span class="stage-rule-pill cmd">' + ic('crown') + ' COMMANDER · 40 PV</span>'
                  : '<span class="stage-rule-pill std">' + ic('crossed-swords') + ' PADRÃO · 20 PV</span>') +
                (activeBeaten ? '<span class="stage-beaten-seal">' + ic('laurel-crown') + ' PLANO CONQUISTADO</span>' : '') +
              '</div>' +

              '<div class="boss-hero-layout">' +
                '<div class="boss-card-pedestal" data-zoom-card="' + activeCh.bossCardId + '" data-inspect-card="' + activeCh.bossCardId + '" title="Clique para inspecionar ' + esc(bossCard ? bossCard.name : activeCh.name) + ' em 3D">' +
                  (bossCard ? '<img src="' + bossCard.img + '" alt="' + esc(bossCard.name) + '"/>' : '') +
                  '<div class="pedestal-zoom-chip">' + ic('magnifying-glass') + ' ZOOM 3D</div>' +
                '</div>' +

                '<div class="boss-dossier">' +
                  '<div class="plane-display-name">' + esc(activeCh.plane) + '</div>' +
                  '<div class="boss-identity-line">' +
                    '<strong>' + esc(activeCh.name) + '</strong>' +
                    '<span>' + esc(activeCh.title) + '</span>' +
                  '</div>' +
                  '<blockquote class="boss-planar-quote">“' + esc(activeCh.quotes.intro) + '”</blockquote>' +
                  '<p class="boss-planar-bio">' + esc(activeCh.bio) + '</p>' +

                  '<div class="sig-cards-block">' +
                    '<div class="sig-cards-label">' + ic('eye-target') + ' AMEAÇAS DO GRIMÓRIO INIMIGO <span>(PASSE O MOUSE OU TOQUE PARA LER)</span></div>' +
                    '<div class="sig-cards-row">' + bossThreatsHtml + '</div>' +
                  '</div>' +

                  '<div class="stage-spoils-box' + (activeBeaten ? ' claimed' : '') + '">' +
                    '<div class="spoils-ico">' + ic(activeBeaten ? 'trophy' : 'falling-star') + '</div>' +
                    '<div class="spoils-copy">' +
                      '<span class="spoils-kicker">' + (activeBeaten ? 'ESPÓLIO JÁ CONQUISTADO' : 'ESPÓLIO DA VITÓRIA') + '</span>' +
                      '<strong>' + esc(activeCh.rewardText) + '</strong>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            /* DIVISOR CENTRAL: FENDA PLANAR VS */
            '<div class="stage-vs-rift" aria-hidden="true">' +
              '<div class="rift-line"></div>' +
              '<div class="rift-medallion"><span>VS</span></div>' +
              '<div class="rift-line"></div>' +
            '</div>' +

            /* ALA DIREITA: SEU GRIMÓRIO EQUIPADO & PORTAL DE DUELO */
            '<div class="stage-wing loadout-wing" data-theme="' + equippedTheme + '">' +
              '<div class="loadout-wing-bg" style="background-image:url(\'' + cardArt(equippedHeroId) + '\');"></div>' +
              '<div class="loadout-wing-inner">' +
                '<div class="loadout-head-row">' +
                  '<span class="loadout-slot-kicker">' +
                    (chapterNeedsCmd
                      ? (ic('crown') + ' SEU COMANDANTE EQUIPADO (CAP. V · 40 PV)')
                      : (ic('spell-book') + ' SEU GRIMÓRIO EQUIPADO (20 PV)')) +
                  '</span>' +
                  '<span class="loadout-pips">' + equippedPips + '</span>' +
                '</div>' +

                '<div class="loadout-showcase">' +
                  '<div class="loadout-hero-card" data-zoom-card="' + equippedHeroId + '" data-inspect-card="' + equippedHeroId + '" title="Ampliar carta-chefe do seu deck">' +
                    (equippedHeroCard ? '<img src="' + equippedHeroCard.img + '" alt="' + esc(equippedHeroCard.name) + '"/>' : '') +
                    '<div class="pedestal-zoom-chip">' + ic('magnifying-glass') + ' ZOOM</div>' +
                  '</div>' +
                  '<div class="loadout-meta">' +
                    '<div class="loadout-collab-tag">' + ic(COLLAB_ICONS[equippedDeck.collab] || 'magic-portal') + ' ' + esc(equippedDeck.collab || 'Multiverso') + '</div>' +
                    '<h3 class="loadout-deck-name">' + esc(equippedDeck.name) + '</h3>' +
                    '<div class="loadout-archetype">' + esc(equippedDeck.archetype) + '</div>' +
                    '<p class="loadout-desc">' + esc(equippedDeck.description || '') + '</p>' +
                  '</div>' +
                '</div>' +

                '<div class="sig-cards-block compact">' +
                  '<div class="sig-cards-label">' + ic('star-formation') + ' CARTAS-CHAVE DO SEU DECK</div>' +
                  '<div class="sig-cards-row">' + playerKeyHtml + '</div>' +
                '</div>' +

                '<div class="loadout-cta-stack">' +
                  (activeUnlocked
                    ? '<button class="btn ' + (activeBeaten ? 'btn-gold' : 'btn-primary') + ' btn-lg stage-launch-btn" data-launch-chapter="' + activeCh.id + '">' +
                        ic(activeBeaten ? 'crossed-swords' : 'magic-portal') +
                        (activeBeaten ? ' DUELAR NOVAMENTE EM ' + esc(activeSig.shortPlane) : ' ATRAVESSAR A FENDA · INICIAR DUELO') +
                      '</button>'
                    : '<div class="stage-lock-notice">' +
                        ic('padlock') +
                        '<div><strong>FENDA PLANAR SELADA</strong><span>Vença <em>' + esc(prevCh ? prevCh.plane + ' (' + prevCh.name + ')' : 'o plano anterior') + '</em> para romper este selo.</span></div>' +
                      '</div>') +

                  '<button class="btn stage-swap-deck-btn" data-open-armory="1">' +
                    ic('card-draw') +
                    ' TROCAR ' + (chapterNeedsCmd ? 'COMANDANTE (' + cmdDecks.length + ' DISPONÍVEIS)' : 'GRIMÓRIO (' + stdDecks.length + ' DISPONÍVEIS)') +
                  '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        /* ---- ARSENAL PLANAR CONTEXTUAL (FILTROS POR COLLAB, COR & BUSCA) ---- */
        '<section class="planar-armory m15-panel" id="planar-armory">' +
          '<div class="armory-header">' +
            '<div class="armory-title-group">' +
              '<div class="armory-kicker">' + ic('blacksmith') + ' ARSENAL DO PLANESWALKER · SELEÇÃO INTUITIVA</div>' +
              '<h3 class="armory-heading">' +
                (armoryIsCmd
                  ? 'ESCOLHA SEU COMANDANTE LENDÁRIO (40 PV · CAPÍTULO V)'
                  : 'ESCOLHA SEU GRIMÓRIO PADRÃO (20 PV · CAPÍTULOS I–IV &amp; VI)') +
              '</h3>' +
            '</div>' +
            '<div class="armory-header-controls">' +
              '<div class="armory-format-tabs" role="tablist">' +
                '<button class="armory-fmt-tab' + (!armoryIsCmd ? ' active' : '') + '" data-camp-format="standard">' +
                  ic('crossed-swords') + ' Decks Padrão <span>' + stdDecks.length + '</span>' +
                '</button>' +
                '<button class="armory-fmt-tab' + (armoryIsCmd ? ' active' : '') + '" data-camp-format="commander">' +
                  ic('crown') + ' Comandantes Cap. V <span>' + cmdDecks.length + '</span>' +
                '</button>' +
              '</div>' +
              '<button class="btn btn-sm" data-toggle-armory="1">' + (armoryOpen ? 'RECOLHER ARSENAL ▲' : 'EXPANDIR ARSENAL ▼') + '</button>' +
            '</div>' +
          '</div>' +

          (armoryOpen
            ? ('<div class="armory-toolbar">' +
                '<div class="armory-collab-pills">' +
                  collabOrder.map(function (c) {
                    const active = collabFilter === c;
                    const label = c === 'ALL' ? 'Todas Collabs' : c;
                    return (
                      '<button class="armory-pill' + (active ? ' active' : '') + '" data-camp-collab="' + esc(c) + '">' +
                        ic(COLLAB_ICONS[c] || 'magic-portal') +
                        '<span>' + esc(label) + '</span>' +
                        '<em>' + (collabCounts[c] || 0) + '</em>' +
                      '</button>'
                    );
                  }).join('') +
                '</div>' +

                '<div class="armory-subfilters">' +
                  '<div class="armory-mana-orbs">' +
                    '<button class="mana-filter-orb' + (colorFilter === 'ALL' ? ' active' : '') + '" data-camp-color="ALL" title="Todas as cores">TODAS</button>' +
                    ['W', 'U', 'B', 'R', 'G'].map(function (m) {
                      const cname = MtgGame.MANA_COLORS[m] ? MtgGame.MANA_COLORS[m].name : m;
                      return (
                        '<button class="mana-filter-orb' + (colorFilter === m ? ' active' : '') + '" data-camp-color="' + m + '" title="Filtrar por ' + esc(cname) + '">' +
                          MtgGame.manaImg(m, 'inline') + '<span>' + esc(cname) + '</span>' +
                        '</button>'
                      );
                    }).join('') +
                  '</div>' +
                  '<div class="armory-search-wrap">' +
                    ic('magnifying-glass') +
                    '<input type="text" id="camp-deck-search" class="armory-search-input" placeholder="Buscar deck, personagem ou estratégia..." value="' + esc(campState.search || '') + '"/>' +
                    ((collabFilter !== 'ALL' || colorFilter !== 'ALL' || searchQ)
                      ? '<button class="armory-clear-btn" data-camp-clear-filters="1" title="Limpar filtros">Limpar</button>'
                      : '') +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="armory-results-meta">' +
                '<span>Exibindo <strong>' + filteredDecks.length + '</strong> de ' + rawPool.length + ' grimórios ' + (armoryIsCmd ? 'Commander' : 'Padrão') + '</span>' +
                '<span>Clique em um grimório para equipá-lo imediatamente no palco acima</span>' +
              '</div>' +

              '<div class="armory-deck-grid">' + armoryCardsHtml + '</div>')
            : '') +
        '</section>' +
      '</div>'
    );
  }

  /**
   * JOGO LIVRE (FREE PLAY — 20 PV)
   */
  function renderSkirmish(app, sk) {
    const profile = app.getProfile();
    const allDecks = MtgGame.Storage.getStandardDecks(profile);
    const collabFilter = sk.collabFilter || 'ALL';
    const colorFilter = sk.colorFilter || 'ALL';
    const collabList = ['ALL', 'Final Fantasy', 'Spider-Man', 'Lord of the Rings', 'Fallout', "Assassin's Creed", 'Warhammer 40K', 'Magic 2015'];

    const matchDeck = function (d) {
      if (collabFilter !== 'ALL' && d.collab !== collabFilter) return false;
      if (colorFilter !== 'ALL' && (!d.colors || d.colors.indexOf(colorFilter) === -1)) return false;
      return true;
    };

    const diffCards = Object.keys(MtgGame.DIFFICULTIES).map(function (k) {
      const d = MtgGame.DIFFICULTIES[k];
      return (
        '<button class="m15-choice' + (sk.difficulty === k ? ' selected' : '') + '" data-sk-diff="' + k + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
            '<strong style="color:' + d.color + ';">' + esc(d.name) + '</strong>' +
            '<span class="pill" style="color:' + d.color + ';">' + esc(d.badge) + '</span>' +
          '</div>' +
          '<div class="choice-sub">' + esc(d.description) + '</div>' +
        '</button>'
      );
    }).join('');

    const filteredPlayer = allDecks.filter(matchDeck);
    const playerDecks = (filteredPlayer.length ? filteredPlayer : allDecks).map(function (d) {
      const unlocked = sk.unlockAll || d.unlockedByDefault || d.id === 'deck-custom-std' || profile.unlockedDecks.indexOf(d.id) !== -1;
      const art = cardArt(d.heroCardId || 'cloud-ex-soldier');
      return (
        '<button class="m15-choice deck-art-choice' + (sk.playerDeckId === d.id ? ' selected' : '') + (unlocked ? '' : ' disabled') + '" data-sk-pdeck="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '" ' + (unlocked ? '' : 'disabled') + '>' +
          '<div class="deck-thumb" style="background-image:url(\'' + art + '\');"></div>' +
          '<div>' +
            '<div class="choice-title">' + esc(d.name) + '</div>' +
            '<div class="choice-sub" style="color:var(--t-accent);font-weight:600;">' + esc(d.archetype) + '</div>' +
            '<div class="choice-sub">' + esc(unlocked ? d.description : (d.unlockHint || 'Bloqueado')) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    const filteredBot = MtgGame.DECKS.filter(matchDeck);
    const botDecks = (filteredBot.length ? filteredBot : MtgGame.DECKS).map(function (d) {
      const art = cardArt(d.heroCardId || 'garruk-apex-predator');
      return (
        '<button class="m15-choice deck-art-choice' + (sk.botDeckId === d.id ? ' selected' : '') + '" data-sk-bdeck="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">' +
          '<div class="deck-thumb" style="background-image:url(\'' + art + '\');"></div>' +
          '<div>' +
            '<div class="choice-title">' + esc(d.name) + '</div>' +
            '<div class="choice-sub" style="color:#ef4444;">' + esc(d.archetype) + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    const personalities = [
      { id: 'balanced', name: 'Equilibrado' },
      { id: 'aggro', name: 'Agressivo' },
      { id: 'control', name: 'Controlador' },
      { id: 'midrange', name: 'Midrange' },
      { id: 'boss', name: 'Chefe Implacável' }
    ];

    const filterHtml =
      '<div class="m15-panel" style="margin-bottom:16px;">' +
        '<div class="zone-mini-label"><span>FILTRAR DECKS POR COLLAB &amp; COR (' + allDecks.length + ' DECKS DISPONÍVEIS)</span></div>' +
        '<div class="filter-bar" style="margin-top:8px;">' +
          collabList.map(function (c) {
            return '<button class="btn btn-sm ' + (collabFilter === c ? 'btn-primary' : '') + '" data-sk-collab="' + esc(c) + '">' + (c === 'ALL' ? 'Todas Collabs' : esc(c)) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="filter-bar" style="margin-top:6px;">' +
          '<button class="btn btn-sm ' + (colorFilter === 'ALL' ? 'btn-gold' : '') + '" data-sk-color="ALL">Todas Cores</button>' +
          ['W', 'U', 'B', 'R', 'G'].map(function (m) {
            const label = MtgGame.MANA_COLORS[m] ? MtgGame.MANA_COLORS[m].name : m;
            return '<button class="btn btn-sm ' + (colorFilter === m ? 'btn-gold' : '') + '" data-sk-color="' + m + '">' + MtgGame.manaImg(m, 'inline') + ' ' + label + '</button>';
          }).join('') +
        '</div>' +
      '</div>';

    return (
      '<div class="container">' +
        '<div class="m15-page-kicker">DUELO CONSTRUÍDO · 20 PONTOS DE VIDA · ' + allDecks.length + ' DECKS</div>' +
        '<h2 class="section-title">JOGO LIVRE CONTRA IA</h2>' +
        '<p class="section-sub">Confrontos entre Final Fantasy, Spider-Man, Senhor dos Anéis, Fallout, Assassin\'s Creed, Warhammer 40K e Magic 2015 — incluindo 1 deck de cada cor para cada collab!</p>' +

        '<div class="m15-panel" style="margin-bottom:16px;">' +
          '<div class="zone-mini-label"><span>1. DIFICULDADE DO PLANESWALKER BOT</span><span>4 NÍVEIS</span></div>' +
          '<div class="diff-grid">' + diffCards + '</div>' +
        '</div>' +

        filterHtml +

        '<div class="setup-grid">' +
          '<div class="m15-panel">' +
            '<div class="zone-mini-label"><span>2. SEU DECK</span><label style="cursor:pointer;color:var(--t-accent);"><input type="checkbox" id="sk-unlock-all" ' + (sk.unlockAll ? 'checked' : '') + '> Liberar todos</label></div>' +
            '<div class="deck-stack-list deck-scroll-box">' + playerDecks + '</div>' +
          '</div>' +

          '<div class="m15-panel">' +
            '<div class="zone-mini-label"><span>3. DECK &amp; ESTILO DO OPONENTE</span></div>' +
            '<div class="deck-stack-list deck-scroll-box">' + botDecks + '</div>' +
            '<div class="zone-mini-label" style="margin-top:14px;"><span>PERSONALIDADE DA IA</span></div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">' +
              personalities.map(function (p) {
                return '<button class="btn btn-sm ' + (sk.personality === p.id ? 'btn-primary' : '') + '" data-sk-pers="' + p.id + '">' + esc(p.name) + '</button>';
              }).join('') +
            '</div>' +
            '<div class="zone-mini-label" style="margin-top:14px;"><span>QUEM COMEÇA?</span></div>' +
            '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">' +
              '<button class="btn btn-sm ' + (sk.first === 'random' ? 'btn-gold' : '') + '" data-sk-first="random">Sorteio (d20)</button>' +
              '<button class="btn btn-sm ' + (sk.first === '0' ? 'btn-gold' : '') + '" data-sk-first="0">Você começa</button>' +
              '<button class="btn btn-sm ' + (sk.first === '1' ? 'btn-gold' : '') + '" data-sk-first="1">Bot começa</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div style="display:flex;justify-content:flex-end;">' +
          '<button class="btn btn-primary btn-lg" data-start-skirmish="1">' + ic('crossed-swords') + ' INICIAR DUELO NA ARENA</button>' +
        '</div>' +
      '</div>'
    );
  }

  /**
   * MODO COMMANDER (EDH — 40 PV · ZONA DE COMANDO · 21 DANO DE COMANDANTE)
   */
  function renderCommander(app, cmdState) {
    const profile = app.getProfile();
    const allCmd = MtgGame.Storage.getCommanderDecks(profile);

    const renderCmdCard = function (d, attrName, selectedId) {
      const cmdCard = MtgGame.CARDS_BY_ID[d.commanderId];
      const sel = selectedId === d.id ? ' selected' : '';
      return (
        '<button class="cmd-select-card' + sel + '" ' + attrName + '="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">' +
          (cmdCard ? '<img class="cmd-select-img" src="' + cmdCard.img + '" alt="' + esc(cmdCard.name) + '" data-zoom-card="' + cmdCard.id + '"/>' : '') +
          '<div class="cmd-select-meta">' +
            '<div class="cmd-collab-pill">' + esc(d.collab || 'Commander') + '</div>' +
            '<div class="choice-title">' + esc(d.name) + '</div>' +
            '<div class="choice-sub" style="color:var(--t-accent);font-weight:600;">' + esc(d.archetype) + '</div>' +
            '<div class="choice-sub">' + esc(d.description) + '</div>' +
          '</div>' +
        '</button>'
      );
    };

    const diffs = Object.keys(MtgGame.DIFFICULTIES).map(function (k) {
      const d = MtgGame.DIFFICULTIES[k];
      return '<button class="btn btn-sm ' + (cmdState.difficulty === k ? 'btn-primary' : '') + '" data-cmd-diff="' + k + '">' + esc(d.name) + '</button>';
    }).join('');

    return (
      '<div class="container">' +
        '<div class="m15-page-kicker">FORMATO EDH · 40 PONTOS DE VIDA · ZONA DE COMANDO · SINGLETON</div>' +
        '<h2 class="section-title">' + ic('crown') + ' MODO COMMANDER MULTIVERSO</h2>' +
        '<p class="section-sub">Seu Comandante lendário começa na Zona de Comando, volta para lá ao morrer (+2 mana de taxa) e vence imediatamente se causar <strong>21 de Dano de Comandante</strong>!</p>' +

        '<div class="m15-panel" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">' +
          '<div><strong>Dificuldade da IA:</strong> <span style="margin-left:8px;display:inline-flex;gap:6px;flex-wrap:wrap;">' + diffs + '</span></div>' +
          '<button class="btn btn-primary btn-lg" data-start-commander="1">' + ic('crown') + ' INICIAR DUELO COMMANDER (40 PV)</button>' +
        '</div>' +

        '<div class="setup-grid">' +
          '<div class="m15-panel">' +
            '<div class="zone-mini-label"><span>1. ESCOLHA SEU COMANDANTE</span><span>PASSA O MOUSE PARA ZOOM</span></div>' +
            '<div class="cmd-grid">' + allCmd.map(function (d) { return renderCmdCard(d, 'data-cmd-pdeck', cmdState.playerDeckId); }).join('') + '</div>' +
          '</div>' +

          '<div class="m15-panel">' +
            '<div class="zone-mini-label"><span>2. ESCOLHA O COMANDANTE RIVAL</span></div>' +
            '<div class="cmd-grid">' + MtgGame.COMMANDER_DECKS.map(function (d) { return renderCmdCard(d, 'data-cmd-bdeck', cmdState.botDeckId); }).join('') + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /**
   * VITRINE DE COLLABS (UNIVERSES BEYOND)
   */
  function renderCollabs(app, collabFilter) {
    const active = collabFilter || 'Final Fantasy';
    const tabs = MtgGame.COLLABS.map(function (col) {
      const cnt = MtgGame.CARDS.filter(function (c) { return c.collab === col.id; }).length;
      return (
        '<button class="btn btn-sm ' + (active === col.id ? 'btn-primary' : '') + '" data-collab-tab="' + esc(col.id) + '" style="border-color:' + col.color + ';">' +
          esc(col.label) + ' (' + cnt + ')' +
        '</button>'
      );
    }).join('');

    const filtered = MtgGame.CARDS.filter(function (c) { return c.collab === active; });
    return (
      '<div class="container">' +
        '<div class="m15-page-kicker">UNIVERSES BEYOND · CARDS REAIS SCRYFALL</div>' +
        '<h2 class="section-title">VITRINE DE COLLABS OFICIAIS</h2>' +
        '<p class="section-sub">Explore todas as ' + MtgGame.CARDS.length + ' cartas reais integradas ao motor. Passe o mouse para leitura rápida ou clique em qualquer carta para o Zoom 3D em tela cheia!</p>' +

        '<div class="filter-bar" style="margin-bottom:16px;">' + tabs + '</div>' +
        '<div class="collab-showcase-grid">' +
          filtered.map(function (c) {
            return (
              '<div class="showcase-card-item" data-zoom-card="' + c.id + '" data-inspect-card="' + c.id + '">' +
                '<img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy" />' +
                '<div class="showcase-card-foot">' +
                  '<strong>' + esc(c.name) + '</strong>' +
                  '<span>' + (c.canBeCommander ? '' + ic('crown') + ' Comandante' : esc(c.type)) + '</span>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  /**
   * DECKS, EDITOR (PADRÃO & COMMANDER) + BUSCA AO VIVO SCRYFALL
   */
  function renderDecks(app, dv) {
    const profile = app.getProfile();
    const allDecks = MtgGame.Storage.getStandardDecks(profile).concat(MtgGame.Storage.getCommanderDecks(profile));

    // Editor view
    if (dv.editing) {
      const draft = dv.draft;
      const val = MtgGame.validateDeck(draft);
      const isCmd = draft.mode === 'commander';
      const cmdCard = draft.commanderId ? MtgGame.CARDS_BY_ID[draft.commanderId] : null;
      const allowedColors = val.allowedColors || ['W', 'U', 'B', 'R', 'G'];

      const pool = MtgGame.CARDS.filter(function (c) {
        if (dv.collab !== 'ALL' && c.collab !== dv.collab) return false;
        if (dv.type !== 'ALL' && c.type !== dv.type) return false;
        if (dv.onlyCmd && !c.canBeCommander) return false;
        if (dv.search && c.name.toLowerCase().indexOf(dv.search.toLowerCase()) === -1) return false;
        if (isCmd && cmdCard && !dv.onlyCmd && MtgGame.BASIC_LAND_IDS.indexOf(c.id) === -1) {
          if (!MtgGame.isColorIdentityAllowed(c, allowedColors)) return false;
        }
        return true;
      });

      const listHtml = draft.cards.map(function (entry) {
        const c = MtgGame.CARDS_BY_ID[entry.id];
        if (!c) return '';
        return (
          '<div class="deck-row-item" data-zoom-card="' + c.id + '">' +
            '<span><strong>' + entry.count + 'x</strong> ' + esc(c.name) + '</span>' +
            '<span style="display:flex;gap:4px;align-items:center;">' +
              MtgGame.Art.renderManaPips(c.manaCost) +
              '<button class="btn btn-sm btn-danger" data-rem-card="' + c.id + '">-</button>' +
            '</span>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="container">' +
          '<div class="m15-page-head">' +
            '<div>' +
              '<div class="m15-page-kicker">FORJA DE GRIMÓRIO</div>' +
              '<h2 class="section-title">EDITOR DE DECK (' + (isCmd ? '' + ic('crown') + ' COMMANDER SINGLETON' : '' + ic('crossed-swords') + ' PADRÃO') + ')</h2>' +
            '</div>' +
            '<div style="display:flex;gap:8px;">' +
              '<button class="btn btn-primary" data-save-draft="1" ' + (val.valid ? '' : 'disabled') + '>SALVAR DECK (' + val.total + ' cartas)</button>' +
              '<button class="btn btn-danger" data-cancel-draft="1">CANCELAR</button>' +
            '</div>' +
          '</div>' +

          '<div class="collection-layout">' +
            '<div class="m15-panel">' +
              '<div class="filter-bar">' +
                '<input class="m15-input" id="deck-search-input" placeholder="Filtrar por nome..." value="' + esc(dv.search || '') + '"/>' +
                '<button class="btn btn-sm ' + (dv.collab === 'ALL' ? 'btn-primary' : '') + '" data-dv-collab="ALL">Todas Collabs</button>' +
                MtgGame.COLLABS.slice(0, 6).map(function (col) {
                  return '<button class="btn btn-sm ' + (dv.collab === col.id ? 'btn-primary' : '') + '" data-dv-collab="' + esc(col.id) + '">' + esc(col.label) + '</button>';
                }).join('') +
                (isCmd ? '<button class="btn btn-sm ' + (dv.onlyCmd ? 'btn-gold' : '') + '" data-dv-onlycmd="1">' + ic('crown') + ' Só Comandantes</button>' : '') +
              '</div>' +
              '<div class="card-grid">' +
                pool.slice(0, 80).map(function (c) {
                  return (
                    '<div class="editor-card-tile" data-zoom-card="' + c.id + '">' +
                      '<img src="' + c.img + '" alt="' + esc(c.name) + '" loading="lazy"/>' +
                      '<div class="editor-card-actions">' +
                        (isCmd && c.canBeCommander ? '<button class="btn btn-sm btn-gold" data-set-cmd="' + c.id + '">' + ic('crown') + ' CMD</button>' : '') +
                        '<button class="btn btn-sm btn-primary" data-add-card="' + c.id + '">+ ADD</button>' +
                      '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>' +
            '</div>' +

            '<div class="m15-panel">' +
              '<div class="zone-mini-label"><span>LISTA DO DECK</span><span>' + val.total + ' / 40-100</span></div>' +
              (isCmd && cmdCard
                ? '<div class="cmd-draft-banner" data-zoom-card="' + cmdCard.id + '">' + ic('crown') + ' Comandante: <strong>' + esc(cmdCard.name) + '</strong> (' + (cmdCard.colorIdentity.join('/') || 'C') + ')</div>'
                : '') +
              (val.errors.length ? '<div class="val-errors">' + val.errors.map(esc).join('<br/>') + '</div>' : '<div class="val-ok">' + ic('laurel-crown') + ' Deck válido e pronto para duelo!</div>') +
              '<div style="max-height:54vh;overflow-y:auto;margin-top:8px;">' + listHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // Main Decks + Live Scryfall Search View
    const currentDeck = allDecks.find(function (d) { return d.id === dv.deckId; }) || allDecks[0];
    const deckCardsHtml = (currentDeck.cards || []).map(function (entry) {
      const c = MtgGame.CARDS_BY_ID[entry.id];
      if (!c) return '';
      return (
        '<div class="deck-row-item" data-zoom-card="' + c.id + '">' +
          '<span><strong>' + entry.count + 'x</strong> ' + esc(c.name) + ' <small style="color:#9a8f80;">[' + esc(c.collab) + ']</small></span>' +
          '<span>' + MtgGame.Art.renderManaPips(c.manaCost) + '</span>' +
        '</div>'
      );
    }).join('');

    const scryHtml = (dv.scryfallResults || []).map(function (sc) {
      return (
        '<div class="showcase-card-item">' +
          '<img src="' + sc.img + '" alt="' + esc(sc.name) + '" loading="lazy"/>' +
          '<div class="showcase-card-foot"><strong>' + esc(sc.name) + '</strong><span>' + esc(sc.set) + '</span></div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="container">' +
        '<div class="m15-page-head">' +
          '<div>' +
            '<div class="m15-page-kicker">BIBLIOTECA PLANAR · ' + MtgGame.CARDS.length + ' CARDS REAIS</div>' +
            '<h2 class="section-title">MEUS DECKS &amp; EXPLORADOR SCRYFALL</h2>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<button class="btn btn-primary" data-new-draft="standard">' + ic('open-book') + ' EDITAR DECK PADRÃO</button>' +
            '<button class="btn btn-gold" data-new-draft="commander">' + ic('crown') + ' EDITAR DECK COMMANDER</button>' +
          '</div>' +
        '</div>' +

        '<div class="collection-layout" style="margin-bottom:20px;">' +
          '<div class="m15-panel">' +
            '<div class="zone-mini-label"><span>DECKS OFICIAIS (PADRÃO &amp; COMMANDER)</span><span>' + allDecks.length + ' DECKS</span></div>' +
            '<div class="deck-list-grid">' +
              allDecks.map(function (d) {
                return renderDeckBoxTile(d, 'data-view-deck', currentDeck.id === d.id, d.mode === 'commander');
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="m15-panel">' +
            '<div class="zone-mini-label"><span>' + esc(currentDeck.name) + '</span><span>' + (currentDeck.mode === 'commander' ? 'COMMANDER' : 'PADRÃO') + '</span></div>' +
            '<p style="font-size:12px;color:#b8aa98;margin:6px 0 10px;">' + esc(currentDeck.description) + '</p>' +
            (currentDeck.commanderId && MtgGame.CARDS_BY_ID[currentDeck.commanderId]
              ? '<div class="cmd-draft-banner" data-zoom-card="' + currentDeck.commanderId + '">' + ic('crown') + ' Comandante: <strong>' + esc(MtgGame.CARDS_BY_ID[currentDeck.commanderId].name) + '</strong></div>'
              : '') +
            '<div style="max-height:48vh;overflow-y:auto;">' + deckCardsHtml + '</div>' +
          '</div>' +
        '</div>' +

        // LIVE SCRYFALL SEARCH BOX (Search ANY real MTG card across the entire history of Magic!)
        '<div class="m15-panel">' +
          '<div class="zone-mini-label"><span>BUSCA AO VIVO NA API SCRYFALL (QUALQUER CARD REAL DE MAGIC!)</span><span>EX: "SPIDER-MAN", "SEPHIROTH", "CHOCOBO", "BLACK LOTUS"</span></div>' +
          '<div style="display:flex;gap:8px;margin-top:8px;">' +
            '<input class="m15-input" id="scryfall-live-query" style="flex:1;" placeholder="Digite o nome de qualquer card real ou collab (ex: Cloud, Spider-Man, Fallout, Bahamut)..." value="' + esc(dv.scryfallQuery || '') + '"/>' +
            '<button class="btn btn-primary" id="btn-scryfall-search">' + ic('magnifying-glass') + ' BUSCAR NO SCRYFALL</button>' +
          '</div>' +
          (dv.scryfallLoading ? '<p style="color:#f59e0b;margin-top:10px;">Consultando Scryfall...</p>' : '') +
          (scryHtml ? '<div class="collab-showcase-grid" style="margin-top:14px;">' + scryHtml + '</div>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function renderRulesModal() {
    return (
      '<div class="m15-modal-backdrop" id="rules-modal">' +
        '<div class="m15-modal-box rules-box">' +
          '<div class="m15-modal-kicker">MAGIC 2015 · GUIA DO PLANESWALKER</div>' +
          '<h2 class="m15-modal-title">REGRAS DE MAGIC &amp; COMMANDER</h2>' +
          '<div class="rules-content">' +
            '<h4>1. Estrutura do Turno</h4>' +
            '<p><strong>Desvirar &amp; Comprar:</strong> No início do turno, seus terrenos e criaturas desviram e você compra 1 carta.<br/>' +
            '<strong>Fase Principal 1:</strong> Baixe até <strong>1 Terreno</strong> por turno, conjure Criaturas, Feitiços, Equipamentos e Planeswalkers (o jogo vira a mana automaticamente!).<br/>' +
            '<strong>Combate:</strong> Clique em <em>Combate</em>, selecione suas criaturas prontas e confirme. O defensor escolhe bloqueadores e pode jogar <strong>Instantâneas</strong>.<br/>' +
            '<strong>Fase Principal 2 &amp; Fim:</strong> Conjure cartas restantes e passe o turno.</p>' +
            '<h4>2. Modo Commander (EDH)</h4>' +
            '<p>• Cada jogador começa com <strong>40 Pontos de Vida</strong> e seu <strong>Comandante Lendário</strong> na Zona de Comando.<br/>' +
            '• Sempre que o Comandante morrer ou for exilado, ele volta para a Zona de Comando (custando <strong>+2 mana</strong> a cada conjuração extra).<br/>' +
            '• <strong>Regra dos 21 de Dano:</strong> Se o seu Comandante causar <strong>21 ou mais de dano de combate</strong> no oponente, você vence instantaneamente!</p>' +
            '<h4>3. Palavras-Chave Implementadas</h4>' +
            '<p><strong>Flying (Voar)</strong>, <strong>Reach (Alcance)</strong>, <strong>First/Double Strike</strong>, <strong>Trample (Atropelar)</strong>, <strong>Lifelink</strong>, <strong>Deathtouch</strong>, <strong>Vigilance</strong>, <strong>Haste (Ímpeto)</strong>, <strong>Menace (Ameaçar — exige 2 bloqueadores)</strong>, <strong>Indestructible</strong>, <strong>Hexproof</strong> e <strong>Flash</strong>.</p>' +
            '<h4>4. Controles Estilo Xbox 360</h4>' +
            '<p>No menu inicial, use o mouse, <strong>Setas + Enter/Esc</strong> ou até um <strong>Controle Xbox</strong> conectado no PC! Passe o mouse sobre qualquer carta (ou segure o dedo no celular) para ver o card real ampliado.</p>' +
          '</div>' +
          '<button class="btn btn-primary" id="close-rules-btn" style="margin-top:12px;">ENTENDIDO (A)</button>' +
        '</div>' +
      '</div>'
    );
  }

  MtgGame.Screens = {
    renderHome: function (app) { return MtgGame.HomeView.render(app); },
    renderCampaign: renderCampaign,
    renderSkirmish: renderSkirmish,
    renderCommander: renderCommander,
    renderCollabs: renderCollabs,
    renderDecks: renderDecks,
    renderRulesModal: renderRulesModal
  };
})(window);
