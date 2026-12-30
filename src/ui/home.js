(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});
  const ic = function (n, c) { return MtgGame.icon(n, c); };
  const esc = function (s) { return MtgGame.UI.esc(s); };
  const artOf = function (id) { const c = MtgGame.CARDS_BY_ID[id]; return c ? (c.art || c.img) : ''; };

  function nextChapter(profile) {
    const n = (profile.beatenChapters || []).length;
    return MtgGame.CAMPAIGN_CHAPTERS[Math.min(MtgGame.CAMPAIGN_CHAPTERS.length - 1, n)];
  }

  function menuItems(app) {
    const profile = app.getProfile();
    const beaten = (profile.beatenChapters || []).length;
    const ch = nextChapter(profile);
    const chTheme = MtgGame.themeIdForDeck(MtgGame.DECKS_BY_ID[ch.deckId]);
    const showcaseCh = [ch.bossCardId].concat(MtgGame.THEMES[chTheme].showcase.filter(function (x) { return x !== ch.bossCardId; })).slice(0, 3);
    return [
      { key: 'campaign', nav: 'campaign', icon: 'treasure-map', title: beaten > 0 ? 'Continuar História' : 'Modo História',
        desc: 'Próximo plano: ' + ch.plane + ' · ' + beaten + '/' + MtgGame.CAMPAIGN_CHAPTERS.length, badge: ch.collab,
        theme: chTheme, art: ch.bossCardId, cards: [showcaseCh[1], showcaseCh[0], showcaseCh[2]], caption: ch.name },
      { key: 'skirmish', nav: 'skirmish', icon: 'crossed-swords', title: 'Jogo Livre',
        desc: 'Duelos 1×1 contra a IA com qualquer deck', theme: 'web', art: 'cosmic-spider-man',
        cards: ['miles-morales', 'peter-parker', 'eddie-brock'], caption: 'Aranhaverso' },
      { key: 'commander', nav: 'commander', icon: 'crown', title: 'Modo Commander',
        desc: '40 de vida · zona de comando · 21 de dano', theme: 'ember', art: 'sauron-the-dark-lord',
        cards: ['cloud-ex-soldier', 'sauron-the-dark-lord', 'cosmic-spider-man'], caption: 'Comandantes lendários' },
      { key: 'decks', nav: 'decks', icon: 'blacksmith', title: 'Meus Decks',
        desc: 'Editor, validação e busca ao vivo no Scryfall', theme: 'creed', art: 'ezio-auditore-da-firenze',
        cards: ['hidden-blade', 'ezio-auditore-da-firenze', 'alta-r-ibn-la-ahad'], caption: 'Forja de grimórios' },
      { key: 'collabs', nav: 'collabs', icon: 'crystal-shine', title: 'Coleções Collab',
        desc: 'Final Fantasy, Spider-Man, Senhor dos Anéis, Fallout…', theme: 'crystal', art: 'cloud-ex-soldier',
        cards: ['aerith-gainsborough', 'cloud-ex-soldier', 'buster-sword'], caption: 'Universes Beyond' },
      { key: 'rules', rules: true, icon: 'open-book', title: 'Regras & Ajuda',
        desc: 'Fases, combate, Commander e atalhos', theme: 'wild', art: 'garruk-apex-predator',
        cards: ['nissa-worldwaker', 'garruk-apex-predator', 'garruk-s-packleader'], caption: 'Guia do Planeswalker' }
    ];
  }

  function renderShowcase(item) {
    const th = MtgGame.THEMES[item.theme] || MtgGame.THEMES.gold;
    return (
      '<div class="sc-title"><div class="k">' + esc(th.name).toUpperCase() + '</div><div class="n">' + esc(item.caption || item.title) + '</div></div>' +
      '<div class="sc-fan">' + item.cards.map(function (id, i) {
        const c = MtgGame.CARDS_BY_ID[id];
        if (!c) return '';
        return '<div class="sc-card c' + i + '" data-inspect-card="' + id + '"><img src="' + c.img + '" alt="' + esc(c.name) + '" draggable="false"/></div>';
      }).join('') + '</div>'
    );
  }

  function render(app) {
    const profile = app.getProfile();
    const items = menuItems(app);
    const first = items[0];
    const muted = MtgGame.SFX.isMuted();
    const isFs = !!document.fullscreenElement;

    return (
      '<section class="home" id="home-root" data-theme="' + first.theme + '">' +
        '<div class="home-art" id="home-art"><div class="slide on" style="background-image:url(\'' + artOf(first.art) + '\')"></div><div class="slide"></div></div>' +
        '<div class="home-tint"></div>' +
        '<canvas class="home-canvas" id="m15-menu-canvas"></canvas>' +
        '<div class="home-vignette"></div>' +

        '<header class="home-head">' +
          '<div><div class="logo">' + ic('magic-portal') +
            '<div class="logo-text"><div class="l1">MULTIVERSE</div><div class="l2">DUELS</div></div></div>' +
            '<div class="logo-sub">Magic · Collabs · Commander</div></div>' +
          '<div class="profile-chip">' +
            '<div class="profile-card"><div class="pn">' + esc(profile.gamertag || 'PLANESWALKER') + '</div>' +
            '<div class="pr">' + esc(MtgGame.Storage.getTitle(profile)) + ' · ' + profile.wins + 'V ' + profile.losses + 'D</div></div>' +
            '<button class="btn btn-icon" id="home-btn-fs" title="Tela cheia">' + ic('expand') + '</button>' +
            '<button class="btn btn-icon" id="home-btn-mute" title="Áudio">' + ic(muted ? 'speaker-off' : 'speaker') + '</button>' +
          '</div>' +
        '</header>' +

        '<div class="home-body">' +
          '<nav class="home-menu" id="home-menu">' + items.map(function (it, i) {
            return '<button class="menu-item' + (i === 0 ? ' focused' : '') + '" data-menu-idx="' + i + '" ' + (it.rules ? 'data-open-rules="1"' : 'data-nav="' + it.nav + '"') + '>' +
              '<span class="mi-ico">' + ic(it.icon) + '</span>' +
              '<span><span class="mi-title">' + esc(it.title) + '</span>' + (it.badge ? '<span class="mi-badge">' + esc(it.badge).toUpperCase() + '</span>' : '') +
              '<div class="mi-desc">' + esc(it.desc) + '</div></span>' +
              '<span class="mi-chev">' + ic('play-button') + '</span>' +
            '</button>';
          }).join('') + '</nav>' +
          '<div class="home-showcase" id="home-showcase">' + renderShowcase(first) + '</div>' +
        '</div>' +

        '<footer class="home-foot">' +
          '<div class="prompts">' +
            '<span class="prompt"><span class="key">↑ ↓</span> Navegar</span>' +
            '<span class="prompt"><span class="key">ENTER</span> Selecionar</span>' +
            '<span class="prompt"><span class="key">ESC</span> Voltar</span>' +
            '<span class="prompt"><span class="key">X</span> Commander</span>' +
            '<span class="prompt"><span class="key">Y</span> Regras</span>' +
            '<span class="prompt"><span class="key">Z</span> / botão direito: ampliar carta</span>' +
          '</div>' +
          '<div class="credit-tag">Cartas e arte: Scryfall · projeto de fã sem fins comerciais</div>' +
        '</footer>' +
      '</section>'
    );
  }

  let lastIdx = -1;
  let slideFlip = false;
  function focus(idx, app) {
    const items = menuItems(app);
    idx = Math.max(0, Math.min(items.length - 1, idx));
    const root = document.getElementById('home-root');
    if (!root) return idx;
    const it = items[idx];
    document.querySelectorAll('.menu-item').forEach(function (b, i) { b.classList.toggle('focused', i === idx); });
    if (idx === lastIdx) return idx;
    lastIdx = idx;
    root.setAttribute('data-theme', it.theme);
    if (MtgGame.MenuCanvas) MtgGame.MenuCanvas.setScene((MtgGame.THEMES[it.theme] || MtgGame.THEMES.gold).scene);
    const slides = document.querySelectorAll('#home-art .slide');
    if (slides.length === 2) {
      slideFlip = !slideFlip;
      const nxt = slides[slideFlip ? 1 : 0], cur = slides[slideFlip ? 0 : 1];
      nxt.style.backgroundImage = "url('" + artOf(it.art) + "')";
      nxt.classList.add('on'); cur.classList.remove('on');
    }
    const sc = document.getElementById('home-showcase');
    if (sc) sc.innerHTML = renderShowcase(it);
    return idx;
  }
  function reset() { lastIdx = -1; slideFlip = false; }

  MtgGame.HomeView = { render: render, focus: focus, reset: reset, items: menuItems };
})(window);
