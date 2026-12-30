(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  const BASIC_LAND_IDS = ['plains', 'island', 'swamp', 'mountain', 'forest', 'wastes'];

  /**
   * 6 STANDARD / STORY / FREE PLAY DECKS (40 cards, 20 Life)
   */
  const DECKS = [
    {
      id: 'deck-ff-midgar',
      mode: 'standard',
      collab: 'Final Fantasy',
      name: 'Midgar SOLDIER (Final Fantasy)',
      archetype: 'Naya R/G/W · Equipamentos & Heróis',
      colors: ['R', 'G', 'W'],
      heroCardId: 'cloud-ex-soldier',
      unlockedByDefault: true,
      description: 'Cloud, Tifa, Aerith, Lightning e a icônica Buster Sword. Equipamentos rápidos, Chocobos acelerando mana e Bahamut como finalizador.',
      cards: [
        { id: 'plains', count: 5 },
        { id: 'mountain', count: 5 },
        { id: 'forest', count: 5 },
        { id: 'command-tower', count: 2 },
        { id: 'zack-fair', count: 2 },
        { id: 'sazh-s-chocobo', count: 2 },
        { id: 'birds-of-paradise', count: 2 },
        { id: 'cloud-midgar-mercenary', count: 2 },
        { id: 'tifa-lockhart', count: 2 },
        { id: 'aerith-gainsborough', count: 2 },
        { id: 'lightning-army-of-one', count: 2 },
        { id: 'traveling-chocobo', count: 2 },
        { id: 'cloud-ex-soldier', count: 1 },
        { id: 'buster-sword', count: 2 },
        { id: 'swiftfoot-boots', count: 1 },
        { id: 'swords-to-plowshares', count: 2 },
        { id: 'summon-bahamut', count: 1 }
      ] // 40
    },
    {
      id: 'deck-spm-web',
      mode: 'standard',
      collab: 'Spider-Man',
      name: 'Aranhaverso: Nova York (Spider-Man)',
      archetype: 'Bant W/U/G · Controle de Teia & Tempo',
      colors: ['W', 'U', 'G'],
      heroCardId: 'peter-parker',
      unlockedByDefault: true,
      description: 'Peter Parker, Miles Morales, Spectacular Spider-Man, Spider-Woman e Spider-Sense. Prende inimigos, anula ameaças e ataca com evasão.',
      cards: [
        { id: 'plains', count: 5 },
        { id: 'island', count: 5 },
        { id: 'forest', count: 4 },
        { id: 'daily-bugle-building', count: 2 },
        { id: 'multiversal-passage', count: 1 },
        { id: 'aunt-may', count: 2 },
        { id: 'spectacular-spider-man', count: 2 },
        { id: 'peter-parker', count: 2 },
        { id: 'spider-ham-peter-porker', count: 2 },
        { id: 'spider-woman-stunning-savior', count: 2 },
        { id: 'sensational-spider-man', count: 2 },
        { id: 'iron-spider-stark-upgrade', count: 2 },
        { id: 'spider-man-peter-parker', count: 2 },
        { id: 'spider-man-miles-morales', count: 1 },
        { id: 'spider-sense', count: 3 },
        { id: 'strength-of-will', count: 2 },
        { id: 'peter-parker-s-camera', count: 1 }
      ] // 40
    },
    {
      id: 'deck-m15-garruk',
      mode: 'standard',
      collab: 'Magic 2015',
      name: 'Caçada de Garruk (Magic 2015)',
      archetype: 'Golgari B/G · Planeswalkers & Feras',
      colors: ['B', 'G'],
      heroCardId: 'garruk-apex-predator',
      unlockedByDefault: true,
      description: 'O deck clássico de Magic 2015! Acelera com Elvish Mystic e Nissa para conjurar Garruk, Apex Predator, Liliana Vess e Soul of Innistrad.',
      cards: [
        { id: 'swamp', count: 7 },
        { id: 'forest', count: 7 },
        { id: 'llanowar-wastes', count: 3 },
        { id: 'elvish-mystic', count: 3 },
        { id: 'llanowar-elves', count: 2 },
        { id: 'titanic-growth', count: 3 },
        { id: 'murder', count: 3 },
        { id: 'flesh-to-dust', count: 2 },
        { id: 'garruk-s-packleader', count: 2 },
        { id: 'nissa-s-expedition', count: 2 },
        { id: 'liliana-vess', count: 1 },
        { id: 'nissa-worldwaker', count: 1 },
        { id: 'soul-of-innistrad', count: 2 },
        { id: 'garruk-apex-predator', count: 1 },
        { id: 'in-garruk-s-wake', count: 1 }
      ] // 40
    },
    {
      id: 'deck-spm-symbiote',
      mode: 'standard',
      collab: 'Spider-Man',
      name: 'Simbiontes & Duende (Spider-Man)',
      archetype: 'Rakdos B/R · Agressivo & Dano Direto',
      colors: ['B', 'R'],
      heroCardId: 'venom-eddie-brock',
      unlockedByDefault: false,
      unlockHint: 'Derrote Duende Verde & Venom no Modo História',
      description: 'Venom, Carnage, Gwenom, Duende Verde e Electro queimam a mesa com Shock, Maximum Carnage e criaturas com Ameaçar.',
      cards: [
        { id: 'swamp', count: 7 },
        { id: 'mountain', count: 7 },
        { id: 'oscorp-industries', count: 2 },
        { id: 'multiversal-passage', count: 1 },
        { id: 'shock', count: 3 },
        { id: 'spider-punk', count: 2 },
        { id: 'shadow-of-the-goblin', count: 2 },
        { id: 'the-soul-stone', count: 2 },
        { id: 'electro-assaulting-battery', count: 2 },
        { id: 'agent-venom', count: 2 },
        { id: 'green-goblin-nemesis', count: 2 },
        { id: 'carnage-crimson-chaos', count: 2 },
        { id: 'gwenom-remorseless', count: 2 },
        { id: 'maximum-carnage', count: 2 },
        { id: 'venom-eddie-brock', count: 2 }
      ] // 40
    },
    {
      id: 'deck-ltr-ring',
      mode: 'standard',
      collab: 'Lord of the Rings',
      name: 'Sombras de Mordor (Senhor dos Anéis)',
      archetype: 'Grixis U/B/R · Nazgûl, Balrog & Sauron',
      colors: ['U', 'B', 'R'],
      heroCardId: 'sauron-the-dark-lord',
      unlockedByDefault: false,
      unlockHint: 'Derrote Sauron na Terra-Média no Modo História',
      description: 'O Um Anel, Nazgûl, Gandalf, O Balrog e Sauron, o Senhor do Escuro. Controle implacável e exércitos de Mordor.',
      cards: [
        { id: 'swamp', count: 6 },
        { id: 'mountain', count: 5 },
        { id: 'island', count: 4 },
        { id: 'command-tower', count: 2 },
        { id: 'gollum-patient-plotter', count: 2 },
        { id: 'call-of-the-ring', count: 2 },
        { id: 'nazg-l', count: 4 },
        { id: 'sauron-s-ransom', count: 2 },
        { id: 'saruman-s-trickery', count: 2 },
        { id: 'lightning-bolt', count: 2 },
        { id: 'the-one-ring', count: 2 },
        { id: 'one-ring-to-rule-them-all', count: 2 },
        { id: 'gandalf-the-grey', count: 2 },
        { id: 'sauron-the-dark-lord', count: 2 },
        { id: 'the-balrog-durin-s-bane', count: 1 }
      ] // 40
    },
    {
      id: 'deck-ff-sephiroth',
      mode: 'standard',
      collab: 'Final Fantasy',
      name: 'One-Winged Angel (Final Fantasy)',
      archetype: 'Grixis U/B/R · Vilões Lendários de FF',
      colors: ['U', 'B', 'R'],
      heroCardId: 'sephiroth-fabled-soldier',
      unlockedByDefault: false,
      unlockHint: 'Derrote Sephiroth no Capítulo Final do Modo História',
      description: 'Sephiroth, Kefka, Vivi Ornitier, Emet-Selch, Clive (Ifrit) e Summon: Bahamut. Drena vida, destrói criaturas e domina o late-game.',
      cards: [
        { id: 'swamp', count: 6 },
        { id: 'island', count: 5 },
        { id: 'mountain', count: 4 },
        { id: 'shivan-reef', count: 2 },
        { id: 'night-s-whisper', count: 2 },
        { id: 'an-offer-you-can-t-refuse', count: 2 },
        { id: 'reanimate', count: 2 },
        { id: 'sephiroth-fabled-soldier', count: 3 },
        { id: 'vivi-ornitier', count: 2 },
        { id: 'murderous-rider', count: 2 },
        { id: 'black-waltz-no-3', count: 2 },
        { id: 'emet-selch-of-the-third-seat', count: 2 },
        { id: 'kefka-court-mage', count: 2 },
        { id: 'clive-ifrit-s-dominant', count: 2 },
        { id: 'chaos-warp', count: 1 },
        { id: 'summon-bahamut', count: 1 }
      ] // 40
    }
  ];

  /**
   * 7 FULL COMMANDER (EDH) DECKS — 40 Life, Command Zone, Commander Tax +2, 21 Commander Damage, Singleton!
   */
  const COMMANDER_DECKS = [
    {
      id: 'cmd-cloud',
      mode: 'commander',
      collab: 'Final Fantasy',
      name: 'Cloud, Ex-SOLDIER (FF Commander)',
      commanderId: 'cloud-ex-soldier',
      colors: ['R', 'G', 'W'],
      archetype: 'Naya Equipamentos & Limit Break',
      unlockedByDefault: true,
      description: 'Comandante: Cloud, Ex-SOLDIER. Equipe Buster Sword, Swiftfoot Boots e Lightning Greaves para 21 de Dano de Comandante devastador!',
      cards: [
        { id: 'plains', count: 5 },
        { id: 'mountain', count: 5 },
        { id: 'forest', count: 5 },
        { id: 'command-tower', count: 1 },
        { id: 'multiversal-passage', count: 1 },
        { id: 'sol-ring', count: 1 },
        { id: 'arcane-signet', count: 1 },
        { id: 'buster-sword', count: 1 },
        { id: 'swiftfoot-boots', count: 1 },
        { id: 'lightning-greaves', count: 1 },
        { id: 'skullclamp', count: 1 },
        { id: 'zack-fair', count: 1 },
        { id: 'cloud-midgar-mercenary', count: 1 },
        { id: 'tifa-lockhart', count: 1 },
        { id: 'aerith-gainsborough', count: 1 },
        { id: 'lightning-army-of-one', count: 1 },
        { id: 'cid-freeflier-pilot', count: 1 },
        { id: 'tataru-taru', count: 1 },
        { id: 'bugenhagen-wise-elder', count: 1 },
        { id: 'traveling-chocobo', count: 1 },
        { id: 'sazh-s-chocobo', count: 1 },
        { id: 'birds-of-paradise', count: 1 },
        { id: 'clive-ifrit-s-dominant', count: 1 },
        { id: 'summon-bahamut', count: 1 },
        { id: 'swords-to-plowshares', count: 1 },
        { id: 'path-to-exile', count: 1 },
        { id: 'cultivate', count: 1 },
        { id: 'rampant-growth', count: 1 }
      ] // 39 + 1 Commander = 40
    },
    {
      id: 'cmd-spiderman',
      mode: 'commander',
      collab: 'Spider-Man',
      name: 'Cosmic Spider-Man (Aranhaverso 5C)',
      commanderId: 'cosmic-spider-man',
      colors: ['W', 'U', 'B', 'R', 'G'],
      archetype: '5 Cores WUBRG · Todos os Aranhas',
      unlockedByDefault: true,
      description: 'Comandante: Cosmic Spider-Man (5/5 Voar, Iniciativa, Vigilância, Vínculo com a Vida, Ímpeto). Reúne Peter, Miles, Gwen, 2099, Iron Spider e Venom!',
      cards: [
        { id: 'plains', count: 3 },
        { id: 'island', count: 3 },
        { id: 'swamp', count: 3 },
        { id: 'mountain', count: 3 },
        { id: 'forest', count: 3 },
        { id: 'command-tower', count: 1 },
        { id: 'daily-bugle-building', count: 1 },
        { id: 'multiversal-passage', count: 1 },
        { id: 'vibrant-cityscape', count: 1 },
        { id: 'sol-ring', count: 1 },
        { id: 'arcane-signet', count: 1 },
        { id: 'peter-parker', count: 1 },
        { id: 'miles-morales', count: 1 },
        { id: 'spectacular-spider-man', count: 1 },
        { id: 'spider-punk', count: 1 },
        { id: 'spider-ham-peter-porker', count: 1 },
        { id: 'spider-man-2099', count: 1 },
        { id: 'spider-woman-stunning-savior', count: 1 },
        { id: 'iron-spider-stark-upgrade', count: 1 },
        { id: 'ara-a-heart-of-the-spider', count: 1 },
        { id: 'ghost-spider-gwen-stacy', count: 1 },
        { id: 'spider-man-peter-parker', count: 1 },
        { id: 'spider-man-2099-miguel-o-hara', count: 1 },
        { id: 'spider-man-miles-morales', count: 1 },
        { id: 'anti-venom-horrifying-healer', count: 1 },
        { id: 'spider-sense', count: 1 },
        { id: 'strength-of-will', count: 1 },
        { id: 'shock', count: 1 },
        { id: 'cultivate', count: 1 }
      ] // 39 + 1 Commander = 40
    },
    {
      id: 'cmd-venom',
      mode: 'commander',
      collab: 'Spider-Man',
      name: 'Eddie Brock // Venom (Simbiontes)',
      commanderId: 'eddie-brock',
      colors: ['B', 'G', 'R'],
      archetype: 'Jund B/G/R · Simbiontes & Vilões',
      unlockedByDefault: true,
      description: 'Comandante: Eddie Brock // Venom, Lethal Protector. Poder brutal com Carnage, Gwenom, Duende Verde, Maximum Carnage e Garruk!',
      cards: [
        { id: 'swamp', count: 5 },
        { id: 'mountain', count: 5 },
        { id: 'forest', count: 5 },
        { id: 'command-tower', count: 1 },
        { id: 'llanowar-wastes', count: 1 },
        { id: 'sol-ring', count: 1 },
        { id: 'arcane-signet', count: 1 },
        { id: 'the-soul-stone', count: 1 },
        { id: 'agent-venom', count: 1 },
        { id: 'venom-eddie-brock', count: 1 },
        { id: 'venom-deadly-devourer', count: 1 },
        { id: 'gwenom-remorseless', count: 1 },
        { id: 'carnage-crimson-chaos', count: 1 },
        { id: 'green-goblin-nemesis', count: 1 },
        { id: 'grendel-spawn-of-knull', count: 1 },
        { id: 'electro-assaulting-battery', count: 1 },
        { id: 'spider-manifestation', count: 1 },
        { id: 'maximum-carnage', count: 1 },
        { id: 'shadow-of-the-goblin', count: 1 },
        { id: 'shock', count: 1 },
        { id: 'lightning-bolt', count: 1 },
        { id: 'murder', count: 1 },
        { id: 'go-for-the-throat', count: 1 },
        { id: 'dark-ritual', count: 1 },
        { id: 'cultivate', count: 1 },
        { id: 'rampant-growth', count: 1 },
        { id: 'titanic-growth', count: 1 },
        { id: 'garruk-apex-predator', count: 1 }
      ] // 39 + 1 Commander = 40
    },
    {
      id: 'cmd-sephiroth',
      mode: 'commander',
      collab: 'Final Fantasy',
      name: 'Sephiroth, Fabled SOLDIER',
      commanderId: 'sephiroth-fabled-soldier',
      colors: ['B'],
      archetype: 'Mono-Black · Dreno, Reanimação & Medo',
      unlockedByDefault: true,
      description: 'Comandante: Sephiroth, Fabled SOLDIER (Ameaçar, Vínculo com a Vida). Drena inimigos, reanima titãs e invoca Bahamut e Liliana Vess.',
      cards: [
        { id: 'swamp', count: 15 },
        { id: 'command-tower', count: 1 },
        { id: 'sol-ring', count: 1 },
        { id: 'arcane-signet', count: 1 },
        { id: 'the-soul-stone', count: 1 },
        { id: 'buster-sword', count: 1 },
        { id: 'swiftfoot-boots', count: 1 },
        { id: 'lightning-greaves', count: 1 },
        { id: 'dark-ritual', count: 1 },
        { id: 'reanimate', count: 1 },
        { id: 'night-s-whisper', count: 1 },
        { id: 'go-for-the-throat', count: 1 },
        { id: 'murder', count: 1 },
        { id: 'flesh-to-dust', count: 1 },
        { id: 'murderous-rider', count: 1 },
        { id: 'nazg-l', count: 1 },
        { id: 'gollum-patient-plotter', count: 1 },
        { id: 'liliana-vess', count: 1 },
        { id: 'soul-of-innistrad', count: 1 },
        { id: 'nightmare', count: 1 },
        { id: 'ultima-origin-of-oblivion', count: 1 },
        { id: 'solemn-simulacrum', count: 1 },
        { id: 'the-one-ring', count: 1 },
        { id: 'in-garruk-s-wake', count: 1 },
        { id: 'summon-bahamut', count: 1 }
      ] // 39 + 1 Commander = 40
    },
    {
      id: 'cmd-sauron',
      mode: 'commander',
      collab: 'Lord of the Rings',
      name: 'Sauron, the Dark Lord (Terra-Média)',
      commanderId: 'sauron-the-dark-lord',
      colors: ['U', 'B', 'R'],
      archetype: 'Grixis U/B/R · Mordor & O Um Anel',
      unlockedByDefault: true,
      description: 'Comandante: Sauron, the Dark Lord (7/6 Ameaçar). Comanda Nazgûl, O Balrog, O Um Anel, Saruman e magias sombrias.',
      cards: [
        { id: 'swamp', count: 6 },
        { id: 'mountain', count: 5 },
        { id: 'island', count: 4 },
        { id: 'command-tower', count: 1 },
        { id: 'shivan-reef', count: 1 },
        { id: 'sol-ring', count: 1 },
        { id: 'arcane-signet', count: 1 },
        { id: 'the-one-ring', count: 1 },
        { id: 'one-ring-to-rule-them-all', count: 1 },
        { id: 'call-of-the-ring', count: 1 },
        { id: 'glamdring', count: 1 },
        { id: 'mithril-coat', count: 1 },
        { id: 'gollum-patient-plotter', count: 1 },
        { id: 'nazg-l', count: 1 },
        { id: 'gandalf-the-grey', count: 1 },
        { id: 'the-balrog-durin-s-bane', count: 1 },
        { id: 'sauron-s-ransom', count: 1 },
        { id: 'saruman-s-trickery', count: 1 },
        { id: 'ringsight', count: 1 },
        { id: 'storm-of-saruman', count: 1 },
        { id: 'lightning-bolt', count: 1 },
        { id: 'counterspell', count: 1 },
        { id: 'murder', count: 1 },
        { id: 'brainstorm', count: 1 },
        { id: 'dark-ritual', count: 1 },
        { id: 'blasphemous-act', count: 1 },
        { id: 'living-death', count: 1 }
      ] // 39 + 1 Commander = 40
    },
    {
      id: 'cmd-dogmeat',
      mode: 'commander',
      collab: 'Fallout',
      name: 'Dogmeat, Ever Loyal (Fallout)',
      commanderId: 'dogmeat-ever-loyal',
      colors: ['R', 'G', 'W'],
      archetype: 'Naya Wasteland · Power Armor & Minutemen',
      unlockedByDefault: true,
      description: 'Comandante: Dogmeat, Ever Loyal. Explora a Wasteland com T-45 Power Armor, Pip-Boy 3000, Preston Garvey, Nuka-Cola e Power Fist!',
      cards: [
        { id: 'plains', count: 5 },
        { id: 'mountain', count: 5 },
        { id: 'forest', count: 5 },
        { id: 'command-tower', count: 1 },
        { id: 'treasure-vault', count: 1 },
        { id: 'sol-ring', count: 1 },
        { id: 'arcane-signet', count: 1 },
        { id: 'pip-boy-3000', count: 1 },
        { id: 't-45-power-armor', count: 1 },
        { id: 'power-fist', count: 1 },
        { id: 'nuka-cola-vending-machine', count: 1 },
        { id: 'codsworth-handy-helper', count: 1 },
        { id: 'yes-man-personal-securitron', count: 1 },
        { id: 'rose-cutthroat-raider', count: 1 },
        { id: 'preston-garvey-minuteman', count: 1 },
        { id: 'ayula-queen-among-bears', count: 1 },
        { id: 'open-the-vaults', count: 1 },
        { id: 'swiftfoot-boots', count: 1 },
        { id: 'swords-to-plowshares', count: 1 },
        { id: 'path-to-exile', count: 1 },
        { id: 'lightning-bolt', count: 1 },
        { id: 'cultivate', count: 1 },
        { id: 'rampant-growth', count: 1 },
        { id: 'llanowar-elves', count: 1 },
        { id: 'ajani-steadfast', count: 1 },
        { id: 'chandra-pyromaster', count: 1 },
        { id: 'serra-angel', count: 1 },
        { id: 'shivan-dragon', count: 1 }
      ] // 39 + 1 Commander = 40
    },
    {
      id: 'cmd-ezio',
      mode: 'commander',
      collab: "Assassin's Creed",
      name: 'Ezio Auditore (Irmandade 5C)',
      commanderId: 'ezio-auditore-da-firenze',
      colors: ['W', 'U', 'B', 'R', 'G'],
      archetype: '5 Cores · Assassinos & Relíquias Isu',
      unlockedByDefault: true,
      description: 'Comandante: Ezio Auditore da Firenze (Ameaçar, Toque Mortífero). Reúne Altaïr, Kassandra, Eivor, Edward Kenway, Hidden Blade e Maçã do Éden!',
      cards: [
        { id: 'plains', count: 3 },
        { id: 'island', count: 3 },
        { id: 'swamp', count: 4 },
        { id: 'mountain', count: 3 },
        { id: 'forest', count: 2 },
        { id: 'command-tower', count: 1 },
        { id: 'multiversal-passage', count: 1 },
        { id: 'sol-ring', count: 1 },
        { id: 'arcane-signet', count: 1 },
        { id: 'hidden-blade', count: 1 },
        { id: 'the-animus', count: 1 },
        { id: 'apple-of-eden-isu-relic', count: 1 },
        { id: 'the-revelations-of-ezio', count: 1 },
        { id: 'desmond-miles', count: 1 },
        { id: 'basim-ibn-ishaq', count: 1 },
        { id: 'senu-keen-eyed-protector', count: 1 },
        { id: 'alta-r-ibn-la-ahad', count: 1 },
        { id: 'kassandra-eagle-bearer', count: 1 },
        { id: 'haytham-kenway', count: 1 },
        { id: 'roshan-hidden-magister', count: 1 },
        { id: 'edward-kenway', count: 1 },
        { id: 'eivor-battle-ready', count: 1 },
        { id: 'ezio-blade-of-vengeance', count: 1 },
        { id: 'eivor-wolf-kissed', count: 1 },
        { id: 'marneus-calgar', count: 1 },
        { id: 'aragorn-the-uniter', count: 1 },
        { id: 'swords-to-plowshares', count: 1 },
        { id: 'counterspell', count: 1 },
        { id: 'murder', count: 1 }
      ] // 39 + 1 Commander = 40
    }
  ];

  function expandDeckList(deck) {
    const list = [];
    (deck.cards || []).forEach(function (entry) {
      for (let i = 0; i < entry.count; i++) list.push(entry.id);
    });
    return list;
  }

  function isColorIdentityAllowed(card, allowedColors) {
    const idCols = card.colorIdentity || [];
    for (let i = 0; i < idCols.length; i++) {
      if (allowedColors.indexOf(idCols[i]) === -1) return false;
    }
    return true;
  }

  function validateDeck(deck) {
    const errors = [];
    const isCmd = deck.mode === 'commander';
    let cmdCard = null;
    let allowedColors = ['W', 'U', 'B', 'R', 'G'];

    if (isCmd) {
      cmdCard = deck.commanderId ? MtgGame.CARDS_BY_ID[deck.commanderId] : null;
      if (!cmdCard || !cmdCard.canBeCommander) {
        errors.push('Modo Commander exige 1 Criatura Lendária como Comandante.');
      } else {
        allowedColors = cmdCard.colorIdentity.length ? cmdCard.colorIdentity.slice() : ['C'];
      }
    }

    let total = isCmd && cmdCard ? 1 : 0;
    const seen = {};
    (deck.cards || []).forEach(function (entry) {
      const card = MtgGame.CARDS_BY_ID[entry.id];
      if (!card) {
        errors.push('Carta não encontrada: ' + entry.id);
        return;
      }
      total += entry.count;
      const isBasic = BASIC_LAND_IDS.indexOf(card.id) !== -1;

      if (isCmd) {
        if (!isBasic && entry.count > 1) {
          errors.push('Regra Singleton (Commander): máximo 1 cópia de ' + card.name + '.');
        }
        if (card.id === deck.commanderId) {
          errors.push('O Comandante já fica na Zona de Comando, não no grimório.');
        }
        if (cmdCard && !isBasic && !isColorIdentityAllowed(card, allowedColors)) {
          errors.push(card.name + ' está fora da Identidade de Cor do Comandante (' + allowedColors.join('/') + ').');
        }
      } else {
        if (!isBasic && entry.count > 4) {
          errors.push('Máximo de 4 cópias por carta: ' + card.name + '.');
        }
      }
      seen[card.id] = true;
    });

    if (total < 40 || total > 100) {
      errors.push('O deck precisa ter entre 40 e 100 cartas (atual: ' + total + ').');
    }

    return { valid: errors.length === 0, errors: errors, total: total, allowedColors: allowedColors };
  }

  const DECKS_BY_ID = {};
  DECKS.concat(COMMANDER_DECKS).forEach(function (d) { DECKS_BY_ID[d.id] = d; });

  MtgGame.BASIC_LAND_IDS = BASIC_LAND_IDS;
  MtgGame.DECKS = DECKS;
  MtgGame.COMMANDER_DECKS = COMMANDER_DECKS;
  MtgGame.DECKS_BY_ID = DECKS_BY_ID;
  MtgGame.expandDeckList = expandDeckList;
  MtgGame.isColorIdentityAllowed = isColorIdentityAllowed;
  MtgGame.validateDeck = validateDeck;
})(window);
