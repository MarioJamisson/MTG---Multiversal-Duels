(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  const BASIC_LAND_IDS = ['plains', 'island', 'swamp', 'mountain', 'forest', 'wastes'];

  /**
   * 36 STANDARD DECKS: 6 Iconic Multicolor Decks + 30 Mono-Color Collab Decks (W/U/B/R/G x 6 Collabs!)
   */
  const DECKS = [
  {
    "id": "deck-ff-midgar",
    "mode": "standard",
    "collab": "Final Fantasy",
    "name": "Midgar SOLDIER (Final Fantasy)",
    "archetype": "Naya R/G/W · Equipamentos & Heróis",
    "colors": [
      "R",
      "G",
      "W"
    ],
    "heroCardId": "cloud-ex-soldier",
    "unlockedByDefault": true,
    "description": "Cloud, Tifa, Aerith, Lightning e a icônica Buster Sword. Equipamentos rápidos, Chocobos acelerando mana e Bahamut como finalizador.",
    "cards": [
      {
        "id": "plains",
        "count": 5
      },
      {
        "id": "mountain",
        "count": 5
      },
      {
        "id": "forest",
        "count": 5
      },
      {
        "id": "command-tower",
        "count": 2
      },
      {
        "id": "zack-fair",
        "count": 2
      },
      {
        "id": "sazh-s-chocobo",
        "count": 2
      },
      {
        "id": "birds-of-paradise",
        "count": 2
      },
      {
        "id": "cloud-midgar-mercenary",
        "count": 2
      },
      {
        "id": "tifa-lockhart",
        "count": 2
      },
      {
        "id": "aerith-gainsborough",
        "count": 2
      },
      {
        "id": "lightning-army-of-one",
        "count": 2
      },
      {
        "id": "traveling-chocobo",
        "count": 2
      },
      {
        "id": "cloud-ex-soldier",
        "count": 1
      },
      {
        "id": "buster-sword",
        "count": 2
      },
      {
        "id": "swiftfoot-boots",
        "count": 1
      },
      {
        "id": "swords-to-plowshares",
        "count": 2
      },
      {
        "id": "summon-bahamut",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-spm-web",
    "mode": "standard",
    "collab": "Spider-Man",
    "name": "Aranhaverso: Nova York (Spider-Man)",
    "archetype": "Bant W/U/G · Controle de Teia & Tempo",
    "colors": [
      "W",
      "U",
      "G"
    ],
    "heroCardId": "peter-parker",
    "unlockedByDefault": true,
    "description": "Peter Parker, Miles Morales, Spectacular Spider-Man, Spider-Woman e Spider-Sense. Prende inimigos, anula ameaças e ataca com evasão.",
    "cards": [
      {
        "id": "plains",
        "count": 5
      },
      {
        "id": "island",
        "count": 5
      },
      {
        "id": "forest",
        "count": 4
      },
      {
        "id": "daily-bugle-building",
        "count": 2
      },
      {
        "id": "multiversal-passage",
        "count": 1
      },
      {
        "id": "aunt-may",
        "count": 2
      },
      {
        "id": "spectacular-spider-man",
        "count": 2
      },
      {
        "id": "peter-parker",
        "count": 2
      },
      {
        "id": "spider-ham-peter-porker",
        "count": 2
      },
      {
        "id": "spider-woman-stunning-savior",
        "count": 2
      },
      {
        "id": "sensational-spider-man",
        "count": 2
      },
      {
        "id": "iron-spider-stark-upgrade",
        "count": 2
      },
      {
        "id": "spider-man-peter-parker",
        "count": 2
      },
      {
        "id": "spider-man-miles-morales",
        "count": 1
      },
      {
        "id": "spider-sense",
        "count": 3
      },
      {
        "id": "strength-of-will",
        "count": 2
      },
      {
        "id": "peter-parker-s-camera",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-m15-garruk",
    "mode": "standard",
    "collab": "Magic 2015",
    "name": "Caçada de Garruk (Magic 2015)",
    "archetype": "Golgari B/G · Planeswalkers & Feras",
    "colors": [
      "B",
      "G"
    ],
    "heroCardId": "garruk-apex-predator",
    "unlockedByDefault": true,
    "description": "O deck clássico de Magic 2015! Acelera com Elvish Mystic e Nissa para conjurar Garruk, Apex Predator, Liliana Vess e Soul of Innistrad.",
    "cards": [
      {
        "id": "swamp",
        "count": 7
      },
      {
        "id": "forest",
        "count": 7
      },
      {
        "id": "llanowar-wastes",
        "count": 3
      },
      {
        "id": "elvish-mystic",
        "count": 3
      },
      {
        "id": "llanowar-elves",
        "count": 2
      },
      {
        "id": "titanic-growth",
        "count": 3
      },
      {
        "id": "murder",
        "count": 3
      },
      {
        "id": "flesh-to-dust",
        "count": 2
      },
      {
        "id": "garruk-s-packleader",
        "count": 2
      },
      {
        "id": "nissa-s-expedition",
        "count": 2
      },
      {
        "id": "liliana-vess",
        "count": 1
      },
      {
        "id": "nissa-worldwaker",
        "count": 1
      },
      {
        "id": "soul-of-innistrad",
        "count": 2
      },
      {
        "id": "garruk-apex-predator",
        "count": 1
      },
      {
        "id": "in-garruk-s-wake",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-spm-symbiote",
    "mode": "standard",
    "collab": "Spider-Man",
    "name": "Simbiontes & Duende (Spider-Man)",
    "archetype": "Rakdos B/R · Agressivo & Dano Direto",
    "colors": [
      "B",
      "R"
    ],
    "heroCardId": "venom-eddie-brock",
    "unlockedByDefault": false,
    "unlockHint": "Derrote Duende Verde & Venom no Modo História",
    "description": "Venom, Carnage, Gwenom, Duende Verde e Electro queimam a mesa com Shock, Maximum Carnage e criaturas com Ameaçar.",
    "cards": [
      {
        "id": "swamp",
        "count": 7
      },
      {
        "id": "mountain",
        "count": 7
      },
      {
        "id": "oscorp-industries",
        "count": 2
      },
      {
        "id": "multiversal-passage",
        "count": 1
      },
      {
        "id": "shock",
        "count": 3
      },
      {
        "id": "spider-punk",
        "count": 2
      },
      {
        "id": "shadow-of-the-goblin",
        "count": 2
      },
      {
        "id": "the-soul-stone",
        "count": 2
      },
      {
        "id": "electro-assaulting-battery",
        "count": 2
      },
      {
        "id": "agent-venom",
        "count": 2
      },
      {
        "id": "green-goblin-nemesis",
        "count": 2
      },
      {
        "id": "carnage-crimson-chaos",
        "count": 2
      },
      {
        "id": "gwenom-remorseless",
        "count": 2
      },
      {
        "id": "maximum-carnage",
        "count": 2
      },
      {
        "id": "venom-eddie-brock",
        "count": 2
      }
    ]
  },
  {
    "id": "deck-ltr-ring",
    "mode": "standard",
    "collab": "Lord of the Rings",
    "name": "Sombras de Mordor (Senhor dos Anéis)",
    "archetype": "Grixis U/B/R · Nazgûl, Balrog & Sauron",
    "colors": [
      "U",
      "B",
      "R"
    ],
    "heroCardId": "sauron-the-dark-lord",
    "unlockedByDefault": false,
    "unlockHint": "Derrote Sauron na Terra-Média no Modo História",
    "description": "O Um Anel, Nazgûl, Gandalf, O Balrog e Sauron, o Senhor do Escuro. Controle implacável e exércitos de Mordor.",
    "cards": [
      {
        "id": "swamp",
        "count": 6
      },
      {
        "id": "mountain",
        "count": 5
      },
      {
        "id": "island",
        "count": 4
      },
      {
        "id": "command-tower",
        "count": 2
      },
      {
        "id": "gollum-patient-plotter",
        "count": 2
      },
      {
        "id": "call-of-the-ring",
        "count": 2
      },
      {
        "id": "nazg-l",
        "count": 4
      },
      {
        "id": "sauron-s-ransom",
        "count": 2
      },
      {
        "id": "saruman-s-trickery",
        "count": 2
      },
      {
        "id": "lightning-bolt",
        "count": 2
      },
      {
        "id": "the-one-ring",
        "count": 2
      },
      {
        "id": "one-ring-to-rule-them-all",
        "count": 2
      },
      {
        "id": "gandalf-the-grey",
        "count": 2
      },
      {
        "id": "sauron-the-dark-lord",
        "count": 2
      },
      {
        "id": "the-balrog-durin-s-bane",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ff-sephiroth",
    "mode": "standard",
    "collab": "Final Fantasy",
    "name": "One-Winged Angel (Final Fantasy)",
    "archetype": "Grixis U/B/R · Vilões Lendários de FF",
    "colors": [
      "U",
      "B",
      "R"
    ],
    "heroCardId": "sephiroth-fabled-soldier",
    "unlockedByDefault": false,
    "unlockHint": "Derrote Sephiroth no Capítulo Final do Modo História",
    "description": "Sephiroth, Kefka, Vivi Ornitier, Emet-Selch, Clive (Ifrit) e Summon: Bahamut. Drena vida, destrói criaturas e domina o late-game.",
    "cards": [
      {
        "id": "swamp",
        "count": 6
      },
      {
        "id": "island",
        "count": 5
      },
      {
        "id": "mountain",
        "count": 4
      },
      {
        "id": "shivan-reef",
        "count": 2
      },
      {
        "id": "night-s-whisper",
        "count": 2
      },
      {
        "id": "an-offer-you-can-t-refuse",
        "count": 2
      },
      {
        "id": "reanimate",
        "count": 2
      },
      {
        "id": "sephiroth-fabled-soldier",
        "count": 3
      },
      {
        "id": "vivi-ornitier",
        "count": 2
      },
      {
        "id": "murderous-rider",
        "count": 2
      },
      {
        "id": "black-waltz-no-3",
        "count": 2
      },
      {
        "id": "emet-selch-of-the-third-seat",
        "count": 2
      },
      {
        "id": "kefka-court-mage",
        "count": 2
      },
      {
        "id": "clive-ifrit-s-dominant",
        "count": 2
      },
      {
        "id": "chaos-warp",
        "count": 1
      },
      {
        "id": "summon-bahamut",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ff-w",
    "mode": "standard",
    "collab": "Final Fantasy",
    "name": "Final Fantasy: Branco (Luz & Guarda)",
    "archetype": "Mono-Branco (W) · Ordem, Proteção & Combate",
    "colors": [
      "W"
    ],
    "heroCardId": "zack-fair",
    "unlockedByDefault": true,
    "description": "Deck Mono-Branco oficial de Final Fantasy com Zack Fair, Authority of the Consuls, Dispatch, Path to Exile e mais cartas temáticas.",
    "cards": [
      {
        "id": "plains",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "zack-fair",
        "count": 3
      },
      {
        "id": "authority-of-the-consuls",
        "count": 2
      },
      {
        "id": "dispatch",
        "count": 2
      },
      {
        "id": "path-to-exile",
        "count": 2
      },
      {
        "id": "swords-to-plowshares",
        "count": 2
      },
      {
        "id": "cid-freeflier-pilot",
        "count": 2
      },
      {
        "id": "cloud-midgar-mercenary",
        "count": 2
      },
      {
        "id": "tataru-taru",
        "count": 2
      },
      {
        "id": "puresteel-paladin",
        "count": 2
      },
      {
        "id": "aerith-gainsborough",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 2
      },
      {
        "id": "lightning-greaves",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ff-u",
    "mode": "standard",
    "collab": "Final Fantasy",
    "name": "Final Fantasy: Azul (Arcano & Controle)",
    "archetype": "Mono-Azul (U) · Controle, Evasão & Compras",
    "colors": [
      "U"
    ],
    "heroCardId": "y-shtola-rhul",
    "unlockedByDefault": true,
    "description": "Deck Mono-Azul oficial de Final Fantasy com An Offer You Can't Refuse, Snapcaster Mage, Chasm Skulker, Propaganda e mais cartas temáticas.",
    "cards": [
      {
        "id": "island",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "an-offer-you-can-t-refuse",
        "count": 3
      },
      {
        "id": "snapcaster-mage",
        "count": 2
      },
      {
        "id": "chasm-skulker",
        "count": 2
      },
      {
        "id": "propaganda",
        "count": 2
      },
      {
        "id": "archmage-emeritus",
        "count": 2
      },
      {
        "id": "pull-from-tomorrow",
        "count": 2
      },
      {
        "id": "rite-of-replication",
        "count": 2
      },
      {
        "id": "the-water-crystal",
        "count": 2
      },
      {
        "id": "inexorable-tide",
        "count": 2
      },
      {
        "id": "y-shtola-rhul",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 2
      },
      {
        "id": "lightning-greaves",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ff-b",
    "mode": "standard",
    "collab": "Final Fantasy",
    "name": "Final Fantasy: Preto (Sombras & Dreno)",
    "archetype": "Mono-Preto (B) · Remoção, Dreno & Ameaça",
    "colors": [
      "B"
    ],
    "heroCardId": "sephiroth-fabled-soldier",
    "unlockedByDefault": true,
    "description": "Deck Mono-Preto oficial de Final Fantasy com Stitcher's Supplier, Reanimate, Night's Whisper, Sephiroth, Fabled SOLDIER e mais cartas temáticas.",
    "cards": [
      {
        "id": "swamp",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "stitcher-s-supplier",
        "count": 3
      },
      {
        "id": "reanimate",
        "count": 2
      },
      {
        "id": "night-s-whisper",
        "count": 2
      },
      {
        "id": "sephiroth-fabled-soldier",
        "count": 2
      },
      {
        "id": "morbid-opportunist",
        "count": 2
      },
      {
        "id": "murderous-rider",
        "count": 2
      },
      {
        "id": "bastion-of-remembrance",
        "count": 2
      },
      {
        "id": "pitiless-plunderer",
        "count": 2
      },
      {
        "id": "exsanguinate",
        "count": 2
      },
      {
        "id": "snuff-out",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 2
      },
      {
        "id": "lightning-greaves",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ff-r",
    "mode": "standard",
    "collab": "Final Fantasy",
    "name": "Final Fantasy: Vermelho (Fúria & Chama)",
    "archetype": "Mono-Vermelho (R) · Agressivo, Dano Direto & Ímpeto",
    "colors": [
      "R"
    ],
    "heroCardId": "gogo-mysterious-mime",
    "unlockedByDefault": true,
    "description": "Deck Mono-Vermelho oficial de Final Fantasy com Vandalblast, Sabotender, Professional Face-Breaker, Chaos Warp e mais cartas temáticas.",
    "cards": [
      {
        "id": "mountain",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "vandalblast",
        "count": 3
      },
      {
        "id": "sabotender",
        "count": 2
      },
      {
        "id": "professional-face-breaker",
        "count": 2
      },
      {
        "id": "chaos-warp",
        "count": 2
      },
      {
        "id": "laughing-mad",
        "count": 2
      },
      {
        "id": "gogo-mysterious-mime",
        "count": 2
      },
      {
        "id": "anger",
        "count": 2
      },
      {
        "id": "big-score",
        "count": 2
      },
      {
        "id": "the-fire-crystal",
        "count": 2
      },
      {
        "id": "clive-ifrit-s-dominant",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 2
      },
      {
        "id": "lightning-greaves",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ff-g",
    "mode": "standard",
    "collab": "Final Fantasy",
    "name": "Final Fantasy: Verde (Força & Selva)",
    "archetype": "Mono-Verde (G) · Aceleração de Mana & Titãs",
    "colors": [
      "G"
    ],
    "heroCardId": "bugenhagen-wise-elder",
    "unlockedByDefault": true,
    "description": "Deck Mono-Verde oficial de Final Fantasy com Birds of Paradise, Sazh's Chocobo, Hardened Scales, Bugenhagen, Wise Elder e mais cartas temáticas.",
    "cards": [
      {
        "id": "forest",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "birds-of-paradise",
        "count": 3
      },
      {
        "id": "sazh-s-chocobo",
        "count": 2
      },
      {
        "id": "hardened-scales",
        "count": 2
      },
      {
        "id": "bugenhagen-wise-elder",
        "count": 2
      },
      {
        "id": "tifa-lockhart",
        "count": 2
      },
      {
        "id": "incubation-druid",
        "count": 2
      },
      {
        "id": "farseek",
        "count": 2
      },
      {
        "id": "nature-s-lore",
        "count": 2
      },
      {
        "id": "rampant-growth",
        "count": 2
      },
      {
        "id": "three-visits",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 2
      },
      {
        "id": "lightning-greaves",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-spm-w",
    "mode": "standard",
    "collab": "Spider-Man",
    "name": "Spider-Man: Branco (Luz & Guarda)",
    "archetype": "Mono-Branco (W) · Ordem, Proteção & Combate",
    "colors": [
      "W"
    ],
    "heroCardId": "aunt-may",
    "unlockedByDefault": true,
    "description": "Deck Mono-Branco oficial de Spider-Man com Aunt May, Spectacular Spider-Man, Costume Closet, Spectacular Tactics e mais cartas temáticas.",
    "cards": [
      {
        "id": "plains",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "aunt-may",
        "count": 3
      },
      {
        "id": "spectacular-spider-man",
        "count": 2
      },
      {
        "id": "costume-closet",
        "count": 2
      },
      {
        "id": "spectacular-tactics",
        "count": 2
      },
      {
        "id": "sudden-strike",
        "count": 2
      },
      {
        "id": "mj-rising-star",
        "count": 2
      },
      {
        "id": "silver-sable-mercenary-leader",
        "count": 2
      },
      {
        "id": "spider-man-web-slinger",
        "count": 2
      },
      {
        "id": "web-up",
        "count": 2
      },
      {
        "id": "spider-uk",
        "count": 1
      },
      {
        "id": "peter-parker-s-camera",
        "count": 2
      },
      {
        "id": "iron-spider-stark-upgrade",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-spm-u",
    "mode": "standard",
    "collab": "Spider-Man",
    "name": "Spider-Man: Azul (Arcano & Controle)",
    "archetype": "Mono-Azul (U) · Controle, Evasão & Compras",
    "colors": [
      "U"
    ],
    "heroCardId": "lady-octopus-inspired-inventor",
    "unlockedByDefault": true,
    "description": "Deck Mono-Azul oficial de Spider-Man com Lady Octopus, Inspired Inventor, Secret Identity, Spider-Man No More, Spider-Sense e mais cartas temáticas.",
    "cards": [
      {
        "id": "island",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "lady-octopus-inspired-inventor",
        "count": 3
      },
      {
        "id": "secret-identity",
        "count": 2
      },
      {
        "id": "spider-man-no-more",
        "count": 2
      },
      {
        "id": "spider-sense",
        "count": 2
      },
      {
        "id": "unstable-experiment",
        "count": 2
      },
      {
        "id": "amazing-acrobatics",
        "count": 2
      },
      {
        "id": "hide-on-the-ceiling",
        "count": 2
      },
      {
        "id": "chameleon-master-of-disguise",
        "count": 2
      },
      {
        "id": "lyla-holographic-assistant",
        "count": 2
      },
      {
        "id": "mysterio-master-of-illusion",
        "count": 1
      },
      {
        "id": "peter-parker-s-camera",
        "count": 2
      },
      {
        "id": "iron-spider-stark-upgrade",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-spm-b",
    "mode": "standard",
    "collab": "Spider-Man",
    "name": "Spider-Man: Preto (Sombras & Dreno)",
    "archetype": "Mono-Preto (B) · Remoção, Dreno & Ameaça",
    "colors": [
      "B"
    ],
    "heroCardId": "agent-venom",
    "unlockedByDefault": true,
    "description": "Deck Mono-Preto oficial de Spider-Man com The Soul Stone, Agent Venom, Tombstone, Career Criminal, Parker Luck e mais cartas temáticas.",
    "cards": [
      {
        "id": "swamp",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "the-soul-stone",
        "count": 3
      },
      {
        "id": "agent-venom",
        "count": 2
      },
      {
        "id": "tombstone-career-criminal",
        "count": 2
      },
      {
        "id": "parker-luck",
        "count": 2
      },
      {
        "id": "risky-research",
        "count": 2
      },
      {
        "id": "the-death-of-gwen-stacy",
        "count": 2
      },
      {
        "id": "grendel-spawn-of-knull",
        "count": 2
      },
      {
        "id": "morlun-devourer-of-spiders",
        "count": 2
      },
      {
        "id": "black-cat-cunning-thief",
        "count": 2
      },
      {
        "id": "gwenom-remorseless",
        "count": 1
      },
      {
        "id": "peter-parker-s-camera",
        "count": 2
      },
      {
        "id": "iron-spider-stark-upgrade",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-spm-r",
    "mode": "standard",
    "collab": "Spider-Man",
    "name": "Spider-Man: Vermelho (Fúria & Chama)",
    "archetype": "Mono-Vermelho (R) · Agressivo, Dano Direto & Ímpeto",
    "colors": [
      "R"
    ],
    "heroCardId": "hobgoblin-mantled-marauder",
    "unlockedByDefault": true,
    "description": "Deck Mono-Vermelho oficial de Spider-Man com Heroes' Hangout, Shock, Hobgoblin, Mantled Marauder, Spider-Punk e mais cartas temáticas.",
    "cards": [
      {
        "id": "mountain",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "heroes-hangout",
        "count": 3
      },
      {
        "id": "shock",
        "count": 2
      },
      {
        "id": "hobgoblin-mantled-marauder",
        "count": 2
      },
      {
        "id": "spider-punk",
        "count": 2
      },
      {
        "id": "pumpkin-bombs",
        "count": 2
      },
      {
        "id": "romantic-rendezvous",
        "count": 2
      },
      {
        "id": "shadow-of-the-goblin",
        "count": 2
      },
      {
        "id": "electro-assaulting-battery",
        "count": 2
      },
      {
        "id": "j-jonah-jameson",
        "count": 2
      },
      {
        "id": "spider-gwen-free-spirit",
        "count": 1
      },
      {
        "id": "peter-parker-s-camera",
        "count": 2
      },
      {
        "id": "iron-spider-stark-upgrade",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-spm-g",
    "mode": "standard",
    "collab": "Spider-Man",
    "name": "Spider-Man: Verde (Força & Selva)",
    "archetype": "Mono-Verde (G) · Aceleração de Mana & Titãs",
    "colors": [
      "G"
    ],
    "heroCardId": "spider-ham-peter-porker",
    "unlockedByDefault": true,
    "description": "Deck Mono-Verde oficial de Spider-Man com Radioactive Spider, Spider-Ham, Peter Porker, Spiders-Man, Heroic Horde, Strength of Will e mais cartas temáticas.",
    "cards": [
      {
        "id": "forest",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "radioactive-spider",
        "count": 3
      },
      {
        "id": "spider-ham-peter-porker",
        "count": 2
      },
      {
        "id": "spiders-man-heroic-horde",
        "count": 2
      },
      {
        "id": "strength-of-will",
        "count": 2
      },
      {
        "id": "sandman-shifting-scoundrel",
        "count": 2
      },
      {
        "id": "kapow",
        "count": 2
      },
      {
        "id": "lizard-connors-s-curse",
        "count": 2
      },
      {
        "id": "wall-crawl",
        "count": 2
      },
      {
        "id": "spider-man-brooklyn-visionary",
        "count": 2
      },
      {
        "id": "spider-man-miles-morales",
        "count": 1
      },
      {
        "id": "peter-parker-s-camera",
        "count": 2
      },
      {
        "id": "iron-spider-stark-upgrade",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ltr-w",
    "mode": "standard",
    "collab": "Lord of the Rings",
    "name": "Senhor dos Anéis: Branco (Luz & Guarda)",
    "archetype": "Mono-Branco (W) · Ordem, Proteção & Combate",
    "colors": [
      "W"
    ],
    "heroCardId": "samwise-the-stouthearted",
    "unlockedByDefault": true,
    "description": "Deck Mono-Branco oficial de Senhor dos Anéis com Soul's Attendant, Samwise the Stouthearted, Flowering of the White Tree, Reprieve e mais cartas temáticas.",
    "cards": [
      {
        "id": "plains",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "soul-s-attendant",
        "count": 3
      },
      {
        "id": "samwise-the-stouthearted",
        "count": 2
      },
      {
        "id": "flowering-of-the-white-tree",
        "count": 2
      },
      {
        "id": "reprieve",
        "count": 2
      },
      {
        "id": "slip-on-the-ring",
        "count": 2
      },
      {
        "id": "boromir-warden-of-the-tower",
        "count": 2
      },
      {
        "id": "mentor-of-the-meek",
        "count": 2
      },
      {
        "id": "forge-anew",
        "count": 2
      },
      {
        "id": "unbreakable-formation",
        "count": 2
      },
      {
        "id": "gandalf-the-white",
        "count": 1
      },
      {
        "id": "glamdring",
        "count": 2
      },
      {
        "id": "and-ril-flame-of-the-west",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ltr-u",
    "mode": "standard",
    "collab": "Lord of the Rings",
    "name": "Senhor dos Anéis: Azul (Arcano & Controle)",
    "archetype": "Mono-Azul (U) · Controle, Evasão & Compras",
    "colors": [
      "U"
    ],
    "heroCardId": "gandalf-friend-of-the-shire",
    "unlockedByDefault": true,
    "description": "Deck Mono-Azul oficial de Senhor dos Anéis com Pact of Negation, Consider, Preordain, Swan Song e mais cartas temáticas.",
    "cards": [
      {
        "id": "island",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "pact-of-negation",
        "count": 3
      },
      {
        "id": "consider",
        "count": 2
      },
      {
        "id": "preordain",
        "count": 2
      },
      {
        "id": "swan-song",
        "count": 2
      },
      {
        "id": "arcane-denial",
        "count": 2
      },
      {
        "id": "borne-upon-a-wind",
        "count": 2
      },
      {
        "id": "saruman-s-trickery",
        "count": 2
      },
      {
        "id": "gandalf-friend-of-the-shire",
        "count": 2
      },
      {
        "id": "deep-analysis",
        "count": 2
      },
      {
        "id": "fact-or-fiction",
        "count": 1
      },
      {
        "id": "glamdring",
        "count": 2
      },
      {
        "id": "and-ril-flame-of-the-west",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ltr-b",
    "mode": "standard",
    "collab": "Lord of the Rings",
    "name": "Senhor dos Anéis: Preto (Sombras & Dreno)",
    "archetype": "Mono-Preto (B) · Remoção, Dreno & Ameaça",
    "colors": [
      "B"
    ],
    "heroCardId": "gollum-patient-plotter",
    "unlockedByDefault": true,
    "description": "Deck Mono-Preto oficial de Senhor dos Anéis com Gollum, Patient Plotter, Orcish Bowmasters, Call of the Ring, Diabolic Intent e mais cartas temáticas.",
    "cards": [
      {
        "id": "swamp",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "gollum-patient-plotter",
        "count": 3
      },
      {
        "id": "orcish-bowmasters",
        "count": 2
      },
      {
        "id": "call-of-the-ring",
        "count": 2
      },
      {
        "id": "diabolic-intent",
        "count": 2
      },
      {
        "id": "feed-the-swarm",
        "count": 2
      },
      {
        "id": "nazg-l",
        "count": 2
      },
      {
        "id": "toxic-deluge",
        "count": 2
      },
      {
        "id": "mirkwood-bats",
        "count": 2
      },
      {
        "id": "one-ring-to-rule-them-all",
        "count": 2
      },
      {
        "id": "sanguine-bond",
        "count": 1
      },
      {
        "id": "glamdring",
        "count": 2
      },
      {
        "id": "and-ril-flame-of-the-west",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ltr-r",
    "mode": "standard",
    "collab": "Lord of the Rings",
    "name": "Senhor dos Anéis: Vermelho (Fúria & Chama)",
    "archetype": "Mono-Vermelho (R) · Agressivo, Dano Direto & Ímpeto",
    "colors": [
      "R"
    ],
    "heroCardId": "combat-celebrant",
    "unlockedByDefault": true,
    "description": "Deck Mono-Vermelho oficial de Senhor dos Anéis com Faithless Looting, Thrill of Possibility, Combat Celebrant, Guttersnipe e mais cartas temáticas.",
    "cards": [
      {
        "id": "mountain",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "faithless-looting",
        "count": 3
      },
      {
        "id": "thrill-of-possibility",
        "count": 2
      },
      {
        "id": "combat-celebrant",
        "count": 2
      },
      {
        "id": "guttersnipe",
        "count": 2
      },
      {
        "id": "fiery-inscription",
        "count": 2
      },
      {
        "id": "rising-of-the-day",
        "count": 2
      },
      {
        "id": "shared-animosity",
        "count": 2
      },
      {
        "id": "shiny-impetus",
        "count": 2
      },
      {
        "id": "scourge-of-the-throne",
        "count": 2
      },
      {
        "id": "cavern-hoard-dragon",
        "count": 1
      },
      {
        "id": "glamdring",
        "count": 2
      },
      {
        "id": "and-ril-flame-of-the-west",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-ltr-g",
    "mode": "standard",
    "collab": "Lord of the Rings",
    "name": "Senhor dos Anéis: Verde (Força & Selva)",
    "archetype": "Mono-Verde (G) · Aceleração de Mana & Titãs",
    "colors": [
      "G"
    ],
    "heroCardId": "delighted-halfling",
    "unlockedByDefault": true,
    "description": "Deck Mono-Verde oficial de Senhor dos Anéis com Delighted Halfling, Tireless Provisioner, Beast Within, Glamdring e mais cartas temáticas.",
    "cards": [
      {
        "id": "forest",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "delighted-halfling",
        "count": 3
      },
      {
        "id": "tireless-provisioner",
        "count": 3
      },
      {
        "id": "beast-within",
        "count": 3
      },
      {
        "id": "glamdring",
        "count": 3
      },
      {
        "id": "and-ril-flame-of-the-west",
        "count": 2
      },
      {
        "id": "elvish-mystic",
        "count": 2
      },
      {
        "id": "llanowar-elves",
        "count": 2
      },
      {
        "id": "titanic-growth",
        "count": 2
      },
      {
        "id": "garruk-s-packleader",
        "count": 2
      },
      {
        "id": "nissa-worldwaker",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-pip-w",
    "mode": "standard",
    "collab": "Fallout",
    "name": "Fallout: Branco (Luz & Guarda)",
    "archetype": "Mono-Branco (W) · Ordem, Proteção & Combate",
    "colors": [
      "W"
    ],
    "heroCardId": "codsworth-handy-helper",
    "unlockedByDefault": true,
    "description": "Deck Mono-Branco oficial de Fallout com All That Glitters, Intangible Virtue, Codsworth, Handy Helper, Yes Man, Personal Securitron e mais cartas temáticas.",
    "cards": [
      {
        "id": "plains",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "all-that-glitters",
        "count": 3
      },
      {
        "id": "intangible-virtue",
        "count": 3
      },
      {
        "id": "codsworth-handy-helper",
        "count": 2
      },
      {
        "id": "yes-man-personal-securitron",
        "count": 2
      },
      {
        "id": "secure-the-wastes",
        "count": 2
      },
      {
        "id": "keeper-of-the-accord",
        "count": 2
      },
      {
        "id": "martial-coup",
        "count": 2
      },
      {
        "id": "open-the-vaults",
        "count": 2
      },
      {
        "id": "hour-of-reckoning",
        "count": 2
      },
      {
        "id": "pip-boy-3000",
        "count": 2
      },
      {
        "id": "t-45-power-armor",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-pip-u",
    "mode": "standard",
    "collab": "Fallout",
    "name": "Fallout: Azul (Arcano & Controle)",
    "archetype": "Mono-Azul (U) · Controle, Evasão & Compras",
    "colors": [
      "U"
    ],
    "heroCardId": "vexing-radgull",
    "unlockedByDefault": true,
    "description": "Deck Mono-Azul oficial de Fallout com Vexing Radgull, Fraying Sanity, Nerd Rage, Thirst for Knowledge e mais cartas temáticas.",
    "cards": [
      {
        "id": "island",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "vexing-radgull",
        "count": 3
      },
      {
        "id": "fraying-sanity",
        "count": 2
      },
      {
        "id": "nerd-rage",
        "count": 2
      },
      {
        "id": "thirst-for-knowledge",
        "count": 2
      },
      {
        "id": "whirler-rogue",
        "count": 2
      },
      {
        "id": "mechanized-production",
        "count": 2
      },
      {
        "id": "one-with-the-machine",
        "count": 2
      },
      {
        "id": "radstorm",
        "count": 2
      },
      {
        "id": "struggle-for-project-purity",
        "count": 2
      },
      {
        "id": "mirelurk-queen",
        "count": 1
      },
      {
        "id": "pip-boy-3000",
        "count": 2
      },
      {
        "id": "t-45-power-armor",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-pip-b",
    "mode": "standard",
    "collab": "Fallout",
    "name": "Fallout: Preto (Sombras & Dreno)",
    "archetype": "Mono-Preto (B) · Remoção, Dreno & Ameaça",
    "colors": [
      "B"
    ],
    "heroCardId": "feral-ghoul",
    "unlockedByDefault": true,
    "description": "Deck Mono-Preto oficial de Fallout com Deadly Dispute, Feral Ghoul, Lord of the Undead, Lethal Scheme e mais cartas temáticas.",
    "cards": [
      {
        "id": "swamp",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "deadly-dispute",
        "count": 3
      },
      {
        "id": "feral-ghoul",
        "count": 3
      },
      {
        "id": "lord-of-the-undead",
        "count": 2
      },
      {
        "id": "lethal-scheme",
        "count": 2
      },
      {
        "id": "nuclear-fallout",
        "count": 2
      },
      {
        "id": "v-a-t-s",
        "count": 2
      },
      {
        "id": "black-market",
        "count": 2
      },
      {
        "id": "grave-titan",
        "count": 2
      },
      {
        "id": "screeching-scorchbeast",
        "count": 2
      },
      {
        "id": "pip-boy-3000",
        "count": 2
      },
      {
        "id": "t-45-power-armor",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-pip-r",
    "mode": "standard",
    "collab": "Fallout",
    "name": "Fallout: Vermelho (Fúria & Chama)",
    "archetype": "Mono-Vermelho (R) · Agressivo, Dano Direto & Ímpeto",
    "colors": [
      "R"
    ],
    "heroCardId": "rose-cutthroat-raider",
    "unlockedByDefault": true,
    "description": "Deck Mono-Vermelho oficial de Fallout com Sticky Fingers, Assaultron Dominator, Loyal Apprentice, Wild Wasteland e mais cartas temáticas.",
    "cards": [
      {
        "id": "mountain",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "sticky-fingers",
        "count": 3
      },
      {
        "id": "assaultron-dominator",
        "count": 2
      },
      {
        "id": "loyal-apprentice",
        "count": 2
      },
      {
        "id": "wild-wasteland",
        "count": 2
      },
      {
        "id": "rose-cutthroat-raider",
        "count": 2
      },
      {
        "id": "unexpected-windfall",
        "count": 2
      },
      {
        "id": "bottle-cap-blast",
        "count": 2
      },
      {
        "id": "grim-reaper-s-sprint",
        "count": 2
      },
      {
        "id": "stolen-strategy",
        "count": 2
      },
      {
        "id": "blasphemous-act",
        "count": 1
      },
      {
        "id": "pip-boy-3000",
        "count": 2
      },
      {
        "id": "t-45-power-armor",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-pip-g",
    "mode": "standard",
    "collab": "Fallout",
    "name": "Fallout: Verde (Força & Selva)",
    "archetype": "Mono-Verde (G) · Aceleração de Mana & Titãs",
    "colors": [
      "G"
    ],
    "heroCardId": "ayula-queen-among-bears",
    "unlockedByDefault": true,
    "description": "Deck Mono-Verde oficial de Fallout com Rancor, Wild Growth, Ayula, Queen Among Bears, Power Fist e mais cartas temáticas.",
    "cards": [
      {
        "id": "forest",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "rancor",
        "count": 3
      },
      {
        "id": "wild-growth",
        "count": 3
      },
      {
        "id": "ayula-queen-among-bears",
        "count": 3
      },
      {
        "id": "power-fist",
        "count": 3
      },
      {
        "id": "heroic-intervention",
        "count": 2
      },
      {
        "id": "tireless-tracker",
        "count": 2
      },
      {
        "id": "branching-evolution",
        "count": 2
      },
      {
        "id": "guardian-project",
        "count": 2
      },
      {
        "id": "pip-boy-3000",
        "count": 2
      },
      {
        "id": "t-45-power-armor",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-acr-w",
    "mode": "standard",
    "collab": "Assassin's Creed",
    "name": "Assassin's Creed: Branco (Luz & Guarda)",
    "archetype": "Mono-Branco (W) · Ordem, Proteção & Combate",
    "colors": [
      "W"
    ],
    "heroCardId": "senu-keen-eyed-protector",
    "unlockedByDefault": true,
    "description": "Deck Mono-Branco oficial de Assassin's Creed com Reconnaissance, Senu, Keen-Eyed Protector, Tax Collector, Hookblade e mais cartas temáticas.",
    "cards": [
      {
        "id": "plains",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "reconnaissance",
        "count": 3
      },
      {
        "id": "senu-keen-eyed-protector",
        "count": 2
      },
      {
        "id": "tax-collector",
        "count": 2
      },
      {
        "id": "hookblade",
        "count": 2
      },
      {
        "id": "battlefield-improvisation",
        "count": 2
      },
      {
        "id": "haystack",
        "count": 2
      },
      {
        "id": "rest-in-peace",
        "count": 2
      },
      {
        "id": "caduceus-staff-of-hermes",
        "count": 2
      },
      {
        "id": "fall-of-the-first-civilization",
        "count": 2
      },
      {
        "id": "layla-hassan",
        "count": 1
      },
      {
        "id": "hidden-blade",
        "count": 2
      },
      {
        "id": "the-animus",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-acr-u",
    "mode": "standard",
    "collab": "Assassin's Creed",
    "name": "Assassin's Creed: Azul (Arcano & Controle)",
    "archetype": "Mono-Azul (U) · Controle, Evasão & Compras",
    "colors": [
      "U"
    ],
    "heroCardId": "evie-frye",
    "unlockedByDefault": true,
    "description": "Deck Mono-Azul oficial de Assassin's Creed com Evie Frye, Leonardo da Vinci, Loyal Inventor, Assassin Gauntlet e mais cartas temáticas.",
    "cards": [
      {
        "id": "island",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "evie-frye",
        "count": 3
      },
      {
        "id": "leonardo-da-vinci",
        "count": 2
      },
      {
        "id": "loyal-inventor",
        "count": 2
      },
      {
        "id": "assassin-gauntlet",
        "count": 2
      },
      {
        "id": "ballad-of-the-black-flag",
        "count": 2
      },
      {
        "id": "become-anonymous",
        "count": 2
      },
      {
        "id": "coastal-piracy",
        "count": 2
      },
      {
        "id": "crystal-skull-isu-spyglass",
        "count": 2
      },
      {
        "id": "desynchronization",
        "count": 2
      },
      {
        "id": "eagle-vision",
        "count": 1
      },
      {
        "id": "hidden-blade",
        "count": 2
      },
      {
        "id": "the-animus",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-acr-b",
    "mode": "standard",
    "collab": "Assassin's Creed",
    "name": "Assassin's Creed: Preto (Sombras & Dreno)",
    "archetype": "Mono-Preto (B) · Remoção, Dreno & Ameaça",
    "colors": [
      "B"
    ],
    "heroCardId": "desmond-miles",
    "unlockedByDefault": true,
    "description": "Deck Mono-Preto oficial de Assassin's Creed com Assassin Initiate, Fatal Push, Desmond Miles, Cover of Darkness e mais cartas temáticas.",
    "cards": [
      {
        "id": "swamp",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "assassin-initiate",
        "count": 3
      },
      {
        "id": "fatal-push",
        "count": 2
      },
      {
        "id": "desmond-miles",
        "count": 2
      },
      {
        "id": "cover-of-darkness",
        "count": 2
      },
      {
        "id": "go-for-the-throat",
        "count": 2
      },
      {
        "id": "royal-assassin",
        "count": 2
      },
      {
        "id": "black-market-connections",
        "count": 2
      },
      {
        "id": "murder",
        "count": 2
      },
      {
        "id": "the-revelations-of-ezio",
        "count": 2
      },
      {
        "id": "roshan-hidden-magister",
        "count": 1
      },
      {
        "id": "hidden-blade",
        "count": 2
      },
      {
        "id": "the-animus",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-acr-r",
    "mode": "standard",
    "collab": "Assassin's Creed",
    "name": "Assassin's Creed: Vermelho (Fúria & Chama)",
    "archetype": "Mono-Vermelho (R) · Agressivo, Dano Direto & Ímpeto",
    "colors": [
      "R"
    ],
    "heroCardId": "alexios-deimos-of-kosmos",
    "unlockedByDefault": true,
    "description": "Deck Mono-Vermelho oficial de Assassin's Creed com Spartan Veteran, Hidden Footblade, Headsplitter, Cathartic Reunion e mais cartas temáticas.",
    "cards": [
      {
        "id": "mountain",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "spartan-veteran",
        "count": 3
      },
      {
        "id": "hidden-footblade",
        "count": 2
      },
      {
        "id": "headsplitter",
        "count": 2
      },
      {
        "id": "cathartic-reunion",
        "count": 2
      },
      {
        "id": "misthios-s-fury",
        "count": 2
      },
      {
        "id": "the-spear-of-leonidas",
        "count": 2
      },
      {
        "id": "monastery-raid",
        "count": 2
      },
      {
        "id": "alexios-deimos-of-kosmos",
        "count": 2
      },
      {
        "id": "labyrinth-adversary",
        "count": 2
      },
      {
        "id": "origin-of-the-hidden-ones",
        "count": 1
      },
      {
        "id": "hidden-blade",
        "count": 2
      },
      {
        "id": "the-animus",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-acr-g",
    "mode": "standard",
    "collab": "Assassin's Creed",
    "name": "Assassin's Creed: Verde (Força & Selva)",
    "archetype": "Mono-Verde (G) · Aceleração de Mana & Titãs",
    "colors": [
      "G"
    ],
    "heroCardId": "palazzo-archers",
    "unlockedByDefault": true,
    "description": "Deck Mono-Verde oficial de Assassin's Creed com Hunter's Bow, Palazzo Archers, The Aesir Escape Valhalla, Viewpoint Synchronization e mais cartas temáticas.",
    "cards": [
      {
        "id": "forest",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "hunter-s-bow",
        "count": 3
      },
      {
        "id": "palazzo-archers",
        "count": 3
      },
      {
        "id": "the-aesir-escape-valhalla",
        "count": 3
      },
      {
        "id": "viewpoint-synchronization",
        "count": 3
      },
      {
        "id": "hidden-blade",
        "count": 3
      },
      {
        "id": "the-animus",
        "count": 2
      },
      {
        "id": "elvish-mystic",
        "count": 2
      },
      {
        "id": "llanowar-elves",
        "count": 2
      },
      {
        "id": "titanic-growth",
        "count": 2
      }
    ]
  },
  {
    "id": "deck-40k-w",
    "mode": "standard",
    "collab": "Warhammer 40K",
    "name": "Warhammer 40K: Branco (Luz & Guarda)",
    "archetype": "Mono-Branco (W) · Ordem, Proteção & Combate",
    "colors": [
      "W"
    ],
    "heroCardId": "celestine-the-living-saint",
    "unlockedByDefault": true,
    "description": "Deck Mono-Branco oficial de Warhammer 40K com And They Shall Know No Fear, Bastion Protector, Collective Effort, Ultramarines Honour Guard e mais cartas temáticas.",
    "cards": [
      {
        "id": "plains",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "and-they-shall-know-no-fear",
        "count": 3
      },
      {
        "id": "bastion-protector",
        "count": 3
      },
      {
        "id": "collective-effort",
        "count": 3
      },
      {
        "id": "ultramarines-honour-guard",
        "count": 3
      },
      {
        "id": "vexilus-praetor",
        "count": 3
      },
      {
        "id": "entrapment-maneuver",
        "count": 2
      },
      {
        "id": "celestine-the-living-saint",
        "count": 2
      },
      {
        "id": "fell-the-mighty",
        "count": 2
      },
      {
        "id": "deploy-to-the-front",
        "count": 2
      }
    ]
  },
  {
    "id": "deck-40k-u",
    "mode": "standard",
    "collab": "Warhammer 40K",
    "name": "Warhammer 40K: Azul (Arcano & Controle)",
    "archetype": "Mono-Azul (U) · Controle, Evasão & Compras",
    "colors": [
      "U"
    ],
    "heroCardId": "sicarian-infiltrator",
    "unlockedByDefault": true,
    "description": "Deck Mono-Azul oficial de Warhammer 40K com Brainstorm, Sicarian Infiltrator, Fabricate, Genestealer Locus e mais cartas temáticas.",
    "cards": [
      {
        "id": "island",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "brainstorm",
        "count": 3
      },
      {
        "id": "sicarian-infiltrator",
        "count": 3
      },
      {
        "id": "fabricate",
        "count": 3
      },
      {
        "id": "genestealer-locus",
        "count": 3
      },
      {
        "id": "vanguard-suppressor",
        "count": 2
      },
      {
        "id": "aetherize",
        "count": 2
      },
      {
        "id": "reconnaissance-mission",
        "count": 2
      },
      {
        "id": "genestealer-patriarch",
        "count": 2
      },
      {
        "id": "heralds-of-tzeentch",
        "count": 2
      },
      {
        "id": "sister-of-silence",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-40k-b",
    "mode": "standard",
    "collab": "Warhammer 40K",
    "name": "Warhammer 40K: Preto (Sombras & Dreno)",
    "archetype": "Mono-Preto (B) · Remoção, Dreno & Ameaça",
    "colors": [
      "B"
    ],
    "heroCardId": "illuminor-szeras",
    "unlockedByDefault": true,
    "description": "Deck Mono-Preto oficial de Warhammer 40K com Dark Ritual, Darkness, Defile, Illuminor Szeras e mais cartas temáticas.",
    "cards": [
      {
        "id": "swamp",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "dark-ritual",
        "count": 3
      },
      {
        "id": "darkness",
        "count": 3
      },
      {
        "id": "defile",
        "count": 3
      },
      {
        "id": "illuminor-szeras",
        "count": 3
      },
      {
        "id": "out-of-the-tombs",
        "count": 2
      },
      {
        "id": "imotekh-the-stormlord",
        "count": 2
      },
      {
        "id": "biotransference",
        "count": 2
      },
      {
        "id": "dread-return",
        "count": 2
      },
      {
        "id": "mutilate",
        "count": 2
      },
      {
        "id": "beacon-of-unrest",
        "count": 1
      }
    ]
  },
  {
    "id": "deck-40k-r",
    "mode": "standard",
    "collab": "Warhammer 40K",
    "name": "Warhammer 40K: Vermelho (Fúria & Chama)",
    "archetype": "Mono-Vermelho (R) · Agressivo, Dano Direto & Ímpeto",
    "colors": [
      "R"
    ],
    "heroCardId": "kh-rn-the-betrayer",
    "unlockedByDefault": true,
    "description": "Deck Mono-Vermelho oficial de Warhammer 40K com Khârn the Betrayer, Frenzied Goblin, Lightning Bolt, Goblin Kaboomist e mais cartas temáticas.",
    "cards": [
      {
        "id": "mountain",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "kh-rn-the-betrayer",
        "count": 4
      },
      {
        "id": "frenzied-goblin",
        "count": 3
      },
      {
        "id": "lightning-bolt",
        "count": 2
      },
      {
        "id": "goblin-kaboomist",
        "count": 2
      },
      {
        "id": "lightning-strike",
        "count": 2
      },
      {
        "id": "goblin-rabblemaster",
        "count": 2
      },
      {
        "id": "rummaging-goblin",
        "count": 2
      },
      {
        "id": "chandra-pyromaster",
        "count": 2
      },
      {
        "id": "shivan-dragon",
        "count": 2
      },
      {
        "id": "soul-of-shandalar",
        "count": 2
      }
    ]
  },
  {
    "id": "deck-40k-g",
    "mode": "standard",
    "collab": "Warhammer 40K",
    "name": "Warhammer 40K: Verde (Força & Selva)",
    "archetype": "Mono-Verde (G) · Aceleração de Mana & Titãs",
    "colors": [
      "G"
    ],
    "heroCardId": "explore",
    "unlockedByDefault": true,
    "description": "Deck Mono-Verde oficial de Warhammer 40K com Explore, Harrow, Elvish Mystic, Llanowar Elves e mais cartas temáticas.",
    "cards": [
      {
        "id": "forest",
        "count": 16
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "explore",
        "count": 4
      },
      {
        "id": "harrow",
        "count": 4
      },
      {
        "id": "elvish-mystic",
        "count": 3
      },
      {
        "id": "llanowar-elves",
        "count": 3
      },
      {
        "id": "titanic-growth",
        "count": 3
      },
      {
        "id": "garruk-s-packleader",
        "count": 2
      },
      {
        "id": "nissa-worldwaker",
        "count": 2
      },
      {
        "id": "nissa-s-expedition",
        "count": 2
      }
    ]
  }
];

  /**
   * 12 COMMANDER (EDH) DECKS — 40 Life, Command Zone, Commander Tax +2, 21 Commander Damage, Singleton!
   */
  const COMMANDER_DECKS = [
  {
    "id": "cmd-cloud",
    "mode": "commander",
    "collab": "Final Fantasy",
    "name": "Cloud, Ex-SOLDIER (FF Commander)",
    "commanderId": "cloud-ex-soldier",
    "colors": [
      "R",
      "G",
      "W"
    ],
    "archetype": "Naya Equipamentos & Limit Break",
    "unlockedByDefault": true,
    "description": "Comandante: Cloud, Ex-SOLDIER. Equipe Buster Sword, Swiftfoot Boots e Lightning Greaves para 21 de Dano de Comandante devastador!",
    "cards": [
      {
        "id": "plains",
        "count": 5
      },
      {
        "id": "mountain",
        "count": 5
      },
      {
        "id": "forest",
        "count": 5
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "multiversal-passage",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "buster-sword",
        "count": 1
      },
      {
        "id": "swiftfoot-boots",
        "count": 1
      },
      {
        "id": "lightning-greaves",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 1
      },
      {
        "id": "zack-fair",
        "count": 1
      },
      {
        "id": "cloud-midgar-mercenary",
        "count": 1
      },
      {
        "id": "tifa-lockhart",
        "count": 1
      },
      {
        "id": "aerith-gainsborough",
        "count": 1
      },
      {
        "id": "lightning-army-of-one",
        "count": 1
      },
      {
        "id": "cid-freeflier-pilot",
        "count": 1
      },
      {
        "id": "tataru-taru",
        "count": 1
      },
      {
        "id": "bugenhagen-wise-elder",
        "count": 1
      },
      {
        "id": "traveling-chocobo",
        "count": 1
      },
      {
        "id": "sazh-s-chocobo",
        "count": 1
      },
      {
        "id": "birds-of-paradise",
        "count": 1
      },
      {
        "id": "clive-ifrit-s-dominant",
        "count": 1
      },
      {
        "id": "summon-bahamut",
        "count": 1
      },
      {
        "id": "swords-to-plowshares",
        "count": 1
      },
      {
        "id": "path-to-exile",
        "count": 1
      },
      {
        "id": "cultivate",
        "count": 1
      },
      {
        "id": "rampant-growth",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-spiderman",
    "mode": "commander",
    "collab": "Spider-Man",
    "name": "Cosmic Spider-Man (Aranhaverso 5C)",
    "commanderId": "cosmic-spider-man",
    "colors": [
      "W",
      "U",
      "B",
      "R",
      "G"
    ],
    "archetype": "5 Cores WUBRG · Todos os Aranhas",
    "unlockedByDefault": true,
    "description": "Comandante: Cosmic Spider-Man (5/5 Voar, Iniciativa, Vigilância, Vínculo com a Vida, Ímpeto). Reúne Peter, Miles, Gwen, 2099, Iron Spider e Venom!",
    "cards": [
      {
        "id": "plains",
        "count": 3
      },
      {
        "id": "island",
        "count": 3
      },
      {
        "id": "swamp",
        "count": 3
      },
      {
        "id": "mountain",
        "count": 3
      },
      {
        "id": "forest",
        "count": 3
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "daily-bugle-building",
        "count": 1
      },
      {
        "id": "multiversal-passage",
        "count": 1
      },
      {
        "id": "vibrant-cityscape",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "peter-parker",
        "count": 1
      },
      {
        "id": "miles-morales",
        "count": 1
      },
      {
        "id": "spectacular-spider-man",
        "count": 1
      },
      {
        "id": "spider-punk",
        "count": 1
      },
      {
        "id": "spider-ham-peter-porker",
        "count": 1
      },
      {
        "id": "spider-man-2099",
        "count": 1
      },
      {
        "id": "spider-woman-stunning-savior",
        "count": 1
      },
      {
        "id": "iron-spider-stark-upgrade",
        "count": 1
      },
      {
        "id": "ara-a-heart-of-the-spider",
        "count": 1
      },
      {
        "id": "ghost-spider-gwen-stacy",
        "count": 1
      },
      {
        "id": "spider-man-peter-parker",
        "count": 1
      },
      {
        "id": "spider-man-2099-miguel-o-hara",
        "count": 1
      },
      {
        "id": "spider-man-miles-morales",
        "count": 1
      },
      {
        "id": "anti-venom-horrifying-healer",
        "count": 1
      },
      {
        "id": "spider-sense",
        "count": 1
      },
      {
        "id": "strength-of-will",
        "count": 1
      },
      {
        "id": "shock",
        "count": 1
      },
      {
        "id": "cultivate",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-venom",
    "mode": "commander",
    "collab": "Spider-Man",
    "name": "Eddie Brock // Venom (Simbiontes)",
    "commanderId": "eddie-brock",
    "colors": [
      "B",
      "G",
      "R"
    ],
    "archetype": "Jund B/G/R · Simbiontes & Vilões",
    "unlockedByDefault": true,
    "description": "Comandante: Eddie Brock // Venom, Lethal Protector. Poder brutal com Carnage, Gwenom, Duende Verde, Maximum Carnage e Garruk!",
    "cards": [
      {
        "id": "swamp",
        "count": 5
      },
      {
        "id": "mountain",
        "count": 5
      },
      {
        "id": "forest",
        "count": 5
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "llanowar-wastes",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "the-soul-stone",
        "count": 1
      },
      {
        "id": "agent-venom",
        "count": 1
      },
      {
        "id": "venom-eddie-brock",
        "count": 1
      },
      {
        "id": "venom-deadly-devourer",
        "count": 1
      },
      {
        "id": "gwenom-remorseless",
        "count": 1
      },
      {
        "id": "carnage-crimson-chaos",
        "count": 1
      },
      {
        "id": "green-goblin-nemesis",
        "count": 1
      },
      {
        "id": "grendel-spawn-of-knull",
        "count": 1
      },
      {
        "id": "electro-assaulting-battery",
        "count": 1
      },
      {
        "id": "spider-manifestation",
        "count": 1
      },
      {
        "id": "maximum-carnage",
        "count": 1
      },
      {
        "id": "shadow-of-the-goblin",
        "count": 1
      },
      {
        "id": "shock",
        "count": 1
      },
      {
        "id": "lightning-bolt",
        "count": 1
      },
      {
        "id": "murder",
        "count": 1
      },
      {
        "id": "go-for-the-throat",
        "count": 1
      },
      {
        "id": "dark-ritual",
        "count": 1
      },
      {
        "id": "cultivate",
        "count": 1
      },
      {
        "id": "rampant-growth",
        "count": 1
      },
      {
        "id": "titanic-growth",
        "count": 1
      },
      {
        "id": "garruk-apex-predator",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-sephiroth",
    "mode": "commander",
    "collab": "Final Fantasy",
    "name": "Sephiroth, Fabled SOLDIER",
    "commanderId": "sephiroth-fabled-soldier",
    "colors": [
      "B"
    ],
    "archetype": "Mono-Black · Dreno, Reanimação & Medo",
    "unlockedByDefault": true,
    "description": "Comandante: Sephiroth, Fabled SOLDIER (Ameaçar, Vínculo com a Vida). Drena inimigos, reanima titãs e invoca Bahamut e Liliana Vess.",
    "cards": [
      {
        "id": "swamp",
        "count": 15
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "the-soul-stone",
        "count": 1
      },
      {
        "id": "buster-sword",
        "count": 1
      },
      {
        "id": "swiftfoot-boots",
        "count": 1
      },
      {
        "id": "lightning-greaves",
        "count": 1
      },
      {
        "id": "dark-ritual",
        "count": 1
      },
      {
        "id": "reanimate",
        "count": 1
      },
      {
        "id": "night-s-whisper",
        "count": 1
      },
      {
        "id": "go-for-the-throat",
        "count": 1
      },
      {
        "id": "murder",
        "count": 1
      },
      {
        "id": "flesh-to-dust",
        "count": 1
      },
      {
        "id": "murderous-rider",
        "count": 1
      },
      {
        "id": "nazg-l",
        "count": 1
      },
      {
        "id": "gollum-patient-plotter",
        "count": 1
      },
      {
        "id": "liliana-vess",
        "count": 1
      },
      {
        "id": "soul-of-innistrad",
        "count": 1
      },
      {
        "id": "nightmare",
        "count": 1
      },
      {
        "id": "ultima-origin-of-oblivion",
        "count": 1
      },
      {
        "id": "solemn-simulacrum",
        "count": 1
      },
      {
        "id": "the-one-ring",
        "count": 1
      },
      {
        "id": "in-garruk-s-wake",
        "count": 1
      },
      {
        "id": "summon-bahamut",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-sauron",
    "mode": "commander",
    "collab": "Lord of the Rings",
    "name": "Sauron, the Dark Lord (Terra-Média)",
    "commanderId": "sauron-the-dark-lord",
    "colors": [
      "U",
      "B",
      "R"
    ],
    "archetype": "Grixis U/B/R · Mordor & O Um Anel",
    "unlockedByDefault": true,
    "description": "Comandante: Sauron, the Dark Lord (7/6 Ameaçar). Comanda Nazgûl, O Balrog, O Um Anel, Saruman e magias sombrias.",
    "cards": [
      {
        "id": "swamp",
        "count": 6
      },
      {
        "id": "mountain",
        "count": 5
      },
      {
        "id": "island",
        "count": 4
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "shivan-reef",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "the-one-ring",
        "count": 1
      },
      {
        "id": "one-ring-to-rule-them-all",
        "count": 1
      },
      {
        "id": "call-of-the-ring",
        "count": 1
      },
      {
        "id": "glamdring",
        "count": 1
      },
      {
        "id": "mithril-coat",
        "count": 1
      },
      {
        "id": "gollum-patient-plotter",
        "count": 1
      },
      {
        "id": "nazg-l",
        "count": 1
      },
      {
        "id": "gandalf-the-grey",
        "count": 1
      },
      {
        "id": "the-balrog-durin-s-bane",
        "count": 1
      },
      {
        "id": "sauron-s-ransom",
        "count": 1
      },
      {
        "id": "saruman-s-trickery",
        "count": 1
      },
      {
        "id": "ringsight",
        "count": 1
      },
      {
        "id": "storm-of-saruman",
        "count": 1
      },
      {
        "id": "lightning-bolt",
        "count": 1
      },
      {
        "id": "counterspell",
        "count": 1
      },
      {
        "id": "murder",
        "count": 1
      },
      {
        "id": "brainstorm",
        "count": 1
      },
      {
        "id": "dark-ritual",
        "count": 1
      },
      {
        "id": "blasphemous-act",
        "count": 1
      },
      {
        "id": "living-death",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-dogmeat",
    "mode": "commander",
    "collab": "Fallout",
    "name": "Dogmeat, Ever Loyal (Fallout)",
    "commanderId": "dogmeat-ever-loyal",
    "colors": [
      "R",
      "G",
      "W"
    ],
    "archetype": "Naya Wasteland · Power Armor & Minutemen",
    "unlockedByDefault": true,
    "description": "Comandante: Dogmeat, Ever Loyal. Explora a Wasteland com T-45 Power Armor, Pip-Boy 3000, Preston Garvey, Nuka-Cola e Power Fist!",
    "cards": [
      {
        "id": "plains",
        "count": 5
      },
      {
        "id": "mountain",
        "count": 5
      },
      {
        "id": "forest",
        "count": 5
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "treasure-vault",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "pip-boy-3000",
        "count": 1
      },
      {
        "id": "t-45-power-armor",
        "count": 1
      },
      {
        "id": "power-fist",
        "count": 1
      },
      {
        "id": "nuka-cola-vending-machine",
        "count": 1
      },
      {
        "id": "codsworth-handy-helper",
        "count": 1
      },
      {
        "id": "yes-man-personal-securitron",
        "count": 1
      },
      {
        "id": "rose-cutthroat-raider",
        "count": 1
      },
      {
        "id": "preston-garvey-minuteman",
        "count": 1
      },
      {
        "id": "ayula-queen-among-bears",
        "count": 1
      },
      {
        "id": "open-the-vaults",
        "count": 1
      },
      {
        "id": "swiftfoot-boots",
        "count": 1
      },
      {
        "id": "swords-to-plowshares",
        "count": 1
      },
      {
        "id": "path-to-exile",
        "count": 1
      },
      {
        "id": "lightning-bolt",
        "count": 1
      },
      {
        "id": "cultivate",
        "count": 1
      },
      {
        "id": "rampant-growth",
        "count": 1
      },
      {
        "id": "llanowar-elves",
        "count": 1
      },
      {
        "id": "ajani-steadfast",
        "count": 1
      },
      {
        "id": "chandra-pyromaster",
        "count": 1
      },
      {
        "id": "serra-angel",
        "count": 1
      },
      {
        "id": "shivan-dragon",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-ezio",
    "mode": "commander",
    "collab": "Assassin's Creed",
    "name": "Ezio Auditore (Irmandade 5C)",
    "commanderId": "ezio-auditore-da-firenze",
    "colors": [
      "W",
      "U",
      "B",
      "R",
      "G"
    ],
    "archetype": "5 Cores · Assassinos & Relíquias Isu",
    "unlockedByDefault": true,
    "description": "Comandante: Ezio Auditore da Firenze (Ameaçar, Toque Mortífero). Reúne Altaïr, Kassandra, Eivor, Edward Kenway, Hidden Blade e Maçã do Éden!",
    "cards": [
      {
        "id": "plains",
        "count": 3
      },
      {
        "id": "island",
        "count": 3
      },
      {
        "id": "swamp",
        "count": 4
      },
      {
        "id": "mountain",
        "count": 3
      },
      {
        "id": "forest",
        "count": 2
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "multiversal-passage",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "hidden-blade",
        "count": 1
      },
      {
        "id": "the-animus",
        "count": 1
      },
      {
        "id": "apple-of-eden-isu-relic",
        "count": 1
      },
      {
        "id": "the-revelations-of-ezio",
        "count": 1
      },
      {
        "id": "desmond-miles",
        "count": 1
      },
      {
        "id": "basim-ibn-ishaq",
        "count": 1
      },
      {
        "id": "senu-keen-eyed-protector",
        "count": 1
      },
      {
        "id": "alta-r-ibn-la-ahad",
        "count": 1
      },
      {
        "id": "kassandra-eagle-bearer",
        "count": 1
      },
      {
        "id": "haytham-kenway",
        "count": 1
      },
      {
        "id": "roshan-hidden-magister",
        "count": 1
      },
      {
        "id": "edward-kenway",
        "count": 1
      },
      {
        "id": "eivor-battle-ready",
        "count": 1
      },
      {
        "id": "ezio-blade-of-vengeance",
        "count": 1
      },
      {
        "id": "eivor-wolf-kissed",
        "count": 1
      },
      {
        "id": "marneus-calgar",
        "count": 1
      },
      {
        "id": "aragorn-the-uniter",
        "count": 1
      },
      {
        "id": "swords-to-plowshares",
        "count": 1
      },
      {
        "id": "counterspell",
        "count": 1
      },
      {
        "id": "murder",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-marneus",
    "mode": "commander",
    "collab": "Warhammer 40K",
    "name": "Marneus Calgar (Imperium 40K)",
    "commanderId": "marneus-calgar",
    "colors": [
      "B",
      "U",
      "W"
    ],
    "archetype": "Esper W/U/B · Astartes & Fichas",
    "unlockedByDefault": true,
    "description": "Comandante: Marneus Calgar (Golpe Duplo). Invoca legiões de Astartes, Celestine e controla a mesa pelo Imperador!",
    "cards": [
      {
        "id": "swamp",
        "count": 5
      },
      {
        "id": "island",
        "count": 5
      },
      {
        "id": "plains",
        "count": 5
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "brainstorm",
        "count": 1
      },
      {
        "id": "dark-ritual",
        "count": 1
      },
      {
        "id": "darkness",
        "count": 1
      },
      {
        "id": "defile",
        "count": 1
      },
      {
        "id": "and-they-shall-know-no-fear",
        "count": 1
      },
      {
        "id": "commissar-severina-raine",
        "count": 1
      },
      {
        "id": "illuminor-szeras",
        "count": 1
      },
      {
        "id": "bastion-protector",
        "count": 1
      },
      {
        "id": "collective-effort",
        "count": 1
      },
      {
        "id": "fabricate",
        "count": 1
      },
      {
        "id": "out-of-the-tombs",
        "count": 1
      },
      {
        "id": "sicarian-infiltrator",
        "count": 1
      },
      {
        "id": "imotekh-the-stormlord",
        "count": 1
      },
      {
        "id": "aetherize",
        "count": 1
      },
      {
        "id": "biotransference",
        "count": 1
      },
      {
        "id": "dread-return",
        "count": 1
      },
      {
        "id": "entrapment-maneuver",
        "count": 1
      },
      {
        "id": "genestealer-locus",
        "count": 1
      },
      {
        "id": "mutilate",
        "count": 1
      },
      {
        "id": "reconnaissance-mission",
        "count": 1
      },
      {
        "id": "ultramarines-honour-guard",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-magnus",
    "mode": "commander",
    "collab": "Warhammer 40K",
    "name": "Magnus the Red (Mil Filhos 40K)",
    "commanderId": "magnus-the-red",
    "colors": [
      "R",
      "U"
    ],
    "archetype": "Izzet U/R · Feitiços & Caos Warp",
    "unlockedByDefault": true,
    "description": "Comandante: Magnus the Red (Voar). Cria Spawns do Caos e dispara tempestades arcanas com Ghyrson Starn e Khârn!",
    "cards": [
      {
        "id": "mountain",
        "count": 8
      },
      {
        "id": "island",
        "count": 7
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "brainstorm",
        "count": 1
      },
      {
        "id": "ghyrson-starn-kelermorph",
        "count": 1
      },
      {
        "id": "fabricate",
        "count": 1
      },
      {
        "id": "sicarian-infiltrator",
        "count": 1
      },
      {
        "id": "kh-rn-the-betrayer",
        "count": 1
      },
      {
        "id": "aetherize",
        "count": 1
      },
      {
        "id": "genestealer-locus",
        "count": 1
      },
      {
        "id": "reconnaissance-mission",
        "count": 1
      },
      {
        "id": "vanguard-suppressor",
        "count": 1
      },
      {
        "id": "genestealer-patriarch",
        "count": 1
      },
      {
        "id": "heralds-of-tzeentch",
        "count": 1
      },
      {
        "id": "sister-of-silence",
        "count": 1
      },
      {
        "id": "lord-of-change",
        "count": 1
      },
      {
        "id": "ornithopter",
        "count": 1
      },
      {
        "id": "an-offer-you-can-t-refuse",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 1
      },
      {
        "id": "vandalblast",
        "count": 1
      },
      {
        "id": "frenzied-goblin",
        "count": 1
      },
      {
        "id": "lightning-bolt",
        "count": 1
      },
      {
        "id": "opt",
        "count": 1
      },
      {
        "id": "marvin-murderous-mimic",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-imotekh",
    "mode": "commander",
    "collab": "Warhammer 40K",
    "name": "Imotekh the Stormlord (Necrons)",
    "commanderId": "imotekh-the-stormlord",
    "colors": [
      "B"
    ],
    "archetype": "Mono-Preto · Legião Necron",
    "unlockedByDefault": true,
    "description": "Comandante: Imotekh the Stormlord. Domina o campo com Illuminor Szeras, remoções implacáveis e Living Death!",
    "cards": [
      {
        "id": "swamp",
        "count": 15
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "dark-ritual",
        "count": 1
      },
      {
        "id": "darkness",
        "count": 1
      },
      {
        "id": "defile",
        "count": 1
      },
      {
        "id": "illuminor-szeras",
        "count": 1
      },
      {
        "id": "out-of-the-tombs",
        "count": 1
      },
      {
        "id": "biotransference",
        "count": 1
      },
      {
        "id": "dread-return",
        "count": 1
      },
      {
        "id": "mutilate",
        "count": 1
      },
      {
        "id": "beacon-of-unrest",
        "count": 1
      },
      {
        "id": "living-death",
        "count": 1
      },
      {
        "id": "their-name-is-death",
        "count": 1
      },
      {
        "id": "decree-of-pain",
        "count": 1
      },
      {
        "id": "ornithopter",
        "count": 1
      },
      {
        "id": "reanimate",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 1
      },
      {
        "id": "stitcher-s-supplier",
        "count": 1
      },
      {
        "id": "marvin-murderous-mimic",
        "count": 1
      },
      {
        "id": "lightning-greaves",
        "count": 1
      },
      {
        "id": "night-s-whisper",
        "count": 1
      },
      {
        "id": "swiftfoot-boots",
        "count": 1
      },
      {
        "id": "ornithopter-of-paradise",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-altair",
    "mode": "commander",
    "collab": "Assassin's Creed",
    "name": "Altaïr Ibn-La'Ahad (Credo Mardu)",
    "commanderId": "alta-r-ibn-la-ahad",
    "colors": [
      "B",
      "R",
      "W"
    ],
    "archetype": "Mardu R/W/B · Assassinos & Lâmina Oculta",
    "unlockedByDefault": true,
    "description": "Comandante: Altaïr Ibn-La'Ahad (Iniciativa, Ameaçar). Ataca das sombras com Kassandra, Eivor e Hidden Blade!",
    "cards": [
      {
        "id": "swamp",
        "count": 5
      },
      {
        "id": "mountain",
        "count": 5
      },
      {
        "id": "plains",
        "count": 5
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "assassin-initiate",
        "count": 1
      },
      {
        "id": "fatal-push",
        "count": 1
      },
      {
        "id": "hidden-footblade",
        "count": 1
      },
      {
        "id": "reconnaissance",
        "count": 1
      },
      {
        "id": "spartan-veteran",
        "count": 1
      },
      {
        "id": "desmond-miles",
        "count": 1
      },
      {
        "id": "senu-keen-eyed-protector",
        "count": 1
      },
      {
        "id": "battlefield-improvisation",
        "count": 1
      },
      {
        "id": "cathartic-reunion",
        "count": 1
      },
      {
        "id": "cover-of-darkness",
        "count": 1
      },
      {
        "id": "go-for-the-throat",
        "count": 1
      },
      {
        "id": "haystack",
        "count": 1
      },
      {
        "id": "headsplitter",
        "count": 1
      },
      {
        "id": "hidden-blade",
        "count": 1
      },
      {
        "id": "hookblade",
        "count": 1
      },
      {
        "id": "misthios-s-fury",
        "count": 1
      },
      {
        "id": "rest-in-peace",
        "count": 1
      },
      {
        "id": "tax-collector",
        "count": 1
      },
      {
        "id": "the-animus",
        "count": 1
      },
      {
        "id": "kassandra-eagle-bearer",
        "count": 1
      },
      {
        "id": "black-market-connections",
        "count": 1
      }
    ]
  },
  {
    "id": "cmd-doctor",
    "mode": "commander",
    "collab": "Doctor Who",
    "name": "The Thirteenth Doctor (TARDIS)",
    "commanderId": "the-thirteenth-doctor",
    "colors": [
      "G",
      "U"
    ],
    "archetype": "Simic G/U · Viagem no Tempo & Valor",
    "unlockedByDefault": true,
    "description": "Comandante: The Thirteenth Doctor. Explora o tempo com K-9, Danny Pink, compras e aceleração de mana!",
    "cards": [
      {
        "id": "forest",
        "count": 8
      },
      {
        "id": "island",
        "count": 7
      },
      {
        "id": "command-tower",
        "count": 1
      },
      {
        "id": "sol-ring",
        "count": 1
      },
      {
        "id": "arcane-signet",
        "count": 1
      },
      {
        "id": "k-9-mark-i",
        "count": 1
      },
      {
        "id": "danny-pink",
        "count": 1
      },
      {
        "id": "ornithopter",
        "count": 1
      },
      {
        "id": "an-offer-you-can-t-refuse",
        "count": 1
      },
      {
        "id": "birds-of-paradise",
        "count": 1
      },
      {
        "id": "hardened-scales",
        "count": 1
      },
      {
        "id": "sazh-s-chocobo",
        "count": 1
      },
      {
        "id": "skullclamp",
        "count": 1
      },
      {
        "id": "elvish-mystic",
        "count": 1
      },
      {
        "id": "llanowar-elves",
        "count": 1
      },
      {
        "id": "opt",
        "count": 1
      },
      {
        "id": "bugenhagen-wise-elder",
        "count": 1
      },
      {
        "id": "tifa-lockhart",
        "count": 1
      },
      {
        "id": "marvin-murderous-mimic",
        "count": 1
      },
      {
        "id": "farseek",
        "count": 1
      },
      {
        "id": "incubation-druid",
        "count": 1
      },
      {
        "id": "lightning-greaves",
        "count": 1
      },
      {
        "id": "nature-s-lore",
        "count": 1
      },
      {
        "id": "rampant-growth",
        "count": 1
      },
      {
        "id": "snapcaster-mage",
        "count": 1
      },
      {
        "id": "swiftfoot-boots",
        "count": 1
      }
    ]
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
