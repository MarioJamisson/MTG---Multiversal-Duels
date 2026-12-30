(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});
  const KEY = 'mtg_2015_multiverse_duels_v1';

  function defaultProfile() {
    return {
      gamertag: 'PLANESWALKER',
      wins: 0,
      losses: 0,
      commanderWins: 0,
      gold: 1000,
      beatenChapters: [],
      unlockedDecks: ['deck-ff-midgar', 'deck-spm-web', 'deck-m15-garruk'],
      selectedDeckId: 'deck-ff-midgar',
      selectedCommanderDeckId: 'cmd-cloud',
      customStandardDeck: null,
      customCommanderDeck: null
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      const prof = raw ? Object.assign(defaultProfile(), JSON.parse(raw)) : defaultProfile();
      // Ensure every deck marked unlockedByDefault is available even for existing saves
      (MtgGame.DECKS || []).forEach(function (d) {
        if (d.unlockedByDefault && prof.unlockedDecks.indexOf(d.id) === -1) prof.unlockedDecks.push(d.id);
      });
      return prof;
    } catch (e) {
      return defaultProfile();
    }
  }

  function save(profile) {
    try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (e) {}
  }

  function reset() {
    const fresh = defaultProfile();
    save(fresh);
    return fresh;
  }

  function getTitle(profile) {
    const n = (profile.beatenChapters || []).length;
    if (n >= 6) return 'Lenda do Multiverso';
    if (n >= 5) return 'Comandante da Wasteland';
    if (n >= 4) return 'Portador do Anel';
    if (n >= 3) return 'Defensor do Aranhaverso';
    if (n >= 2) return 'SOLDIER de Primeira Classe';
    if (n >= 1) return 'Caçador de Shandalar';
    return 'Centelha Desperta';
  }

  function getStandardDecks(profile) {
    const list = MtgGame.DECKS.slice();
    if (profile.customStandardDeck && MtgGame.validateDeck(profile.customStandardDeck).valid) {
      list.push(profile.customStandardDeck);
    }
    return list;
  }

  function getCommanderDecks(profile) {
    const list = MtgGame.COMMANDER_DECKS.slice();
    if (profile.customCommanderDeck && MtgGame.validateDeck(profile.customCommanderDeck).valid) {
      list.push(profile.customCommanderDeck);
    }
    return list;
  }

  function getDeckById(profile, id) {
    if (profile.customStandardDeck && profile.customStandardDeck.id === id) return profile.customStandardDeck;
    if (profile.customCommanderDeck && profile.customCommanderDeck.id === id) return profile.customCommanderDeck;
    return MtgGame.DECKS_BY_ID[id] || MtgGame.DECKS[0];
  }

  MtgGame.Storage = {
    load: load,
    save: save,
    reset: reset,
    getTitle: getTitle,
    getStandardDecks: getStandardDecks,
    getCommanderDecks: getCommanderDecks,
    getDeckById: getDeckById
  };
})(window);
