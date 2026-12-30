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

  function renderDeckBoxTile(d, dataAttr, isSelected, isCmd) {
    const heroId = deckHeroId(d);
    const artUrl = cardArt(heroId);
    const pips = (d.colors || []).slice(0, 5).map(function (c) { return MtgGame.manaImg(c, 'inline'); }).join('');
    return (
      '<button class="m15-choice deck-box-card' + (isSelected ? ' selected' : '') + '" ' + dataAttr + '="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">' +
        '<div class="deck-box-bg" style="background-image:url(\'' + artUrl + '\');"></div>' +
        '<div class="deck-box-scrim"></div>' +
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

  /**
   * MODO HISTÓRIA — MAPA PLANAR (ESTILO MAGIC 2015)
   */
  function renderCampaign(app) {
    const profile = app.getProfile();
    const stdDecks = MtgGame.Storage.getStandardDecks(profile).filter(function (d) {
      return d.id === 'deck-custom-std' || profile.unlockedDecks.indexOf(d.id) !== -1;
    });
    const cmdDecks = MtgGame.Storage.getCommanderDecks(profile);

    if (!stdDecks.some(function (d) { return d.id === profile.selectedDeckId; })) {
      profile.selectedDeckId = stdDecks[0].id;
      MtgGame.Storage.save(profile);
    }

    const deckSelector = stdDecks.map(function (d) {
      return renderDeckBoxTile(d, 'data-pick-camp-deck', d.id === profile.selectedDeckId, false);
    }).join('');

    const cmdSelector = cmdDecks.map(function (d) {
      return renderDeckBoxTile(d, 'data-pick-camp-cmd', d.id === profile.selectedCommanderDeckId, true);
    }).join('');

    const cardsHtml = MtgGame.CAMPAIGN_CHAPTERS.map(function (ch) {
      const beaten = profile.beatenChapters.indexOf(ch.id) !== -1;
      const unlocked = ch.stage === 1 || profile.beatenChapters.indexOf(MtgGame.CAMPAIGN_CHAPTERS[ch.stage - 2].id) !== -1;
      const diff = MtgGame.DIFFICULTIES[ch.difficulty];
      const artUrl = cardArt(ch.bossCardId);

      return (
        '<div class="m15-plane-card ' + (unlocked ? '' : 'locked') + (beaten ? ' beaten' : '') + '" data-theme="' + MtgGame.themeIdForDeck(MtgGame.DECKS_BY_ID[ch.deckId]) + '">' +
          '<div class="plane-art-banner" style="background-image:url(\'' + artUrl + '\');">' +
            '<div class="plane-art-overlay"></div>' +
            '<div class="plane-stage-pill">' + esc(ch.realmTag) + '</div>' +
            (beaten ? '<div class="plane-beaten-pill">CONQUISTADO ' + ic('laurel-crown') + '</div>' : '') +
            '<div class="plane-name">' + esc(ch.plane) + '</div>' +
          '</div>' +
          '<div class="plane-body">' +
            '<div class="plane-meta-row">' +
              '<strong>' + esc(ch.name) + '</strong>' +
              '<span class="pill" style="color:' + diff.color + ';">IA: ' + esc(diff.name) + '</span>' +
              (ch.mode === 'commander' ? '<span class="pill" style="color:#f59e0b;">' + ic('crown') + ' COMMANDER 40 PV</span>' : '') +
            '</div>' +
            '<div class="plane-quote">"' + esc(ch.quotes.intro) + '"</div>' +
            '<div class="plane-bio">' + esc(ch.bio) + '</div>' +
            '<div class="plane-reward">' + ic('falling-star') + ' Recompensa: ' + esc(ch.rewardText) + '</div>' +
            '<div class="plane-actions">' +
              (unlocked
                ? '<button class="btn ' + (beaten ? 'btn-gold' : 'btn-primary') + '" data-launch-chapter="' + ch.id + '">' + (beaten ? 'DUELAR NOVAMENTE' : 'VIAJAR AO PLANO ' + ic('crossed-swords') + '') + '</button>'
                : '<button class="btn" disabled>' + ic('padlock') + ' BLOQUEADO</button>') +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="container">' +
        '<div class="m15-page-head">' +
          '<div>' +
            '<div class="m15-page-kicker">MAGIC 2015 · MAPA PLANAR</div>' +
            '<h2 class="section-title">MODO HISTÓRIA: A CAÇADA PELO MULTIVERSO</h2>' +
            '<p class="section-sub">Atravesse 6 planos — de Shandalar a Midgar, Nova York, Mordor, Wasteland e o Vórtice Final!</p>' +
          '</div>' +
          '<button class="btn btn-sm btn-danger" data-reset-progress="1">RESETAR CAMPANHA</button>' +
        '</div>' +

        '<div class="m15-panel" style="margin-bottom:18px;">' +
          '<div class="zone-mini-label"><span>SEU DECK PADRÃO PARA A HISTÓRIA (CAP. 1-4 &amp; 6)</span><span>' + stdDecks.length + ' DISPONÍVEIS</span></div>' +
          '<div class="deck-list-grid">' + deckSelector + '</div>' +
          '<div class="zone-mini-label" style="margin-top:14px;"><span>SEU COMANDANTE PARA O CAPÍTULO 5 (WASTELAND COMMANDER)</span></div>' +
          '<div class="deck-list-grid">' + cmdSelector + '</div>' +
        '</div>' +

        '<div class="plane-grid">' + cardsHtml + '</div>' +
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
