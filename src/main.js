(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  let profile = MtgGame.Storage.load();
  let currentRoute = 'home';
  let toastTimer = null;
  let focusedTileIdx = 0;

  const skirmishState = {
    difficulty: 'mage',
    playerDeckId: profile.selectedDeckId || 'deck-ff-midgar',
    botDeckId: 'deck-spm-web',
    personality: 'balanced',
    first: 'random',
    unlockAll: true,
    collabFilter: 'ALL',
    colorFilter: 'ALL',
    pickingSide: 'p1'
  };

  const commanderState = {
    difficulty: 'planeswalker',
    playerDeckId: profile.selectedCommanderDeckId || 'cmd-cloud',
    botDeckId: 'cmd-spiderman'
  };

  const campaignState = {
    selectedChapterId: null
  };

  const deckPickerState = {
    returnRoute: 'campaign',
    returnLabel: 'VOLTAR AO CAPÍTULO',
    targetSlot: 'campaign', // 'campaign' | 'skirmish-player' | 'skirmish-bot'
    mode: 'standard',       // 'standard' | 'commander'
    heading: '',
    collab: null,
    color: 'ALL',
    currentDeckId: null,
    unlockAll: false
  };

  const deckViewState = {
    deckId: 'deck-ff-midgar',
    collab: 'ALL',
    type: 'ALL',
    search: '',
    onlyCmd: false,
    editing: false,
    draft: null,
    scryfallQuery: '',
    scryfallLoading: false,
    scryfallResults: []
  };

  let activeCollabTab = 'Final Fantasy';

  const app = {
    getProfile: function () { return profile; },
    toast: function (msg) {
      const old = document.querySelector('.toast');
      if (old) old.remove();
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = msg;
      document.body.appendChild(el);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.remove(); }, 2800);
    },
    openRulesModal: function () {
      const existing = document.getElementById('rules-modal');
      if (existing) existing.remove();
      const wrap = document.createElement('div');
      wrap.innerHTML = MtgGame.Screens.renderRulesModal();
      document.body.appendChild(wrap.firstChild);
      document.getElementById('close-rules-btn').addEventListener('click', function () {
        const m = document.getElementById('rules-modal');
        if (m) m.remove();
      });
      document.getElementById('rules-modal').addEventListener('click', function (ev) {
        if (ev.target.id === 'rules-modal') ev.target.remove();
      });
    },
    toggleFullscreen: function () {
      const docEl = document.documentElement;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
        if (req) Promise.resolve(req.call(docEl)).catch(function () {});
      } else {
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (ex) ex.call(document);
      }
    },
    navigate: function (route) {
      if (currentRoute === 'match' && route !== 'match') boardCtrl.stop();
      if (MtgGame.MenuCanvas && route !== 'home') MtgGame.MenuCanvas.stop();
      currentRoute = route;
      syncBodyClasses();
      renderNav();
      renderScreen();
      window.scrollTo(0, 0);
    },
    openDeckPicker: function (opts) {
      opts = opts || {};
      deckPickerState.returnRoute = opts.returnRoute || 'campaign';
      deckPickerState.returnLabel = opts.returnLabel || 'VOLTAR AO CAPÍTULO';
      deckPickerState.targetSlot = opts.targetSlot || 'campaign';
      deckPickerState.mode = opts.mode || 'standard';
      deckPickerState.heading = opts.heading || '';
      deckPickerState.unlockAll = !!opts.unlockAll;
      const curId = opts.currentDeckId || (deckPickerState.mode === 'commander' ? profile.selectedCommanderDeckId : profile.selectedDeckId);
      deckPickerState.currentDeckId = curId;
      const curDeck = MtgGame.Storage.getDeckById(profile, curId);
      deckPickerState.collab = (curDeck && curDeck.collab) ? curDeck.collab : 'Final Fantasy';
      deckPickerState.color = 'ALL';
      app.navigate('deck-picker');
    },
    launchChapter: function (chapterId) {
      const ch = MtgGame.CHAPTERS_BY_ID[chapterId];
      if (!ch) return;
      const isCmd = ch.mode === 'commander';
      const pDeck = MtgGame.Storage.getDeckById(profile, isCmd ? profile.selectedCommanderDeckId : profile.selectedDeckId);
      const bDeck = MtgGame.DECKS_BY_ID[ch.deckId];
      if (MtgGame.MenuCanvas) MtgGame.MenuCanvas.stop();
      currentRoute = 'match';
      syncBodyClasses();
      renderNav();
      boardCtrl.startMatch({
        mode: ch.mode || 'standard',
        chapterId: ch.id,
        rival: ch,
        difficulty: ch.difficulty,
        personality: ch.personality,
        playerDeck: pDeck,
        botDeck: bDeck
      });
    },
    launchSkirmish: function () {
      const pDeck = MtgGame.Storage.getDeckById(profile, skirmishState.playerDeckId);
      const bDeck = MtgGame.DECKS_BY_ID[skirmishState.botDeckId] || MtgGame.DECKS[1];
      const diff = MtgGame.DIFFICULTIES[skirmishState.difficulty];
      const forceFirst = skirmishState.first === '0' ? 0 : (skirmishState.first === '1' ? 1 : undefined);
      if (MtgGame.MenuCanvas) MtgGame.MenuCanvas.stop();
      currentRoute = 'match';
      syncBodyClasses();
      renderNav();
      boardCtrl.startMatch({
        mode: 'standard',
        botName: bDeck.name.split('(')[0].trim() + ' [' + diff.name + ']',
        difficulty: skirmishState.difficulty,
        personality: skirmishState.personality,
        playerDeck: pDeck,
        botDeck: bDeck,
        forceFirstPlayer: forceFirst
      });
    },
    launchCommander: function () {
      const pDeck = MtgGame.Storage.getDeckById(profile, commanderState.playerDeckId);
      const bDeck = MtgGame.DECKS_BY_ID[commanderState.botDeckId] || MtgGame.COMMANDER_DECKS[1];
      const cmdCard = MtgGame.CARDS_BY_ID[bDeck.commanderId];
      if (MtgGame.MenuCanvas) MtgGame.MenuCanvas.stop();
      currentRoute = 'match';
      syncBodyClasses();
      renderNav();
      boardCtrl.startMatch({
        mode: 'commander',
        botName: cmdCard ? cmdCard.name : bDeck.name,
        difficulty: commanderState.difficulty,
        personality: 'balanced',
        playerDeck: pDeck,
        botDeck: bDeck
      });
    }
  };

  function computeRouteTheme() {
    if (currentRoute === 'skirmish') {
      return MtgGame.themeIdForDeck(MtgGame.Storage.getDeckById(profile, skirmishState.playerDeckId));
    }
    if (currentRoute === 'commander') {
      return MtgGame.themeIdForDeck(MtgGame.Storage.getDeckById(profile, commanderState.playerDeckId));
    }
    if (currentRoute === 'deck-picker') {
      const map = {
        'Final Fantasy': 'crystal', 'Spider-Man': 'web', 'Lord of the Rings': 'ember',
        'Fallout': 'waste', "Assassin's Creed": 'creed', 'Warhammer 40K': 'imperium',
        'Doctor Who': 'crystal', 'Magic 2015': 'wild'
      };
      return map[deckPickerState.collab] || 'gold';
    }
    if (currentRoute === 'campaign') {
      const chMap = {
        'ch-shandalar': 'wild', 'ch-midgar': 'crystal', 'ch-newyork': 'symbiote',
        'ch-mordor': 'ember', 'ch-wasteland': 'waste', 'ch-vortex': 'void'
      };
      if (campaignState.selectedChapterId && chMap[campaignState.selectedChapterId]) {
        return chMap[campaignState.selectedChapterId];
      }
      return MtgGame.themeIdForDeck(MtgGame.Storage.getDeckById(profile, profile.selectedDeckId));
    }
    if (currentRoute === 'decks') {
      const d = MtgGame.Storage.getDeckById(profile, deckViewState.deckId);
      return MtgGame.themeIdForDeck(d);
    }
    if (currentRoute === 'collabs') {
      const map = {
        'Final Fantasy': 'crystal', 'Spider-Man': 'web', 'Lord of the Rings': 'ember',
        'Fallout': 'waste', "Assassin's Creed": 'creed', 'Warhammer 40K': 'imperium',
        'Doctor Who': 'crystal', 'Magic 2015': 'wild'
      };
      return map[activeCollabTab] || 'gold';
    }
    return 'gold';
  }

  function syncBodyClasses() {
    document.body.classList.toggle('route-home', currentRoute === 'home');
    document.body.classList.toggle('in-match', currentRoute === 'match');
    if (currentRoute !== 'home' && currentRoute !== 'match') {
      document.body.setAttribute('data-theme', computeRouteTheme());
    }
  }

  const boardCtrl = MtgGame.UI.createBoardController(app);

  function renderNav() {
    const brandIco = document.getElementById('brand-ico');
    if (brandIco && !brandIco.innerHTML) brandIco.innerHTML = MtgGame.icon('magic-portal');
    const nav = document.getElementById('topbar-nav');
    if (!nav) return;
    const ic = function (n) { return MtgGame.icon(n); };
    const muted = MtgGame.SFX.isMuted();
    const isFs = !!document.fullscreenElement;
    nav.innerHTML =
      '<button class="btn ' + (currentRoute === 'home' ? 'nav-active' : '') + '" data-nav="home">' + ic('castle') + 'INÍCIO</button>' +
      '<button class="btn ' + ((currentRoute === 'campaign' || (currentRoute === 'deck-picker' && deckPickerState.returnRoute === 'campaign')) ? 'nav-active' : '') + '" data-nav="campaign">' + ic('treasure-map') + 'HISTÓRIA</button>' +
      '<button class="btn ' + ((currentRoute === 'skirmish' || (currentRoute === 'deck-picker' && deckPickerState.returnRoute === 'skirmish')) ? 'nav-active' : '') + '" data-nav="skirmish">' + ic('crossed-swords') + 'JOGO LIVRE</button>' +
      '<button class="btn ' + (currentRoute === 'commander' ? 'nav-active' : '') + '" data-nav="commander">' + ic('crown') + 'COMMANDER</button>' +
      '<button class="btn ' + (currentRoute === 'collabs' ? 'nav-active' : '') + '" data-nav="collabs">' + ic('crystal-shine') + 'COLLABS</button>' +
      '<button class="btn ' + (currentRoute === 'decks' ? 'nav-active' : '') + '" data-nav="decks">' + ic('blacksmith') + 'DECKS</button>' +
      '<button class="btn btn-gold" data-open-rules="1">' + ic('open-book') + 'REGRAS</button>' +
      '<button class="btn btn-icon" id="btn-fs" title="' + (isFs ? 'Sair da Tela Cheia' : 'Tela Cheia') + '">' + ic('expand') + '</button>' +
      '<button class="btn btn-icon" id="btn-mute" title="Áudio">' + ic(muted ? 'speaker-off' : 'speaker') + '</button>';

    nav.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () { MtgGame.SFX.click(); app.navigate(b.getAttribute('data-nav')); });
    });
    nav.querySelector('[data-open-rules]').addEventListener('click', function () { MtgGame.SFX.click(); app.openRulesModal(); });
    document.getElementById('btn-fs').addEventListener('click', function () { MtgGame.SFX.click(); app.toggleFullscreen(); });
    document.getElementById('btn-mute').addEventListener('click', function () { MtgGame.SFX.toggleMute(); renderNav(); });
  }

  function renderScreen() {
    const root = document.getElementById('app-view');
    if (!root) return;
    syncBodyClasses();
    if (currentRoute === 'home') {
      if (MtgGame.HomeView) MtgGame.HomeView.reset();
      root.innerHTML = MtgGame.Screens.renderHome(app);
      const items = MtgGame.HomeView ? MtgGame.HomeView.items(app) : [];
      const activeItem = items[focusedTileIdx] || items[0];
      const startScene = activeItem ? (MtgGame.THEMES[activeItem.theme] || MtgGame.THEMES.gold).scene : 'gold';
      if (MtgGame.MenuCanvas) MtgGame.MenuCanvas.start('m15-menu-canvas', startScene);
      updateXboxFocus();
    } else if (currentRoute === 'campaign') {
      root.innerHTML = MtgGame.Screens.renderCampaign(app, campaignState);
      syncBodyClasses();
    } else if (currentRoute === 'deck-picker') {
      root.innerHTML = MtgGame.Screens.renderDeckPicker(app, deckPickerState);
      syncBodyClasses();
    } else if (currentRoute === 'skirmish') {
      root.innerHTML = MtgGame.Screens.renderSkirmish(app, skirmishState);
    } else if (currentRoute === 'commander') {
      root.innerHTML = MtgGame.Screens.renderCommander(app, commanderState);
    } else if (currentRoute === 'collabs') {
      root.innerHTML = MtgGame.Screens.renderCollabs(app, activeCollabTab);
    } else if (currentRoute === 'decks') {
      root.innerHTML = MtgGame.Screens.renderDecks(app, deckViewState);
    } else return;
    bindScreenEvents(root);
  }

  function updateXboxFocus() {
    if (currentRoute === 'home' && MtgGame.HomeView) {
      focusedTileIdx = MtgGame.HomeView.focus(focusedTileIdx, app);
    }
  }

  function runLiveScryfallSearch(query) {
    const q = (query || '').trim();
    if (!q) return;
    deckViewState.scryfallQuery = q;
    deckViewState.scryfallLoading = true;
    renderScreen();
    fetch('https://api.scryfall.com/cards/search?q=' + encodeURIComponent(q) + '&order=edhrec')
      .then(function (r) { return r.json(); })
      .then(function (data) {
        deckViewState.scryfallLoading = false;
        if (data && Array.isArray(data.data)) {
          deckViewState.scryfallResults = data.data.slice(0, 18).map(function (c) {
            const img = c.image_uris ? c.image_uris.normal : (c.card_faces && c.card_faces[0].image_uris ? c.card_faces[0].image_uris.normal : '');
            return { name: c.name, set: (c.set || '').toUpperCase(), img: img };
          }).filter(function (x) { return !!x.img; });
        } else {
          deckViewState.scryfallResults = [];
          app.toast('Nenhum card encontrado no Scryfall para "' + q + '".');
        }
        renderScreen();
      })
      .catch(function () {
        deckViewState.scryfallLoading = false;
        app.toast('Sem conexão com a API do Scryfall no momento.');
        renderScreen();
      });
  }

  function bindScreenEvents(root) {
    root.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); app.navigate(el.getAttribute('data-nav')); });
    });
    root.querySelectorAll('[data-open-rules]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); app.openRulesModal(); });
    });

    // Xbox 360 Home tile hover sound & focus sync
    root.querySelectorAll('.menu-item').forEach(function (tile) {
      tile.addEventListener('mouseenter', function () {
        const idx = parseInt(tile.getAttribute('data-menu-idx'), 10);
        if (!isNaN(idx) && idx !== focusedTileIdx) {
          focusedTileIdx = idx;
          updateXboxFocus();
          MtgGame.SFX.hover();
        }
      });
    });

    const homeFs = document.getElementById('home-btn-fs');
    if (homeFs) homeFs.addEventListener('click', function () { MtgGame.SFX.click(); app.toggleFullscreen(); });
    const homeMute = document.getElementById('home-btn-mute');
    if (homeMute) homeMute.addEventListener('click', function () { MtgGame.SFX.toggleMute(); renderScreen(); renderNav(); });

    // Campaign (Planar Atlas)
    root.querySelectorAll('[data-select-chapter]').forEach(function (el) {
      el.addEventListener('click', function () {
        const cid = el.getAttribute('data-select-chapter');
        if (!cid || campaignState.selectedChapterId === cid) return;
        MtgGame.SFX.click();
        campaignState.selectedChapterId = cid;
        renderScreen();
      });
    });
    root.querySelectorAll('[data-camp-step]').forEach(function (el) {
      el.addEventListener('click', function () {
        const dir = parseInt(el.getAttribute('data-camp-step'), 10) || 0;
        const chs = MtgGame.CAMPAIGN_CHAPTERS;
        const curIdx = Math.max(0, chs.findIndex(function (c) { return c.id === campaignState.selectedChapterId; }));
        const nextIdx = Math.max(0, Math.min(chs.length - 1, curIdx + dir));
        if (nextIdx !== curIdx) {
          MtgGame.SFX.hover();
          campaignState.selectedChapterId = chs[nextIdx].id;
          renderScreen();
        }
      });
    });
    root.querySelectorAll('[data-open-deck-picker]').forEach(function (el) {
      el.addEventListener('click', function () {
        MtgGame.SFX.click();
        const mode = el.getAttribute('data-open-deck-picker') || 'standard';
        const ch = MtgGame.CHAPTERS_BY_ID[campaignState.selectedChapterId];
        const planeShort = ch ? ch.plane.split('//')[0].split('·')[0].trim() : 'CAPÍTULO';
        app.openDeckPicker({
          returnRoute: 'campaign',
          returnLabel: 'VOLTAR A ' + planeShort,
          targetSlot: 'campaign',
          mode: mode,
          heading: mode === 'commander'
            ? 'ESCOLHA SEU COMANDANTE PARA WASTELAND (40 PV)'
            : 'ESCOLHA SEU GRIMÓRIO PARA ' + planeShort,
          currentDeckId: mode === 'commander' ? profile.selectedCommanderDeckId : profile.selectedDeckId
        });
      });
    });
    root.querySelectorAll('[data-launch-chapter]').forEach(function (el) {
      el.addEventListener('click', function () {
        MtgGame.SFX.commander();
        app.launchChapter(el.getAttribute('data-launch-chapter'));
      });
    });
    const resetBtn = root.querySelector('[data-reset-progress]');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      if (confirm('Resetar todo o progresso da Campanha?')) {
        profile = MtgGame.Storage.reset();
        campaignState.selectedChapterId = null;
        app.toast('Progresso da Campanha reiniciado.');
        renderScreen();
      }
    });

    // Dedicated Deck Picker Screen (by Collab & Color)
    root.querySelectorAll('[data-dp-back]').forEach(function (el) {
      el.addEventListener('click', function () {
        MtgGame.SFX.click();
        app.navigate(deckPickerState.returnRoute || 'campaign');
      });
    });
    root.querySelectorAll('[data-dp-collab]').forEach(function (el) {
      el.addEventListener('click', function () {
        MtgGame.SFX.click();
        deckPickerState.collab = el.getAttribute('data-dp-collab');
        renderScreen();
      });
    });
    root.querySelectorAll('[data-dp-color]').forEach(function (el) {
      el.addEventListener('click', function () {
        MtgGame.SFX.click();
        deckPickerState.color = el.getAttribute('data-dp-color');
        renderScreen();
      });
    });
    root.querySelectorAll('[data-dp-mode]').forEach(function (el) {
      el.addEventListener('click', function () {
        const nextMode = el.getAttribute('data-dp-mode');
        if (!nextMode || deckPickerState.mode === nextMode) return;
        MtgGame.SFX.click();
        deckPickerState.mode = nextMode;
        deckPickerState.currentDeckId = nextMode === 'commander' ? profile.selectedCommanderDeckId : profile.selectedDeckId;
        const d = MtgGame.Storage.getDeckById(profile, deckPickerState.currentDeckId);
        deckPickerState.collab = (d && d.collab) ? d.collab : 'Final Fantasy';
        deckPickerState.color = 'ALL';
        renderScreen();
      });
    });
    root.querySelectorAll('[data-dp-equip]').forEach(function (el) {
      el.addEventListener('click', function () {
        const pickedId = el.getAttribute('data-dp-equip');
        if (!pickedId) return;
        MtgGame.SFX.commander();
        const pickedDeck = MtgGame.Storage.getDeckById(profile, pickedId);
        if (deckPickerState.targetSlot === 'skirmish-player') {
          skirmishState.playerDeckId = pickedId;
        } else if (deckPickerState.targetSlot === 'skirmish-bot') {
          skirmishState.botDeckId = pickedId;
        } else if (deckPickerState.mode === 'commander') {
          profile.selectedCommanderDeckId = pickedId;
          MtgGame.Storage.save(profile);
        } else {
          profile.selectedDeckId = pickedId;
          MtgGame.Storage.save(profile);
        }
        if (pickedDeck) app.toast('Grimório equipado: ' + pickedDeck.name);
        app.navigate(deckPickerState.returnRoute || 'campaign');
      });
    });

    // Free Play (Versus Screen — Marvel vs Capcom × Magic 2015)
    root.querySelectorAll('[data-sk-focus-side]').forEach(function (el) {
      el.addEventListener('click', function () {
        const side = el.getAttribute('data-sk-focus-side');
        if (side && skirmishState.pickingSide !== side) {
          MtgGame.SFX.click();
          skirmishState.pickingSide = side;
          renderScreen();
        }
      });
    });
    root.querySelectorAll('[data-sk-roster]').forEach(function (el) {
      el.addEventListener('click', function () {
        const did = el.getAttribute('data-sk-roster');
        if (!did) return;
        MtgGame.SFX.click();
        if (skirmishState.pickingSide === 'cpu') {
          skirmishState.botDeckId = did;
        } else {
          skirmishState.playerDeckId = did;
        }
        renderScreen();
      });
      el.addEventListener('contextmenu', function (ev) {
        ev.preventDefault();
        const did = el.getAttribute('data-sk-roster');
        if (!did) return;
        MtgGame.SFX.click();
        skirmishState.botDeckId = did;
        renderScreen();
      });
    });
    root.querySelectorAll('[data-sk-cycle]').forEach(function (el) {
      el.addEventListener('click', function () {
        const parts = (el.getAttribute('data-sk-cycle') || '').split(':');
        const side = parts[0];
        const dir = parseInt(parts[1], 10) || 1;
        const pool = side === 'cpu'
          ? MtgGame.DECKS
          : MtgGame.Storage.getStandardDecks(profile).filter(function (d) {
              return skirmishState.unlockAll || d.unlockedByDefault || d.id === 'deck-custom-std' || profile.unlockedDecks.indexOf(d.id) !== -1;
            });
        if (!pool.length) return;
        const curId = side === 'cpu' ? skirmishState.botDeckId : skirmishState.playerDeckId;
        const idx = Math.max(0, pool.findIndex(function (d) { return d.id === curId; }));
        const next = pool[(idx + dir + pool.length) % pool.length];
        MtgGame.SFX.hover();
        if (side === 'cpu') skirmishState.botDeckId = next.id;
        else skirmishState.playerDeckId = next.id;
        renderScreen();
      });
    });
    root.querySelectorAll('[data-sk-random]').forEach(function (el) {
      el.addEventListener('click', function () {
        const which = el.getAttribute('data-sk-random');
        const pPool = MtgGame.Storage.getStandardDecks(profile).filter(function (d) {
          return skirmishState.unlockAll || d.unlockedByDefault || d.id === 'deck-custom-std' || profile.unlockedDecks.indexOf(d.id) !== -1;
        });
        const bPool = MtgGame.DECKS;
        MtgGame.SFX.click();
        if ((which === 'p1' || which === 'both') && pPool.length) {
          skirmishState.playerDeckId = pPool[Math.floor(Math.random() * pPool.length)].id;
        }
        if ((which === 'cpu' || which === 'both') && bPool.length) {
          let pick = bPool[Math.floor(Math.random() * bPool.length)];
          if (bPool.length > 1 && pick.id === skirmishState.playerDeckId) {
            pick = bPool[(bPool.indexOf(pick) + 1) % bPool.length];
          }
          skirmishState.botDeckId = pick.id;
        }
        renderScreen();
      });
    });
    root.querySelectorAll('[data-sk-swap]').forEach(function (el) {
      el.addEventListener('click', function () {
        MtgGame.SFX.click();
        const prevP = skirmishState.playerDeckId;
        const bExistsInP = MtgGame.Storage.getStandardDecks(profile).some(function (d) { return d.id === skirmishState.botDeckId; });
        const pExistsInB = MtgGame.DECKS.some(function (d) { return d.id === prevP; });
        if (bExistsInP && pExistsInB) {
          skirmishState.playerDeckId = skirmishState.botDeckId;
          skirmishState.botDeckId = prevP;
          renderScreen();
        }
      });
    });
    root.querySelectorAll('[data-sk-open-picker]').forEach(function (el) {
      el.addEventListener('click', function () {
        MtgGame.SFX.click();
        const isBot = el.getAttribute('data-sk-open-picker') === 'bot';
        app.openDeckPicker({
          returnRoute: 'skirmish',
          returnLabel: 'VOLTAR À TELA VERSUS',
          targetSlot: isBot ? 'skirmish-bot' : 'skirmish-player',
          mode: 'standard',
          unlockAll: isBot ? true : skirmishState.unlockAll,
          heading: isBot ? 'ESCOLHA O OPONENTE CPU (POR COLLAB & COR)' : 'ESCOLHA SEU CAMPEÃO 1P (POR COLLAB & COR)',
          currentDeckId: isBot ? skirmishState.botDeckId : skirmishState.playerDeckId
        });
      });
    });
    root.querySelectorAll('[data-sk-collab]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); skirmishState.collabFilter = el.getAttribute('data-sk-collab'); renderScreen(); });
    });
    root.querySelectorAll('[data-sk-color]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); skirmishState.colorFilter = el.getAttribute('data-sk-color'); renderScreen(); });
    });
    root.querySelectorAll('[data-sk-diff]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); skirmishState.difficulty = el.getAttribute('data-sk-diff'); renderScreen(); });
    });
    root.querySelectorAll('[data-sk-pdeck]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); skirmishState.playerDeckId = el.getAttribute('data-sk-pdeck'); renderScreen(); });
    });
    root.querySelectorAll('[data-sk-bdeck]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); skirmishState.botDeckId = el.getAttribute('data-sk-bdeck'); renderScreen(); });
    });
    root.querySelectorAll('[data-sk-pers]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); skirmishState.personality = el.getAttribute('data-sk-pers'); renderScreen(); });
    });
    root.querySelectorAll('[data-sk-first]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); skirmishState.first = el.getAttribute('data-sk-first'); renderScreen(); });
    });
    const unlockChk = document.getElementById('sk-unlock-all');
    if (unlockChk) unlockChk.addEventListener('change', function () { skirmishState.unlockAll = unlockChk.checked; renderScreen(); });
    const startSk = root.querySelector('[data-start-skirmish]');
    if (startSk) startSk.addEventListener('click', function () { MtgGame.SFX.commander(); app.launchSkirmish(); });

    // Commander Setup
    root.querySelectorAll('[data-cmd-diff]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); commanderState.difficulty = el.getAttribute('data-cmd-diff'); renderScreen(); });
    });
    root.querySelectorAll('[data-cmd-pdeck]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); commanderState.playerDeckId = el.getAttribute('data-cmd-pdeck'); renderScreen(); });
    });
    root.querySelectorAll('[data-cmd-bdeck]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); commanderState.botDeckId = el.getAttribute('data-cmd-bdeck'); renderScreen(); });
    });
    const startCmd = root.querySelector('[data-start-commander]');
    if (startCmd) startCmd.addEventListener('click', function () { MtgGame.SFX.commander(); app.launchCommander(); });

    // Collabs Showcase
    root.querySelectorAll('[data-collab-tab]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); activeCollabTab = el.getAttribute('data-collab-tab'); renderScreen(); });
    });

    // Decks & Editor
    root.querySelectorAll('[data-view-deck]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); deckViewState.deckId = el.getAttribute('data-view-deck'); renderScreen(); });
    });
    root.querySelectorAll('[data-new-draft]').forEach(function (el) {
      el.addEventListener('click', function () {
        const mode = el.getAttribute('data-new-draft');
        MtgGame.SFX.click();
        deckViewState.editing = true;
        deckViewState.onlyCmd = false;
        if (mode === 'commander') {
          const base = profile.customCommanderDeck || MtgGame.COMMANDER_DECKS[0];
          deckViewState.draft = JSON.parse(JSON.stringify(base));
          deckViewState.draft.id = 'deck-custom-cmd';
          deckViewState.draft.mode = 'commander';
          deckViewState.draft.name = 'Meu Commander Custom';
        } else {
          const base = profile.customStandardDeck || MtgGame.DECKS[0];
          deckViewState.draft = JSON.parse(JSON.stringify(base));
          deckViewState.draft.id = 'deck-custom-std';
          deckViewState.draft.mode = 'standard';
          deckViewState.draft.name = 'Meu Deck Padrão Custom';
        }
        renderScreen();
      });
    });
    const cancelDraft = root.querySelector('[data-cancel-draft]');
    if (cancelDraft) cancelDraft.addEventListener('click', function () { deckViewState.editing = false; renderScreen(); });

    const saveDraft = root.querySelector('[data-save-draft]');
    if (saveDraft) saveDraft.addEventListener('click', function () {
      const d = deckViewState.draft;
      if (!MtgGame.validateDeck(d).valid) return;
      if (d.mode === 'commander') {
        const cmd = MtgGame.CARDS_BY_ID[d.commanderId];
        d.colors = cmd && cmd.colorIdentity.length ? cmd.colorIdentity.slice() : ['W', 'U', 'B', 'R', 'G'];
        profile.customCommanderDeck = d;
        profile.selectedCommanderDeckId = d.id;
      } else {
        profile.customStandardDeck = d;
        profile.selectedDeckId = d.id;
      }
      MtgGame.Storage.save(profile);
      deckViewState.editing = false;
      deckViewState.deckId = d.id;
      app.toast('Deck salvo com sucesso!');
      renderScreen();
    });

    const searchInput = document.getElementById('deck-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        deckViewState.search = searchInput.value;
        renderScreen();
        const ni = document.getElementById('deck-search-input');
        if (ni) { ni.focus(); ni.setSelectionRange(ni.value.length, ni.value.length); }
      });
    }
    root.querySelectorAll('[data-dv-collab]').forEach(function (el) {
      el.addEventListener('click', function () { MtgGame.SFX.click(); deckViewState.collab = el.getAttribute('data-dv-collab'); renderScreen(); });
    });
    const onlyCmdBtn = root.querySelector('[data-dv-onlycmd]');
    if (onlyCmdBtn) onlyCmdBtn.addEventListener('click', function () { MtgGame.SFX.click(); deckViewState.onlyCmd = !deckViewState.onlyCmd; renderScreen(); });

    root.querySelectorAll('[data-set-cmd]').forEach(function (el) {
      el.addEventListener('click', function () {
        const cid = el.getAttribute('data-set-cmd');
        deckViewState.draft.commanderId = cid;
        deckViewState.draft.cards = deckViewState.draft.cards.filter(function (e) { return e.id !== cid; });
        MtgGame.SFX.commander();
        renderScreen();
      });
    });
    root.querySelectorAll('[data-add-card]').forEach(function (el) {
      el.addEventListener('click', function () {
        const cid = el.getAttribute('data-add-card');
        const d = deckViewState.draft;
        const isBasic = MtgGame.BASIC_LAND_IDS.indexOf(cid) !== -1;
        const maxCopy = d.mode === 'commander' ? (isBasic ? 30 : 1) : (isBasic ? 30 : 4);
        let entry = d.cards.find(function (e) { return e.id === cid; });
        if (entry) {
          if (entry.count >= maxCopy) { app.toast('Limite de cópias atingido para esta carta.'); return; }
          entry.count += 1;
        } else {
          d.cards.push({ id: cid, count: 1 });
        }
        MtgGame.SFX.click();
        renderScreen();
      });
    });
    root.querySelectorAll('[data-rem-card]').forEach(function (el) {
      el.addEventListener('click', function () {
        const cid = el.getAttribute('data-rem-card');
        const d = deckViewState.draft;
        const idx = d.cards.findIndex(function (e) { return e.id === cid; });
        if (idx === -1) return;
        d.cards[idx].count -= 1;
        if (d.cards[idx].count <= 0) d.cards.splice(idx, 1);
        MtgGame.SFX.click();
        renderScreen();
      });
    });

    const scryBtn = document.getElementById('btn-scryfall-search');
    const scryInput = document.getElementById('scryfall-live-query');
    if (scryBtn && scryInput) {
      scryBtn.addEventListener('click', function () { MtgGame.SFX.click(); runLiveScryfallSearch(scryInput.value); });
      scryInput.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') runLiveScryfallSearch(scryInput.value); });
    }
  }

  // Authentic Xbox 360 Magic 2015 Keyboard + Gamepad navigation!
  document.addEventListener('keydown', function (ev) {
    if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'TEXTAREA')) return;

    const rulesModal = document.getElementById('rules-modal');
    if (rulesModal && (ev.key === 'Escape' || ev.key === 'Enter')) {
      rulesModal.remove();
      return;
    }

    if (currentRoute === 'home') {
      const tiles = document.querySelectorAll('.menu-item');
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') {
        focusedTileIdx = (focusedTileIdx + 1) % tiles.length;
        updateXboxFocus();
        MtgGame.SFX.hover();
        ev.preventDefault();
      } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') {
        focusedTileIdx = (focusedTileIdx - 1 + tiles.length) % tiles.length;
        updateXboxFocus();
        MtgGame.SFX.hover();
        ev.preventDefault();
      } else if (ev.key === 'Enter' || ev.key === ' ') {
        if (tiles[focusedTileIdx]) tiles[focusedTileIdx].click();
        ev.preventDefault();
      } else if (ev.key === 'x' || ev.key === 'X') {
        MtgGame.SFX.click();
        app.navigate('commander');
      } else if (ev.key === 'y' || ev.key === 'Y') {
        MtgGame.SFX.click();
        app.openRulesModal();
      }
    } else if (currentRoute === 'campaign' && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) {
      const chs = MtgGame.CAMPAIGN_CHAPTERS;
      const curIdx = Math.max(0, chs.findIndex(function (c) { return c.id === campaignState.selectedChapterId; }));
      const delta = ev.key === 'ArrowRight' ? 1 : -1;
      const nextIdx = Math.max(0, Math.min(chs.length - 1, curIdx + delta));
      if (nextIdx !== curIdx) {
        MtgGame.SFX.hover();
        campaignState.selectedChapterId = chs[nextIdx].id;
        campaignState.armoryFormatOverride = null;
        renderScreen();
        ev.preventDefault();
      }
    } else if (currentRoute === 'deck-picker' && ev.key === 'Escape') {
      MtgGame.SFX.click();
      app.navigate(deckPickerState.returnRoute || 'campaign');
    } else if (currentRoute !== 'match' && ev.key === 'Escape') {
      MtgGame.SFX.click();
      app.navigate('home');
    }
  });

  // Lightweight Xbox Controller (HTML5 Gamepad API) poller for Home Menu!
  let lastPadMove = 0;
  function pollGamepad() {
    if (currentRoute === 'home' && navigator.getGamepads) {
      const pads = navigator.getGamepads();
      const pad = pads && pads[0];
      if (pad) {
        const now = Date.now();
        if (now - lastPadMove > 220) {
          const tiles = document.querySelectorAll('.menu-item');
          if (pad.axes[0] > 0.6 || pad.axes[1] > 0.6 || (pad.buttons[15] && pad.buttons[15].pressed)) {
            focusedTileIdx = (focusedTileIdx + 1) % tiles.length;
            updateXboxFocus();
            MtgGame.SFX.hover();
            lastPadMove = now;
          } else if (pad.axes[0] < -0.6 || pad.axes[1] < -0.6 || (pad.buttons[14] && pad.buttons[14].pressed)) {
            focusedTileIdx = (focusedTileIdx - 1 + tiles.length) % tiles.length;
            updateXboxFocus();
            MtgGame.SFX.hover();
            lastPadMove = now;
          } else if (pad.buttons[0] && pad.buttons[0].pressed) { // A button
            if (tiles[focusedTileIdx]) tiles[focusedTileIdx].click();
            lastPadMove = now + 180;
          } else if (pad.buttons[2] && pad.buttons[2].pressed) { // X button
            app.navigate('commander');
            lastPadMove = now + 180;
          } else if (pad.buttons[3] && pad.buttons[3].pressed) { // Y button
            app.openRulesModal();
            lastPadMove = now + 180;
          }
        }
      }
    }
    requestAnimationFrame(pollGamepad);
  }

  MtgGame.App = app;
  MtgGame.Board = boardCtrl;

  document.addEventListener('DOMContentLoaded', function () {
    const brand = document.getElementById('brand-home');
    if (brand) brand.addEventListener('click', function () { MtgGame.SFX.click(); app.navigate('home'); });
    document.addEventListener('fullscreenchange', function () { renderNav(); });
    syncBodyClasses();
    renderNav();
    renderScreen();
    requestAnimationFrame(pollGamepad);
  });
})(window);
