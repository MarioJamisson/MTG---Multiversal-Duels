(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  const MANA_COLORS = {
  "W": {
    "id": "W",
    "name": "Branco",
    "symbol": "☀",
    "hex": "#f8e7b9",
    "glow": "rgba(248, 231, 185, 0.55)"
  },
  "U": {
    "id": "U",
    "name": "Azul",
    "symbol": "💧",
    "hex": "#38bdf8",
    "glow": "rgba(56, 189, 248, 0.55)"
  },
  "B": {
    "id": "B",
    "name": "Preto",
    "symbol": "💀",
    "hex": "#a78bfa",
    "glow": "rgba(167, 139, 250, 0.55)"
  },
  "R": {
    "id": "R",
    "name": "Vermelho",
    "symbol": "🔥",
    "hex": "#f97316",
    "glow": "rgba(249, 115, 22, 0.55)"
  },
  "G": {
    "id": "G",
    "name": "Verde",
    "symbol": "🌲",
    "hex": "#22c55e",
    "glow": "rgba(34, 197, 94, 0.55)"
  },
  "C": {
    "id": "C",
    "name": "Incolor",
    "symbol": "◇",
    "hex": "#cbd5e1",
    "glow": "rgba(203, 213, 225, 0.45)"
  }
};

  const COLLABS = [
  {
    "id": "Final Fantasy",
    "label": "Final Fantasy",
    "badge": "FIN / FIC",
    "color": "#38bdf8"
  },
  {
    "id": "Spider-Man",
    "label": "Marvel's Spider-Man",
    "badge": "SPM / SPE",
    "color": "#ef4444"
  },
  {
    "id": "Lord of the Rings",
    "label": "O Senhor dos Anéis",
    "badge": "LTR",
    "color": "#eab308"
  },
  {
    "id": "Fallout",
    "label": "Fallout",
    "badge": "PIP",
    "color": "#22c55e"
  },
  {
    "id": "Assassin's Creed",
    "label": "Assassin's Creed",
    "badge": "ACR",
    "color": "#f43f5e"
  },
  {
    "id": "Warhammer 40K",
    "label": "Warhammer 40K",
    "badge": "40K",
    "color": "#a855f7"
  },
  {
    "id": "Doctor Who",
    "label": "Doctor Who",
    "badge": "WHO",
    "color": "#60a5fa"
  },
  {
    "id": "Magic 2015",
    "label": "Magic 2015 Clássico",
    "badge": "M15",
    "color": "#f59e0b"
  },
  {
    "id": "Multiverse Staples",
    "label": "Staples do Multiverso",
    "badge": "MTG",
    "color": "#94a3b8"
  }
];

  const KEYWORDS_PT = {
  "Flying": "Voar",
  "Reach": "Alcance",
  "First strike": "Iniciativa",
  "Double strike": "Golpe Duplo",
  "Trample": "Atropelar",
  "Lifelink": "Vínculo com a Vida",
  "Deathtouch": "Toque Mortífero",
  "Vigilance": "Vigilância",
  "Haste": "Ímpeto",
  "Menace": "Ameaçar",
  "Indestructible": "Indestrutível",
  "Hexproof": "Resistência à Magia",
  "Flash": "Lampejo",
  "Defender": "Defensor",
  "Ward": "Salvaguarda"
};

  // 249 Real MTG Cards from Scryfall API + PT-BR Official Translations
  const CARDS = [
  {
    "id": "treasure-vault",
    "scryfallId": "3b8a9a88-d4b5-4c2a-86fa-22475ce919ca",
    "name": "Treasure Vault",
    "fullName": "Treasure Vault",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Land",
    "typeLine": "Artifact Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {C}. {X}{X}, {T}, Sacrifice this land: Create X Treasure tokens.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/b/3b8a9a88-d4b5-4c2a-86fa-22475ce919ca.jpg?1783912315",
    "art": "https://cards.scryfall.io/art_crop/front/3/b/3b8a9a88-d4b5-4c2a-86fa-22475ce919ca.jpg?1783912315",
    "effect": {
      "kind": "land",
      "produces": [
        "ANY"
      ]
    },
    "typeLinePt": "Artefato Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor à sua reserva."
  },
  {
    "id": "clive-s-hideaway",
    "scryfallId": "5e43c36f-b8a2-4b2b-b2ea-57e6fa97521c",
    "name": "Clive's Hideaway",
    "fullName": "Clive's Hideaway",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Land",
    "typeLine": "Land — Town",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Hideaway 4 (When this land enters, look at the top four cards of your library, exile one face down, then put the rest on the bottom in a random order.) {T}: Add {C}. {2}, {T}: You may play the exiled card without paying its mana cost if you control four or more legendary creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/e/5e43c36f-b8a2-4b2b-b2ea-57e6fa97521c.jpg?1783906550",
    "art": "https://cards.scryfall.io/art_crop/front/5/e/5e43c36f-b8a2-4b2b-b2ea-57e6fa97521c.jpg?1783906550",
    "effect": {
      "kind": "land",
      "produces": [
        "ANY"
      ]
    },
    "typeLinePt": "Terreno — Town",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor à sua reserva."
  },
  {
    "id": "skycloud-expanse",
    "scryfallId": "0972c465-0369-4ac2-9912-2898fad1bdba",
    "name": "Skycloud Expanse",
    "fullName": "Skycloud Expanse",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "U",
      "W"
    ],
    "colorIdentity": [
      "U",
      "W"
    ],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{1}, {T}: Add {W}{U}.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/9/0972c465-0369-4ac2-9912-2898fad1bdba.jpg?1783906210",
    "art": "https://cards.scryfall.io/art_crop/front/0/9/0972c465-0369-4ac2-9912-2898fad1bdba.jpg?1783906210",
    "effect": {
      "kind": "land",
      "produces": [
        "W",
        "U"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {W} ou {U} à sua reserva de mana."
  },
  {
    "id": "wastes",
    "scryfallId": "c61feafd-ef09-437c-a12c-fd7d6cb8c15a",
    "name": "Wastes",
    "fullName": "Wastes",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Land",
    "typeLine": "Basic Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {C}.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/c/6/c61feafd-ef09-437c-a12c-fd7d6cb8c15a.jpg?1783906539",
    "art": "https://cards.scryfall.io/art_crop/front/c/6/c61feafd-ef09-437c-a12c-fd7d6cb8c15a.jpg?1783906539",
    "effect": {
      "kind": "land",
      "produces": [
        "C"
      ]
    },
    "typeLinePt": "Terreno Básico",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {C} à sua reserva de mana."
  },
  {
    "id": "llanowar-wastes",
    "scryfallId": "d75b4559-8946-45bb-a580-318a13d1e89e",
    "name": "Llanowar Wastes",
    "fullName": "Llanowar Wastes",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "B",
      "G"
    ],
    "colorIdentity": [
      "B",
      "G"
    ],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {C}. {T}: Add {B} or {G}. This land deals 1 damage to you.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/7/d75b4559-8946-45bb-a580-318a13d1e89e.jpg?1783939152",
    "art": "https://cards.scryfall.io/art_crop/front/d/7/d75b4559-8946-45bb-a580-318a13d1e89e.jpg?1783939152",
    "effect": {
      "kind": "land",
      "produces": [
        "B",
        "G"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {B} ou {G} à sua reserva de mana."
  },
  {
    "id": "shivan-reef",
    "scryfallId": "d07ded43-682b-417e-bcb4-0ef5186fd9ad",
    "name": "Shivan Reef",
    "fullName": "Shivan Reef",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "R",
      "U"
    ],
    "colorIdentity": [
      "R",
      "U"
    ],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {C}. {T}: Add {U} or {R}. This land deals 1 damage to you.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/0/d07ded43-682b-417e-bcb4-0ef5186fd9ad.jpg?1783939152",
    "art": "https://cards.scryfall.io/art_crop/front/d/0/d07ded43-682b-417e-bcb4-0ef5186fd9ad.jpg?1783939152",
    "effect": {
      "kind": "land",
      "produces": [
        "U",
        "R"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {U} ou {R} à sua reserva de mana."
  },
  {
    "id": "command-tower",
    "scryfallId": "c83d68e4-0437-4708-af34-cac961e8266d",
    "name": "Command Tower",
    "fullName": "Command Tower",
    "collab": "Multiverse Staples",
    "set": "SLD",
    "setName": "Secret Lair Drop",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add one mana of any color in your commander's color identity.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/8/c83d68e4-0437-4708-af34-cac961e8266d.jpg?1797557184",
    "art": "https://cards.scryfall.io/art_crop/front/c/8/c83d68e4-0437-4708-af34-cac961e8266d.jpg?1797557184",
    "effect": {
      "kind": "land",
      "produces": [
        "ANY"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor à sua reserva."
  },
  {
    "id": "daily-bugle-building",
    "scryfallId": "669bbcb1-0981-40e7-905e-b94e74bc4861",
    "name": "Daily Bugle Building",
    "fullName": "Daily Bugle Building",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {C}. {1}, {T}: Add one mana of any color. Smear Campaign — {1}, {T}: Target legendary creature gains menace until end of turn. Activate only as a sorcery.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/6/6/669bbcb1-0981-40e7-905e-b94e74bc4861.jpg?1783905299",
    "art": "https://cards.scryfall.io/art_crop/front/6/6/669bbcb1-0981-40e7-905e-b94e74bc4861.jpg?1783905299",
    "effect": {
      "kind": "land",
      "produces": [
        "W",
        "U"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {W} ou {U} à sua reserva de mana."
  },
  {
    "id": "forest",
    "scryfallId": "c4fec728-8e3f-427d-81ab-e06114910223",
    "name": "Forest",
    "fullName": "Forest",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Land",
    "typeLine": "Basic Land — Forest",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "({T}: Add {G}.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/c/4/c4fec728-8e3f-427d-81ab-e06114910223.jpg?1783905292",
    "art": "https://cards.scryfall.io/art_crop/front/c/4/c4fec728-8e3f-427d-81ab-e06114910223.jpg?1783905292",
    "effect": {
      "kind": "land",
      "produces": [
        "G"
      ]
    },
    "typeLinePt": "Terreno Básico — Floresta",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {G} à sua reserva de mana."
  },
  {
    "id": "island",
    "scryfallId": "14fcdc57-12e2-429b-8916-4df752e462d4",
    "name": "Island",
    "fullName": "Island",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Land",
    "typeLine": "Basic Land — Island",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "({T}: Add {U}.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/4/14fcdc57-12e2-429b-8916-4df752e462d4.jpg?1783905292",
    "art": "https://cards.scryfall.io/art_crop/front/1/4/14fcdc57-12e2-429b-8916-4df752e462d4.jpg?1783905292",
    "effect": {
      "kind": "land",
      "produces": [
        "U"
      ]
    },
    "typeLinePt": "Terreno Básico — Ilha",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {U} à sua reserva de mana."
  },
  {
    "id": "mountain",
    "scryfallId": "fc5004db-8db3-4506-bb01-f41be7968824",
    "name": "Mountain",
    "fullName": "Mountain",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Land",
    "typeLine": "Basic Land — Mountain",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "({T}: Add {R}.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/f/c/fc5004db-8db3-4506-bb01-f41be7968824.jpg?1783905292",
    "art": "https://cards.scryfall.io/art_crop/front/f/c/fc5004db-8db3-4506-bb01-f41be7968824.jpg?1783905292",
    "effect": {
      "kind": "land",
      "produces": [
        "R"
      ]
    },
    "typeLinePt": "Terreno Básico — Montanha",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {R} à sua reserva de mana."
  },
  {
    "id": "multiversal-passage",
    "scryfallId": "f5fb426a-5618-4dd4-9c51-0cc847be8c1d",
    "name": "Multiversal Passage",
    "fullName": "Multiversal Passage",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As this land enters, choose a basic land type. Then you may pay 2 life. If you don't, it enters tapped. This land is the chosen type.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/5/f5fb426a-5618-4dd4-9c51-0cc847be8c1d.jpg?1783905299",
    "art": "https://cards.scryfall.io/art_crop/front/f/5/f5fb426a-5618-4dd4-9c51-0cc847be8c1d.jpg?1783905299",
    "effect": {
      "kind": "land",
      "produces": [
        "ANY"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor à sua reserva."
  },
  {
    "id": "oscorp-industries",
    "scryfallId": "1e609d6e-9e37-45d2-87de-8c76675f7cec",
    "name": "Oscorp Industries",
    "fullName": "Oscorp Industries",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "B",
      "R",
      "U"
    ],
    "colorIdentity": [
      "B",
      "R",
      "U"
    ],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "This land enters tapped. When this land enters from a graveyard, you lose 2 life. {T}: Add {U}, {B}, or {R}. Mayhem (You may play this card from your graveyard if you discarded it this turn. Timing rules still apply.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/e/1e609d6e-9e37-45d2-87de-8c76675f7cec.jpg?1783905299",
    "art": "https://cards.scryfall.io/art_crop/front/1/e/1e609d6e-9e37-45d2-87de-8c76675f7cec.jpg?1783905299",
    "effect": {
      "kind": "land",
      "produces": [
        "B",
        "G"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {B} ou {G} à sua reserva de mana."
  },
  {
    "id": "plains",
    "scryfallId": "94e88862-d53d-49b6-8aa5-95f07507c6e1",
    "name": "Plains",
    "fullName": "Plains",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Land",
    "typeLine": "Basic Land — Plains",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "({T}: Add {W}.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/9/4/94e88862-d53d-49b6-8aa5-95f07507c6e1.jpg?1783905294",
    "art": "https://cards.scryfall.io/art_crop/front/9/4/94e88862-d53d-49b6-8aa5-95f07507c6e1.jpg?1783905294",
    "effect": {
      "kind": "land",
      "produces": [
        "W"
      ]
    },
    "typeLinePt": "Terreno Básico — Planície",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {W} à sua reserva de mana."
  },
  {
    "id": "swamp",
    "scryfallId": "a7150a6e-240f-4628-acdc-153d404370ff",
    "name": "Swamp",
    "fullName": "Swamp",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Land",
    "typeLine": "Basic Land — Swamp",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "({T}: Add {B}.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/a/7/a7150a6e-240f-4628-acdc-153d404370ff.jpg?1783905294",
    "art": "https://cards.scryfall.io/art_crop/front/a/7/a7150a6e-240f-4628-acdc-153d404370ff.jpg?1783905294",
    "effect": {
      "kind": "land",
      "produces": [
        "B"
      ]
    },
    "typeLinePt": "Terreno Básico — Pântano",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {B} à sua reserva de mana."
  },
  {
    "id": "vibrant-cityscape",
    "scryfallId": "9c110fa1-2320-4652-b282-ed064a9ec9a9",
    "name": "Vibrant Cityscape",
    "fullName": "Vibrant Cityscape",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Land",
    "typeLine": "Land",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}, Sacrifice this land: Search your library for a basic land card, put it onto the battlefield tapped, then shuffle.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/9/c/9c110fa1-2320-4652-b282-ed064a9ec9a9.jpg?1783905295",
    "art": "https://cards.scryfall.io/art_crop/front/9/c/9c110fa1-2320-4652-b282-ed064a9ec9a9.jpg?1783905295",
    "effect": {
      "kind": "land",
      "produces": [
        "ANY"
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor à sua reserva."
  },
  {
    "id": "basim-ibn-ishaq",
    "scryfallId": "f8aa19c1-4e87-4f42-814c-490e75565f6e",
    "name": "Basim Ibn Ishaq",
    "fullName": "Basim Ibn Ishaq",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 2,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you cast a historic spell, draw a card. Basim Ibn Ishaq can't be blocked this turn. This ability triggers only once each turn. (Artifacts, legendaries, and Sagas are historic.) Whenever Basim Ibn Ishaq deals combat damage to a player, put a +1/+1 counter on it.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/8/f8aa19c1-4e87-4f42-814c-490e75565f6e.jpg?1783910974",
    "art": "https://cards.scryfall.io/art_crop/front/f/8/f8aa19c1-4e87-4f42-814c-490e75565f6e.jpg?1783910974",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "desmond-miles",
    "scryfallId": "c9523cd1-c3cf-4745-af09-77c1a83ac86f",
    "name": "Desmond Miles",
    "fullName": "Desmond Miles",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{1}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Menace"
    ],
    "oracleText": "Menace Desmond Miles gets +1/+0 for each other Assassin you control and each Assassin card in your graveyard. Whenever Desmond Miles deals combat damage to a player, surveil X, where X is the amount of damage it dealt to that player.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/9/c9523cd1-c3cf-4745-af09-77c1a83ac86f.jpg?1783910981",
    "art": "https://cards.scryfall.io/art_crop/front/c/9/c9523cd1-c3cf-4745-af09-77c1a83ac86f.jpg?1783910981",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar."
  },
  {
    "id": "ezio-auditore-da-firenze",
    "scryfallId": "dae9ee75-30b8-4e24-af8b-031c816d3221",
    "name": "Ezio Auditore da Firenze",
    "fullName": "Ezio Auditore da Firenze",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{1}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B",
      "G",
      "R",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Menace"
    ],
    "oracleText": "Menace Assassin spells you cast have freerunning {B}{B}. (You may cast a spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) Whenever Ezio deals combat damage to a player, you may pay {W}{U}{B}{R}{G} if that player has 10 or less life. When you do, that player loses the game.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/d/a/dae9ee75-30b8-4e24-af8b-031c816d3221.jpg?1783910980",
    "art": "https://cards.scryfall.io/art_crop/front/d/a/dae9ee75-30b8-4e24-af8b-031c816d3221.jpg?1783910980",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "drain": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nAo atacar: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); compre 1 carta."
  },
  {
    "id": "senu-keen-eyed-protector",
    "scryfallId": "5671a03d-0858-41e7-976c-60825c29af04",
    "name": "Senu, Keen-Eyed Protector",
    "fullName": "Senu, Keen-Eyed Protector",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Bird Scout",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Vigilance"
    ],
    "oracleText": "Flying, vigilance {T}, Exile Senu: You gain 2 life and scry 2. When a legendary creature you control attacks and isn't blocked, if this card is exiled, put it onto the battlefield attacking.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/6/5671a03d-0858-41e7-976c-60825c29af04.jpg?1783910987",
    "art": "https://cards.scryfall.io/art_crop/front/5/6/5671a03d-0858-41e7-976c-60825c29af04.jpg?1783910987",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Ave Batedor",
    "keywordsPt": [
      "Voar",
      "Vigilância"
    ],
    "oraclePt": "Voar, Vigilância."
  },
  {
    "id": "alta-r-ibn-la-ahad",
    "scryfallId": "358026de-ab7c-4a17-8cac-cfbee391b127",
    "name": "Altaïr Ibn-La'Ahad",
    "fullName": "Altaïr Ibn-La'Ahad",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{R}{W}{B}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 3,
    "colors": [
      "B",
      "R",
      "W"
    ],
    "colorIdentity": [
      "B",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "First strike"
    ],
    "oracleText": "First strike Whenever Altaïr attacks, exile up to one target Assassin creature card from your graveyard with a memory counter on it. Then for each creature card you own in exile with a memory counter on it, create a tapped and attacking token that's a copy of it. Exile those tokens at end of combat.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/3/5/358026de-ab7c-4a17-8cac-cfbee391b127.jpg?1783910975",
    "art": "https://cards.scryfall.io/art_crop/front/3/5/358026de-ab7c-4a17-8cac-cfbee391b127.jpg?1783910975",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "kassandra-eagle-bearer",
    "scryfallId": "e127a40c-90c8-4c2d-aff4-daab1c56a4c5",
    "name": "Kassandra, Eagle Bearer",
    "fullName": "Kassandra, Eagle Bearer",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{1}{R}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "R",
      "W"
    ],
    "colorIdentity": [
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Haste"
    ],
    "oracleText": "Haste When Kassandra enters, search your graveyard, hand, and library for a card named The Spear of Leonidas, put it onto the battlefield, then shuffle. Whenever a creature you control with a legendary Equipment attached to it deals combat damage to a player, draw a card.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/1/e127a40c-90c8-4c2d-aff4-daab1c56a4c5.jpg?1783910970",
    "art": "https://cards.scryfall.io/art_crop/front/e/1/e127a40c-90c8-4c2d-aff4-daab1c56a4c5.jpg?1783910970",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino Guerreiro",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "haytham-kenway",
    "scryfallId": "73468f53-7de5-4a64-8f83-c0376f1d1f3f",
    "name": "Haytham Kenway",
    "fullName": "Haytham Kenway",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{2}{W}{U}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "U",
      "W"
    ],
    "colorIdentity": [
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Knight",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Protection from Assassins Other Knights you control get +2/+2 and have protection from Assassins. When Haytham Kenway enters, for each opponent, exile up to one target creature that player controls until Haytham Kenway leaves the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/3/73468f53-7de5-4a64-8f83-c0376f1d1f3f.jpg?1783910971",
    "art": "https://cards.scryfall.io/art_crop/front/7/3/73468f53-7de5-4a64-8f83-c0376f1d1f3f.jpg?1783910971",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Cavaleiro",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (3/3)."
  },
  {
    "id": "roshan-hidden-magister",
    "scryfallId": "eb17e6aa-8be5-40ea-a627-783c478c8eda",
    "name": "Roshan, Hidden Magister",
    "fullName": "Roshan, Hidden Magister",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{3}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Other creatures you control are Assassins in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield. Face-down creatures you control have menace. Whenever a permanent you control is turned face up, you draw a card and you lose 1 life.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/b/eb17e6aa-8be5-40ea-a627-783c478c8eda.jpg?1783910981",
    "art": "https://cards.scryfall.io/art_crop/front/e/b/eb17e6aa-8be5-40ea-a627-783c478c8eda.jpg?1783910981",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (4/4)."
  },
  {
    "id": "edward-kenway",
    "scryfallId": "9472be1e-388c-45fe-a18d-35b2cb12dc5f",
    "name": "Edward Kenway",
    "fullName": "Edward Kenway",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{2}{U}{B}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 5,
    "colors": [
      "B",
      "R",
      "U"
    ],
    "colorIdentity": [
      "B",
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin Pirate",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your end step, create a Treasure token for each tapped Assassin, Pirate, and/or Vehicle you control. Whenever a Vehicle you control deals combat damage to a player, look at the top card of that player's library, then exile it face down. You may play that card for as long as it remains exiled.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/9/4/9472be1e-388c-45fe-a18d-35b2cb12dc5f.jpg?1783910971",
    "art": "https://cards.scryfall.io/art_crop/front/9/4/9472be1e-388c-45fe-a18d-35b2cb12dc5f.jpg?1783910971",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino Pirata",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (5/5)."
  },
  {
    "id": "eivor-battle-ready",
    "scryfallId": "4242961d-87e8-4dd2-bdea-5d765a5cf136",
    "name": "Eivor, Battle-Ready",
    "fullName": "Eivor, Battle-Ready",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{3}{R}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "R",
      "W"
    ],
    "colorIdentity": [
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Vigilance",
      "Haste"
    ],
    "oracleText": "Vigilance (Attacking doesn't cause this creature to tap.) Haste (This creature can attack as soon as it comes under your control.) Whenever Eivor attacks, it deals damage equal to the number of Equipment you control to each opponent.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/4/2/4242961d-87e8-4dd2-bdea-5d765a5cf136.jpg?1783910900",
    "art": "https://cards.scryfall.io/art_crop/front/4/2/4242961d-87e8-4dd2-bdea-5d765a5cf136.jpg?1783910900",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino Guerreiro",
    "keywordsPt": [
      "Vigilância",
      "Ímpeto"
    ],
    "oraclePt": "Vigilância, Ímpeto.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "ezio-blade-of-vengeance",
    "scryfallId": "bbdc8019-9b5e-4d9a-a09b-2a14f41ddfe1",
    "name": "Ezio, Blade of Vengeance",
    "fullName": "Ezio, Blade of Vengeance",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{3}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Deathtouch"
    ],
    "oracleText": "Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.) Whenever an Assassin you control deals combat damage to a player, draw a card.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/b/b/bbdc8019-9b5e-4d9a-a09b-2a14f41ddfe1.jpg?1783910897",
    "art": "https://cards.scryfall.io/art_crop/front/b/b/bbdc8019-9b5e-4d9a-a09b-2a14f41ddfe1.jpg?1783910897",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "drain": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Toque Mortífero"
    ],
    "oraclePt": "Toque Mortífero.\nAo atacar: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); compre 1 carta."
  },
  {
    "id": "eivor-wolf-kissed",
    "scryfallId": "88667198-3bec-413c-b41e-de96abc8db7b",
    "name": "Eivor, Wolf-Kissed",
    "fullName": "Eivor, Wolf-Kissed",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{3}{R}{G}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 1,
      "C": 0,
      "generic": 3
    },
    "cmc": 6,
    "colors": [
      "G",
      "R",
      "W"
    ],
    "colorIdentity": [
      "G",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 7,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Haste",
      "Trample"
    ],
    "oracleText": "Trample, haste Whenever Eivor deals combat damage to a player, you mill that many cards. You may put a Saga card and/or a land card from among them onto the battlefield.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/8/8/88667198-3bec-413c-b41e-de96abc8db7b.jpg?1783910972",
    "art": "https://cards.scryfall.io/art_crop/front/8/8/88667198-3bec-413c-b41e-de96abc8db7b.jpg?1783910972",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino Guerreiro",
    "keywordsPt": [
      "Ímpeto",
      "Atropelar"
    ],
    "oraclePt": "Ímpeto, Atropelar.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "k-9-mark-i",
    "scryfallId": "b2e46695-7bd3-448c-a5ea-6d544943ec5f",
    "name": "K-9, Mark I",
    "fullName": "K-9, Mark I",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Robot Dog",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Negative — As long as K-9 is untapped, other legendary creatures you control have ward {1}. Affirmative — {1}{U}, {T}: Target legendary creature can't be blocked this turn. Doctor's companion (You can have two commanders if the other is the Doctor.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/2/b2e46695-7bd3-448c-a5ea-6d544943ec5f.jpg?1783914668",
    "art": "https://cards.scryfall.io/art_crop/front/b/2/b2e46695-7bd3-448c-a5ea-6d544943ec5f.jpg?1783914668",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô Cão",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (1/1)."
  },
  {
    "id": "astrid-peth",
    "scryfallId": "4cda3aa2-5fac-4188-bdad-dc369a089d00",
    "name": "Astrid Peth",
    "fullName": "Astrid Peth",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever Astrid Peth enters or attacks, create a Food token. Brand-new Sky — Whenever you sacrifice a Clue or Food, Astrid Peth explores. (Reveal the top card of your library. Put that card into your hand if it's a land. Otherwise, put a +1/+1 counter on this creature, then put the card back or put it into your graveyard.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/c/4cda3aa2-5fac-4188-bdad-dc369a089d00.jpg?1783914683",
    "art": "https://cards.scryfall.io/art_crop/front/4/c/4cda3aa2-5fac-4188-bdad-dc369a089d00.jpg?1783914683",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "the-thirteenth-doctor",
    "scryfallId": "0dc4ec90-1650-4b98-9350-66341394cf0b",
    "name": "The Thirteenth Doctor",
    "fullName": "The Thirteenth Doctor",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{1}{G}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "G",
      "U"
    ],
    "colorIdentity": [
      "G",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Time Lord Doctor",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Paradox — Whenever you cast a spell from anywhere other than your hand, put a +1/+1 counter on target creature. Team TARDIS — At the beginning of your end step, untap each creature you control with a counter on it.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/d/0dc4ec90-1650-4b98-9350-66341394cf0b.jpg?1783914685",
    "art": "https://cards.scryfall.io/art_crop/front/0/d/0dc4ec90-1650-4b98-9350-66341394cf0b.jpg?1783914685",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Senhor do Tempo Doutor",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "danny-pink",
    "scryfallId": "bf5e0a50-304c-4b3f-b5f7-1ca1213c0282",
    "name": "Danny Pink",
    "fullName": "Danny Pink",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{3}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier Advisor",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Mentor (Whenever this creature attacks, put a +1/+1 counter on target attacking creature with lesser power.) Creatures you control have \"Whenever one or more counters are put on this creature for the first time each turn, draw a card.\"",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/f/bf5e0a50-304c-4b3f-b5f7-1ca1213c0282.jpg?1783914672",
    "art": "https://cards.scryfall.io/art_crop/front/b/f/bf5e0a50-304c-4b3f-b5f7-1ca1213c0282.jpg?1783914672",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (4/3)."
  },
  {
    "id": "iraxxa-empress-of-mars",
    "scryfallId": "0861a74a-a4d5-4b9f-8c62-74cdfcc67825",
    "name": "Iraxxa, Empress of Mars",
    "fullName": "Iraxxa, Empress of Mars",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{2}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Alien Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample Battle cry (Whenever this creature attacks, each other attacking creature gets +1/+0 until end of turn.) Paradox — Whenever you cast a spell from anywhere other than your hand, create a 2/2 red Alien Warrior creature token.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/0/8/0861a74a-a4d5-4b9f-8c62-74cdfcc67825.jpg?1783914650",
    "art": "https://cards.scryfall.io/art_crop/front/0/8/0861a74a-a4d5-4b9f-8c62-74cdfcc67825.jpg?1783914650",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Alien Guerreiro",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar."
  },
  {
    "id": "the-second-doctor",
    "scryfallId": "568c2687-4381-4954-9cab-f669d1fe6306",
    "name": "The Second Doctor",
    "fullName": "The Second Doctor",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{2}{W}{U}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "U",
      "W"
    ],
    "colorIdentity": [
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Time Lord Doctor",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Players have no maximum hand size. How Civil of You — At the beginning of your end step, each player may draw a card. Each opponent who does can't attack you or permanents you control during their next turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/6/568c2687-4381-4954-9cab-f669d1fe6306.jpg?1783914623",
    "art": "https://cards.scryfall.io/art_crop/front/5/6/568c2687-4381-4954-9cab-f669d1fe6306.jpg?1783914623",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Senhor do Tempo Doutor",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/4)."
  },
  {
    "id": "the-master-multiplied",
    "scryfallId": "7f734ca0-91bc-4496-9bd7-2d09415e850f",
    "name": "The Master, Multiplied",
    "fullName": "The Master, Multiplied",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{4}{B}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "B",
      "R"
    ],
    "colorIdentity": [
      "B",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Time Lord Rogue",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Myriad The \"legend rule\" doesn't apply to creature tokens you control. Triggered abilities you control can't cause you to sacrifice or exile creature tokens you control.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/f/7f734ca0-91bc-4496-9bd7-2d09415e850f.jpg?1783914628",
    "art": "https://cards.scryfall.io/art_crop/front/7/f/7f734ca0-91bc-4496-9bd7-2d09415e850f.jpg?1783914628",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Senhor do Tempo Ladino",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (4/3)."
  },
  {
    "id": "ayula-queen-among-bears",
    "scryfallId": "b7af1ee9-525f-4db8-a07b-8a097a321afb",
    "name": "Ayula, Queen Among Bears",
    "fullName": "Ayula, Queen Among Bears",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Bear",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever another Bear you control enters, choose one — • Put two +1/+1 counters on target Bear. • Target Bear you control fights target creature you don't control.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/7/b7af1ee9-525f-4db8-a07b-8a097a321afb.jpg?1783912304",
    "art": "https://cards.scryfall.io/art_crop/front/b/7/b7af1ee9-525f-4db8-a07b-8a097a321afb.jpg?1783912304",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Urso",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "maccready-lamplight-mayor",
    "scryfallId": "0d2251ce-2d5b-4d0d-8dc9-44f6b40aa7cf",
    "name": "MacCready, Lamplight Mayor",
    "fullName": "MacCready, Lamplight Mayor",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{W}{B}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 2,
    "colors": [
      "B",
      "W"
    ],
    "colorIdentity": [
      "B",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Advisor",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever a creature you control with power 2 or less attacks, it gains skulk until end of turn. (It can't be blocked by creatures with greater power.) Whenever a creature with power 4 or greater attacks you, its controller loses 2 life and you gain 2 life.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/d/0d2251ce-2d5b-4d0d-8dc9-44f6b40aa7cf.jpg?1783912387",
    "art": "https://cards.scryfall.io/art_crop/front/0/d/0d2251ce-2d5b-4d0d-8dc9-44f6b40aa7cf.jpg?1783912387",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (1/3)."
  },
  {
    "id": "codsworth-handy-helper",
    "scryfallId": "bbdfbd21-61b1-4ebd-8d37-bce2a391a7e9",
    "name": "Codsworth, Handy Helper",
    "fullName": "Codsworth, Handy Helper",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{2}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Robot",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Commanders you control have ward {2}. {T}: Add {W}{W}. Spend this mana only to cast Aura and/or Equipment spells. {T}: Attach target Aura or Equipment you control to target creature you control. Activate only as a sorcery.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/b/bbdfbd21-61b1-4ebd-8d37-bce2a391a7e9.jpg?1783912418",
    "art": "https://cards.scryfall.io/art_crop/front/b/b/bbdfbd21-61b1-4ebd-8d37-bce2a391a7e9.jpg?1783912418",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/3)."
  },
  {
    "id": "dogmeat-ever-loyal",
    "scryfallId": "86b45e3e-8460-4678-87d1-d74479936c83",
    "name": "Dogmeat, Ever Loyal",
    "fullName": "Dogmeat, Ever Loyal",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{R}{G}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 3,
    "colors": [
      "G",
      "R",
      "W"
    ],
    "colorIdentity": [
      "G",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Dog",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Dogmeat enters, mill five cards, then return an Aura or Equipment card from your graveyard to your hand. Whenever a creature you control that's enchanted or equipped attacks, create a Junk token. (It's an artifact with \"{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.\")",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/8/6/86b45e3e-8460-4678-87d1-d74479936c83.jpg?1783912422",
    "art": "https://cards.scryfall.io/art_crop/front/8/6/86b45e3e-8460-4678-87d1-d74479936c83.jpg?1783912422",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "heal": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Cão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +2 pontos de vida; compre 1 carta."
  },
  {
    "id": "kellogg-dangerous-mind",
    "scryfallId": "f2b22b32-be24-48e3-aa81-9256190df02c",
    "name": "Kellogg, Dangerous Mind",
    "fullName": "Kellogg, Dangerous Mind",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}{B}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B",
      "R"
    ],
    "colorIdentity": [
      "B",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Mercenary",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "First strike",
      "Haste"
    ],
    "oracleText": "First strike, haste Whenever Kellogg attacks, create a Treasure token. Sacrifice five Treasures: Gain control of target creature for as long as you control Kellogg. Activate only as a sorcery.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/2/f2b22b32-be24-48e3-aa81-9256190df02c.jpg?1783912387",
    "art": "https://cards.scryfall.io/art_crop/front/f/2/f2b22b32-be24-48e3-aa81-9256190df02c.jpg?1783912387",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Mercenário",
    "keywordsPt": [
      "Iniciativa",
      "Ímpeto"
    ],
    "oraclePt": "Iniciativa, Ímpeto."
  },
  {
    "id": "mr-house-president-and-ceo",
    "scryfallId": "23eb3cf7-c90d-4bfa-b125-4fbcb5614468",
    "name": "Mr. House, President and CEO",
    "fullName": "Mr. House, President and CEO",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{R}{W}{B}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 3,
    "colors": [
      "B",
      "R",
      "W"
    ],
    "colorIdentity": [
      "B",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Human",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 0,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you roll a 4 or higher, create a 3/3 colorless Robot artifact creature token. If you rolled 6 or higher, instead create that token and a Treasure token. {4}, {T}: Roll a six-sided die plus an additional six-sided die for each mana from Treasures spent to activate this ability.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/3/23eb3cf7-c90d-4bfa-b125-4fbcb5614468.jpg?1783912421",
    "art": "https://cards.scryfall.io/art_crop/front/2/3/23eb3cf7-c90d-4bfa-b125-4fbcb5614468.jpg?1783912421",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Humano",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (0/4)."
  },
  {
    "id": "raul-trouble-shooter",
    "scryfallId": "3b73a314-b197-4954-a242-7d9096a406c1",
    "name": "Raul, Trouble Shooter",
    "fullName": "Raul, Trouble Shooter",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Zombie Mutant Rogue",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Once during each of your turns, you may cast a spell from among cards in your graveyard that were milled this turn. {T}: Each player mills a card. (They each put the top card of their library into their graveyard.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/3/b/3b73a314-b197-4954-a242-7d9096a406c1.jpg?1783912385",
    "art": "https://cards.scryfall.io/art_crop/front/3/b/3b73a314-b197-4954-a242-7d9096a406c1.jpg?1783912385",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Zumbi Mutante Ladino",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (1/4)."
  },
  {
    "id": "yes-man-personal-securitron",
    "scryfallId": "8e2fac8c-a574-4414-ac68-632fc822ddbb",
    "name": "Yes Man, Personal Securitron",
    "fullName": "Yes Man, Personal Securitron",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{2}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Robot",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Target opponent gains control of Yes Man. When they do, you draw two cards and put a quest counter on Yes Man. Activate only during your turn. Wild Card — When Yes Man leaves the battlefield, its owner creates a tapped 1/1 white Soldier creature token for each quest counter on it.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/e/8e2fac8c-a574-4414-ac68-632fc822ddbb.jpg?1783912412",
    "art": "https://cards.scryfall.io/art_crop/front/8/e/8e2fac8c-a574-4414-ac68-632fc822ddbb.jpg?1783912412",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "caesar-legion-s-emperor",
    "scryfallId": "246a7176-98bc-4f54-aa61-38747420f178",
    "name": "Caesar, Legion's Emperor",
    "fullName": "Caesar, Legion's Emperor",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}{R}{W}{B}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 4,
    "colors": [
      "B",
      "R",
      "W"
    ],
    "colorIdentity": [
      "B",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you attack, you may sacrifice another creature. When you do, choose two — • Create two 1/1 red and white Soldier creature tokens with haste that are tapped and attacking. • You draw a card and you lose 1 life. • Caesar deals damage equal to the number of creature tokens you control to target opponent.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/4/246a7176-98bc-4f54-aa61-38747420f178.jpg?1783912422",
    "art": "https://cards.scryfall.io/art_crop/front/2/4/246a7176-98bc-4f54-aa61-38747420f178.jpg?1783912422",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "token": {
          "name": "Legionario",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Haste"
          ]
        },
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: causa 2 de dano ao oponente; cria uma ficha Legionario 1/1 com Ímpeto."
  },
  {
    "id": "rose-cutthroat-raider",
    "scryfallId": "f803a510-99fe-467a-be3b-9301497ec7ec",
    "name": "Rose, Cutthroat Raider",
    "fullName": "Rose, Cutthroat Raider",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{2}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Robot",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "First strike"
    ],
    "oracleText": "First strike Raid — At end of combat on your turn, if you attacked this turn, create a Junk token for each opponent you attacked. (It's an artifact with \"{T}, Sacrifice this token: Exile the top card of your library. You may play that card this turn. Activate only as a sorcery.\") Whenever you sacrifice a Junk, add {R}.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/8/f803a510-99fe-467a-be3b-9301497ec7ec.jpg?1783912401",
    "art": "https://cards.scryfall.io/art_crop/front/f/8/f803a510-99fe-467a-be3b-9301497ec7ec.jpg?1783912401",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa."
  },
  {
    "id": "the-master-transcendent",
    "scryfallId": "5b0497da-670a-405c-a39c-97cae7942836",
    "name": "The Master, Transcendent",
    "fullName": "The Master, Transcendent",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}{B}{G}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 4,
    "colors": [
      "B",
      "G",
      "U"
    ],
    "colorIdentity": [
      "B",
      "G",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Mutant",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When The Master enters, target player gets two rad counters. {T}: Put target creature card in a graveyard that was milled this turn onto the battlefield under your control. It's a green Mutant with base power and toughness 3/3. (It loses its other colors and creature types.)",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/5/b/5b0497da-670a-405c-a39c-97cae7942836.jpg?1783912421",
    "art": "https://cards.scryfall.io/art_crop/front/5/b/5b0497da-670a-405c-a39c-97cae7942836.jpg?1783912421",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Mutante",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/4)."
  },
  {
    "id": "the-wise-mothman",
    "scryfallId": "3d6d6944-a364-41c2-b824-7a1bf6ad0d1e",
    "name": "The Wise Mothman",
    "fullName": "The Wise Mothman",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}{B}{G}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 4,
    "colors": [
      "B",
      "G",
      "U"
    ],
    "colorIdentity": [
      "B",
      "G",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Insect Mutant",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Whenever The Wise Mothman enters or attacks, each player gets a rad counter. Whenever one or more nonland cards are milled, put a +1/+1 counter on each of up to X target creatures, where X is the number of nonland cards milled this way.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/3/d/3d6d6944-a364-41c2-b824-7a1bf6ad0d1e.jpg?1783912422",
    "art": "https://cards.scryfall.io/art_crop/front/3/d/3d6d6944-a364-41c2-b824-7a1bf6ad0d1e.jpg?1783912422",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffSelf": [
          1,
          1
        ],
        "damageOpp": 1
      },
      "onAttack": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Inseto Mutante",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: causa 1 de dano ao oponente; recebe +1/+1 permanente.\nAo atacar: recebe +1/+1 permanente."
  },
  {
    "id": "liberty-prime-recharged",
    "scryfallId": "2da11337-ceb2-4744-9696-c06fec2f2daa",
    "name": "Liberty Prime, Recharged",
    "fullName": "Liberty Prime, Recharged",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{2}{U}{R}{W}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 5,
    "colors": [
      "R",
      "U",
      "W"
    ],
    "colorIdentity": [
      "R",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Robot",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 8,
    "toughness": 8,
    "loyalty": null,
    "keywords": [
      "Vigilance",
      "Haste",
      "Trample"
    ],
    "oracleText": "Vigilance, trample, haste Whenever Liberty Prime attacks or blocks, sacrifice it unless you pay {E}{E} (two energy counters). {2}, {T}, Sacrifice an artifact: You get {E}{E} and draw a card.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/d/2da11337-ceb2-4744-9696-c06fec2f2daa.jpg?1783912422",
    "art": "https://cards.scryfall.io/art_crop/front/2/d/2da11337-ceb2-4744-9696-c06fec2f2daa.jpg?1783912422",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 3
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [
      "Vigilância",
      "Ímpeto",
      "Atropelar"
    ],
    "oraclePt": "Vigilância, Ímpeto, Atropelar.\nAo atacar: causa 3 de dano ao oponente."
  },
  {
    "id": "preston-garvey-minuteman",
    "scryfallId": "22b60168-1e7b-4c80-bb93-6841c1e961bb",
    "name": "Preston Garvey, Minuteman",
    "fullName": "Preston Garvey, Minuteman",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{2}{R}{G}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 1,
      "C": 0,
      "generic": 2
    },
    "cmc": 5,
    "colors": [
      "G",
      "R",
      "W"
    ],
    "colorIdentity": [
      "G",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of combat on your turn, create a green Aura enchantment token named Settlement attached to up to one target land you control. It has enchant land and \"Enchanted land has '{T}: Add one mana of any color.'\" Whenever Preston Garvey attacks, untap each enchanted permanent you control.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/2/22b60168-1e7b-4c80-bb93-6841c1e961bb.jpg?1783912420",
    "art": "https://cards.scryfall.io/art_crop/front/2/2/22b60168-1e7b-4c80-bb93-6841c1e961bb.jpg?1783912420",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffTeam": [
          1,
          1
        ],
        "ramp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: todas as suas criaturas recebem +1/+1; coloca 1 terreno básico no campo de batalha."
  },
  {
    "id": "agent-frank-horrigan",
    "scryfallId": "91193a0b-9087-404f-b397-815e29d0fe12",
    "name": "Agent Frank Horrigan",
    "fullName": "Agent Frank Horrigan",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{5}{B}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 5
    },
    "cmc": 7,
    "colors": [
      "B",
      "G"
    ],
    "colorIdentity": [
      "B",
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Mutant Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 8,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample Agent Frank Horrigan has indestructible as long as it attacked this turn. Whenever Agent Frank Horrigan enters or attacks, proliferate twice. (To proliferate, choose any number of permanents and/or players, then give each another counter of each kind already there.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/1/91193a0b-9087-404f-b397-815e29d0fe12.jpg?1783912393",
    "art": "https://cards.scryfall.io/art_crop/front/9/1/91193a0b-9087-404f-b397-815e29d0fe12.jpg?1783912393",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Mutante Guerreiro",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar."
  },
  {
    "id": "cecil-dark-knight",
    "scryfallId": "026e7167-d665-43d0-a51e-8df2d68cdb5e",
    "name": "Cecil, Dark Knight",
    "fullName": "Cecil, Dark Knight // Cecil, Redeemed Paladin",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "B",
      "W"
    ],
    "colorIdentity": [
      "B",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Knight",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Lifelink",
      "Deathtouch"
    ],
    "oracleText": "Deathtouch Darkness — Whenever Cecil deals damage, you lose that much life. Then if your life total is less than or equal to half your starting life total, untap Cecil and transform it.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/2/026e7167-d665-43d0-a51e-8df2d68cdb5e.jpg?1783906631",
    "art": "https://cards.scryfall.io/art_crop/front/0/2/026e7167-d665-43d0-a51e-8df2d68cdb5e.jpg?1783906631",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Cavaleiro",
    "keywordsPt": [
      "Vínculo com a Vida",
      "Toque Mortífero"
    ],
    "oraclePt": "Vínculo com a Vida, Toque Mortífero."
  },
  {
    "id": "zack-fair",
    "scryfallId": "f21f9161-5945-40da-8da0-446f6a4a1c23",
    "name": "Zack Fair",
    "fullName": "Zack Fair",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 0,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Zack Fair enters with a +1/+1 counter on it. {1}, Sacrifice Zack Fair: Target creature you control gains indestructible until end of turn. Put Zack Fair's counters on that creature and attach an Equipment that was attached to Zack Fair to that creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/f/2/f21f9161-5945-40da-8da0-446f6a4a1c23.jpg?1783906640",
    "art": "https://cards.scryfall.io/art_crop/front/f/2/f21f9161-5945-40da-8da0-446f6a4a1c23.jpg?1783906640",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (0/1)."
  },
  {
    "id": "bugenhagen-wise-elder",
    "scryfallId": "99155fae-507a-4eab-918a-bdee021e2262",
    "name": "Bugenhagen, Wise Elder",
    "fullName": "Bugenhagen, Wise Elder",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Shaman",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Reach"
    ],
    "oracleText": "Reach At the beginning of your upkeep, if you control a creature with power 7 or greater, draw a card. {T}: Add one mana of any color.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/9/99155fae-507a-4eab-918a-bdee021e2262.jpg?1783906352",
    "art": "https://cards.scryfall.io/art_crop/front/9/9/99155fae-507a-4eab-918a-bdee021e2262.jpg?1783906352",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Xamã",
    "keywordsPt": [
      "Alcance"
    ],
    "oraclePt": "Alcance."
  },
  {
    "id": "cid-freeflier-pilot",
    "scryfallId": "afa9e3e6-a633-46ad-b52a-48574b2f3d07",
    "name": "Cid, Freeflier Pilot",
    "fullName": "Cid, Freeflier Pilot",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Warrior Pilot",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipment and Vehicle spells you cast cost {1} less to cast. Jump — During your turn, Cid has flying. {2}, {T}: Return target Equipment or Vehicle card from your graveyard to your hand.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/f/afa9e3e6-a633-46ad-b52a-48574b2f3d07.jpg?1783906369",
    "art": "https://cards.scryfall.io/art_crop/front/a/f/afa9e3e6-a633-46ad-b52a-48574b2f3d07.jpg?1783906369",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Guerreiro Piloto",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "cloud-midgar-mercenary",
    "scryfallId": "2cf7e8a3-fad7-413d-b17c-7519a9cf5fb5",
    "name": "Cloud, Midgar Mercenary",
    "fullName": "Cloud, Midgar Mercenary",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier Mercenary",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Cloud enters, search your library for an Equipment card, reveal it, put it into your hand, then shuffle. As long as Cloud is equipped, if a triggered ability of Cloud or an Equipment attached to it triggers, that ability triggers an additional time.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/c/2cf7e8a3-fad7-413d-b17c-7519a9cf5fb5.jpg?1783906652",
    "art": "https://cards.scryfall.io/art_crop/front/2/c/2cf7e8a3-fad7-413d-b17c-7519a9cf5fb5.jpg?1783906652",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado Mercenário",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; recebe +1/+1 permanente."
  },
  {
    "id": "tataru-taru",
    "scryfallId": "93176e85-2343-43a8-8578-69699b464b86",
    "name": "Tataru Taru",
    "fullName": "Tataru Taru",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Dwarf Advisor",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 0,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Tataru Taru enters, you draw a card and target opponent may draw a card. Scions' Secretary — Whenever an opponent draws a card, if it isn't that player's turn, create a tapped Treasure token. This ability triggers only once each turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/3/93176e85-2343-43a8-8578-69699b464b86.jpg?1783906365",
    "art": "https://cards.scryfall.io/art_crop/front/9/3/93176e85-2343-43a8-8578-69699b464b86.jpg?1783906365",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Anão Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta."
  },
  {
    "id": "tifa-lockhart",
    "scryfallId": "fb781323-2746-405d-a9b2-e778c037a6e9",
    "name": "Tifa Lockhart",
    "fullName": "Tifa Lockhart",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Monk",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample Landfall — Whenever a land you control enters, double Tifa Lockhart's power until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/b/fb781323-2746-405d-a9b2-e778c037a6e9.jpg?1783906580",
    "art": "https://cards.scryfall.io/art_crop/front/f/b/fb781323-2746-405d-a9b2-e778c037a6e9.jpg?1783906580",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "buffSelf": [
          2,
          0
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Monge",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo atacar: recebe +2/+0 permanente.\nAterrissagem: Sempre que você baixar um terreno, Tifa recebe +2/+0 até o final do turno."
  },
  {
    "id": "aerith-gainsborough",
    "scryfallId": "e86328b6-ded2-41df-8b6e-4a770e7b171e",
    "name": "Aerith Gainsborough",
    "fullName": "Aerith Gainsborough",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{2}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Cleric",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Lifelink"
    ],
    "oracleText": "Lifelink Whenever you gain life, put a +1/+1 counter on Aerith Gainsborough. When Aerith Gainsborough dies, put X +1/+1 counters on each legendary creature you control, where X is the number of +1/+1 counters on Aerith Gainsborough.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/8/e86328b6-ded2-41df-8b6e-4a770e7b171e.jpg?1783906655",
    "art": "https://cards.scryfall.io/art_crop/front/e/8/e86328b6-ded2-41df-8b6e-4a770e7b171e.jpg?1783906655",
    "effect": {
      "kind": "creature",
      "etb": {
        "heal": 3,
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Clérigo",
    "keywordsPt": [
      "Vínculo com a Vida"
    ],
    "oraclePt": "Vínculo com a Vida.\nAo entrar no campo: você ganha +3 pontos de vida; todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "lightning-army-of-one",
    "scryfallId": "1103da9c-300c-406b-997d-9e5bb7cd02d6",
    "name": "Lightning, Army of One",
    "fullName": "Lightning, Army of One",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{1}{R}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "R",
      "W"
    ],
    "colorIdentity": [
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Lifelink",
      "First strike",
      "Trample"
    ],
    "oracleText": "First strike, trample, lifelink Stagger — Whenever Lightning deals combat damage to a player, until your next turn, if a source would deal damage to that player or a permanent that player controls, it deals double that damage instead.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/1/1/1103da9c-300c-406b-997d-9e5bb7cd02d6.jpg?1783906566",
    "art": "https://cards.scryfall.io/art_crop/front/1/1/1103da9c-300c-406b-997d-9e5bb7cd02d6.jpg?1783906566",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [
      "Vínculo com a Vida",
      "Iniciativa",
      "Atropelar"
    ],
    "oraclePt": "Vínculo com a Vida, Iniciativa, Atropelar.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "sephiroth-fabled-soldier",
    "scryfallId": "85eaf5e7-77dc-4842-a70c-ce4ac7f724df",
    "name": "Sephiroth, Fabled SOLDIER",
    "fullName": "Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{2}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Avatar Soldier",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Menace",
      "Lifelink"
    ],
    "oracleText": "Whenever Sephiroth enters or attacks, you may sacrifice another creature. If you do, draw a card. Whenever another creature dies, target opponent loses 1 life and you gain 1 life. If this is the fourth time this ability has resolved this turn, transform Sephiroth.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/8/5/85eaf5e7-77dc-4842-a70c-ce4ac7f724df.jpg?1783906617",
    "art": "https://cards.scryfall.io/art_crop/front/8/5/85eaf5e7-77dc-4842-a70c-ce4ac7f724df.jpg?1783906617",
    "effect": {
      "kind": "creature",
      "etb": {
        "drain": 2
      },
      "onAttack": {
        "drain": 2,
        "weakenOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Avatar Soldado",
    "keywordsPt": [
      "Voar",
      "Ameaçar",
      "Vínculo com a Vida"
    ],
    "oraclePt": "Voar, Ameaçar, Vínculo com a Vida.\nAo entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV).\nAo atacar: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); enfraquece a criatura inimiga mais forte em -1/-1."
  },
  {
    "id": "terra-herald-of-hope",
    "scryfallId": "5aa1a2d7-6133-41a9-9662-9008d1309935",
    "name": "Terra, Herald of Hope",
    "fullName": "Terra, Herald of Hope",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{R}{W}{B}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 3,
    "colors": [
      "B",
      "R",
      "W"
    ],
    "colorIdentity": [
      "B",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Wizard Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Trance — At the beginning of combat on your turn, mill two cards. Terra gains flying until end of turn. Whenever Terra deals combat damage to a player, you may pay {2}. When you do, return target creature card with power 3 or less from your graveyard to the battlefield tapped.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/5/a/5aa1a2d7-6133-41a9-9662-9008d1309935.jpg?1783906373",
    "art": "https://cards.scryfall.io/art_crop/front/5/a/5aa1a2d7-6133-41a9-9662-9008d1309935.jpg?1783906373",
    "effect": {
      "kind": "creature",
      "etb": {
        "reanimateOrDraw": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Mago Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: reanima uma criatura do cemitério (ou compra 1 carta)."
  },
  {
    "id": "tidus-yuna-s-guardian",
    "scryfallId": "2cfd4494-346c-4cbc-8072-e267254cefcc",
    "name": "Tidus, Yuna's Guardian",
    "fullName": "Tidus, Yuna's Guardian",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{G}{W}{U}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 3,
    "colors": [
      "G",
      "U",
      "W"
    ],
    "colorIdentity": [
      "G",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of combat on your turn, you may move a counter from target creature you control onto a second target creature you control. Cheer — Whenever one or more creatures you control with counters on them deal combat damage to a player, you may draw a card and proliferate. Do this only once each turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/c/2cfd4494-346c-4cbc-8072-e267254cefcc.jpg?1783906372",
    "art": "https://cards.scryfall.io/art_crop/front/2/c/2cfd4494-346c-4cbc-8072-e267254cefcc.jpg?1783906372",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffTeam": [
          1,
          1
        ],
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "venat-heart-of-hydaelyn",
    "scryfallId": "2625c00d-0a51-4481-bf36-cf13a2546242",
    "name": "Venat, Heart of Hydaelyn",
    "fullName": "Venat, Heart of Hydaelyn // Hydaelyn, the Mothercrystal",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{1}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Elder Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Indestructible"
    ],
    "oracleText": "Whenever you cast a legendary spell, draw a card. This ability triggers only once each turn. Hero's Sundering — {7}, {T}: Exile target nonland permanent. Transform Venat. Activate only as a sorcery.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/6/2625c00d-0a51-4481-bf36-cf13a2546242.jpg?1783906647",
    "art": "https://cards.scryfall.io/art_crop/front/2/6/2625c00d-0a51-4481-bf36-cf13a2546242.jpg?1783906647",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Ancião Mago",
    "keywordsPt": [
      "Indestrutível"
    ],
    "oraclePt": "Indestrutível."
  },
  {
    "id": "vivi-ornitier",
    "scryfallId": "ecc1027a-8c07-44a0-bdde-fa2844cff694",
    "name": "Vivi Ornitier",
    "fullName": "Vivi Ornitier",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{1}{U}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "R",
      "U"
    ],
    "colorIdentity": [
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 0,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{0}: Add X mana in any combination of {U} and/or {R}, where X is Vivi Ornitier's power. Activate only during your turn and only once each turn. Whenever you cast a noncreature spell, put a +1/+1 counter on Vivi Ornitier and it deals 1 damage to each opponent.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/c/ecc1027a-8c07-44a0-bdde-fa2844cff694.jpg?1783906561",
    "art": "https://cards.scryfall.io/art_crop/front/e/c/ecc1027a-8c07-44a0-bdde-fa2844cff694.jpg?1783906561",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2,
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Mago",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: causa 2 de dano ao oponente; recebe +1/+1 permanente."
  },
  {
    "id": "black-waltz-no-3",
    "scryfallId": "fe86e41b-b0f6-4aa1-8827-c095c721f304",
    "name": "Black Waltz No. 3",
    "fullName": "Black Waltz No. 3",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{2}{B}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B",
      "R"
    ],
    "colorIdentity": [
      "B",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Deathtouch",
      "Flying"
    ],
    "oracleText": "Flying, deathtouch Whenever you cast a noncreature spell, Black Waltz No. 3 deals 2 damage to each opponent.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/f/e/fe86e41b-b0f6-4aa1-8827-c095c721f304.jpg?1783906575",
    "art": "https://cards.scryfall.io/art_crop/front/f/e/fe86e41b-b0f6-4aa1-8827-c095c721f304.jpg?1783906575",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Mago",
    "keywordsPt": [
      "Toque Mortífero",
      "Voar"
    ],
    "oraclePt": "Toque Mortífero, Voar."
  },
  {
    "id": "emet-selch-of-the-third-seat",
    "scryfallId": "dd3141de-633e-48e3-a89f-a91339f5e882",
    "name": "Emet-Selch of the Third Seat",
    "fullName": "Emet-Selch of the Third Seat",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{2}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Elder Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Spells you cast from your graveyard cost {2} less to cast. Whenever one or more opponents lose life, you may cast target instant or sorcery card from your graveyard. If that spell would be put into your graveyard, exile it instead. Do this only once each turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/d/dd3141de-633e-48e3-a89f-a91339f5e882.jpg?1783906347",
    "art": "https://cards.scryfall.io/art_crop/front/d/d/dd3141de-633e-48e3-a89f-a91339f5e882.jpg?1783906347",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Ancião Mago",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (3/4)."
  },
  {
    "id": "gogo-mysterious-mime",
    "scryfallId": "0db05dc8-03f8-4ab4-9ca3-2aaaa0099eb4",
    "name": "Gogo, Mysterious Mime",
    "fullName": "Gogo, Mysterious Mime",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{3}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of combat on your turn, you may have Gogo become a copy of another target creature you control until end of turn, except its name is Gogo, Mysterious Mime. If you do, Gogo and that creature each get +2/+0 and gain haste until end of turn and attack this turn if able.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/d/0db05dc8-03f8-4ab4-9ca3-2aaaa0099eb4.jpg?1783906356",
    "art": "https://cards.scryfall.io/art_crop/front/0/d/0db05dc8-03f8-4ab4-9ca3-2aaaa0099eb4.jpg?1783906356",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Mago",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "noctis-prince-of-lucis",
    "scryfallId": "1881a66b-956d-4bab-b578-5b2d3407c972",
    "name": "Noctis, Prince of Lucis",
    "fullName": "Noctis, Prince of Lucis",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{1}{W}{U}{B}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 4,
    "colors": [
      "B",
      "U",
      "W"
    ],
    "colorIdentity": [
      "B",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Noble",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Lifelink"
    ],
    "oracleText": "Lifelink You may cast artifact spells from your graveyard by paying 3 life in addition to paying their other costs. If you cast a spell this way, that artifact enters with a finality counter on it.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/8/1881a66b-956d-4bab-b578-5b2d3407c972.jpg?1783906565",
    "art": "https://cards.scryfall.io/art_crop/front/1/8/1881a66b-956d-4bab-b578-5b2d3407c972.jpg?1783906565",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Noble",
    "keywordsPt": [
      "Vínculo com a Vida"
    ],
    "oraclePt": "Vínculo com a Vida.\nAo entrar no campo: compre 1 carta; recebe +1/+1 permanente."
  },
  {
    "id": "squall-seed-mercenary",
    "scryfallId": "cc4e5234-fb41-48f7-91f4-039710542bc3",
    "name": "Squall, SeeD Mercenary",
    "fullName": "Squall, SeeD Mercenary",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{2}{W}{B}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B",
      "W"
    ],
    "colorIdentity": [
      "B",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Knight Mercenary",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Rough Divide — Whenever a creature you control attacks alone, it gains double strike until end of turn. Whenever Squall deals combat damage to a player, return target permanent card with mana value 3 or less from your graveyard to the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/c/cc4e5234-fb41-48f7-91f4-039710542bc3.jpg?1783906563",
    "art": "https://cards.scryfall.io/art_crop/front/c/c/cc4e5234-fb41-48f7-91f4-039710542bc3.jpg?1783906563",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "drain": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cavaleiro Mercenário",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV)."
  },
  {
    "id": "y-shtola-night-s-blessed",
    "scryfallId": "c7f2c2d5-e052-49e8-b5de-712858c2ea78",
    "name": "Y'shtola, Night's Blessed",
    "fullName": "Y'shtola, Night's Blessed",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{W}{U}{B}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 4,
    "colors": [
      "B",
      "U",
      "W"
    ],
    "colorIdentity": [
      "B",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Cat Warlock",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance At the beginning of each end step, if a player lost 4 or more life this turn, you draw a card. Whenever you cast a noncreature spell with mana value 3 or greater, Y'shtola deals 2 damage to each opponent and you gain 2 life.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/c/7/c7f2c2d5-e052-49e8-b5de-712858c2ea78.jpg?1783906373",
    "art": "https://cards.scryfall.io/art_crop/front/c/7/c7f2c2d5-e052-49e8-b5de-712858c2ea78.jpg?1783906373",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "drain": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Felino Bruxo",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); compre 1 carta."
  },
  {
    "id": "cloud-ex-soldier",
    "scryfallId": "07b4e4f8-6a31-4533-be51-668ce3ddc84f",
    "name": "Cloud, Ex-SOLDIER",
    "fullName": "Cloud, Ex-SOLDIER",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{2}{R}{G}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 1,
      "C": 0,
      "generic": 2
    },
    "cmc": 5,
    "colors": [
      "G",
      "R",
      "W"
    ],
    "colorIdentity": [
      "G",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier Mercenary",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Haste"
    ],
    "oracleText": "Haste When Cloud enters, attach up to one target Equipment you control to it. Whenever Cloud attacks, draw a card for each equipped attacking creature you control. Then if Cloud has power 7 or greater, create two Treasure tokens.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/7/07b4e4f8-6a31-4533-be51-668ce3ddc84f.jpg?1783906375",
    "art": "https://cards.scryfall.io/art_crop/front/0/7/07b4e4f8-6a31-4533-be51-668ce3ddc84f.jpg?1783906375",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "buffSelf": [
          2,
          0
        ],
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado Mercenário",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nAo atacar: compre 1 carta; recebe +2/+0 permanente."
  },
  {
    "id": "kefka-court-mage",
    "scryfallId": "8fcf3fbb-1ddd-437e-81c1-f5a3133f5ee8",
    "name": "Kefka, Court Mage",
    "fullName": "Kefka, Court Mage // Kefka, Ruler of Ruin",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{2}{U}{B}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 5,
    "colors": [
      "B",
      "R",
      "U"
    ],
    "colorIdentity": [
      "B",
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Whenever Kefka enters or attacks, each player discards a card. Then you draw a card for each card type among cards discarded this way. {8}: Each opponent sacrifices a permanent of their choice. Transform Kefka. Activate only as a sorcery.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/8/f/8fcf3fbb-1ddd-437e-81c1-f5a3133f5ee8.jpg?1783906572",
    "art": "https://cards.scryfall.io/art_crop/front/8/f/8fcf3fbb-1ddd-437e-81c1-f5a3133f5ee8.jpg?1783906572",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "oppDiscard": 1
      },
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Mago",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: compre 1 carta; o oponente descarta 1 carta.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "ultima-origin-of-oblivion",
    "scryfallId": "d55a4c02-1aa4-454c-9041-84937377a53b",
    "name": "Ultima, Origin of Oblivion",
    "fullName": "Ultima, Origin of Oblivion",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{5}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 5
    },
    "cmc": 5,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Legendary Creature — God",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Whenever Ultima attacks, put a blight counter on target land. For as long as that land has a blight counter on it, it loses all land types and abilities and has \"{T}: Add {C}.\" Whenever you tap a land for {C}, add an additional {C}.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/5/d55a4c02-1aa4-454c-9041-84937377a53b.jpg?1785650765",
    "art": "https://cards.scryfall.io/art_crop/front/d/5/d55a4c02-1aa4-454c-9041-84937377a53b.jpg?1785650765",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Deus",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar."
  },
  {
    "id": "clive-ifrit-s-dominant",
    "scryfallId": "9a069e96-2786-493d-aca8-f70611435dbe",
    "name": "Clive, Ifrit's Dominant",
    "fullName": "Clive, Ifrit's Dominant // Ifrit, Warden of Inferno",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{4}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Noble Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Clive enters, you may discard your hand, then draw cards equal to your devotion to red. (Each {R} in the mana costs of permanents you control counts toward your devotion to red.) {4}{R}{R}, {T}: Exile Clive, then return it to the battlefield transformed under its owner's control. Activate only as a sorcery.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/9/a/9a069e96-2786-493d-aca8-f70611435dbe.jpg?1783906611",
    "art": "https://cards.scryfall.io/art_crop/front/9/a/9a069e96-2786-493d-aca8-f70611435dbe.jpg?1783906611",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 3,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Noble Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: causa 3 de dano ao oponente; compre 1 carta."
  },
  {
    "id": "y-shtola-rhul",
    "scryfallId": "aef218fa-13a4-4653-95d6-6b3ef1b33a92",
    "name": "Y'shtola Rhul",
    "fullName": "Y'shtola Rhul",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{4}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Cat Druid",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 5,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your end step, exile target creature you control, then return it to the battlefield under its owner's control. Then if it's the first end step of the turn, there is an additional end step after this step.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/a/e/aef218fa-13a4-4653-95d6-6b3ef1b33a92.jpg?1783906625",
    "art": "https://cards.scryfall.io/art_crop/front/a/e/aef218fa-13a4-4653-95d6-6b3ef1b33a92.jpg?1783906625",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "drain": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Felino Druida",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); compre 1 carta."
  },
  {
    "id": "gollum-patient-plotter",
    "scryfallId": "4ddda7d4-0226-404f-8418-f1f5720dcef8",
    "name": "Gollum, Patient Plotter",
    "fullName": "Gollum, Patient Plotter",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{1}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Halfling Horror",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Gollum leaves the battlefield, the Ring tempts you. {B}, Sacrifice a creature: Return this card from your graveyard to your hand. Activate only as a sorcery.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/d/4ddda7d4-0226-404f-8418-f1f5720dcef8.jpg?1783916308",
    "art": "https://cards.scryfall.io/art_crop/front/4/d/4ddda7d4-0226-404f-8418-f1f5720dcef8.jpg?1783916308",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Pequenino Horror",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (3/1)."
  },
  {
    "id": "samwise-gamgee",
    "scryfallId": "a1b6f13e-63d0-46bf-aa57-23c2dbdf62dd",
    "name": "Samwise Gamgee",
    "fullName": "Samwise Gamgee",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{G}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 2,
    "colors": [
      "G",
      "W"
    ],
    "colorIdentity": [
      "G",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Halfling Peasant",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever another nontoken creature you control enters, create a Food token. (It's an artifact with \"{2}, {T}, Sacrifice this token: You gain 3 life.\") Sacrifice three Foods: Return target historic card from your graveyard to your hand. (Artifacts, legendaries, and Sagas are historic.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/1/a1b6f13e-63d0-46bf-aa57-23c2dbdf62dd.jpg?1783916249",
    "art": "https://cards.scryfall.io/art_crop/front/a/1/a1b6f13e-63d0-46bf-aa57-23c2dbdf62dd.jpg?1783916249",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Pequenino Camponês",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "samwise-the-stouthearted",
    "scryfallId": "214c270e-29ca-4d69-bea6-9252ae7707ad",
    "name": "Samwise the Stouthearted",
    "fullName": "Samwise the Stouthearted",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Halfling Peasant",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash When Samwise enters, choose up to one target permanent card in your graveyard that was put there from the battlefield this turn. Return it to your hand. Then the Ring tempts you.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/2/1/214c270e-29ca-4d69-bea6-9252ae7707ad.jpg?1783916329",
    "art": "https://cards.scryfall.io/art_crop/front/2/1/214c270e-29ca-4d69-bea6-9252ae7707ad.jpg?1783916329",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Pequenino Camponês",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo."
  },
  {
    "id": "boromir-warden-of-the-tower",
    "scryfallId": "f6bc3720-2892-4dda-8f30-079a1ac8e1e2",
    "name": "Boromir, Warden of the Tower",
    "fullName": "Boromir, Warden of the Tower",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{2}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance Whenever an opponent casts a spell, if no mana was spent to cast it, counter that spell. Sacrifice Boromir: Creatures you control gain indestructible until end of turn. The Ring tempts you.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/6/f6bc3720-2892-4dda-8f30-079a1ac8e1e2.jpg?1783916338",
    "art": "https://cards.scryfall.io/art_crop/front/f/6/f6bc3720-2892-4dda-8f30-079a1ac8e1e2.jpg?1783916338",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "aragorn-the-uniter",
    "scryfallId": "e98d5321-ec09-456c-a9ea-c8ca2cfc6205",
    "name": "Aragorn, the Uniter",
    "fullName": "Aragorn, the Uniter",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{R}{G}{W}{U}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 0,
      "R": 1,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 4,
    "colors": [
      "G",
      "R",
      "U",
      "W"
    ],
    "colorIdentity": [
      "G",
      "R",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Noble",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you cast a white spell, create a 1/1 white Human Soldier creature token. Whenever you cast a blue spell, scry 2. Whenever you cast a red spell, Aragorn deals 3 damage to target opponent. Whenever you cast a green spell, target creature gets +4/+4 until end of turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/9/e98d5321-ec09-456c-a9ea-c8ca2cfc6205.jpg?1783916262",
    "art": "https://cards.scryfall.io/art_crop/front/e/9/e98d5321-ec09-456c-a9ea-c8ca2cfc6205.jpg?1783916262",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 2,
        "heal": 2,
        "token": {
          "name": "Soldado de Gondor",
          "power": 2,
          "toughness": 2,
          "keywords": [
            "Vigilance"
          ]
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Noble",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: causa 2 de dano ao oponente; você ganha +2 pontos de vida; cria uma ficha Soldado de Gondor 2/2 com Vigilância."
  },
  {
    "id": "gandalf-friend-of-the-shire",
    "scryfallId": "cc9cfcc7-be64-4871-8d52-851e43fe3305",
    "name": "Gandalf, Friend of the Shire",
    "fullName": "Gandalf, Friend of the Shire",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Avatar Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash You may cast sorcery spells as though they had flash. Whenever the Ring tempts you, if you chose a creature other than Gandalf as your Ring-bearer, draw a card.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/c/c/cc9cfcc7-be64-4871-8d52-851e43fe3305.jpg?1783916321",
    "art": "https://cards.scryfall.io/art_crop/front/c/c/cc9cfcc7-be64-4871-8d52-851e43fe3305.jpg?1783916321",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Mago",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo: compre 1 carta; todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "gandalf-the-grey",
    "scryfallId": "e2b975e6-e709-481f-bfbc-41a832508283",
    "name": "Gandalf the Grey",
    "fullName": "Gandalf the Grey",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}{U}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "R",
      "U"
    ],
    "colorIdentity": [
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Avatar Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you cast an instant or sorcery spell, choose one that hasn't been chosen — • You may tap or untap target permanent. • Gandalf deals 3 damage to each opponent. • Copy target instant or sorcery spell you control. You may choose new targets for the copy. • Put Gandalf on top of its owner's library.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/2/e2b975e6-e709-481f-bfbc-41a832508283.jpg?1783916255",
    "art": "https://cards.scryfall.io/art_crop/front/e/2/e2b975e6-e709-481f-bfbc-41a832508283.jpg?1783916255",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Mago",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "gandalf-the-white",
    "scryfallId": "e384c20b-d0c1-4781-9d11-e89e5a6bf3fc",
    "name": "Gandalf the White",
    "fullName": "Gandalf the White",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Avatar Wizard",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash You may cast legendary spells and artifact spells as though they had flash. If a legendary permanent or an artifact entering or leaving the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/3/e384c20b-d0c1-4781-9d11-e89e5a6bf3fc.jpg?1783916333",
    "art": "https://cards.scryfall.io/art_crop/front/e/3/e384c20b-d0c1-4781-9d11-e89e5a6bf3fc.jpg?1783916333",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Mago",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo: compre 1 carta; todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "sauron-the-dark-lord",
    "scryfallId": "034e0929-b2c7-4b5f-94f2-8eaf4fb1a2a1",
    "name": "Sauron, the Dark Lord",
    "fullName": "Sauron, the Dark Lord",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}{U}{B}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 6,
    "colors": [
      "B",
      "R",
      "U"
    ],
    "colorIdentity": [
      "B",
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Avatar Horror",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 7,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Ward",
      "Menace"
    ],
    "oracleText": "Ward—Sacrifice a legendary artifact or legendary creature. Whenever an opponent casts a spell, amass Orcs 1. Whenever an Army you control deals combat damage to a player, the Ring tempts you. Whenever the Ring tempts you, you may discard your hand. If you do, draw four cards.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/3/034e0929-b2c7-4b5f-94f2-8eaf4fb1a2a1.jpg?1783916249",
    "art": "https://cards.scryfall.io/art_crop/front/0/3/034e0929-b2c7-4b5f-94f2-8eaf4fb1a2a1.jpg?1783916249",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Exército Orc",
          "power": 3,
          "toughness": 3,
          "keywords": [
            "Menace"
          ]
        },
        "drain": 2
      },
      "onAttack": {
        "drain": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Horror",
    "keywordsPt": [
      "Salvaguarda",
      "Ameaçar"
    ],
    "oraclePt": "Salvaguarda, Ameaçar.\nAo entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); cria uma ficha Exército Orc 3/3 com Ameaçar.\nAo atacar: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV)."
  },
  {
    "id": "the-balrog-durin-s-bane",
    "scryfallId": "416880c3-cefb-45ea-bcc3-2ec7a70c8097",
    "name": "The Balrog, Durin's Bane",
    "fullName": "The Balrog, Durin's Bane",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{5}{B}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 5
    },
    "cmc": 7,
    "colors": [
      "B",
      "R"
    ],
    "colorIdentity": [
      "B",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Avatar Demon",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 7,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Haste"
    ],
    "oracleText": "This spell costs {1} less to cast for each permanent sacrificed this turn. Haste The Balrog can't be blocked except by legendary creatures. When The Balrog dies, destroy target artifact or creature an opponent controls.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/1/416880c3-cefb-45ea-bcc3-2ec7a70c8097.jpg?1783916256",
    "art": "https://cards.scryfall.io/art_crop/front/4/1/416880c3-cefb-45ea-bcc3-2ec7a70c8097.jpg?1783916256",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 3
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Demônio",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nAo entrar no campo: causa 3 de dano ao oponente."
  },
  {
    "id": "marvin-murderous-mimic",
    "scryfallId": "46a46aa9-89d4-4b10-a411-0b98dd870521",
    "name": "Marvin, Murderous Mimic",
    "fullName": "Marvin, Murderous Mimic",
    "collab": "Multiverse Staples",
    "set": "PDSK",
    "setName": "Duskmourn: House of Horror Promos",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Toy",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Marvin has all activated abilities of creatures you control that don't have the same name as this creature.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/6/46a46aa9-89d4-4b10-a411-0b98dd870521.jpg?1783909291",
    "art": "https://cards.scryfall.io/art_crop/front/4/6/46a46aa9-89d4-4b10-a411-0b98dd870521.jpg?1783909291",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Toy",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "liberator-urza-s-battlethopter",
    "scryfallId": "a636d2ae-f823-47c5-9ef6-c80d8b14f87a",
    "name": "Liberator, Urza's Battlethopter",
    "fullName": "Liberator, Urza's Battlethopter",
    "collab": "Multiverse Staples",
    "set": "SLD",
    "setName": "Secret Lair Drop",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Thopter",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Flash"
    ],
    "oracleText": "Flash Flying You may cast colorless spells and artifact spells as though they had flash. Whenever you cast a spell, if the amount of mana spent to cast that spell is greater than Liberator's power, put a +1/+1 counter on Liberator.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/6/a636d2ae-f823-47c5-9ef6-c80d8b14f87a.jpg?1783905159",
    "art": "https://cards.scryfall.io/art_crop/front/a/6/a636d2ae-f823-47c5-9ef6-c80d8b14f87a.jpg?1783905159",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Tóptero",
    "keywordsPt": [
      "Voar",
      "Lampejo"
    ],
    "oraclePt": "Voar, Lampejo."
  },
  {
    "id": "sai-master-thopterist",
    "scryfallId": "5650587a-27a5-4d68-97e2-5745627bd094",
    "name": "Sai, Master Thopterist",
    "fullName": "Sai, Master Thopterist",
    "collab": "Multiverse Staples",
    "set": "FDC",
    "setName": "Foundations Commander",
    "manaCost": "{2}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Artificer",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you cast an artifact spell, create a 1/1 colorless Thopter artifact creature token with flying. {1}{U}, Sacrifice two artifacts: Draw a card.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/5/6/5650587a-27a5-4d68-97e2-5745627bd094.jpg?1789776685",
    "art": "https://cards.scryfall.io/art_crop/front/5/6/5650587a-27a5-4d68-97e2-5745627bd094.jpg?1789776685",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Artífice",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (1/4)."
  },
  {
    "id": "aunt-may",
    "scryfallId": "ad96343b-baac-428c-8270-fcffbbbe9fb8",
    "name": "Aunt May",
    "fullName": "Aunt May",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Citizen",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 0,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever another creature you control enters, you gain 1 life. If it's a Spider, put a +1/+1 counter on it.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/d/ad96343b-baac-428c-8270-fcffbbbe9fb8.jpg?1783905365",
    "art": "https://cards.scryfall.io/art_crop/front/a/d/ad96343b-baac-428c-8270-fcffbbbe9fb8.jpg?1783905365",
    "effect": {
      "kind": "creature",
      "etb": {
        "heal": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cidadão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +2 pontos de vida."
  },
  {
    "id": "lady-octopus-inspired-inventor",
    "scryfallId": "8c5f360b-f9a0-46e0-9e8b-58e5b4b0389e",
    "name": "Lady Octopus, Inspired Inventor",
    "fullName": "Lady Octopus, Inspired Inventor",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Scientist Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 0,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you draw your first or second card each turn, put an ingenuity counter on Lady Octopus. {T}: You may cast an artifact spell from your hand with mana value less than or equal to the number of ingenuity counters on Lady Octopus without paying its mana cost.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/c/8c5f360b-f9a0-46e0-9e8b-58e5b4b0389e.jpg?1783905354",
    "art": "https://cards.scryfall.io/art_crop/front/8/c/8c5f360b-f9a0-46e0-9e8b-58e5b4b0389e.jpg?1783905354",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Vilão",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (0/2)."
  },
  {
    "id": "miles-morales",
    "scryfallId": "9f8b4d9b-208a-4673-a617-5e3edd069c33",
    "name": "Miles Morales",
    "fullName": "Miles Morales // Ultimate Spider-Man",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G",
      "R",
      "W"
    ],
    "colorIdentity": [
      "G",
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Citizen Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "First strike",
      "Haste"
    ],
    "oracleText": "When Miles Morales enters, put a +1/+1 counter on each of up to two target creatures. {3}{R}{G}{W}: Transform Miles Morales. Activate only as a sorcery.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/9/f/9f8b4d9b-208a-4673-a617-5e3edd069c33.jpg?1783905331",
    "art": "https://cards.scryfall.io/art_crop/front/9/f/9f8b4d9b-208a-4673-a617-5e3edd069c33.jpg?1783905331",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "buffSelf": [
          1,
          1
        ],
        "damageOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cidadão Herói",
    "keywordsPt": [
      "Iniciativa",
      "Ímpeto"
    ],
    "oraclePt": "Iniciativa, Ímpeto.\nAo atacar: causa 1 de dano ao oponente; recebe +1/+1 permanente."
  },
  {
    "id": "norman-osborn",
    "scryfallId": "d5c53af9-7150-4e78-8771-2de7980aa307",
    "name": "Norman Osborn",
    "fullName": "Norman Osborn // Green Goblin",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B",
      "R",
      "U"
    ],
    "colorIdentity": [
      "B",
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Scientist Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Menace"
    ],
    "oracleText": "Norman Osborn can't be blocked. Whenever Norman Osborn deals combat damage to a player, he connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.) {1}{U}{B}{R}: Transform Norman Osborn. Activate only as a sorcery.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/d/5/d5c53af9-7150-4e78-8771-2de7980aa307.jpg?1783905356",
    "art": "https://cards.scryfall.io/art_crop/front/d/5/d5c53af9-7150-4e78-8771-2de7980aa307.jpg?1783905356",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 2,
        "token": {
          "name": "Bomba-Abóbora",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Haste"
          ]
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Vilão",
    "keywordsPt": [
      "Voar",
      "Ameaçar"
    ],
    "oraclePt": "Voar, Ameaçar.\nAo entrar no campo: causa 2 de dano ao oponente; cria uma ficha Bomba-Abóbora 1/1 com Ímpeto."
  },
  {
    "id": "peter-parker",
    "scryfallId": "3ce33422-5dba-4a42-8375-dd8ccc692a7b",
    "name": "Peter Parker",
    "fullName": "Peter Parker // Amazing Spider-Man",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G",
      "U",
      "W"
    ],
    "colorIdentity": [
      "G",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Scientist Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 0,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Reach",
      "Vigilance"
    ],
    "oracleText": "When Peter Parker enters, create a 2/1 green Spider creature token with reach. {1}{G}{W}{U}: Transform Peter Parker. Activate only as a sorcery.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/3/c/3ce33422-5dba-4a42-8375-dd8ccc692a7b.jpg?1783905367",
    "art": "https://cards.scryfall.io/art_crop/front/3/c/3ce33422-5dba-4a42-8375-dd8ccc692a7b.jpg?1783905367",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Aranha Herói",
          "power": 2,
          "toughness": 2,
          "keywords": [
            "Reach"
          ]
        },
        "tapOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Herói",
    "keywordsPt": [
      "Alcance",
      "Vigilância"
    ],
    "oraclePt": "Alcance, Vigilância.\nAo entrar no campo: cria uma ficha Aranha Herói 2/2 com Alcance; vira até 1 criatura inimiga."
  },
  {
    "id": "spectacular-spider-man",
    "scryfallId": "32bff506-efc0-42ef-8286-ed939bf853d7",
    "name": "Spectacular Spider-Man",
    "fullName": "Spectacular Spider-Man",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash {1}: Spectacular Spider-Man gains flying until end of turn. {1}, Sacrifice Spectacular Spider-Man: Creatures you control gain hexproof and indestructible until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/2/32bff506-efc0-42ef-8286-ed939bf853d7.jpg?1783905360",
    "art": "https://cards.scryfall.io/art_crop/front/3/2/32bff506-efc0-42ef-8286-ed939bf853d7.jpg?1783905360",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo."
  },
  {
    "id": "spider-ham-peter-porker",
    "scryfallId": "41f18f42-b86b-4a12-9f0d-76b761571195",
    "name": "Spider-Ham, Peter Porker",
    "fullName": "Spider-Ham, Peter Porker",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Boar Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Spider-Ham enters, create a Food token. (It's an artifact with \"{2}, {T}, Sacrifice this token: You gain 3 life.\") Animal May-Ham — Other Spiders, Boars, Bats, Bears, Birds, Cats, Dogs, Frogs, Jackals, Lizards, Mice, Otters, Rabbits, Raccoons, Rats, Squirrels, Turtles, and Wolves you control get +1/+1.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/1/41f18f42-b86b-4a12-9f0d-76b761571195.jpg?1783905324",
    "art": "https://cards.scryfall.io/art_crop/front/4/1/41f18f42-b86b-4a12-9f0d-76b761571195.jpg?1783905324",
    "effect": {
      "kind": "creature",
      "etb": {
        "heal": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Javali Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +2 pontos de vida."
  },
  {
    "id": "spider-man-2099",
    "scryfallId": "2a72c7e7-34f5-4cb0-9959-35516e398e49",
    "name": "Spider-Man 2099",
    "fullName": "Spider-Man 2099",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{U}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 2,
    "colors": [
      "R",
      "U"
    ],
    "colorIdentity": [
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Vigilance",
      "Double strike"
    ],
    "oracleText": "From the Future — You can't cast Spider-Man 2099 during your first, second, or third turns of the game. Double strike, vigilance At the beginning of your end step, if you've played a land or cast a spell this turn from anywhere other than your hand, Spider-Man 2099 deals damage equal to his power to any target.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/a/2a72c7e7-34f5-4cb0-9959-35516e398e49.jpg?1791803585",
    "art": "https://cards.scryfall.io/art_crop/front/2/a/2a72c7e7-34f5-4cb0-9959-35516e398e49.jpg?1791803585",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Vigilância",
      "Golpe Duplo"
    ],
    "oraclePt": "Vigilância, Golpe Duplo."
  },
  {
    "id": "spider-punk",
    "scryfallId": "0bd41879-fcd4-4211-9b98-47e7cdba5399",
    "name": "Spider-Punk",
    "fullName": "Spider-Punk",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Riot (This creature enters with your choice of a +1/+1 counter or haste.) Other Spiders you control have riot. Spells and abilities can't be countered. Damage can't be prevented.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/b/0bd41879-fcd4-4211-9b98-47e7cdba5399.jpg?1783905333",
    "art": "https://cards.scryfall.io/art_crop/front/0/b/0bd41879-fcd4-4211-9b98-47e7cdba5399.jpg?1783905333",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/1)."
  },
  {
    "id": "spider-woman-stunning-savior",
    "scryfallId": "bc9b2a76-3cce-4fd0-a4ef-932747cb11b2",
    "name": "Spider-Woman, Stunning Savior",
    "fullName": "Spider-Woman, Stunning Savior",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{W/U}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "U",
      "W"
    ],
    "colorIdentity": [
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Venom Blast — Artifacts and creatures your opponents control enter tapped.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/c/bc9b2a76-3cce-4fd0-a4ef-932747cb11b2.jpg?1783905310",
    "art": "https://cards.scryfall.io/art_crop/front/b/c/bc9b2a76-3cce-4fd0-a4ef-932747cb11b2.jpg?1783905310",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar."
  },
  {
    "id": "agent-venom",
    "scryfallId": "f5f80d82-d64c-466f-8874-9cfb00469f02",
    "name": "Agent Venom",
    "fullName": "Agent Venom",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{2}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Symbiote Soldier Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Menace",
      "Flash"
    ],
    "oracleText": "Flash Menace Whenever another nontoken creature you control dies, you draw a card and lose 1 life.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/5/f5f80d82-d64c-466f-8874-9cfb00469f02.jpg?1783905348",
    "art": "https://cards.scryfall.io/art_crop/front/f/5/f5f80d82-d64c-466f-8874-9cfb00469f02.jpg?1783905348",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Simbionte Soldado Herói",
    "keywordsPt": [
      "Ameaçar",
      "Lampejo"
    ],
    "oraclePt": "Ameaçar, Lampejo."
  },
  {
    "id": "ara-a-heart-of-the-spider",
    "scryfallId": "b02bfa0e-f761-45e1-b35c-f44ff7c5d0e8",
    "name": "Araña, Heart of the Spider",
    "fullName": "Araña, Heart of the Spider",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{R}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "R",
      "W"
    ],
    "colorIdentity": [
      "R",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you attack, put a +1/+1 counter on target attacking creature. Whenever a modified creature you control deals combat damage to a player, exile the top card of your library. You may play that card this turn. (Equipment, Auras you control, and counters are modifications.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/0/b02bfa0e-f761-45e1-b35c-f44ff7c5d0e8.jpg?1783905320",
    "art": "https://cards.scryfall.io/art_crop/front/b/0/b02bfa0e-f761-45e1-b35c-f44ff7c5d0e8.jpg?1783905320",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (3/3)."
  },
  {
    "id": "eddie-brock",
    "scryfallId": "f3455651-e643-445e-9489-51e4e24fca4c",
    "name": "Eddie Brock",
    "fullName": "Eddie Brock // Venom, Lethal Protector",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{2}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "B",
      "G",
      "R"
    ],
    "colorIdentity": [
      "B",
      "G",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Hero Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Haste",
      "Trample",
      "Menace"
    ],
    "oracleText": "When Eddie Brock enters, return target creature card with mana value 1 or less from your graveyard to the battlefield. {3}{B}{R}{G}: Transform Eddie Brock. Activate only as a sorcery.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/f/3/f3455651-e643-445e-9489-51e4e24fca4c.jpg?1783905351",
    "art": "https://cards.scryfall.io/art_crop/front/f/3/f3455651-e643-445e-9489-51e4e24fca4c.jpg?1783905351",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "drain": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Herói Vilão",
    "keywordsPt": [
      "Ímpeto",
      "Atropelar",
      "Ameaçar"
    ],
    "oraclePt": "Ímpeto, Atropelar, Ameaçar.\nAo atacar: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); compre 1 carta."
  },
  {
    "id": "electro-assaulting-battery",
    "scryfallId": "d672cfad-e656-47f8-bf93-64f262aff33e",
    "name": "Electro, Assaulting Battery",
    "fullName": "Electro, Assaulting Battery",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying You don't lose unspent red mana as steps and phases end. Whenever you cast an instant or sorcery spell, add {R}. When Electro leaves the battlefield, you may pay {X}. When you do, he deals X damage to target player.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/6/d672cfad-e656-47f8-bf93-64f262aff33e.jpg?1783905338",
    "art": "https://cards.scryfall.io/art_crop/front/d/6/d672cfad-e656-47f8-bf93-64f262aff33e.jpg?1783905338",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Vilão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: causa 2 de dano ao oponente."
  },
  {
    "id": "iron-spider-stark-upgrade",
    "scryfallId": "8da5f34e-7f40-406a-88d2-bb1e3ed25200",
    "name": "Iron Spider, Stark Upgrade",
    "fullName": "Iron Spider, Stark Upgrade",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Spider Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance {T}: Put a +1/+1 counter on each artifact creature and/or Vehicle you control. {2}, Remove two +1/+1 counters from among artifacts you control: Draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/d/8da5f34e-7f40-406a-88d2-bb1e3ed25200.jpg?1783905305",
    "art": "https://cards.scryfall.io/art_crop/front/8/d/8da5f34e-7f40-406a-88d2-bb1e3ed25200.jpg?1783905305",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Aranha Herói",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "mj-rising-star",
    "scryfallId": "46734558-4af4-4773-8c13-59e110bacae9",
    "name": "MJ, Rising Star",
    "fullName": "MJ, Rising Star",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{2}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Performer",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance (Attacking doesn't cause this creature to tap.) Whenever you gain life, put a +1/+1 counter on MJ.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/6/46734558-4af4-4773-8c13-59e110bacae9.jpg?1783905374",
    "art": "https://cards.scryfall.io/art_crop/front/4/6/46734558-4af4-4773-8c13-59e110bacae9.jpg?1783905374",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Performer",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância."
  },
  {
    "id": "prowler-clawed-thief",
    "scryfallId": "bd31953a-7259-44e3-a94f-013bda68006d",
    "name": "Prowler, Clawed Thief",
    "fullName": "Prowler, Clawed Thief",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Rogue Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Menace"
    ],
    "oracleText": "Menace (This creature can't be blocked except by two or more creatures.) Whenever another Villain you control enters, Prowler connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on this creature.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/b/d/bd31953a-7259-44e3-a94f-013bda68006d.jpg?1783905315",
    "art": "https://cards.scryfall.io/art_crop/front/b/d/bd31953a-7259-44e3-a94f-013bda68006d.jpg?1783905315",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Ladino Vilão",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar."
  },
  {
    "id": "sensational-spider-man",
    "scryfallId": "7a938fa9-cba2-4773-9be9-db1e37aa001f",
    "name": "Sensational Spider-Man",
    "fullName": "Sensational Spider-Man",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{1}{W}{U}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "U",
      "W"
    ],
    "colorIdentity": [
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever Sensational Spider-Man attacks, tap target creature defending player controls and put a stun counter on it. Then you may remove up to three stun counters from among all permanents. Draw cards equal to the number of stun counters removed this way.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/a/7a938fa9-cba2-4773-9be9-db1e37aa001f.jpg?1783905366",
    "art": "https://cards.scryfall.io/art_crop/front/7/a/7a938fa9-cba2-4773-9be9-db1e37aa001f.jpg?1783905366",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (3/3)."
  },
  {
    "id": "tombstone-career-criminal",
    "scryfallId": "313189ef-fe6e-4511-9386-920a88a49a88",
    "name": "Tombstone, Career Criminal",
    "fullName": "Tombstone, Career Criminal",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{2}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Tombstone enters, return target Villain card from your graveyard to your hand. Villain spells you cast cost {1} less to cast.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/3/1/313189ef-fe6e-4511-9386-920a88a49a88.jpg?1783905341",
    "art": "https://cards.scryfall.io/art_crop/front/3/1/313189ef-fe6e-4511-9386-920a88a49a88.jpg?1783905341",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Vilão",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "carnage-crimson-chaos",
    "scryfallId": "930befba-6068-493e-baa2-e9371cd99e93",
    "name": "Carnage, Crimson Chaos",
    "fullName": "Carnage, Crimson Chaos",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{2}{B}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B",
      "R"
    ],
    "colorIdentity": [
      "B",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Symbiote Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample When Carnage enters, return target creature card with mana value 3 or less from your graveyard to the battlefield. It gains \"This creature attacks each combat if able\" and \"When this creature deals combat damage to a player, sacrifice it.\" Mayhem {B}{R}",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/3/930befba-6068-493e-baa2-e9371cd99e93.jpg?1783905319",
    "art": "https://cards.scryfall.io/art_crop/front/9/3/930befba-6068-493e-baa2-e9371cd99e93.jpg?1783905319",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Vilão",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "chameleon-master-of-disguise",
    "scryfallId": "43892ce7-f63a-4294-922b-8f879f684033",
    "name": "Chameleon, Master of Disguise",
    "fullName": "Chameleon, Master of Disguise",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{3}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Shapeshifter Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "You may have Chameleon enter as a copy of a creature you control, except his name is Chameleon, Master of Disguise. Mayhem {2}{U} (You may cast this card from your graveyard for {2}{U} if you discarded it this turn. Timing rules still apply.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/3/43892ce7-f63a-4294-922b-8f879f684033.jpg?1783905356",
    "art": "https://cards.scryfall.io/art_crop/front/4/3/43892ce7-f63a-4294-922b-8f879f684033.jpg?1783905356",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Metamorfo Vilão",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/3)."
  },
  {
    "id": "green-goblin-nemesis",
    "scryfallId": "b2860277-5b9e-444a-81f9-58e23355a722",
    "name": "Green Goblin, Nemesis",
    "fullName": "Green Goblin, Nemesis",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{2}{B}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B",
      "R"
    ],
    "colorIdentity": [
      "B",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Goblin Human Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Whenever you discard a nonland card, put a +1/+1 counter on target Goblin you control. Whenever you discard a land card, create a tapped Treasure token.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/2/b2860277-5b9e-444a-81f9-58e23355a722.jpg?1783905367",
    "art": "https://cards.scryfall.io/art_crop/front/b/2/b2860277-5b9e-444a-81f9-58e23355a722.jpg?1783905367",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 2,
        "token": {
          "name": "Bomba-Abóbora",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Haste"
          ]
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Goblin Humano Vilão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: causa 2 de dano ao oponente; cria uma ficha Bomba-Abóbora 1/1 com Ímpeto."
  },
  {
    "id": "grendel-spawn-of-knull",
    "scryfallId": "5fa7a8dc-67b3-4f96-af6e-98bb0a052d92",
    "name": "Grendel, Spawn of Knull",
    "fullName": "Grendel, Spawn of Knull",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{3}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Symbiote Dragon Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Deathtouch",
      "Flying"
    ],
    "oracleText": "Flying (This creature can't be blocked except by creatures with flying or reach.) Deathtouch (Any amount of damage this deals to a creature is enough to destroy it.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/5/f/5fa7a8dc-67b3-4f96-af6e-98bb0a052d92.jpg?1783905373",
    "art": "https://cards.scryfall.io/art_crop/front/5/f/5fa7a8dc-67b3-4f96-af6e-98bb0a052d92.jpg?1783905373",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Simbionte Dragão Vilão",
    "keywordsPt": [
      "Toque Mortífero",
      "Voar"
    ],
    "oraclePt": "Toque Mortífero, Voar."
  },
  {
    "id": "lyla-holographic-assistant",
    "scryfallId": "26ea86d7-34f8-4358-8fdf-a18e53397755",
    "name": "Lyla, Holographic Assistant",
    "fullName": "Lyla, Holographic Assistant",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{3}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Illusion Advisor",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you draw a card, put a +1/+1 counter on target creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/2/6/26ea86d7-34f8-4358-8fdf-a18e53397755.jpg?1783905375",
    "art": "https://cards.scryfall.io/art_crop/front/2/6/26ea86d7-34f8-4358-8fdf-a18e53397755.jpg?1783905375",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Ilusão Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "superior-spider-man",
    "scryfallId": "ad4adc3e-ec41-4406-8ff2-59ba8067cf4e",
    "name": "Superior Spider-Man",
    "fullName": "Superior Spider-Man",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{2}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Mind Swap — You may have Superior Spider-Man enter as a copy of any creature card in a graveyard, except his name is Superior Spider-Man and he's a 4/4 Spider Human Hero in addition to his other types. When you do, exile that card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/d/ad4adc3e-ec41-4406-8ff2-59ba8067cf4e.jpg?1783905308",
    "art": "https://cards.scryfall.io/art_crop/front/a/d/ad4adc3e-ec41-4406-8ff2-59ba8067cf4e.jpg?1783905308",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (4/4)."
  },
  {
    "id": "venom-deadly-devourer",
    "scryfallId": "7d2cb243-08a7-47c9-9d71-7748c499ac30",
    "name": "Venom, Deadly Devourer",
    "fullName": "Venom, Deadly Devourer",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{2}{B}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B",
      "G"
    ],
    "colorIdentity": [
      "B",
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Symbiote Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Vigilance",
      "Menace"
    ],
    "oracleText": "Vigilance, menace {3}: Exile target creature card from a graveyard. When you do, put X +1/+1 counters on target Symbiote, where X is the exiled card's toughness.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/d/7d2cb243-08a7-47c9-9d71-7748c499ac30.jpg?1783905368",
    "art": "https://cards.scryfall.io/art_crop/front/7/d/7d2cb243-08a7-47c9-9d71-7748c499ac30.jpg?1783905368",
    "effect": {
      "kind": "creature",
      "etb": {
        "drain": 2
      },
      "onAttack": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Vilão",
    "keywordsPt": [
      "Vigilância",
      "Ameaçar"
    ],
    "oraclePt": "Vigilância, Ameaçar.\nAo entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV).\nAo atacar: recebe +1/+1 permanente."
  },
  {
    "id": "anti-venom-horrifying-healer",
    "scryfallId": "560384fe-7be0-4b93-a515-2fe687ab2492",
    "name": "Anti-Venom, Horrifying Healer",
    "fullName": "Anti-Venom, Horrifying Healer",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{W}{W}{W}{W}{W}",
    "mana": {
      "W": 5,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 5,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Symbiote Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Anti-Venom enters, if he was cast, return target creature card from your graveyard to the battlefield. If damage would be dealt to Anti-Venom, prevent that damage and put that many +1/+1 counters on him.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/5/6/560384fe-7be0-4b93-a515-2fe687ab2492.jpg?1783905365",
    "art": "https://cards.scryfall.io/art_crop/front/5/6/560384fe-7be0-4b93-a515-2fe687ab2492.jpg?1783905365",
    "effect": {
      "kind": "creature",
      "etb": {
        "heal": 4
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +4 pontos de vida."
  },
  {
    "id": "black-cat-cunning-thief",
    "scryfallId": "0ed36ada-22c8-4e40-86c5-c116a0bee1c2",
    "name": "Black Cat, Cunning Thief",
    "fullName": "Black Cat, Cunning Thief",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{3}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Rogue Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Black Cat enters, look at the top nine cards of target opponent's library, exile two of them face down, then put the rest on the bottom of their library in a random order. You may play the exiled cards for as long as they remain exiled. Mana of any type can be spent to cast spells this way.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/e/0ed36ada-22c8-4e40-86c5-c116a0bee1c2.jpg?1783905347",
    "art": "https://cards.scryfall.io/art_crop/front/0/e/0ed36ada-22c8-4e40-86c5-c116a0bee1c2.jpg?1783905347",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Ladino Vilão",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/3)."
  },
  {
    "id": "cosmic-spider-man",
    "scryfallId": "f82f4013-7308-4917-9042-19a5909f2134",
    "name": "Cosmic Spider-Man",
    "fullName": "Cosmic Spider-Man",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{W}{U}{B}{R}{G}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 1,
      "R": 1,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 5,
    "colors": [
      "B",
      "G",
      "R",
      "U",
      "W"
    ],
    "colorIdentity": [
      "B",
      "G",
      "R",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Lifelink",
      "First strike",
      "Haste",
      "Trample"
    ],
    "oracleText": "Flying, first strike, trample, lifelink, haste At the beginning of combat on your turn, other Spiders you control gain flying, first strike, trample, lifelink, and haste until end of turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/f/8/f82f4013-7308-4917-9042-19a5909f2134.jpg?1783905318",
    "art": "https://cards.scryfall.io/art_crop/front/f/8/f82f4013-7308-4917-9042-19a5909f2134.jpg?1783905318",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1,
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Voar",
      "Vínculo com a Vida",
      "Iniciativa",
      "Ímpeto",
      "Atropelar"
    ],
    "oraclePt": "Voar, Vínculo com a Vida, Iniciativa, Ímpeto, Atropelar.\nAo entrar no campo: compre 1 carta; todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "ghost-spider-gwen-stacy",
    "scryfallId": "fa0ccd32-63c8-47a2-8de1-5845dad8e682",
    "name": "Ghost-Spider, Gwen Stacy",
    "fullName": "Ghost-Spider, Gwen Stacy",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{3}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Menace"
    ],
    "oracleText": "Menace (This creature can't be blocked except by two or more creatures.) Whenever Ghost-Spider attacks, she deals X damage to defending player, where X is the number of attacking creatures.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/f/a/fa0ccd32-63c8-47a2-8de1-5845dad8e682.jpg?1783905370",
    "art": "https://cards.scryfall.io/art_crop/front/f/a/fa0ccd32-63c8-47a2-8de1-5845dad8e682.jpg?1783905370",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nAo atacar: causa 2 de dano ao oponente."
  },
  {
    "id": "gwenom-remorseless",
    "scryfallId": "46b6cc5d-7a37-4e8b-a1a5-9a573056610c",
    "name": "Gwenom, Remorseless",
    "fullName": "Gwenom, Remorseless",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{3}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Symbiote Spider Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Lifelink",
      "Deathtouch"
    ],
    "oracleText": "Deathtouch, lifelink Whenever Gwenom attacks, until end of turn, you may look at the top card of your library any time and you may play cards from the top of your library. If you cast a spell this way, pay life equal to its mana value rather than pay its mana cost.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/4/6/46b6cc5d-7a37-4e8b-a1a5-9a573056610c.jpg?1783905344",
    "art": "https://cards.scryfall.io/art_crop/front/4/6/46b6cc5d-7a37-4e8b-a1a5-9a573056610c.jpg?1783905344",
    "effect": {
      "kind": "creature",
      "etb": {
        "drain": 2
      },
      "onAttack": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Aranha Herói",
    "keywordsPt": [
      "Vínculo com a Vida",
      "Toque Mortífero"
    ],
    "oraclePt": "Vínculo com a Vida, Toque Mortífero.\nAo entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV).\nAo atacar: recebe +1/+1 permanente."
  },
  {
    "id": "sp",
    "scryfallId": "c47c1d83-e76d-4939-9ed6-05a9e709dea1",
    "name": "SP",
    "fullName": "SP//dr, Piloted by Peni",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{3}{W}{U}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "U",
      "W"
    ],
    "colorIdentity": [
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Spider Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance When SP//dr enters, put a +1/+1 counter on target creature. Whenever a modified creature you control deals combat damage to a player, draw a card. (Equipment, Auras you control, and counters are modifications.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/c/4/c47c1d83-e76d-4939-9ed6-05a9e709dea1.jpg?1783905311",
    "art": "https://cards.scryfall.io/art_crop/front/c/4/c47c1d83-e76d-4939-9ed6-05a9e709dea1.jpg?1783905311",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Aranha Herói",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância."
  },
  {
    "id": "spider-man-2099-miguel-o-hara",
    "scryfallId": "eca05fe2-f203-4e7c-ae90-41f1f2ae94cb",
    "name": "Spider-Man 2099, Miguel O'Hara",
    "fullName": "Spider-Man 2099, Miguel O'Hara",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{4}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 5,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Spider-Man 2099 enters, return up to one target creature to its owner's hand. Whenever one or more creatures you control deal combat damage to a player, draw a card.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/c/eca05fe2-f203-4e7c-ae90-41f1f2ae94cb.jpg?1783905373",
    "art": "https://cards.scryfall.io/art_crop/front/e/c/eca05fe2-f203-4e7c-ae90-41f1f2ae94cb.jpg?1783905373",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (4/4)."
  },
  {
    "id": "spider-man-india",
    "scryfallId": "65b8af30-559b-43a9-8526-62c28c378339",
    "name": "Spider-Man India",
    "fullName": "Spider-Man India",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{3}{G}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "G",
      "W"
    ],
    "colorIdentity": [
      "G",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Web-slinging {1}{G}{W} (You may cast this spell for {1}{G}{W} if you also return a tapped creature you control to its owner's hand.) Pavitr's Sevā — Whenever you cast a creature spell, put a +1/+1 counter on target creature you control. It gains flying until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/6/5/65b8af30-559b-43a9-8526-62c28c378339.jpg?1783905310",
    "art": "https://cards.scryfall.io/art_crop/front/6/5/65b8af30-559b-43a9-8526-62c28c378339.jpg?1783905310",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (4/4)."
  },
  {
    "id": "spider-man-brooklyn-visionary",
    "scryfallId": "e19929bc-cbe1-4970-952d-8e9d0193ddce",
    "name": "Spider-Man, Brooklyn Visionary",
    "fullName": "Spider-Man, Brooklyn Visionary",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{4}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 4
    },
    "cmc": 5,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Web-slinging {2}{G} (You may cast this spell for {2}{G} if you also return a tapped creature you control to its owner's hand.) When Spider-Man enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/e/1/e19929bc-cbe1-4970-952d-8e9d0193ddce.jpg?1783905323",
    "art": "https://cards.scryfall.io/art_crop/front/e/1/e19929bc-cbe1-4970-952d-8e9d0193ddce.jpg?1783905323",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (4/3)."
  },
  {
    "id": "spider-man-peter-parker",
    "scryfallId": "415bf221-215b-4c9f-b995-8d31ca95adc0",
    "name": "Spider-Man, Peter Parker",
    "fullName": "Spider-Man, Peter Parker",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{3}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying (This creature can't be blocked except by creatures with flying or reach.) Whenever you gain life, put a +1/+1 counter on target creature you control. It gains indestructible until end of turn. (Damage and effects that say \"destroy\" don't destroy it.)",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/4/1/415bf221-215b-4c9f-b995-8d31ca95adc0.jpg?1783905373",
    "art": "https://cards.scryfall.io/art_crop/front/4/1/415bf221-215b-4c9f-b995-8d31ca95adc0.jpg?1783905373",
    "effect": {
      "kind": "creature",
      "etb": {
        "tapOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: vira até 2 criaturas inimigas."
  },
  {
    "id": "spider-man-miles-morales",
    "scryfallId": "61c17573-437e-4ffb-811f-8390d388d5a7",
    "name": "Spider-Man, Miles Morales",
    "fullName": "Spider-Man, Miles Morales",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{4}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Vigilance",
      "Trample"
    ],
    "oracleText": "Vigilance, trample (Attacking doesn't cause this creature to tap. He can deal excess combat damage to the player he's attacking.) Whenever Spider-Man enters or attacks, put a +1/+1 counter on each other creature you control. Those creatures gain trample until end of turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/6/1/61c17573-437e-4ffb-811f-8390d388d5a7.jpg?1783905368",
    "art": "https://cards.scryfall.io/art_crop/front/6/1/61c17573-437e-4ffb-811f-8390d388d5a7.jpg?1783905368",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Vigilância",
      "Atropelar"
    ],
    "oraclePt": "Vigilância, Atropelar."
  },
  {
    "id": "venom-eddie-brock",
    "scryfallId": "eab647ce-fe86-450d-b5e8-ebcda631f6a1",
    "name": "Venom, Eddie Brock",
    "fullName": "Venom, Eddie Brock",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{4}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Symbiote Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 6,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Menace"
    ],
    "oracleText": "Menace (This creature can't be blocked except by two or more creatures.) Whenever another creature dies, put a +1/+1 counter on Venom. If that creature was a Villain, draw a card.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/a/eab647ce-fe86-450d-b5e8-ebcda631f6a1.jpg?1783905371",
    "art": "https://cards.scryfall.io/art_crop/front/e/a/eab647ce-fe86-450d-b5e8-ebcda631f6a1.jpg?1783905371",
    "effect": {
      "kind": "creature",
      "etb": {
        "drain": 2
      },
      "onAttack": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Vilão",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nAo entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV).\nAo atacar: recebe +1/+1 permanente."
  },
  {
    "id": "doc-ock-evil-inventor",
    "scryfallId": "ad287357-9602-4090-8feb-6f658f2a47b0",
    "name": "Doc Ock, Evil Inventor",
    "fullName": "Doc Ock, Evil Inventor",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
    "manaCost": "{5}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 5
    },
    "cmc": 7,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Scientist Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 8,
    "toughness": 8,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of combat on your turn, target noncreature artifact you control becomes an 8/8 Robot Villain artifact creature in addition to its other types.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/d/ad287357-9602-4090-8feb-6f658f2a47b0.jpg?1783905368",
    "art": "https://cards.scryfall.io/art_crop/front/a/d/ad287357-9602-4090-8feb-6f658f2a47b0.jpg?1783905368",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Vilão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 2 cartas."
  },
  {
    "id": "doctor-octopus-master-planner",
    "scryfallId": "76e1d361-18a1-4dec-a203-f83bf0014e02",
    "name": "Doctor Octopus, Master Planner",
    "fullName": "Doctor Octopus, Master Planner",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{5}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 5
    },
    "cmc": 7,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Scientist Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 8,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Other Villains you control get +2/+2. Your maximum hand size is eight. At the beginning of your end step, if you have fewer than eight cards in hand, draw cards equal to the difference.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/7/6/76e1d361-18a1-4dec-a203-f83bf0014e02.jpg?1783905317",
    "art": "https://cards.scryfall.io/art_crop/front/7/6/76e1d361-18a1-4dec-a203-f83bf0014e02.jpg?1783905317",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Vilão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 2 cartas."
  },
  {
    "id": "commissar-severina-raine",
    "scryfallId": "94ba8b76-8de7-46da-b641-2503903f0f8a",
    "name": "Commissar Severina Raine",
    "fullName": "Commissar Severina Raine",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{1}{W}{B}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B",
      "W"
    ],
    "colorIdentity": [
      "B",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Soldier",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Leading from the Front — Whenever Commissar Severina Raine attacks, each opponent loses X life, where X is the number of other attacking creatures. Summary Execution — {2}, Sacrifice another creature: You gain 2 life and draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/4/94ba8b76-8de7-46da-b641-2503903f0f8a.jpg?1783920859",
    "art": "https://cards.scryfall.io/art_crop/front/9/4/94ba8b76-8de7-46da-b641-2503903f0f8a.jpg?1783920859",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (2/2)."
  },
  {
    "id": "ghyrson-starn-kelermorph",
    "scryfallId": "fa7349d9-c82f-4cf8-a852-92168d1f4966",
    "name": "Ghyrson Starn, Kelermorph",
    "fullName": "Ghyrson Starn, Kelermorph",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{1}{U}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "R",
      "U"
    ],
    "colorIdentity": [
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Tyranid Human",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Ward"
    ],
    "oracleText": "Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.) Three Autostubs — Whenever another source you control deals exactly 1 damage to a permanent or player, Ghyrson Starn deals 2 damage to that permanent or player.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/a/fa7349d9-c82f-4cf8-a852-92168d1f4966.jpg?1783920850",
    "art": "https://cards.scryfall.io/art_crop/front/f/a/fa7349d9-c82f-4cf8-a852-92168d1f4966.jpg?1783920850",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Tyranid Humano",
    "keywordsPt": [
      "Salvaguarda"
    ],
    "oraclePt": "Salvaguarda."
  },
  {
    "id": "illuminor-szeras",
    "scryfallId": "d161a190-3c85-4207-9d88-7ff9213efea8",
    "name": "Illuminor Szeras",
    "fullName": "Illuminor Szeras",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{2}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Necron",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Secrets of the Soul — {T}, Sacrifice another creature: Add an amount of {B} equal to the sacrificed creature's mana value.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/1/d161a190-3c85-4207-9d88-7ff9213efea8.jpg?1783920924",
    "art": "https://cards.scryfall.io/art_crop/front/d/1/d161a190-3c85-4207-9d88-7ff9213efea8.jpg?1783920924",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Necron",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (3/3)."
  },
  {
    "id": "imotekh-the-stormlord",
    "scryfallId": "286ff901-1faf-4a02-a37a-fa165989112f",
    "name": "Imotekh the Stormlord",
    "fullName": "Imotekh the Stormlord",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{2}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Legendary Artifact Creature — Necron",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Phaeron — Whenever one or more artifact cards leave your graveyard, create two 2/2 black Necron Warrior artifact creature tokens. Grand Strategist — At the beginning of combat on your turn, another target artifact creature you control gets +2/+2 and gains menace until end of turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/8/286ff901-1faf-4a02-a37a-fa165989112f.jpg?1783920952",
    "art": "https://cards.scryfall.io/art_crop/front/2/8/286ff901-1faf-4a02-a37a-fa165989112f.jpg?1783920952",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato Lendária — Necron",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (3/3)."
  },
  {
    "id": "kh-rn-the-betrayer",
    "scryfallId": "c29e6c69-7830-4898-9d1e-97dfc2e868d9",
    "name": "Khârn the Betrayer",
    "fullName": "Khârn the Betrayer",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{3}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Astartes Berserker",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Berzerker — Khârn the Betrayer attacks or blocks each combat if able. Sigil of Corruption — When you lose control of Khârn the Betrayer, draw two cards. The Betrayer — If damage would be dealt to Khârn the Betrayer, prevent that damage and an opponent of your choice gains control of it.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/2/c29e6c69-7830-4898-9d1e-97dfc2e868d9.jpg?1783920889",
    "art": "https://cards.scryfall.io/art_crop/front/c/2/c29e6c69-7830-4898-9d1e-97dfc2e868d9.jpg?1783920889",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Astartes Furioso",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (5/1)."
  },
  {
    "id": "celestine-the-living-saint",
    "scryfallId": "a099cbd2-e92a-433a-bc51-0aa2f8fc6857",
    "name": "Celestine, the Living Saint",
    "fullName": "Celestine, the Living Saint",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{4}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 5,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Lifelink"
    ],
    "oracleText": "Flying, lifelink Healing Tears — At the beginning of your end step, return target creature card with mana value X or less from your graveyard to the battlefield, where X is the amount of life you gained this turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/0/a099cbd2-e92a-433a-bc51-0aa2f8fc6857.jpg?1783920947",
    "art": "https://cards.scryfall.io/art_crop/front/a/0/a099cbd2-e92a-433a-bc51-0aa2f8fc6857.jpg?1783920947",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Humano Guerreiro",
    "keywordsPt": [
      "Voar",
      "Vínculo com a Vida"
    ],
    "oraclePt": "Voar, Vínculo com a Vida."
  },
  {
    "id": "magnus-the-red",
    "scryfallId": "63050aa0-a7ea-4fe7-8746-7a11407ea0e4",
    "name": "Magnus the Red",
    "fullName": "Magnus the Red",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{3}{U}{R}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "R",
      "U"
    ],
    "colorIdentity": [
      "R",
      "U"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Demon Primarch",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Unearthly Power — Instant and sorcery spells you cast cost {1} less to cast for each creature token you control. Blade of Magnus — Whenever Magnus the Red deals combat damage to a player, create a 3/3 red Spawn creature token.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/3/63050aa0-a7ea-4fe7-8746-7a11407ea0e4.jpg?1783920843",
    "art": "https://cards.scryfall.io/art_crop/front/6/3/63050aa0-a7ea-4fe7-8746-7a11407ea0e4.jpg?1783920843",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Spawn do Caos",
          "power": 3,
          "toughness": 3,
          "keywords": []
        },
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Demônio Primarch",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: causa 2 de dano ao oponente; cria uma ficha Spawn do Caos 3/3."
  },
  {
    "id": "marneus-calgar",
    "scryfallId": "e7517e8e-b424-4731-ba9d-6132bdefa6bf",
    "name": "Marneus Calgar",
    "fullName": "Marneus Calgar",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{2}{W}{U}{B}",
    "mana": {
      "W": 1,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 5,
    "colors": [
      "B",
      "U",
      "W"
    ],
    "colorIdentity": [
      "B",
      "U",
      "W"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Astartes Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Double strike"
    ],
    "oracleText": "Double strike Master Tactician — Whenever one or more tokens you control enter, draw a card. Chapter Master — {6}: Create two 2/2 white Astartes Warrior creature tokens with vigilance.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/7/e7517e8e-b424-4731-ba9d-6132bdefa6bf.jpg?1783920949",
    "art": "https://cards.scryfall.io/art_crop/front/e/7/e7517e8e-b424-4731-ba9d-6132bdefa6bf.jpg?1783920949",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Astartes",
          "power": 2,
          "toughness": 2,
          "keywords": [
            "Vigilance"
          ]
        },
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Astartes Guerreiro",
    "keywordsPt": [
      "Golpe Duplo"
    ],
    "oraclePt": "Golpe Duplo.\nAo entrar no campo: compre 1 carta; cria uma ficha Astartes 2/2 com Vigilância."
  },
  {
    "id": "hidden-blade",
    "scryfallId": "a07a488f-cb64-4f4c-9c2e-6cdb5d563f13",
    "name": "Hidden Blade",
    "fullName": "Hidden Blade",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash When this Equipment enters, attach it to target creature you control. If that creature is an Assassin, it gains deathtouch until end of turn. Equipped creature gets +1/+0 and has first strike. Equip {2}",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/0/a07a488f-cb64-4f4c-9c2e-6cdb5d563f13.jpg?1783910966",
    "art": "https://cards.scryfall.io/art_crop/front/a/0/a07a488f-cb64-4f4c-9c2e-6cdb5d563f13.jpg?1783910966",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 2,
      "toughness": 1,
      "grantKeywords": [
        "First strike",
        "Deathtouch"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nEquipar {2}: A criatura equipada recebe +2/+1 e Iniciativa e Toque Mortífero."
  },
  {
    "id": "the-animus",
    "scryfallId": "ad574010-01ee-4bbc-87c5-4b04338b6ef6",
    "name": "The Animus",
    "fullName": "The Animus",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your end step, exile up to one target legendary creature card from a graveyard with a memory counter on it. {T}: Until your next turn, target legendary creature you control becomes a copy of target creature card in exile with a memory counter on it. Activate only as a sorcery.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/d/ad574010-01ee-4bbc-87c5-4b04338b6ef6.jpg?1783910966",
    "art": "https://cards.scryfall.io/art_crop/front/a/d/ad574010-01ee-4bbc-87c5-4b04338b6ef6.jpg?1783910966",
    "effect": {
      "kind": "manaArtifact",
      "amount": 1,
      "color": "ANY"
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor."
  },
  {
    "id": "the-revelations-of-ezio",
    "scryfallId": "ed77def5-ac92-4907-805d-261cae0db357",
    "name": "The Revelations of Ezio",
    "fullName": "The Revelations of Ezio",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{2}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.) I — Destroy target tapped creature an opponent controls. II — Whenever an Assassin you control attacks this turn, put a +1/+1 counter on it. III — Return target Assassin creature card from your graveyard to the battlefield with an additional +1/+1 counter on it.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/d/ed77def5-ac92-4907-805d-261cae0db357.jpg?1783910980",
    "art": "https://cards.scryfall.io/art_crop/front/e/d/ed77def5-ac92-4907-805d-261cae0db357.jpg?1783910980",
    "effect": {
      "kind": "enchantment",
      "etbDestroy": true,
      "draw": 1
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Ao entrar em campo, compre 1 carta.\nAo entrar em campo, destrói a maior criatura inimiga."
  },
  {
    "id": "apple-of-eden-isu-relic",
    "scryfallId": "17dd0b7f-bd26-4a46-a7a1-bc65138d54ed",
    "name": "Apple of Eden, Isu Relic",
    "fullName": "Apple of Eden, Isu Relic",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{4}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 4,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}, Pay 4 life, Sacrifice Apple of Eden: Look at target opponent's hand and exile those cards face down. You may play those cards this turn, and mana of any type can be spent to cast them. Until end of turn, whenever you play a land or cast a spell this way, its owner draws a card. At the beginning of the next end step, return the exiled cards to their owner's hand. Activate only as a sorcery.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/1/7/17dd0b7f-bd26-4a46-a7a1-bc65138d54ed.jpg?1783910966",
    "art": "https://cards.scryfall.io/art_crop/front/1/7/17dd0b7f-bd26-4a46-a7a1-bc65138d54ed.jpg?1783910966",
    "effect": {
      "kind": "etbArtifact",
      "draw": 2,
      "damageOpp": 2
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha: compre 2 cartas; cause 2 de dano ao oponente."
  },
  {
    "id": "rms-titanic",
    "scryfallId": "3f5bcf60-f956-4e0d-beb7-a7f5c1c83692",
    "name": "RMS Titanic",
    "fullName": "RMS Titanic",
    "collab": "Doctor Who",
    "set": "WHO",
    "setName": "Doctor Who",
    "manaCost": "{3}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Artifact",
    "typeLine": "Legendary Artifact — Vehicle",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Trample"
    ],
    "oracleText": "Flying, trample When RMS Titanic deals combat damage to a player, sacrifice it and create that many Treasure tokens. Crew 3 (Tap any number of creatures you control with total power 3 or more: This Vehicle becomes an artifact creature until end of turn.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/f/3f5bcf60-f956-4e0d-beb7-a7f5c1c83692.jpg?1783914649",
    "art": "https://cards.scryfall.io/art_crop/front/3/f/3f5bcf60-f956-4e0d-beb7-a7f5c1c83692.jpg?1783914649",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1
    },
    "typeLinePt": "Artefato Lendário — Veículo",
    "keywordsPt": [
      "Voar",
      "Atropelar"
    ],
    "oraclePt": "Voar, Atropelar.\nAo entrar no campo de batalha: compre 1 carta."
  },
  {
    "id": "pip-boy-3000",
    "scryfallId": "c2248694-aab0-47a8-ae8b-8d5283075e10",
    "name": "Pip-Boy 3000",
    "fullName": "Pip-Boy 3000",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 1,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever equipped creature attacks, choose one — • Sort Inventory — Draw a card, then discard a card. • Pick a Perk — Put a +1/+1 counter on that creature. • Check Map — Untap up to two target lands. Equip {2}",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/2/c2248694-aab0-47a8-ae8b-8d5283075e10.jpg?1783912377",
    "art": "https://cards.scryfall.io/art_crop/front/c/2/c2248694-aab0-47a8-ae8b-8d5283075e10.jpg?1783912377",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +2/+2."
  },
  {
    "id": "power-fist",
    "scryfallId": "9e8f7fbc-bf2a-43c1-a88d-807c1e7dab69",
    "name": "Power Fist",
    "fullName": "Power Fist",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature has trample and \"Whenever this creature deals combat damage to a player, put that many +1/+1 counters on it.\" Equip {2}",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/e/9e8f7fbc-bf2a-43c1-a88d-807c1e7dab69.jpg?1783912396",
    "art": "https://cards.scryfall.io/art_crop/front/9/e/9e8f7fbc-bf2a-43c1-a88d-807c1e7dab69.jpg?1783912396",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +2/+2."
  },
  {
    "id": "t-45-power-armor",
    "scryfallId": "203b1cb3-5eae-469a-8a5a-2e56dc859f78",
    "name": "T-45 Power Armor",
    "fullName": "T-45 Power Armor",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this Equipment enters, you get {E}{E} (two energy counters). Equipped creature gets +3/+3 and doesn't untap during its controller's untap step. At the beginning of your upkeep, you may pay {E}. If you do, untap equipped creature, then put your choice of a menace, trample, or lifelink counter on it. Equip {3}",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/0/203b1cb3-5eae-469a-8a5a-2e56dc859f78.jpg?1783912374",
    "art": "https://cards.scryfall.io/art_crop/front/2/0/203b1cb3-5eae-469a-8a5a-2e56dc859f78.jpg?1783912374",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 3,
      "toughness": 3,
      "grantKeywords": [
        "Trample",
        "Vigilance"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +3/+3 e Atropelar e Vigilância."
  },
  {
    "id": "nuka-cola-vending-machine",
    "scryfallId": "405df7c7-0e37-499e-9826-6bf9f5db7a40",
    "name": "Nuka-Cola Vending Machine",
    "fullName": "Nuka-Cola Vending Machine",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{1}, {T}: Create a Food token. (It's an artifact with \"{2}, {T}, Sacrifice this token: You gain 3 life.\") Whenever you sacrifice a Food, create a tapped Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/0/405df7c7-0e37-499e-9826-6bf9f5db7a40.jpg?1783912378",
    "art": "https://cards.scryfall.io/art_crop/front/4/0/405df7c7-0e37-499e-9826-6bf9f5db7a40.jpg?1783912378",
    "effect": {
      "kind": "manaArtifact",
      "amount": 1,
      "color": "ANY"
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor."
  },
  {
    "id": "radstorm",
    "scryfallId": "d778cdec-8fc7-4174-bae1-4c8e8ccdfab3",
    "name": "Radstorm",
    "fullName": "Radstorm",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{3}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Storm (When you cast this spell, copy it for each spell cast before it this turn.) Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/7/d778cdec-8fc7-4174-bae1-4c8e8ccdfab3.jpg?1783912412",
    "art": "https://cards.scryfall.io/art_crop/front/d/7/d778cdec-8fc7-4174-bae1-4c8e8ccdfab3.jpg?1783912412",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno."
  },
  {
    "id": "open-the-vaults",
    "scryfallId": "8cd2e9d0-3691-40a4-a0e8-42ca29bfcc10",
    "name": "Open the Vaults",
    "fullName": "Open the Vaults",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{4}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Return all artifact and enchantment cards from all graveyards to the battlefield under their owners' control. (Auras with nothing to enchant remain in graveyards.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/c/8cd2e9d0-3691-40a4-a0e8-42ca29bfcc10.jpg?1783912367",
    "art": "https://cards.scryfall.io/art_crop/front/8/c/8cd2e9d0-3691-40a4-a0e8-42ca29bfcc10.jpg?1783912367",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno."
  },
  {
    "id": "an-offer-you-can-t-refuse",
    "scryfallId": "fe1023a2-c096-4c62-8627-e865b348ba02",
    "name": "An Offer You Can't Refuse",
    "fullName": "An Offer You Can't Refuse",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Counter target noncreature spell. Its controller creates two Treasure tokens. (They're artifacts with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/f/e/fe1023a2-c096-4c62-8627-e865b348ba02.jpg?1783906275",
    "art": "https://cards.scryfall.io/art_crop/front/f/e/fe1023a2-c096-4c62-8627-e865b348ba02.jpg?1783906275",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 0
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio)."
  },
  {
    "id": "birds-of-paradise",
    "scryfallId": "9f8b95bd-c709-4259-b3fe-92119b92acae",
    "name": "Birds of Paradise",
    "fullName": "Birds of Paradise",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Creature — Bird",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 0,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying {T}: Add one mana of any color.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/f/9f8b95bd-c709-4259-b3fe-92119b92acae.jpg?1783904642",
    "art": "https://cards.scryfall.io/art_crop/front/9/f/9f8b95bd-c709-4259-b3fe-92119b92acae.jpg?1783904642",
    "effect": {
      "kind": "manaDork",
      "color": "ANY"
    },
    "typeLinePt": "Criatura — Ave",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\n{T}: Adiciona 1 mana de qualquer cor."
  },
  {
    "id": "path-to-exile",
    "scryfallId": "bba46570-dca2-4849-966a-0972e6a4c506",
    "name": "Path to Exile",
    "fullName": "Path to Exile",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Exile target creature. Its controller may search their library for a basic land card, put that card onto the battlefield tapped, then shuffle.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/b/b/bba46570-dca2-4849-966a-0972e6a4c506.jpg?1783906287",
    "art": "https://cards.scryfall.io/art_crop/front/b/b/bba46570-dca2-4849-966a-0972e6a4c506.jpg?1783906287",
    "effect": {
      "kind": "exile",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Exila a criatura alvo."
  },
  {
    "id": "reanimate",
    "scryfallId": "58838b71-404f-41ad-9a9b-2c7f875bab06",
    "name": "Reanimate",
    "fullName": "Reanimate",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Put target creature card from a graveyard onto the battlefield under your control. You lose life equal to that card's mana value.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/8/58838b71-404f-41ad-9a9b-2c7f875bab06.jpg?1783906269",
    "art": "https://cards.scryfall.io/art_crop/front/5/8/58838b71-404f-41ad-9a9b-2c7f875bab06.jpg?1783906269",
    "effect": {
      "kind": "reanimate"
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Retorna a criatura mais poderosa do seu cemitério direto para o campo de batalha."
  },
  {
    "id": "sazh-s-chocobo",
    "scryfallId": "dda6b4d0-1b60-46b0-b321-b9ffe15afff4",
    "name": "Sazh's Chocobo",
    "fullName": "Sazh's Chocobo",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Creature — Bird",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 0,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Landfall — Whenever a land you control enters, put a +1/+1 counter on this creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/d/d/dda6b4d0-1b60-46b0-b321-b9ffe15afff4.jpg?1783906582",
    "art": "https://cards.scryfall.io/art_crop/front/d/d/dda6b4d0-1b60-46b0-b321-b9ffe15afff4.jpg?1783906582",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Ave",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (0/1)."
  },
  {
    "id": "skullclamp",
    "scryfallId": "4e5d5649-3e30-4aca-80f8-5a7522d366da",
    "name": "Skullclamp",
    "fullName": "Skullclamp",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 1,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature gets +1/-1. Whenever equipped creature dies, draw two cards. Equip {1}",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/e/4e5d5649-3e30-4aca-80f8-5a7522d366da.jpg?1783906237",
    "art": "https://cards.scryfall.io/art_crop/front/4/e/4e5d5649-3e30-4aca-80f8-5a7522d366da.jpg?1783906237",
    "effect": {
      "kind": "equipment",
      "equipCost": 1,
      "power": 1,
      "toughness": -1,
      "drawOnDeath": 2
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {1}: A criatura equipada recebe +1/-1.\nQuando a criatura equipada morrer, compre 2 cartas."
  },
  {
    "id": "swords-to-plowshares",
    "scryfallId": "06554274-78ee-4bfc-b203-b81cb4639427",
    "name": "Swords to Plowshares",
    "fullName": "Swords to Plowshares",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Exile target creature. Its controller gains life equal to its power.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/0/6/06554274-78ee-4bfc-b203-b81cb4639427.jpg?1783906280",
    "art": "https://cards.scryfall.io/art_crop/front/0/6/06554274-78ee-4bfc-b203-b81cb4639427.jpg?1783906280",
    "effect": {
      "kind": "exile",
      "target": "creature",
      "oppHealPower": true
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Exila a criatura alvo. O controlador dela ganha vida igual ao poder da criatura."
  },
  {
    "id": "vandalblast",
    "scryfallId": "9b5a8df2-2bc0-408c-a9d2-e70c0f56642d",
    "name": "Vandalblast",
    "fullName": "Vandalblast",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy target artifact you don't control. Overload {4}{R} (You may cast this spell for its overload cost. If you do, change \"target\" in its text to \"each.\")",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/9/b/9b5a8df2-2bc0-408c-a9d2-e70c0f56642d.jpg?1783906262",
    "art": "https://cards.scryfall.io/art_crop/front/9/b/9b5a8df2-2bc0-408c-a9d2-e70c0f56642d.jpg?1783906262",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura alvo."
  },
  {
    "id": "farseek",
    "scryfallId": "f9b52ee8-3cde-4082-8a6c-0a82caa3505d",
    "name": "Farseek",
    "fullName": "Farseek",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Search your library for a Plains, Island, Swamp, or Mountain card, put it onto the battlefield tapped, then shuffle.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/f/9/f9b52ee8-3cde-4082-8a6c-0a82caa3505d.jpg?1783906262",
    "art": "https://cards.scryfall.io/art_crop/front/f/9/f9b52ee8-3cde-4082-8a6c-0a82caa3505d.jpg?1783906262",
    "effect": {
      "kind": "ramp",
      "lands": 1,
      "draw": 0
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha. Depois embaralhe."
  },
  {
    "id": "lightning-greaves",
    "scryfallId": "779abd27-985f-4bb9-9330-38d49bf52903",
    "name": "Lightning Greaves",
    "fullName": "Lightning Greaves",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature has haste and shroud. (It can't be the target of spells or abilities.) Equip {0}",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/7/7/779abd27-985f-4bb9-9330-38d49bf52903.jpg?1783906241",
    "art": "https://cards.scryfall.io/art_crop/front/7/7/779abd27-985f-4bb9-9330-38d49bf52903.jpg?1783906241",
    "effect": {
      "kind": "equipment",
      "equipCost": 0,
      "power": 1,
      "toughness": 0,
      "grantKeywords": [
        "Hexproof",
        "Haste"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {0}: A criatura equipada recebe +1/+0 e Resistência à Magia e Ímpeto."
  },
  {
    "id": "nature-s-lore",
    "scryfallId": "01c2b71a-492d-431c-90ba-173781ba8815",
    "name": "Nature's Lore",
    "fullName": "Nature's Lore",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Search your library for a Forest card, put that card onto the battlefield, then shuffle.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/0/1/01c2b71a-492d-431c-90ba-173781ba8815.jpg?1783906257",
    "art": "https://cards.scryfall.io/art_crop/front/0/1/01c2b71a-492d-431c-90ba-173781ba8815.jpg?1783906257",
    "effect": {
      "kind": "ramp",
      "lands": 1,
      "draw": 0
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha. Depois embaralhe."
  },
  {
    "id": "night-s-whisper",
    "scryfallId": "47dfd4bd-a7a0-40bd-80e8-16c5ddd91091",
    "name": "Night's Whisper",
    "fullName": "Night's Whisper",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "You draw two cards and lose 2 life.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/4/7/47dfd4bd-a7a0-40bd-80e8-16c5ddd91091.jpg?1783906273",
    "art": "https://cards.scryfall.io/art_crop/front/4/7/47dfd4bd-a7a0-40bd-80e8-16c5ddd91091.jpg?1783906273",
    "effect": {
      "kind": "draw",
      "amount": 2,
      "lifeLoss": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas. Você perde 2 pontos de vida."
  },
  {
    "id": "rampant-growth",
    "scryfallId": "f3b48473-b53d-4c85-b970-7ee09a1eefd2",
    "name": "Rampant Growth",
    "fullName": "Rampant Growth",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/f/3/f3b48473-b53d-4c85-b970-7ee09a1eefd2.jpg?1783906256",
    "art": "https://cards.scryfall.io/art_crop/front/f/3/f3b48473-b53d-4c85-b970-7ee09a1eefd2.jpg?1783906256",
    "effect": {
      "kind": "ramp",
      "lands": 1,
      "draw": 0
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha. Depois embaralhe."
  },
  {
    "id": "swiftfoot-boots",
    "scryfallId": "1beee53e-9380-481e-86a6-d13645a6a5a5",
    "name": "Swiftfoot Boots",
    "fullName": "Swiftfoot Boots",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature has hexproof and haste. (It can't be the target of spells or abilities your opponents control. It can attack and {T} no matter when it came under your control.) Equip {1} ({1}: Attach to target creature you control. Equip only as a sorcery.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/1/b/1beee53e-9380-481e-86a6-d13645a6a5a5.jpg?1797089358",
    "art": "https://cards.scryfall.io/art_crop/front/1/b/1beee53e-9380-481e-86a6-d13645a6a5a5.jpg?1797089358",
    "effect": {
      "kind": "equipment",
      "equipCost": 1,
      "power": 1,
      "toughness": 1,
      "grantKeywords": [
        "Hexproof",
        "Haste"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {1}: A criatura equipada recebe +1/+1 e Resistência à Magia e Ímpeto."
  },
  {
    "id": "three-visits",
    "scryfallId": "5bcf7495-a8af-4c7f-a27d-be27748f64e0",
    "name": "Three Visits",
    "fullName": "Three Visits",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Search your library for a Forest card, put it onto the battlefield, then shuffle.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/5/b/5bcf7495-a8af-4c7f-a27d-be27748f64e0.jpg?1783906253",
    "art": "https://cards.scryfall.io/art_crop/front/5/b/5bcf7495-a8af-4c7f-a27d-be27748f64e0.jpg?1783906253",
    "effect": {
      "kind": "ramp",
      "lands": 1,
      "draw": 0
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha. Depois embaralhe."
  },
  {
    "id": "buster-sword",
    "scryfallId": "374d7383-a1a7-4eea-91f7-290180e14cc9",
    "name": "Buster Sword",
    "fullName": "Buster Sword",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature gets +3/+2. Whenever equipped creature deals combat damage to a player, draw a card, then you may cast a spell from your hand with mana value less than or equal to that damage without paying its mana cost. Equip {2}",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/3/7/374d7383-a1a7-4eea-91f7-290180e14cc9.jpg?1783906560",
    "art": "https://cards.scryfall.io/art_crop/front/3/7/374d7383-a1a7-4eea-91f7-290180e14cc9.jpg?1783906560",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 3,
      "toughness": 2,
      "grantKeywords": [
        "First strike"
      ],
      "drawOnHit": true
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +3/+2 e Iniciativa.\nSempre que a criatura equipada causar dano de combate ao oponente, compre 1 carta."
  },
  {
    "id": "chaos-warp",
    "scryfallId": "a3579f5c-255d-4b01-9b84-9f5c72cb4178",
    "name": "Chaos Warp",
    "fullName": "Chaos Warp",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{2}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "The owner of target permanent shuffles it into their library, then reveals the top card of their library. If it's a permanent card, they put it onto the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/3/a3579f5c-255d-4b01-9b84-9f5c72cb4178.jpg?1783906265",
    "art": "https://cards.scryfall.io/art_crop/front/a/3/a3579f5c-255d-4b01-9b84-9f5c72cb4178.jpg?1783906265",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura alvo."
  },
  {
    "id": "cultivate",
    "scryfallId": "0c5f5297-fe94-44df-9004-427640196afd",
    "name": "Cultivate",
    "fullName": "Cultivate",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{2}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/0/c/0c5f5297-fe94-44df-9004-427640196afd.jpg?1783906262",
    "art": "https://cards.scryfall.io/art_crop/front/0/c/0c5f5297-fe94-44df-9004-427640196afd.jpg?1783906262",
    "effect": {
      "kind": "ramp",
      "lands": 2,
      "toBattlefield": 1,
      "toHand": 1
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha até 2 terrenos do seu grimório: coloque 1 direto no campo de batalha e 1 na sua mão. Depois embaralhe."
  },
  {
    "id": "murderous-rider",
    "scryfallId": "dd239710-62ef-43b5-aea2-e82bb385744d",
    "name": "Murderous Rider",
    "fullName": "Murderous Rider // Swift End",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{1}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Creature — Zombie Knight",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Lifelink"
    ],
    "oracleText": "",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/d/dd239710-62ef-43b5-aea2-e82bb385744d.jpg?1783906272",
    "art": "https://cards.scryfall.io/art_crop/front/d/d/dd239710-62ef-43b5-aea2-e82bb385744d.jpg?1783906272",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Zumbi Cavaleiro",
    "keywordsPt": [
      "Vínculo com a Vida"
    ],
    "oraclePt": "Vínculo com a Vida."
  },
  {
    "id": "traveling-chocobo",
    "scryfallId": "2462df62-fc35-47ed-9571-40452074dc6d",
    "name": "Traveling Chocobo",
    "fullName": "Traveling Chocobo",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{2}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Creature — Bird",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "You may look at the top card of your library any time. You may play lands and cast Bird spells from the top of your library. If a land or Bird you control entering the battlefield causes a triggered ability of a permanent you control to trigger, that ability triggers an additional time.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/4/2462df62-fc35-47ed-9571-40452074dc6d.jpg?1783906576",
    "art": "https://cards.scryfall.io/art_crop/front/2/4/2462df62-fc35-47ed-9571-40452074dc6d.jpg?1783906576",
    "effect": {
      "kind": "creature",
      "etb": {
        "ramp": 1
      }
    },
    "typeLinePt": "Criatura — Ave",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: coloca 1 terreno básico no campo de batalha."
  },
  {
    "id": "big-score",
    "scryfallId": "67d41ba2-a908-4613-b275-6ffe4165e48a",
    "name": "Big Score",
    "fullName": "Big Score",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{3}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As an additional cost to cast this spell, discard a card. Draw two cards and create two Treasure tokens. (They're artifacts with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/6/7/67d41ba2-a908-4613-b275-6ffe4165e48a.jpg?1783906265",
    "art": "https://cards.scryfall.io/art_crop/front/6/7/67d41ba2-a908-4613-b275-6ffe4165e48a.jpg?1783906265",
    "effect": {
      "kind": "draw",
      "amount": 2,
      "bonusMana": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas. Cria 2 Tesouros (+2 de mana nesta rodada)."
  },
  {
    "id": "solemn-simulacrum",
    "scryfallId": "64d2d473-9157-408a-b088-1489306c1912",
    "name": "Solemn Simulacrum",
    "fullName": "Solemn Simulacrum",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{4}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 4,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Artifact Creature — Golem",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle. When this creature dies, you may draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/4/64d2d473-9157-408a-b088-1489306c1912.jpg?1797089388",
    "art": "https://cards.scryfall.io/art_crop/front/6/4/64d2d473-9157-408a-b088-1489306c1912.jpg?1797089388",
    "effect": {
      "kind": "creature",
      "etb": {
        "ramp": 1,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Artefato — Golem",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; coloca 1 terreno básico no campo de batalha."
  },
  {
    "id": "the-regalia",
    "scryfallId": "dc420e79-c483-474f-97cd-e9c6a636c306",
    "name": "The Regalia",
    "fullName": "The Regalia",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{4}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 4,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Legendary Artifact — Vehicle",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Haste"
    ],
    "oracleText": "Haste Whenever The Regalia attacks, reveal cards from the top of your library until you reveal a land card. Put that card onto the battlefield tapped and the rest on the bottom of your library in a random order. Crew 1",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/c/dc420e79-c483-474f-97cd-e9c6a636c306.jpg?1783906553",
    "art": "https://cards.scryfall.io/art_crop/front/d/c/dc420e79-c483-474f-97cd-e9c6a636c306.jpg?1783906553",
    "effect": {
      "kind": "etbArtifact",
      "token": {
        "name": "Regalia (Veículo)",
        "power": 4,
        "toughness": 4,
        "keywords": [
          "Haste"
        ]
      }
    },
    "typeLinePt": "Artefato Lendário — Veículo",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nAo entrar no campo de batalha: cria ficha Regalia (Veículo) 4/4."
  },
  {
    "id": "summon-bahamut",
    "scryfallId": "95318d85-4a08-47ac-a43d-ea83c0bea81c",
    "name": "Summon: Bahamut",
    "fullName": "Summon: Bahamut",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{9}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 9
    },
    "cmc": 9,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Enchantment Creature — Saga Dragon",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 9,
    "toughness": 9,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.) I, II — Destroy up to one target nonland permanent. III — Draw two cards. IV — Mega Flare — This creature deals damage equal to the total mana value of other permanents you control to each opponent. Flying",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/9/5/95318d85-4a08-47ac-a43d-ea83c0bea81c.jpg?1783906656",
    "art": "https://cards.scryfall.io/art_crop/front/9/5/95318d85-4a08-47ac-a43d-ea83c0bea81c.jpg?1783906656",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 4,
        "destroyWeakest": true
      }
    },
    "typeLinePt": "Criatura Encantamento — Saga Dragão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: causa 4 de dano ao oponente; destrói a maior criatura inimiga."
  },
  {
    "id": "call-of-the-ring",
    "scryfallId": "a92a2c5a-e450-494a-b23b-7ac0a6c50535",
    "name": "Call of the Ring",
    "fullName": "Call of the Ring",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{1}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your upkeep, the Ring tempts you. Whenever you choose a creature as your Ring-bearer, you may pay 2 life. If you do, draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/9/a92a2c5a-e450-494a-b23b-7ac0a6c50535.jpg?1783916310",
    "art": "https://cards.scryfall.io/art_crop/front/a/9/a92a2c5a-e450-494a-b23b-7ac0a6c50535.jpg?1783916310",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1 enquanto este encantamento estiver em campo."
  },
  {
    "id": "flowering-of-the-white-tree",
    "scryfallId": "2203b2cd-48e5-471a-85fe-dc81012e5d61",
    "name": "Flowering of the White Tree",
    "fullName": "Flowering of the White Tree",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Enchantment",
    "typeLine": "Legendary Enchantment",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Legendary creatures you control get +2/+1 and have ward {1}. Nonlegendary creatures you control get +1/+1.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/2/2203b2cd-48e5-471a-85fe-dc81012e5d61.jpg?1783916332",
    "art": "https://cards.scryfall.io/art_crop/front/2/2/2203b2cd-48e5-471a-85fe-dc81012e5d61.jpg?1783916332",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1
    },
    "typeLinePt": "Encantamento Lendário",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1 enquanto este encantamento estiver em campo."
  },
  {
    "id": "glamdring",
    "scryfallId": "8296ebf7-45ed-4b38-acf2-b48d9fb3e706",
    "name": "Glamdring",
    "fullName": "Glamdring",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Legendary Artifact — Equipment",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature has first strike and gets +1/+0 for each instant and sorcery card in your graveyard. Whenever equipped creature deals combat damage to a player, you may cast an instant or sorcery spell from your hand with mana value less than or equal to that damage without paying its mana cost. Equip {3}",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/8/2/8296ebf7-45ed-4b38-acf2-b48d9fb3e706.jpg?1783916240",
    "art": "https://cards.scryfall.io/art_crop/front/8/2/8296ebf7-45ed-4b38-acf2-b48d9fb3e706.jpg?1783916240",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +2/+2."
  },
  {
    "id": "slip-on-the-ring",
    "scryfallId": "2e20c2b8-ffe3-4d14-8588-f89719358e3d",
    "name": "Slip On the Ring",
    "fullName": "Slip On the Ring",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Exile target creature you own, then return it to the battlefield under your control. The Ring tempts you.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/2/e/2e20c2b8-ffe3-4d14-8588-f89719358e3d.jpg?1783916325",
    "art": "https://cards.scryfall.io/art_crop/front/2/e/2e20c2b8-ffe3-4d14-8588-f89719358e3d.jpg?1783916325",
    "effect": {
      "kind": "exile",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Exila a criatura alvo."
  },
  {
    "id": "and-ril-flame-of-the-west",
    "scryfallId": "7e7b9eea-a224-4db1-a089-cb385f7af20c",
    "name": "Andúril, Flame of the West",
    "fullName": "Andúril, Flame of the West",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Legendary Artifact — Equipment",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature gets +3/+1. Whenever equipped creature attacks, create two tapped 1/1 white Spirit creature tokens with flying. If that creature is legendary, instead create two of those tokens that are tapped and attacking. Equip {2}",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/7/e/7e7b9eea-a224-4db1-a089-cb385f7af20c.jpg?1783916241",
    "art": "https://cards.scryfall.io/art_crop/front/7/e/7e7b9eea-a224-4db1-a089-cb385f7af20c.jpg?1783916241",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +2/+2."
  },
  {
    "id": "bilbo-s-ring",
    "scryfallId": "91dbeac4-1c39-4a4f-84e7-1b71f7468c8f",
    "name": "Bilbo's Ring",
    "fullName": "Bilbo's Ring",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Legendary Artifact — Equipment",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "During your turn, equipped creature has hexproof and can't be blocked. Whenever equipped creature attacks alone, you draw a card and you lose 1 life. Equip Halfling {1} ({1}: Attach to target Halfling you control. Equip only as a sorcery.) Equip {4} ({4}: Attach to target creature you control. Equip only as a sorcery.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/1/91dbeac4-1c39-4a4f-84e7-1b71f7468c8f.jpg?1783916214",
    "art": "https://cards.scryfall.io/art_crop/front/9/1/91dbeac4-1c39-4a4f-84e7-1b71f7468c8f.jpg?1783916214",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +2/+2."
  },
  {
    "id": "mithril-coat",
    "scryfallId": "0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec",
    "name": "Mithril Coat",
    "fullName": "Mithril Coat",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Equipment",
    "typeLine": "Legendary Artifact — Equipment",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Indestructible",
      "Flash"
    ],
    "oracleText": "Flash Indestructible When Mithril Coat enters, attach it to target legendary creature you control. Equipped creature has indestructible. Equip {3}",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/f/0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec.jpg?1783916237",
    "art": "https://cards.scryfall.io/art_crop/front/0/f/0fd1fc09-a09d-45e6-8a07-3a8a83b4e6ec.jpg?1783916237",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [
      "Indestrutível",
      "Lampejo"
    ],
    "oraclePt": "Indestrutível, Lampejo.\nEquipar {2}: A criatura equipada recebe +2/+2."
  },
  {
    "id": "nazg-l",
    "scryfallId": "833936c6-9381-4c0b-a81c-4a938be95040",
    "name": "Nazgûl",
    "fullName": "Nazgûl",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{2}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Creature — Wraith Knight",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Deathtouch"
    ],
    "oracleText": "Deathtouch When this creature enters, the Ring tempts you. Whenever the Ring tempts you, put a +1/+1 counter on each Wraith you control. A deck can have up to nine cards named Nazgûl.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/3/833936c6-9381-4c0b-a81c-4a938be95040.jpg?1783916298",
    "art": "https://cards.scryfall.io/art_crop/front/8/3/833936c6-9381-4c0b-a81c-4a938be95040.jpg?1783916298",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Espectro Cavaleiro",
    "keywordsPt": [
      "Toque Mortífero"
    ],
    "oraclePt": "Toque Mortífero.\nAo entrar no campo: todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "phial-of-galadriel",
    "scryfallId": "ac6d60fe-681b-495e-813c-c8418f3f29e5",
    "name": "Phial of Galadriel",
    "fullName": "Phial of Galadriel",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{3}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 3,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "If you would draw a card while you have no cards in hand, draw two cards instead. If you would gain life while you have 5 or less life, you gain twice that much life instead. {T}: Add one mana of any color.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/c/ac6d60fe-681b-495e-813c-c8418f3f29e5.jpg?1783916236",
    "art": "https://cards.scryfall.io/art_crop/front/a/c/ac6d60fe-681b-495e-813c-c8418f3f29e5.jpg?1783916236",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha: compre 1 carta."
  },
  {
    "id": "ringsight",
    "scryfallId": "3700a65c-6f54-4d56-9c6f-8364c45a058c",
    "name": "Ringsight",
    "fullName": "Ringsight",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{1}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "The Ring tempts you. Search your library for a card that shares a color with a legendary creature you control, reveal it, put it into your hand, then shuffle.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/3/7/3700a65c-6f54-4d56-9c6f-8364c45a058c.jpg?1783916246",
    "art": "https://cards.scryfall.io/art_crop/front/3/7/3700a65c-6f54-4d56-9c6f-8364c45a058c.jpg?1783916246",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno."
  },
  {
    "id": "saruman-s-trickery",
    "scryfallId": "8eb6c23b-e52e-4533-9625-884eb0a4d866",
    "name": "Saruman's Trickery",
    "fullName": "Saruman's Trickery",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{1}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Counter target spell. Amass Orcs 1. (Put a +1/+1 counter on an Army you control. It's also an Orc. If you don't control an Army, create a 0/0 black Orc Army creature token first.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/e/8eb6c23b-e52e-4533-9625-884eb0a4d866.jpg?1783916315",
    "art": "https://cards.scryfall.io/art_crop/front/8/e/8eb6c23b-e52e-4533-9625-884eb0a4d866.jpg?1783916315",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno."
  },
  {
    "id": "sauron-s-ransom",
    "scryfallId": "6b98850c-ad69-42da-b91a-8dc5e226c444",
    "name": "Sauron's Ransom",
    "fullName": "Sauron's Ransom",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{1}{U}{B}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B",
      "U"
    ],
    "colorIdentity": [
      "B",
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose an opponent. They look at the top four cards of your library and separate them into a face-down pile and a face-up pile. Put one pile into your hand and the other into your graveyard. The Ring tempts you.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/b/6b98850c-ad69-42da-b91a-8dc5e226c444.jpg?1783916244",
    "art": "https://cards.scryfall.io/art_crop/front/6/b/6b98850c-ad69-42da-b91a-8dc5e226c444.jpg?1783916244",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno."
  },
  {
    "id": "one-ring-to-rule-them-all",
    "scryfallId": "bb2dc2e0-f393-4442-818b-d3b860bfffd0",
    "name": "One Ring to Rule Them All",
    "fullName": "One Ring to Rule Them All",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{2}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.) I — The Ring tempts you, then each player mills cards equal to your Ring-bearer's power. II — Destroy all nonlegendary creatures. III — Each opponent loses 1 life for each creature card in that player's graveyard.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/b/bb2dc2e0-f393-4442-818b-d3b860bfffd0.jpg?1783916298",
    "art": "https://cards.scryfall.io/art_crop/front/b/b/bb2dc2e0-f393-4442-818b-d3b860bfffd0.jpg?1783916298",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1 enquanto este encantamento estiver em campo."
  },
  {
    "id": "the-one-ring",
    "scryfallId": "d5806e68-1054-458e-866d-1f2470f682b2",
    "name": "The One Ring",
    "fullName": "The One Ring",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{4}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 4,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Indestructible"
    ],
    "oracleText": "Indestructible When The One Ring enters, if you cast it, you gain protection from everything until your next turn. At the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring. {T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/d/5/d5806e68-1054-458e-866d-1f2470f682b2.jpg?1790212038",
    "art": "https://cards.scryfall.io/art_crop/front/d/5/d5806e68-1054-458e-866d-1f2470f682b2.jpg?1790212038",
    "effect": {
      "kind": "etbArtifact",
      "draw": 2,
      "heal": 3,
      "shieldTurn": true
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [
      "Indestrutível"
    ],
    "oraclePt": "Indestrutível.\nAo entrar no campo de batalha: compre 2 cartas; ganhe +3 pontos de vida; você fica protegido contra todo dano até seu próximo turno."
  },
  {
    "id": "storm-of-saruman",
    "scryfallId": "52884e67-c742-4799-9afd-55bc70b2cf40",
    "name": "Storm of Saruman",
    "fullName": "Storm of Saruman",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
    "manaCost": "{4}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Ward"
    ],
    "oracleText": "Ward {3} Whenever you cast your second spell each turn, copy it, except the copy isn't legendary. You may choose new targets for the copy. (A copy of a permanent spell becomes a token.)",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/5/2/52884e67-c742-4799-9afd-55bc70b2cf40.jpg?1783916312",
    "art": "https://cards.scryfall.io/art_crop/front/5/2/52884e67-c742-4799-9afd-55bc70b2cf40.jpg?1783916312",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [
      "Salvaguarda"
    ],
    "oraclePt": "Salvaguarda.\nSuas criaturas recebem +1/+1 enquanto este encantamento estiver em campo."
  },
  {
    "id": "elvish-mystic",
    "scryfallId": "deb5ca6a-f91d-443d-ad84-6fe1e80bfb51",
    "name": "Elvish Mystic",
    "fullName": "Elvish Mystic",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Creature — Elf Druid",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {G}.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/d/e/deb5ca6a-f91d-443d-ad84-6fe1e80bfb51.jpg?1783939167",
    "art": "https://cards.scryfall.io/art_crop/front/d/e/deb5ca6a-f91d-443d-ad84-6fe1e80bfb51.jpg?1783939167",
    "effect": {
      "kind": "manaDork",
      "color": "G"
    },
    "typeLinePt": "Criatura — Elfo Druida",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {G}."
  },
  {
    "id": "frenzied-goblin",
    "scryfallId": "7ddfe382-3a80-45f3-a022-54739c4b69a6",
    "name": "Frenzied Goblin",
    "fullName": "Frenzied Goblin",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Creature — Goblin Berserker",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever this creature attacks, you may pay {R}. If you do, target creature can't block this turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/7/d/7ddfe382-3a80-45f3-a022-54739c4b69a6.jpg?1783939174",
    "art": "https://cards.scryfall.io/art_crop/front/7/d/7ddfe382-3a80-45f3-a022-54739c4b69a6.jpg?1783939174",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Goblin Furioso",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (1/1)."
  },
  {
    "id": "soulmender",
    "scryfallId": "912a298e-0a41-487d-b629-aa89d25baad0",
    "name": "Soulmender",
    "fullName": "Soulmender",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Creature — Human Cleric",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: You gain 1 life.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/9/1/912a298e-0a41-487d-b629-aa89d25baad0.jpg?1783939197",
    "art": "https://cards.scryfall.io/art_crop/front/9/1/912a298e-0a41-487d-b629-aa89d25baad0.jpg?1783939197",
    "effect": {
      "kind": "creature",
      "etb": {
        "heal": 2
      }
    },
    "typeLinePt": "Criatura — Humano Clérigo",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +2 pontos de vida."
  },
  {
    "id": "ajani-s-pridemate",
    "scryfallId": "e411cacd-910b-4eda-8f67-03b426c94ebe",
    "name": "Ajani's Pridemate",
    "fullName": "Ajani's Pridemate",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{1}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Creature — Cat Soldier",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you gain life, put a +1/+1 counter on this creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/4/e411cacd-910b-4eda-8f67-03b426c94ebe.jpg?1783939205",
    "art": "https://cards.scryfall.io/art_crop/front/e/4/e411cacd-910b-4eda-8f67-03b426c94ebe.jpg?1783939205",
    "effect": {
      "kind": "creature",
      "etb": {
        "heal": 2,
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Felino Soldado",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +2 pontos de vida; recebe +1/+1 permanente."
  },
  {
    "id": "goblin-kaboomist",
    "scryfallId": "80e1d85a-18e5-4c6a-85fd-a009bd8fda38",
    "name": "Goblin Kaboomist",
    "fullName": "Goblin Kaboomist",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{1}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Creature — Goblin Warrior",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your upkeep, create a colorless artifact token named Land Mine with \"{R}, Sacrifice this token: This token deals 2 damage to target attacking creature without flying.\" Then flip a coin. If you lose the flip, this creature deals 2 damage to itself.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/0/80e1d85a-18e5-4c6a-85fd-a009bd8fda38.jpg?1783939173",
    "art": "https://cards.scryfall.io/art_crop/front/8/0/80e1d85a-18e5-4c6a-85fd-a009bd8fda38.jpg?1783939173",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Goblin Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (1/2)."
  },
  {
    "id": "lightning-strike",
    "scryfallId": "a5603e1f-593c-45f0-9e13-fe3492464443",
    "name": "Lightning Strike",
    "fullName": "Lightning Strike",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{1}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Lightning Strike deals 3 damage to any target.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/a/5/a5603e1f-593c-45f0-9e13-fe3492464443.jpg?1783939172",
    "art": "https://cards.scryfall.io/art_crop/front/a/5/a5603e1f-593c-45f0-9e13-fe3492464443.jpg?1783939172",
    "effect": {
      "kind": "damage",
      "amount": 3,
      "target": "any"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Causa 3 de dano a qualquer alvo (criatura inimiga ou jogador oponente)."
  },
  {
    "id": "titanic-growth",
    "scryfallId": "b3e511b7-6d41-4aa2-b7bd-d4d6e075a819",
    "name": "Titanic Growth",
    "fullName": "Titanic Growth",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Target creature gets +4/+4 until end of turn.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/b/3/b3e511b7-6d41-4aa2-b7bd-d4d6e075a819.jpg?1783939161",
    "art": "https://cards.scryfall.io/art_crop/front/b/3/b3e511b7-6d41-4aa2-b7bd-d4d6e075a819.jpg?1783939161",
    "effect": {
      "kind": "pump",
      "power": 4,
      "toughness": 4
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +4/+4 até o final do turno."
  },
  {
    "id": "cancel",
    "scryfallId": "d0bf9f71-c592-4064-b7b3-172c26e5605b",
    "name": "Cancel",
    "fullName": "Cancel",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{1}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Counter target spell.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/d/0/d0bf9f71-c592-4064-b7b3-172c26e5605b.jpg?1783939145",
    "art": "https://cards.scryfall.io/art_crop/front/d/0/d0bf9f71-c592-4064-b7b3-172c26e5605b.jpg?1783939145",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 0
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio)."
  },
  {
    "id": "divination",
    "scryfallId": "ddd1187d-f43f-4508-b312-7af0bb8b9789",
    "name": "Divination",
    "fullName": "Divination",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{2}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw two cards.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/d/d/ddd1187d-f43f-4508-b312-7af0bb8b9789.jpg?1783939193",
    "art": "https://cards.scryfall.io/art_crop/front/d/d/ddd1187d-f43f-4508-b312-7af0bb8b9789.jpg?1783939193",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "goblin-rabblemaster",
    "scryfallId": "ee9c697e-d2c0-413b-9142-ecf5d7cf5322",
    "name": "Goblin Rabblemaster",
    "fullName": "Goblin Rabblemaster",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{2}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Creature — Goblin Warrior",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Other Goblin creatures you control attack each combat if able. At the beginning of combat on your turn, create a 1/1 red Goblin creature token with haste. Whenever this creature attacks, it gets +1/+0 until end of turn for each other attacking Goblin.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/e/ee9c697e-d2c0-413b-9142-ecf5d7cf5322.jpg?1783939173",
    "art": "https://cards.scryfall.io/art_crop/front/e/e/ee9c697e-d2c0-413b-9142-ecf5d7cf5322.jpg?1783939173",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "token": {
          "name": "Goblin",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Haste"
          ]
        }
      }
    },
    "typeLinePt": "Criatura — Goblin Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: cria uma ficha Goblin 1/1 com Ímpeto."
  },
  {
    "id": "rummaging-goblin",
    "scryfallId": "b6f8f65b-022f-4599-a416-e82a6d45ceba",
    "name": "Rummaging Goblin",
    "fullName": "Rummaging Goblin",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{2}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Creature — Goblin Rogue",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}, Discard a card: Draw a card.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/b/6/b6f8f65b-022f-4599-a416-e82a6d45ceba.jpg?1783939170",
    "art": "https://cards.scryfall.io/art_crop/front/b/6/b6f8f65b-022f-4599-a416-e82a6d45ceba.jpg?1783939170",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Goblin Ladino",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (1/1)."
  },
  {
    "id": "ajani-steadfast",
    "scryfallId": "f9302ba8-7ff2-4eaa-a32d-eedd94f0bb79",
    "name": "Ajani Steadfast",
    "fullName": "Ajani Steadfast",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{3}{W}",
    "mana": {
      "W": 1,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Planeswalker",
    "typeLine": "Legendary Planeswalker — Ajani",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": 4,
    "keywords": [],
    "oracleText": "+1: Until end of turn, up to one target creature gets +1/+1 and gains first strike, vigilance, and lifelink. −2: Put a +1/+1 counter on each creature you control and a loyalty counter on each other planeswalker you control. −7: You get an emblem with \"If a source would deal damage to you or a planeswalker you control, prevent all but 1 of that damage.\"",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/f/9/f9302ba8-7ff2-4eaa-a32d-eedd94f0bb79.jpg?1783939205",
    "art": "https://cards.scryfall.io/art_crop/front/f/9/f9302ba8-7ff2-4eaa-a32d-eedd94f0bb79.jpg?1783939205",
    "effect": {
      "kind": "planeswalker",
      "plus": {
        "label": "+1: Fortalece aliados (+1/+1) e ganha 2 PV",
        "delta": 1,
        "action": "buffTeam",
        "power": 1,
        "toughness": 1,
        "heal": 2
      },
      "minus": {
        "label": "-2: Cria Soldado Felino 3/3 com Vínculo com a Vida",
        "delta": -2,
        "action": "token",
        "name": "Guardião de Ajani",
        "power": 3,
        "toughness": 3,
        "keywords": [
          "Lifelink",
          "Vigilance"
        ]
      }
    },
    "typeLinePt": "Planeswalker Lendário — Ajani",
    "keywordsPt": [],
    "oraclePt": "Lealdade inicial: 4. Ative 1 habilidade por turno na sua Fase Principal:\n• +1: Fortalece aliados (+1/+1) e ganha 2 PV\n• -2: Cria Soldado Felino 3/3 com Vínculo com a Vida"
  },
  {
    "id": "chandra-pyromaster",
    "scryfallId": "e92cc35d-4e97-4be2-8c53-cce68c3374ca",
    "name": "Chandra, Pyromaster",
    "fullName": "Chandra, Pyromaster",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{2}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Planeswalker",
    "typeLine": "Legendary Planeswalker — Chandra",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": 4,
    "keywords": [],
    "oracleText": "+1: Chandra deals 1 damage to target player or planeswalker and 1 damage to up to one target creature that player or that planeswalker's controller controls. That creature can't block this turn. 0: Exile the top card of your library. You may play it this turn. −7: Exile the top ten cards of your library. Choose an instant or sorcery card exiled this way and copy it three times. You may cast the copies without paying their mana costs.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/9/e92cc35d-4e97-4be2-8c53-cce68c3374ca.jpg?1783939176",
    "art": "https://cards.scryfall.io/art_crop/front/e/9/e92cc35d-4e97-4be2-8c53-cce68c3374ca.jpg?1783939176",
    "effect": {
      "kind": "planeswalker",
      "plus": {
        "label": "+1: Causa 2 de dano ao oponente",
        "delta": 1,
        "action": "burnPlayer",
        "amount": 2
      },
      "minus": {
        "label": "-3: Causa 4 de dano em criatura inimiga",
        "delta": -3,
        "action": "burnCreature",
        "amount": 4
      }
    },
    "typeLinePt": "Planeswalker Lendário — Chandra",
    "keywordsPt": [],
    "oraclePt": "Lealdade inicial: 4. Ative 1 habilidade por turno na sua Fase Principal:\n• +1: Causa 2 de dano ao oponente\n• -3: Causa 4 de dano em criatura inimiga"
  },
  {
    "id": "jace-the-living-guildpact",
    "scryfallId": "99713bb4-186f-42b6-aa66-e94ec8858e6a",
    "name": "Jace, the Living Guildpact",
    "fullName": "Jace, the Living Guildpact",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{2}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Planeswalker",
    "typeLine": "Legendary Planeswalker — Jace",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": 5,
    "keywords": [],
    "oracleText": "+1: Look at the top two cards of your library. Put one of them into your graveyard. −3: Return another target nonland permanent to its owner's hand. −8: Each player shuffles their hand and graveyard into their library. You draw seven cards.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/9/9/99713bb4-186f-42b6-aa66-e94ec8858e6a.jpg?1783939191",
    "art": "https://cards.scryfall.io/art_crop/front/9/9/99713bb4-186f-42b6-aa66-e94ec8858e6a.jpg?1783939191",
    "effect": {
      "kind": "planeswalker",
      "plus": {
        "label": "+1: Compra 1 carta e ganha 1 de vida",
        "delta": 1,
        "action": "draw",
        "amount": 1
      },
      "minus": {
        "label": "-3: Devolve criatura inimiga à mão",
        "delta": -3,
        "action": "bounce"
      }
    },
    "typeLinePt": "Planeswalker Lendário — Jace",
    "keywordsPt": [],
    "oraclePt": "Lealdade inicial: 5. Ative 1 habilidade por turno na sua Fase Principal:\n• +1: Compra 1 carta e ganha 1 de vida\n• -3: Devolve criatura inimiga à mão"
  },
  {
    "id": "flesh-to-dust",
    "scryfallId": "16b2e842-6c92-47b0-bed4-e0e64485f168",
    "name": "Flesh to Dust",
    "fullName": "Flesh to Dust",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{3}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy target creature. It can't be regenerated.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/6/16b2e842-6c92-47b0-bed4-e0e64485f168.jpg?1783939183",
    "art": "https://cards.scryfall.io/art_crop/front/1/6/16b2e842-6c92-47b0-bed4-e0e64485f168.jpg?1783939183",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura alvo."
  },
  {
    "id": "garruk-s-packleader",
    "scryfallId": "b91725e5-9e36-461b-b523-8490418107f2",
    "name": "Garruk's Packleader",
    "fullName": "Garruk's Packleader",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{4}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 4
    },
    "cmc": 5,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Creature — Beast",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever another creature you control with power 3 or greater enters, you may draw a card.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/b/9/b91725e5-9e36-461b-b523-8490418107f2.jpg?1783939144",
    "art": "https://cards.scryfall.io/art_crop/front/b/9/b91725e5-9e36-461b-b523-8490418107f2.jpg?1783939144",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura — Fera",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta."
  },
  {
    "id": "jace-s-ingenuity",
    "scryfallId": "ad4932ba-e272-4f22-89f5-a6153ca570b5",
    "name": "Jace's Ingenuity",
    "fullName": "Jace's Ingenuity",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{3}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw three cards.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/d/ad4932ba-e272-4f22-89f5-a6153ca570b5.jpg?1783939191",
    "art": "https://cards.scryfall.io/art_crop/front/a/d/ad4932ba-e272-4f22-89f5-a6153ca570b5.jpg?1783939191",
    "effect": {
      "kind": "draw",
      "amount": 3
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 3 cartas."
  },
  {
    "id": "liliana-vess",
    "scryfallId": "6087f146-f468-472a-b248-fc7386ea3e63",
    "name": "Liliana Vess",
    "fullName": "Liliana Vess",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{3}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Planeswalker",
    "typeLine": "Legendary Planeswalker — Liliana",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": 5,
    "keywords": [],
    "oracleText": "+1: Target player discards a card. −2: Search your library for a card, then shuffle and put that card on top. −8: Put all creature cards from all graveyards onto the battlefield under your control.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/6/0/6087f146-f468-472a-b248-fc7386ea3e63.jpg?1783939183",
    "art": "https://cards.scryfall.io/art_crop/front/6/0/6087f146-f468-472a-b248-fc7386ea3e63.jpg?1783939183",
    "effect": {
      "kind": "planeswalker",
      "plus": {
        "label": "+1: Oponente descarta 1 e perde 2 de vida",
        "delta": 1,
        "action": "drainDiscard",
        "amount": 2
      },
      "minus": {
        "label": "-3: Reanima criatura do cemitério",
        "delta": -3,
        "action": "reanimate"
      }
    },
    "typeLinePt": "Planeswalker Lendário — Liliana",
    "keywordsPt": [],
    "oraclePt": "Lealdade inicial: 5. Ative 1 habilidade por turno na sua Fase Principal:\n• +1: Oponente descarta 1 e perde 2 de vida\n• -3: Reanima criatura do cemitério"
  },
  {
    "id": "nissa-worldwaker",
    "scryfallId": "07eb2476-488b-4610-8567-f0456601f7fd",
    "name": "Nissa, Worldwaker",
    "fullName": "Nissa, Worldwaker",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{3}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Planeswalker",
    "typeLine": "Legendary Planeswalker — Nissa",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": 3,
    "keywords": [],
    "oracleText": "+1: Target land you control becomes a 4/4 Elemental creature with trample. It's still a land. +1: Untap up to four target Forests. −7: Search your library for any number of basic land cards, put them onto the battlefield, then shuffle. Those lands become 4/4 Elemental creatures with trample. They're still lands.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/7/07eb2476-488b-4610-8567-f0456601f7fd.jpg?1783939164",
    "art": "https://cards.scryfall.io/art_crop/front/0/7/07eb2476-488b-4610-8567-f0456601f7fd.jpg?1783939164",
    "effect": {
      "kind": "planeswalker",
      "plus": {
        "label": "+1: Cria Elemental 3/3 com Atropelar",
        "delta": 1,
        "action": "token",
        "name": "Elemental de Nissa",
        "power": 3,
        "toughness": 3,
        "keywords": [
          "Trample"
        ]
      },
      "minus": {
        "label": "-3: Adiciona 2 terrenos básicos ao campo",
        "delta": -3,
        "action": "ramp",
        "lands": 2
      }
    },
    "typeLinePt": "Planeswalker Lendário — Nissa",
    "keywordsPt": [],
    "oraclePt": "Lealdade inicial: 3. Ative 1 habilidade por turno na sua Fase Principal:\n• +1: Cria Elemental 3/3 com Atropelar\n• -3: Adiciona 2 terrenos básicos ao campo"
  },
  {
    "id": "nissa-s-expedition",
    "scryfallId": "7b6c5cdd-9075-4bb7-88ae-9dc77a637700",
    "name": "Nissa's Expedition",
    "fullName": "Nissa's Expedition",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{4}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 4
    },
    "cmc": 5,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.) Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/7/b/7b6c5cdd-9075-4bb7-88ae-9dc77a637700.jpg?1783939165",
    "art": "https://cards.scryfall.io/art_crop/front/7/b/7b6c5cdd-9075-4bb7-88ae-9dc77a637700.jpg?1783939165",
    "effect": {
      "kind": "ramp",
      "lands": 2,
      "toBattlefield": 2,
      "toHand": 0
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha até 2 terrenos do seu grimório e coloque direto no campo de batalha. Depois embaralhe."
  },
  {
    "id": "serra-angel",
    "scryfallId": "5fe2d063-a9b1-4693-9841-923210bf09d7",
    "name": "Serra Angel",
    "fullName": "Serra Angel",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{3}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Creature — Angel",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Vigilance"
    ],
    "oracleText": "Flying Vigilance (Attacking doesn't cause this creature to tap.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/5/f/5fe2d063-a9b1-4693-9841-923210bf09d7.jpg?1783939145",
    "art": "https://cards.scryfall.io/art_crop/front/5/f/5fe2d063-a9b1-4693-9841-923210bf09d7.jpg?1783939145",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Anjo",
    "keywordsPt": [
      "Voar",
      "Vigilância"
    ],
    "oraclePt": "Voar, Vigilância."
  },
  {
    "id": "nightmare",
    "scryfallId": "c04970ef-7aa5-42ca-9bed-5c89d55b7e4d",
    "name": "Nightmare",
    "fullName": "Nightmare",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{5}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 5
    },
    "cmc": 6,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Creature — Nightmare Horse",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying (This creature can't be blocked except by creatures with flying or reach.) Nightmare's power and toughness are each equal to the number of Swamps you control.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/0/c04970ef-7aa5-42ca-9bed-5c89d55b7e4d.jpg?1783939145",
    "art": "https://cards.scryfall.io/art_crop/front/c/0/c04970ef-7aa5-42ca-9bed-5c89d55b7e4d.jpg?1783939145",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Pesadelo Cavalo",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nO poder e a resistência de Nightmare são iguais ao número de terrenos que você controla."
  },
  {
    "id": "scuttling-doom-engine",
    "scryfallId": "6352ded6-14f5-47d6-b1cb-518f270e44e7",
    "name": "Scuttling Doom Engine",
    "fullName": "Scuttling Doom Engine",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{6}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 6
    },
    "cmc": 6,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Artifact Creature — Construct",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [],
    "oracleText": "This creature can't be blocked by creatures with power 2 or less. When this creature dies, it deals 6 damage to target opponent or planeswalker.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/3/6352ded6-14f5-47d6-b1cb-518f270e44e7.jpg?1783939155",
    "art": "https://cards.scryfall.io/art_crop/front/6/3/6352ded6-14f5-47d6-b1cb-518f270e44e7.jpg?1783939155",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato — Constructo",
    "keywordsPt": [],
    "oraclePt": "Criatura de combate (6/6)."
  },
  {
    "id": "shivan-dragon",
    "scryfallId": "b0c76430-c5c9-46a4-9a3b-9bbf259e4b38",
    "name": "Shivan Dragon",
    "fullName": "Shivan Dragon",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{4}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Creature — Dragon",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying {R}: This creature gets +1/+0 until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/0/b0c76430-c5c9-46a4-9a3b-9bbf259e4b38.jpg?1783939144",
    "art": "https://cards.scryfall.io/art_crop/front/b/0/b0c76430-c5c9-46a4-9a3b-9bbf259e4b38.jpg?1783939144",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Dragão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar."
  },
  {
    "id": "soul-of-innistrad",
    "scryfallId": "9147b57e-e172-49ac-a556-91efbde0d325",
    "name": "Soul of Innistrad",
    "fullName": "Soul of Innistrad",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{4}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Creature",
    "typeLine": "Creature — Avatar",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Deathtouch"
    ],
    "oracleText": "Deathtouch {3}{B}{B}: Return up to three target creature cards from your graveyard to your hand. {3}{B}{B}, Exile this card from your graveyard: Return up to three target creature cards from your graveyard to your hand.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/9/1/9147b57e-e172-49ac-a556-91efbde0d325.jpg?1783939180",
    "art": "https://cards.scryfall.io/art_crop/front/9/1/9147b57e-e172-49ac-a556-91efbde0d325.jpg?1783939180",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 2,
        "drain": 2
      }
    },
    "typeLinePt": "Criatura — Avatar",
    "keywordsPt": [
      "Toque Mortífero"
    ],
    "oraclePt": "Toque Mortífero.\nAo entrar no campo: drena 2 pontos de vida do oponente (ele perde 2 PV e você ganha +2 PV); compre 2 cartas."
  },
  {
    "id": "soul-of-new-phyrexia",
    "scryfallId": "c4d37dec-98d6-4815-8f3e-7de26817990c",
    "name": "Soul of New Phyrexia",
    "fullName": "Soul of New Phyrexia",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{6}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 6
    },
    "cmc": 6,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Artifact Creature — Phyrexian Avatar",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample {5}: Permanents you control gain indestructible until end of turn. {5}, Exile this card from your graveyard: Permanents you control gain indestructible until end of turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/c/4/c4d37dec-98d6-4815-8f3e-7de26817990c.jpg?1783939155",
    "art": "https://cards.scryfall.io/art_crop/front/c/4/c4d37dec-98d6-4815-8f3e-7de26817990c.jpg?1783939155",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Artefato — Phyrexiano Avatar",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo entrar no campo: todas as suas criaturas recebem +1/+1."
  },
  {
    "id": "soul-of-shandalar",
    "scryfallId": "03543d10-202b-4b07-a34b-64216a745d84",
    "name": "Soul of Shandalar",
    "fullName": "Soul of Shandalar",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{4}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Creature",
    "typeLine": "Creature — Avatar",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "First strike"
    ],
    "oracleText": "First strike {3}{R}{R}: This creature deals 3 damage to target player or planeswalker and 3 damage to up to one target creature that player or that planeswalker's controller controls. {3}{R}{R}, Exile this card from your graveyard: It deals 3 damage to target player or planeswalker and 3 damage to up to one target creature that player or that planeswalker's controller controls.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/3/03543d10-202b-4b07-a34b-64216a745d84.jpg?1783939169",
    "art": "https://cards.scryfall.io/art_crop/front/0/3/03543d10-202b-4b07-a34b-64216a745d84.jpg?1783939169",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 3
      }
    },
    "typeLinePt": "Criatura — Avatar",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa.\nAo entrar no campo: causa 3 de dano ao oponente."
  },
  {
    "id": "soul-of-theros",
    "scryfallId": "63e391d3-cf19-4f73-9d39-22587e0f3c0d",
    "name": "Soul of Theros",
    "fullName": "Soul of Theros",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{4}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 6,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Creature",
    "typeLine": "Creature — Avatar",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance {4}{W}{W}: Creatures you control get +2/+2 and gain first strike and lifelink until end of turn. {4}{W}{W}, Exile this card from your graveyard: Creatures you control get +2/+2 and gain first strike and lifelink until end of turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/6/3/63e391d3-cf19-4f73-9d39-22587e0f3c0d.jpg?1783939197",
    "art": "https://cards.scryfall.io/art_crop/front/6/3/63e391d3-cf19-4f73-9d39-22587e0f3c0d.jpg?1783939197",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffTeam": [
          2,
          2
        ],
        "heal": 3
      }
    },
    "typeLinePt": "Criatura — Avatar",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: você ganha +3 pontos de vida; todas as suas criaturas recebem +2/+2."
  },
  {
    "id": "garruk-apex-predator",
    "scryfallId": "a3957b43-4d7e-41f9-b7a1-6f57d6603ab8",
    "name": "Garruk, Apex Predator",
    "fullName": "Garruk, Apex Predator",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{5}{B}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 5
    },
    "cmc": 7,
    "colors": [
      "B",
      "G"
    ],
    "colorIdentity": [
      "B",
      "G"
    ],
    "type": "Planeswalker",
    "typeLine": "Legendary Planeswalker — Garruk",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": 5,
    "keywords": [],
    "oracleText": "+1: Destroy another target planeswalker. +1: Create a 3/3 black Beast creature token with deathtouch. −3: Destroy target creature. You gain life equal to its toughness. −8: Target opponent gets an emblem with \"Whenever a creature attacks you, it gets +5/+5 and gains trample until end of turn.\"",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/a/3/a3957b43-4d7e-41f9-b7a1-6f57d6603ab8.jpg?1783939159",
    "art": "https://cards.scryfall.io/art_crop/front/a/3/a3957b43-4d7e-41f9-b7a1-6f57d6603ab8.jpg?1783939159",
    "effect": {
      "kind": "planeswalker",
      "plus": {
        "label": "+1: Cria Fera 3/3 com Toque Mortífero",
        "delta": 1,
        "action": "token",
        "name": "Fera de Garruk",
        "power": 3,
        "toughness": 3,
        "keywords": [
          "Deathtouch"
        ]
      },
      "minus": {
        "label": "-3: Destrói criatura alvo e ganha 3 de vida",
        "delta": -3,
        "action": "destroyAndHeal",
        "heal": 3
      }
    },
    "typeLinePt": "Planeswalker Lendário — Garruk",
    "keywordsPt": [],
    "oraclePt": "Lealdade inicial: 5. Ative 1 habilidade por turno na sua Fase Principal:\n• +1: Cria Fera 3/3 com Toque Mortífero\n• -3: Destrói criatura alvo e ganha 3 de vida"
  },
  {
    "id": "in-garruk-s-wake",
    "scryfallId": "f6f2c2f6-d07f-42af-9944-70d3dac8348c",
    "name": "In Garruk's Wake",
    "fullName": "In Garruk's Wake",
    "collab": "Magic 2015",
    "set": "M15",
    "setName": "Magic 2015",
    "manaCost": "{7}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 7
    },
    "cmc": 9,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy all creatures you don't control and all planeswalkers you don't control.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/6/f6f2c2f6-d07f-42af-9944-70d3dac8348c.jpg?1783939183",
    "art": "https://cards.scryfall.io/art_crop/front/f/6/f6f2c2f6-d07f-42af-9944-70d3dac8348c.jpg?1783939183",
    "effect": {
      "kind": "wipe",
      "oneSided": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói TODAS as criaturas que o oponente controla."
  },
  {
    "id": "ornithopter",
    "scryfallId": "0196e010-71e1-4066-bec8-194830961916",
    "name": "Ornithopter",
    "fullName": "Ornithopter",
    "collab": "Multiverse Staples",
    "set": "SLD",
    "setName": "Secret Lair Drop",
    "manaCost": "{0}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 0,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Artifact Creature — Thopter",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 0,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/1/0196e010-71e1-4066-bec8-194830961916.jpg?1796805563",
    "art": "https://cards.scryfall.io/art_crop/front/0/1/0196e010-71e1-4066-bec8-194830961916.jpg?1796805563",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato — Tóptero",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar."
  },
  {
    "id": "lightning-bolt",
    "scryfallId": "35187d28-3d8c-4120-8421-f5b1cb7c76b5",
    "name": "Lightning Bolt",
    "fullName": "Lightning Bolt",
    "collab": "Multiverse Staples",
    "set": "SLC",
    "setName": "Secret Lair Countdown",
    "manaCost": "{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Lightning Bolt deals 3 damage to any target.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/5/35187d28-3d8c-4120-8421-f5b1cb7c76b5.jpg?1796615716",
    "art": "https://cards.scryfall.io/art_crop/front/3/5/35187d28-3d8c-4120-8421-f5b1cb7c76b5.jpg?1796615716",
    "effect": {
      "kind": "damage",
      "amount": 3,
      "target": "any"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Causa 3 de dano a qualquer alvo (criatura inimiga ou jogador oponente)."
  },
  {
    "id": "llanowar-elves",
    "scryfallId": "5368ce20-0970-4630-8c46-439db2231a39",
    "name": "Llanowar Elves",
    "fullName": "Llanowar Elves",
    "collab": "Multiverse Staples",
    "set": "FDC",
    "setName": "Foundations Commander",
    "manaCost": "{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Creature — Elf Druid",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {G}.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/5/3/5368ce20-0970-4630-8c46-439db2231a39.jpg?1789753284",
    "art": "https://cards.scryfall.io/art_crop/front/5/3/5368ce20-0970-4630-8c46-439db2231a39.jpg?1789753284",
    "effect": {
      "kind": "manaDork",
      "color": "G"
    },
    "typeLinePt": "Criatura — Elfo Druida",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {G}."
  },
  {
    "id": "opt",
    "scryfallId": "f1de6f4a-ec3f-4bdb-902f-2e04f36ad7f4",
    "name": "Opt",
    "fullName": "Opt",
    "collab": "Multiverse Staples",
    "set": "SLD",
    "setName": "Secret Lair Drop",
    "manaCost": "{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Scry 1. (Look at the top card of your library. You may put that card on the bottom.) Draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/1/f1de6f4a-ec3f-4bdb-902f-2e04f36ad7f4.jpg?1791470764",
    "art": "https://cards.scryfall.io/art_crop/front/f/1/f1de6f4a-ec3f-4bdb-902f-2e04f36ad7f4.jpg?1791470764",
    "effect": {
      "kind": "draw",
      "amount": 1,
      "heal": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 1 carta. Ganhe +1 ponto de vida."
  },
  {
    "id": "sol-ring",
    "scryfallId": "a582a225-07f9-4770-885b-bfa99290c049",
    "name": "Sol Ring",
    "fullName": "Sol Ring",
    "collab": "Multiverse Staples",
    "set": "SLD",
    "setName": "Secret Lair Drop",
    "manaCost": "{1}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 1,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {C}{C}.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/5/a582a225-07f9-4770-885b-bfa99290c049.jpg?1797557329",
    "art": "https://cards.scryfall.io/art_crop/front/a/5/a582a225-07f9-4770-885b-bfa99290c049.jpg?1797557329",
    "effect": {
      "kind": "manaArtifact",
      "amount": 2,
      "color": "C"
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {C}{C} à sua reserva de mana."
  },
  {
    "id": "arcane-signet",
    "scryfallId": "795df2ee-fbfc-4961-852c-e3ec50cc52da",
    "name": "Arcane Signet",
    "fullName": "Arcane Signet",
    "collab": "Multiverse Staples",
    "set": "TRC",
    "setName": "Star Trek Commander",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add one mana of any color in your commander's color identity.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/7/9/795df2ee-fbfc-4961-852c-e3ec50cc52da.jpg?1797527790",
    "art": "https://cards.scryfall.io/art_crop/front/7/9/795df2ee-fbfc-4961-852c-e3ec50cc52da.jpg?1797527790",
    "effect": {
      "kind": "manaArtifact",
      "amount": 1,
      "color": "ANY"
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor."
  },
  {
    "id": "counterspell",
    "scryfallId": "83390164-f00b-4be1-9cec-5de088c9debc",
    "name": "Counterspell",
    "fullName": "Counterspell",
    "collab": "Multiverse Staples",
    "set": "FDC",
    "setName": "Foundations Commander",
    "manaCost": "{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 2,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Counter target spell.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/3/83390164-f00b-4be1-9cec-5de088c9debc.jpg?1789752902",
    "art": "https://cards.scryfall.io/art_crop/front/8/3/83390164-f00b-4be1-9cec-5de088c9debc.jpg?1789752902",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 0
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio)."
  },
  {
    "id": "ornithopter-of-paradise",
    "scryfallId": "9e5c677e-397d-4a0c-994e-2f35eadb8a33",
    "name": "Ornithopter of Paradise",
    "fullName": "Ornithopter of Paradise",
    "collab": "Multiverse Staples",
    "set": "FDC",
    "setName": "Foundations Commander",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Artifact Creature — Thopter",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 0,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying {T}: Add one mana of any color.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/9/e/9e5c677e-397d-4a0c-994e-2f35eadb8a33.jpg?1789753338",
    "art": "https://cards.scryfall.io/art_crop/front/9/e/9e5c677e-397d-4a0c-994e-2f35eadb8a33.jpg?1789753338",
    "effect": {
      "kind": "manaDork",
      "color": "ANY"
    },
    "typeLinePt": "Criatura Artefato — Tóptero",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\n{T}: Adiciona 1 mana de qualquer cor."
  },
  {
    "id": "smuggler-s-copter",
    "scryfallId": "d0e53c71-6a58-4ea1-a550-f3cbd749eafd",
    "name": "Smuggler's Copter",
    "fullName": "Smuggler's Copter",
    "collab": "Multiverse Staples",
    "set": "FCA",
    "setName": "Final Fantasy: Through the Ages",
    "manaCost": "{2}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 2,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Artifact — Vehicle",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Whenever this Vehicle attacks or blocks, you may draw a card. If you do, discard a card. Crew 1 (Tap any number of creatures you control with total power 1 or more: This Vehicle becomes an artifact creature until end of turn.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/0/d0e53c71-6a58-4ea1-a550-f3cbd749eafd.jpg?1783906375",
    "art": "https://cards.scryfall.io/art_crop/front/d/0/d0e53c71-6a58-4ea1-a550-f3cbd749eafd.jpg?1783906375",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1
    },
    "typeLinePt": "Artefato — Veículo",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo de batalha: compre 1 carta."
  },
  {
    "id": "murder",
    "scryfallId": "1f29d9e4-3100-43cb-9723-7d5c23f89b12",
    "name": "Murder",
    "fullName": "Murder",
    "collab": "Multiverse Staples",
    "set": "J25",
    "setName": "Foundations Jumpstart",
    "manaCost": "{1}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy target creature.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/f/1f29d9e4-3100-43cb-9723-7d5c23f89b12.jpg?1783908723",
    "art": "https://cards.scryfall.io/art_crop/front/1/f/1f29d9e4-3100-43cb-9723-7d5c23f89b12.jpg?1783908723",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura alvo."
  },
  {
    "id": "thopter-spy-network",
    "scryfallId": "8628d622-d682-4264-87d7-ad8434bb4328",
    "name": "Thopter Spy Network",
    "fullName": "Thopter Spy Network",
    "collab": "Multiverse Staples",
    "set": "FDC",
    "setName": "Foundations Commander",
    "manaCost": "{2}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your upkeep, if you control an artifact, create a 1/1 colorless Thopter artifact creature token with flying. Whenever one or more artifact creatures you control deal combat damage to a player, draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/6/8628d622-d682-4264-87d7-ad8434bb4328.jpg?1789752922",
    "art": "https://cards.scryfall.io/art_crop/front/8/6/8628d622-d682-4264-87d7-ad8434bb4328.jpg?1789752922",
    "effect": {
      "kind": "enchantment",
      "etbToken": {
        "name": "Tóptero",
        "power": 1,
        "toughness": 1,
        "keywords": [
          "Flying"
        ]
      },
      "draw": 1
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Ao entrar em campo, compre 1 carta.\nAo entrar em campo, cria uma ficha Tóptero 1/1."
  },
  {
    "id": "wrath-of-god",
    "scryfallId": "5658704b-0155-4058-83e7-73d77dc245fa",
    "name": "Wrath of God",
    "fullName": "Wrath of God",
    "collab": "Multiverse Staples",
    "set": "SLD",
    "setName": "Secret Lair Drop",
    "manaCost": "{2}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "W"
    ],
    "colorIdentity": [
      "W"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy all creatures. They can't be regenerated.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/6/5658704b-0155-4058-83e7-73d77dc245fa.jpg?1797557314",
    "art": "https://cards.scryfall.io/art_crop/front/5/6/5658704b-0155-4058-83e7-73d77dc245fa.jpg?1797557314",
    "effect": {
      "kind": "wipe",
      "oneSided": false
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói TODAS as criaturas no campo de batalha."
  },
  {
    "id": "darksteel-colossus",
    "scryfallId": "8b5341ab-85a6-44b2-b738-1110e699c02b",
    "name": "Darksteel Colossus",
    "fullName": "Darksteel Colossus // Darksteel Colossus",
    "collab": "Multiverse Staples",
    "set": "SLD",
    "setName": "Secret Lair Drop",
    "manaCost": "{11}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 11
    },
    "cmc": 11,
    "colors": [],
    "colorIdentity": [],
    "type": "Creature",
    "typeLine": "Artifact Creature — Golem",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 11,
    "toughness": 11,
    "loyalty": null,
    "keywords": [
      "Indestructible",
      "Trample"
    ],
    "oracleText": "Trample (This creature can deal excess combat damage to the player or planeswalker it's attacking.) Indestructible (Damage and effects that say \"destroy\" don't destroy this creature.) If Darksteel Colossus would be put into a graveyard from anywhere, reveal Darksteel Colossus and shuffle it into its owner's library instead.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/8/b/8b5341ab-85a6-44b2-b738-1110e699c02b.jpg?1783918782",
    "art": "https://cards.scryfall.io/art_crop/front/8/b/8b5341ab-85a6-44b2-b738-1110e699c02b.jpg?1783918782",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Artefato — Golem",
    "keywordsPt": [
      "Indestrutível",
      "Atropelar"
    ],
    "oraclePt": "Indestrutível, Atropelar."
  },
  {
    "id": "peter-parker-s-camera",
    "scryfallId": "47875dff-c046-4cb0-b1e3-f926cbe25b59",
    "name": "Peter Parker's Camera",
    "fullName": "Peter Parker's Camera",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 1,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "This artifact enters with three film counters on it. {2}, {T}, Remove a film counter from this artifact: Copy target activated or triggered ability you control. You may choose new targets for the copy.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/7/47875dff-c046-4cb0-b1e3-f926cbe25b59.jpg?1783905303",
    "art": "https://cards.scryfall.io/art_crop/front/4/7/47875dff-c046-4cb0-b1e3-f926cbe25b59.jpg?1783905303",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha: compre 1 carta."
  },
  {
    "id": "shock",
    "scryfallId": "760b41a1-c087-4b11-b8a0-fb01d8a4c0c6",
    "name": "Shock",
    "fullName": "Shock",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Shock deals 2 damage to any target.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/7/6/760b41a1-c087-4b11-b8a0-fb01d8a4c0c6.jpg?1783905334",
    "art": "https://cards.scryfall.io/art_crop/front/7/6/760b41a1-c087-4b11-b8a0-fb01d8a4c0c6.jpg?1783905334",
    "effect": {
      "kind": "damage",
      "amount": 2,
      "target": "any"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Causa 2 de dano a qualquer alvo (criatura inimiga ou jogador oponente)."
  },
  {
    "id": "shadow-of-the-goblin",
    "scryfallId": "854b6898-c480-435b-8952-a077c7977cec",
    "name": "Shadow of the Goblin",
    "fullName": "Shadow of the Goblin",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Unreliable Visions — At the beginning of your first main phase, discard a card. If you do, draw a card. Undying Vengeance — Whenever you play a land or cast a spell from anywhere other than your hand, this enchantment deals 1 damage to each opponent.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/5/854b6898-c480-435b-8952-a077c7977cec.jpg?1783905334",
    "art": "https://cards.scryfall.io/art_crop/front/8/5/854b6898-c480-435b-8952-a077c7977cec.jpg?1783905334",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 0,
      "etbDamageOpp": 2
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+0 enquanto este encantamento estiver em campo.\nAo entrar em campo, causa 2 de dano ao oponente."
  },
  {
    "id": "spider-manifestation",
    "scryfallId": "99223677-b8a5-48f1-8009-e8475eada7db",
    "name": "Spider Manifestation",
    "fullName": "Spider Manifestation",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{R/G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G",
      "R"
    ],
    "colorIdentity": [
      "G",
      "R"
    ],
    "type": "Creature",
    "typeLine": "Creature — Spider Avatar",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Reach"
    ],
    "oracleText": "Reach {T}: Add {R} or {G}. Whenever you cast a spell with mana value 4 or greater, untap this creature.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/9/9/99223677-b8a5-48f1-8009-e8475eada7db.jpg?1783905310",
    "art": "https://cards.scryfall.io/art_crop/front/9/9/99223677-b8a5-48f1-8009-e8475eada7db.jpg?1783905310",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Aranha Avatar",
    "keywordsPt": [
      "Alcance"
    ],
    "oraclePt": "Alcance."
  },
  {
    "id": "spider-sense",
    "scryfallId": "4499a25b-f4a5-4f2c-9ebd-bc68c7840b39",
    "name": "Spider-Sense",
    "fullName": "Spider-Sense",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Web-slinging {U} (You may cast this spell for {U} if you also return a tapped creature you control to its owner's hand.) Counter target instant spell, sorcery spell, or triggered ability.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348",
    "art": "https://cards.scryfall.io/art_crop/front/4/4/4499a25b-f4a5-4f2c-9ebd-bc68c7840b39.jpg?1783905348",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio). Compre +1 carta."
  },
  {
    "id": "strength-of-will",
    "scryfallId": "68f985c7-7765-46c3-ad31-edae3abb9fbf",
    "name": "Strength of Will",
    "fullName": "Strength of Will",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Until end of turn, target creature you control gains indestructible and \"Whenever this creature is dealt damage, put that many +1/+1 counters on it.\"",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/8/68f985c7-7765-46c3-ad31-edae3abb9fbf.jpg?1783905321",
    "art": "https://cards.scryfall.io/art_crop/front/6/8/68f985c7-7765-46c3-ad31-edae3abb9fbf.jpg?1783905321",
    "effect": {
      "kind": "pump",
      "power": 3,
      "toughness": 3,
      "grantKeywords": [
        "Indestructible"
      ]
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +3/+3 e ganha Indestrutível até o final do turno."
  },
  {
    "id": "the-soul-stone",
    "scryfallId": "1982f910-a9bd-4e94-a187-84381b22aacc",
    "name": "The Soul Stone",
    "fullName": "The Soul Stone",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Artifact",
    "typeLine": "Legendary Artifact — Infinity Stone",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [
      "Indestructible"
    ],
    "oracleText": "Indestructible {T}: Add {B}. {6}{B}, {T}, Exile a creature you control: Harness The Soul Stone. (Once harnessed, its ∞ ability is active.) ∞ — At the beginning of your upkeep, return target creature card from your graveyard to the battlefield.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/1/9/1982f910-a9bd-4e94-a187-84381b22aacc.jpg?1783905342",
    "art": "https://cards.scryfall.io/art_crop/front/1/9/1982f910-a9bd-4e94-a187-84381b22aacc.jpg?1783905342",
    "effect": {
      "kind": "manaArtifact",
      "amount": 1,
      "color": "ANY"
    },
    "typeLinePt": "Artefato Lendário — Joia do Infinito",
    "keywordsPt": [
      "Indestrutível"
    ],
    "oraclePt": "Indestrutível.\n{T}: Adiciona 1 mana de qualquer cor."
  },
  {
    "id": "amazing-acrobatics",
    "scryfallId": "9a2f6d84-3d83-4f48-9906-11f681171930",
    "name": "Amazing Acrobatics",
    "fullName": "Amazing Acrobatics",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose one or both — • Counter target spell. • Tap one or two target creatures.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/9/a/9a2f6d84-3d83-4f48-9906-11f681171930.jpg?1783905357",
    "art": "https://cards.scryfall.io/art_crop/front/9/a/9a2f6d84-3d83-4f48-9906-11f681171930.jpg?1783905357",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno."
  },
  {
    "id": "hide-on-the-ceiling",
    "scryfallId": "7977e448-01fa-4fa5-a275-0d6a1357b35c",
    "name": "Hide on the Ceiling",
    "fullName": "Hide on the Ceiling",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{X}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Exile X target artifacts and/or creatures. Return the exiled cards to the battlefield under their owners' control at the beginning of the next end step.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/9/7977e448-01fa-4fa5-a275-0d6a1357b35c.jpg?1783905354",
    "art": "https://cards.scryfall.io/art_crop/front/7/9/7977e448-01fa-4fa5-a275-0d6a1357b35c.jpg?1783905354",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno."
  },
  {
    "id": "interdimensional-web-watch",
    "scryfallId": "87a8e112-e72f-413f-88a3-e7ce72c2ec53",
    "name": "Interdimensional Web Watch",
    "fullName": "Interdimensional Web Watch",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{4}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 4,
    "colors": [],
    "colorIdentity": [],
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this artifact enters, exile the top two cards of your library. Until the end of your next turn, you may play those cards. {T}: Add two mana in any combination of colors. Spend this mana only to cast spells from exile.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/7/87a8e112-e72f-413f-88a3-e7ce72c2ec53.jpg?1783905305",
    "art": "https://cards.scryfall.io/art_crop/front/8/7/87a8e112-e72f-413f-88a3-e7ce72c2ec53.jpg?1783905305",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha: compre 1 carta."
  },
  {
    "id": "maximum-carnage",
    "scryfallId": "7d72d867-6ed2-4900-a8ae-9d86f581ce32",
    "name": "Maximum Carnage",
    "fullName": "Maximum Carnage",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{4}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 5,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.) I — Until your next turn, each creature attacks each combat if able and attacks a player other than you if able. II — Add {R}{R}{R}. III — This Saga deals 5 damage to each opponent.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/d/7d72d867-6ed2-4900-a8ae-9d86f581ce32.jpg?1783905335",
    "art": "https://cards.scryfall.io/art_crop/front/7/d/7d72d867-6ed2-4900-a8ae-9d86f581ce32.jpg?1783905335",
    "effect": {
      "kind": "enchantment",
      "teamPower": 2,
      "teamToughness": 0,
      "etbDamageOpp": 3
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +2/+0 enquanto este encantamento estiver em campo.\nAo entrar em campo, causa 3 de dano ao oponente."
  },
  {
    "id": "brainstorm",
    "scryfallId": "b5ef365f-9472-4476-8538-fcfa6e55871d",
    "name": "Brainstorm",
    "fullName": "Brainstorm",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw three cards, then put two cards from your hand on top of your library in any order.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/b/5/b5ef365f-9472-4476-8538-fcfa6e55871d.jpg?1783920794",
    "art": "https://cards.scryfall.io/art_crop/front/b/5/b5ef365f-9472-4476-8538-fcfa6e55871d.jpg?1783920794",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "dark-ritual",
    "scryfallId": "a5dc69ff-b3d4-420e-858c-4880d852c415",
    "name": "Dark Ritual",
    "fullName": "Dark Ritual",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 0
    },
    "cmc": 1,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Add {B}{B}{B}.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/a/5/a5dc69ff-b3d4-420e-858c-4880d852c415.jpg?1783920790",
    "art": "https://cards.scryfall.io/art_crop/front/a/5/a5dc69ff-b3d4-420e-858c-4880d852c415.jpg?1783920790",
    "effect": {
      "kind": "manaBurst",
      "amount": 3,
      "color": "B"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Adiciona {B}{B}{B} à sua reserva de mana neste turno."
  },
  {
    "id": "explore",
    "scryfallId": "b6838782-079a-47d0-bdab-cdcc975feab4",
    "name": "Explore",
    "fullName": "Explore",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{1}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "You may play an additional land this turn. Draw a card.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/b/6/b6838782-079a-47d0-bdab-cdcc975feab4.jpg?1783920776",
    "art": "https://cards.scryfall.io/art_crop/front/b/6/b6838782-079a-47d0-bdab-cdcc975feab4.jpg?1783920776",
    "effect": {
      "kind": "extraLandDraw",
      "extraLands": 1,
      "draw": 1
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Você pode baixar +1 terreno adicional da sua mão neste turno. Compre 1 carta."
  },
  {
    "id": "go-for-the-throat",
    "scryfallId": "e915e66d-4531-41f0-bc4f-ad9cd8851a05",
    "name": "Go for the Throat",
    "fullName": "Go for the Throat",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{1}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 1
    },
    "cmc": 2,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy target nonartifact creature.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/e/9/e915e66d-4531-41f0-bc4f-ad9cd8851a05.jpg?1783920785",
    "art": "https://cards.scryfall.io/art_crop/front/e/9/e915e66d-4531-41f0-bc4f-ad9cd8851a05.jpg?1783920785",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura alvo."
  },
  {
    "id": "harrow",
    "scryfallId": "699b2ef2-84e1-4c5a-8b8a-e669de05aedb",
    "name": "Harrow",
    "fullName": "Harrow",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{2}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As an additional cost to cast this spell, sacrifice a land. Search your library for up to two basic land cards, put them onto the battlefield, then shuffle.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/6/9/699b2ef2-84e1-4c5a-8b8a-e669de05aedb.jpg?1783920774",
    "art": "https://cards.scryfall.io/art_crop/front/6/9/699b2ef2-84e1-4c5a-8b8a-e669de05aedb.jpg?1783920774",
    "effect": {
      "kind": "ramp",
      "lands": 2,
      "toBattlefield": 2,
      "toHand": 0
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Escolha até 2 terrenos do seu grimório e coloque direto no campo de batalha. Depois embaralhe."
  },
  {
    "id": "inspiring-call",
    "scryfallId": "a0c450e4-3ae4-4d69-a40e-cf29c383e5c3",
    "name": "Inspiring Call",
    "fullName": "Inspiring Call",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{2}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 2
    },
    "cmc": 3,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw a card for each creature you control with a +1/+1 counter on it. Those creatures gain indestructible until end of turn. (Damage and effects that say \"destroy\" don't destroy them.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/0/a0c450e4-3ae4-4d69-a40e-cf29c383e5c3.jpg?1783920772",
    "art": "https://cards.scryfall.io/art_crop/front/a/0/a0c450e4-3ae4-4d69-a40e-cf29c383e5c3.jpg?1783920772",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2,
      "draw": 1,
      "grantKeywords": [
        "Indestructible"
      ]
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 e ganha Indestrutível até o final do turno. Compre 1 carta."
  },
  {
    "id": "aetherize",
    "scryfallId": "45a3b89a-d20c-43d0-a34c-644a58040421",
    "name": "Aetherize",
    "fullName": "Aetherize",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{3}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Return all attacking creatures to their owner's hand.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/5/45a3b89a-d20c-43d0-a34c-644a58040421.jpg?1783920796",
    "art": "https://cards.scryfall.io/art_crop/front/4/5/45a3b89a-d20c-43d0-a34c-644a58040421.jpg?1783920796",
    "effect": {
      "kind": "bounceAllOpp"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Devolve TODAS as criaturas do oponente para a mão dele."
  },
  {
    "id": "living-death",
    "scryfallId": "9e03a4fe-6ee5-423b-bc05-452e8d14507b",
    "name": "Living Death",
    "fullName": "Living Death",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{3}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 5,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Each player exiles all creature cards from their graveyard, then sacrifices all creatures they control, then puts all cards they exiled this way onto the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/e/9e03a4fe-6ee5-423b-bc05-452e8d14507b.jpg?1783920785",
    "art": "https://cards.scryfall.io/art_crop/front/9/e/9e03a4fe-6ee5-423b-bc05-452e8d14507b.jpg?1783920785",
    "effect": {
      "kind": "wipe",
      "reanimateSelf": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas em campo e reanima a criatura mais forte do seu cemitério."
  },
  {
    "id": "blasphemous-act",
    "scryfallId": "23ed787e-8034-45c7-b4cf-1a05d300beea",
    "name": "Blasphemous Act",
    "fullName": "Blasphemous Act",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{8}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 1,
      "G": 0,
      "C": 0,
      "generic": 8
    },
    "cmc": 9,
    "colors": [
      "R"
    ],
    "colorIdentity": [
      "R"
    ],
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "This spell costs {1} less to cast for each creature on the battlefield. Blasphemous Act deals 13 damage to each creature.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/3/23ed787e-8034-45c7-b4cf-1a05d300beea.jpg?1783920784",
    "art": "https://cards.scryfall.io/art_crop/front/2/3/23ed787e-8034-45c7-b4cf-1a05d300beea.jpg?1783920784",
    "effect": {
      "kind": "wipe",
      "damageAll": 13
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói TODAS as criaturas no campo de batalha."
  }
];

  const CARDS_BY_ID = {};
  const CARDS_BY_NAME = {};
  CARDS.forEach(function (c) {
    CARDS_BY_ID[c.id] = c;
    CARDS_BY_NAME[c.name.toLowerCase()] = c;
  });

  MtgGame.MANA_COLORS = MANA_COLORS;
  MtgGame.COLLABS = COLLABS;
  MtgGame.KEYWORDS_PT = KEYWORDS_PT;
  MtgGame.CARDS = CARDS;
  MtgGame.CARDS_BY_ID = CARDS_BY_ID;
  MtgGame.CARDS_BY_NAME = CARDS_BY_NAME;
  MtgGame.CUSTOM_ART = {};
})(window);
