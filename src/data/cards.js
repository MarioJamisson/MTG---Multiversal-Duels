(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  MtgGame.MANA_COLORS = {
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

  MtgGame.COLLABS = [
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

  MtgGame.KEYWORDS_PT = {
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

  MtgGame.CARDS = [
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
      ],
      "activated": [
        {
          "label": "{T}, Sacrificar: Busca 1 terreno(s)",
          "cost": 0,
          "tap": true,
          "sacSelf": true,
          "oncePerTurn": false,
          "ramp": 1
        }
      ]
    },
    "typeLinePt": "Terreno",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor à sua reserva.\n• {T}, Sacrificar: Busca 1 terreno(s)."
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
      "kind": "creature",
      "onCastSpell": {
        "onlyHistoric": true,
        "oncePerTurn": true,
        "draw": 1,
        "unblockableSelf": true
      },
      "onCombatDamage": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [],
    "oraclePt": "Ao causar dano de combate a um jogador: coloca marcador +1/+1 nesta criatura.\nSempre que você conjurar uma mágica histórica: compre 1 carta; torna-se imbloqueável neste turno."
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
      "kind": "creature",
      "onCombatDamage": {
        "millSelf": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nDesmond Miles recebe +1/+0 para cada outra criatura aliada em campo e no seu cemitério.\nAo causar dano de combate ao oponente: tritura 2 cartas e compra 1 carta."
  },
  {
    "id": "evie-frye",
    "scryfallId": "62f1ff84-d363-4aa2-b884-e9640cf62537",
    "name": "Evie Frye",
    "fullName": "Evie Frye",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Partner with Jacob Frye (When this creature enters, target player may put Jacob into their hand from their library, then shuffle.) {1}, {T}: Draw a card, then discard a card. When you discard a creature card this way, target creature you control can't be blocked this turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/2/62f1ff84-d363-4aa2-b884-e9640cf62537.jpg?1783910982",
    "art": "https://cards.scryfall.io/art_crop/front/6/2/62f1ff84-d363-4aa2-b884-e9640cf62537.jpg?1783910982",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1
      },
      "activated": [
        {
          "label": "{1}, {T}: Compra 1 carta(s)",
          "cost": 1,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta.\n• {1}, {T}: Compra 1 carta(s)."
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
      "onCombatDamage": {
        "drain": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nAo causar dano de combate a um jogador: drena 2 PV do oponente; compre 1 carta."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{T}: Ganhar +2 PV e comprar 1 carta",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "heal": 2,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Ave Batedor",
    "keywordsPt": [
      "Voar",
      "Vigilância"
    ],
    "oraclePt": "Voar, Vigilância.\n• {T}: Ganhar +2 PV e comprar 1 carta."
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
        "token": {
          "name": "Assassino",
          "power": 2,
          "toughness": 2,
          "keywords": [
            "Haste",
            "Menace"
          ],
          "count": 1,
          "color": "#dc2626"
        },
        "damageOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa.\nAo atacar: causa 1 de dano ao oponente; cria 1 ficha Assassino 2/2 com Ímpeto, Ameaçar."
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
      "etb": {
        "tutor": "spear",
        "tutorToBattlefield": true
      },
      "onTeamCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino Guerreiro",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nAo entrar no campo: busca A Lança de Leônidas (Equipamento) no grimório e coloca no campo.\nSempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta."
  },
  {
    "id": "leonardo-da-vinci",
    "scryfallId": "283d04a5-3639-42de-b940-ffa7e609e527",
    "name": "Leonardo da Vinci",
    "fullName": "Leonardo da Vinci",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{3}{U}{U}: Until end of turn, Thopters you control have base power and toughness X/X, where X is the number of cards in your hand. {2}{U}, {T}: Draw a card, then discard a card. If the discarded card was an artifact card, exile it from your graveyard. If you do, create a token that's a copy of it, except it's a 0/2 Thopter artifact creature with flying in addition to its other types.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/2/8/283d04a5-3639-42de-b940-ffa7e609e527.jpg?1783910982",
    "art": "https://cards.scryfall.io/art_crop/front/2/8/283d04a5-3639-42de-b940-ffa7e609e527.jpg?1783910982",
    "effect": {
      "kind": "creature",
      "activated": [
        {
          "label": "{3}, {T}: Comprar 1, descartar 1 e criar Tóptero 1/1 Voar",
          "cost": 3,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "loot": [
            1,
            1
          ],
          "token": {
            "name": "Tóptero",
            "power": 1,
            "toughness": 1,
            "keywords": [
              "Flying"
            ],
            "count": 1,
            "color": "#38bdf8"
          }
        },
        {
          "label": "{5}: Aliados recebem +2/+2 até o fim do turno",
          "cost": 5,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "tempBuffTeam": [
            2,
            2
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Artífice",
    "keywordsPt": [],
    "oraclePt": "• {3}, {T}: Comprar 1, descartar 1 e criar Tóptero 1/1 Voar.\n• {5}: Aliados recebem +2/+2 até o fim do turno."
  },
  {
    "id": "alexios-deimos-of-kosmos",
    "scryfallId": "e81b94b2-4052-4686-a788-9baf0fa0f81a",
    "name": "Alexios, Deimos of Kosmos",
    "fullName": "Alexios, Deimos of Kosmos",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "typeLine": "Legendary Creature — Human Berserker",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample Alexios attacks each combat if able, can't be sacrificed, and can't attack its owner. At the beginning of each player's upkeep, that player gains control of Alexios, untaps it, and puts a +1/+1 counter on it. It gains haste until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/8/e81b94b2-4052-4686-a788-9baf0fa0f81a.jpg?1783910980",
    "art": "https://cards.scryfall.io/art_crop/front/e/8/e81b94b2-4052-4686-a788-9baf0fa0f81a.jpg?1783910980",
    "effect": {
      "kind": "creature",
      "onUpkeep": {
        "buffSelf": [
          1,
          1
        ],
        "grantKeywordsSelf": [
          "Haste"
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Furioso",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nNo início do seu turno: coloca marcador +1/+1 nesta criatura; concede Ímpeto até o final do turno."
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
      "kind": "creature",
      "etb": {
        "exileOpp": true
      },
      "staticBuff": {
        "excludeSelf": true,
        "subtype": "knight",
        "teamPower": 2,
        "teamToughness": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cavaleiro",
    "keywordsPt": [],
    "oraclePt": "Outras criaturas do tipo knight recebem +2/+2.\nAo entrar no campo: exila a permanente inimiga alvo."
  },
  {
    "id": "layla-hassan",
    "scryfallId": "2278d97e-791a-4843-a385-65bac79bde7a",
    "name": "Layla Hassan",
    "fullName": "Layla Hassan",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Creature",
    "typeLine": "Legendary Creature — Human Assassin",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "First strike"
    ],
    "oracleText": "First strike When Layla Hassan enters and whenever one or more Assassins you control deal combat damage to a player, return target historic card from your graveyard to your hand.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/2/2278d97e-791a-4843-a385-65bac79bde7a.jpg?1783910987",
    "art": "https://cards.scryfall.io/art_crop/front/2/2/2278d97e-791a-4843-a385-65bac79bde7a.jpg?1783910987",
    "effect": {
      "kind": "creature",
      "etb": {
        "returnFromGrave": "historic"
      },
      "onTeamCombatDamage": {
        "returnFromGrave": "historic"
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa.\nAo entrar no campo: retorna um card histórico (Artefato, Lendário ou Saga) do seu cemitério para a sua mão.\nSempre que uma criatura sua causar dano de combate ao oponente: retorna um card histórico (Artefato, Lendário ou Saga) do seu cemitério para a sua mão."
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
      "kind": "creature",
      "staticBuff": {
        "excludeSelf": true,
        "teamPower": 1,
        "teamToughness": 0,
        "teamKeywords": [
          "Menace"
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [],
    "oraclePt": "Outras criaturas que você controla recebem +1/+0 e têm Ameaçar."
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
      "kind": "creature",
      "onEndStep": {
        "edwardTreasures": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino Pirata",
    "keywordsPt": [],
    "oraclePt": "No início da sua etapa final: cria 1 ficha de Tesouro para cada criatura virada que você controla."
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
      "onTeamCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Assassino",
    "keywordsPt": [
      "Toque Mortífero"
    ],
    "oraclePt": "Toque Mortífero.\nSempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta."
  },
  {
    "id": "surtr-fiery-j-tun",
    "scryfallId": "be38985c-f7a9-4885-9035-09390b4b754a",
    "name": "Surtr, Fiery Jötun",
    "fullName": "Surtr, Fiery Jötun",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "typeLine": "Legendary Creature — Giant God Warrior",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample (This creature can deal excess combat damage to the player it's attacking.) Whenever you cast a historic spell, Surtr deals 3 damage to any target. (Artifacts, legendaries, and Sagas are historic.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/e/be38985c-f7a9-4885-9035-09390b4b754a.jpg?1783910891",
    "art": "https://cards.scryfall.io/art_crop/front/b/e/be38985c-f7a9-4885-9035-09390b4b754a.jpg?1783910891",
    "effect": {
      "kind": "creature",
      "onCastSpell": {
        "damageOpp": 3,
        "onlyArtifact": true
      }
    },
    "typeLinePt": "Criatura Lendária — Giant Deus Guerreiro",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nSempre que você conjurar uma mágica de artefato: causa 3 de dano ao oponente."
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
      "kind": "creature",
      "staticBuff": {
        "excludeSelf": true,
        "legendaryOnly": true,
        "teamPower": 0,
        "teamToughness": 0,
        "teamKeywords": [
          "Ward"
        ]
      },
      "activated": [
        {
          "label": "{2}, {T}: Criatura aliada fica imbloqueável neste turno",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "unblockableSelf": true
        }
      ]
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô Cão",
    "keywordsPt": [],
    "oraclePt": "Criaturas lendárias que você controla têm Salvaguarda.\n• {2}, {T}: Criatura aliada fica imbloqueável neste turno."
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
      "kind": "creature",
      "etb": {
        "token": {
          "tokenKind": "food",
          "count": 1
        }
      },
      "onAttack": {
        "token": {
          "tokenKind": "food",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Humano",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: cria 1 ficha de Comida.\nAo atacar: cria 1 ficha de Comida."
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
      "kind": "creature",
      "onCastSpell": {
        "buffAlly": [
          1,
          1
        ]
      },
      "onEndStep": {
        "untapTeam": true
      }
    },
    "typeLinePt": "Criatura Lendária — Senhor do Tempo Doutor",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica: coloca marcador +1/+1 na criatura alvo.\nNo início da sua etapa final: desvira todas as suas criaturas."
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
      "kind": "creature",
      "onAttack": {
        "buffAlly": [
          1,
          1
        ],
        "anotherOnly": true
      },
      "onCounterPlaced": {
        "oncePerCreatureTurn": true,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: coloca marcador +1/+1 na criatura alvo.\nSempre que marcadores +1/+1 forem colocados em uma criatura sua (1×/turno): compre 1 carta."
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
      "kind": "creature",
      "onAttack": {
        "tempBuffSelf": [
          1,
          0
        ]
      },
      "onCastSpell": {
        "token": {
          "name": "Alienígena Guerreiro",
          "power": 2,
          "toughness": 2,
          "count": 1,
          "tapped": false,
          "keywords": [],
          "color": "#ef4444"
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Alien Guerreiro",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo atacar: recebe +1/+0 até o final do turno.\nSempre que você conjurar uma mágica: cria 1 ficha Alienígena Guerreiro 2/2."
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
      "kind": "creature",
      "onUpkeep": {
        "draw": 1
      },
      "onEndStep": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Senhor do Tempo Doutor",
    "keywordsPt": [],
    "oraclePt": "No início do seu turno: compre 1 carta.\nNo início da sua etapa final: compre 1 carta."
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
      "kind": "creature",
      "onAttack": {
        "token": {
          "name": "The Master",
          "power": 4,
          "toughness": 3,
          "keywords": [
            "Haste"
          ],
          "count": 1,
          "color": "#ef4444"
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Senhor do Tempo Ladino",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: cria 1 ficha The Master 4/3 com Ímpeto."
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
      "kind": "creature",
      "onOtherCreatureEtb": {
        "buffSelf": [
          2,
          2
        ],
        "fightOpp": true
      }
    },
    "typeLinePt": "Criatura Lendária — Urso",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura aliada entrar em campo: coloca marcador +2/+2 nesta criatura; luta contra uma criatura inimiga."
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
      "kind": "creature",
      "onAttack": {
        "unblockableSelf": true,
        "heal": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: você ganha +2 PV; torna-se imbloqueável neste turno."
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
      "kind": "manaDork",
      "color": "W",
      "amount": 2,
      "staticBuff": {
        "commanderOnly": true,
        "teamPower": 0,
        "teamToughness": 0,
        "teamKeywords": [
          "Ward"
        ]
      },
      "activated": [
        {
          "label": "{T}: Equipar Equipamento aliado grátis",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "autoEquipSelf": true
        }
      ]
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {W}.\nSeus Comandantes têm Salvaguarda.\n• {T}: Equipar Equipamento aliado grátis."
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
        "millSelf": 5,
        "returnFromGrave": "auraOrEquipment"
      },
      "onTeamAttack": {
        "token": {
          "tokenKind": "junk",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Cão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: retorna uma Aura ou Equipamento do seu cemitério para a sua mão; tritura 5 cartas.\nSempre que você atacar: cria 1 ficha de Sucata."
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
      "kind": "creature",
      "onAttack": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Mercenário",
    "keywordsPt": [
      "Iniciativa",
      "Ímpeto"
    ],
    "oraclePt": "Iniciativa, Ímpeto.\nAo atacar: cria 1 ficha de Tesouro."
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
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Robô",
          "power": 3,
          "toughness": 3,
          "count": 1,
          "tapped": false,
          "keywords": [],
          "color": "#cbd5e1"
        }
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Humano",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: cria 1 ficha Robô 3/3."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{T}: Ativar efeito",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "millBoth": 1
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Zumbi Mutante Ladino",
    "keywordsPt": [],
    "oraclePt": "• {T}: Ativar efeito."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{T}: Comprar 2 cartas",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "draw": 2
        }
      ],
      "onDies": {
        "token": {
          "name": "Soldado",
          "power": 1,
          "toughness": 1,
          "count": 2,
          "tapped": true,
          "color": "#f8e7b9"
        }
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [],
    "oraclePt": "Quando esta permanente morrer: cria 2 fichas Soldado 1/1.\n• {T}: Comprar 2 cartas."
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
      "onTeamAttack": {
        "token": {
          "name": "Soldado",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Haste"
          ],
          "count": 2,
          "color": "#ef4444"
        },
        "damageOpp": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Sempre que você atacar: causa 2 de dano ao oponente; compre 1 carta; cria 2 fichas Soldado 1/1 com Ímpeto."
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
      "kind": "creature",
      "onEndStep": {
        "requireAttacked": true,
        "token": {
          "tokenKind": "junk",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa.\nNa etapa final (se você atacou neste turno): cria 1 ficha de Sucata."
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
    "oraclePt": "Voar.\nAo entrar no campo: causa 1 de dano ao oponente; coloca marcador +1/+1 nesta criatura.\nAo atacar: coloca marcador +1/+1 nesta criatura."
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
      },
      "activated": [
        {
          "label": "{2}, {T}: Compra 1 carta(s)",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura Artefato Lendária — Robô",
    "keywordsPt": [
      "Vigilância",
      "Ímpeto",
      "Atropelar"
    ],
    "oraclePt": "Vigilância, Ímpeto, Atropelar.\nAo atacar: causa 3 de dano ao oponente.\n• {2}, {T}: Compra 1 carta(s)."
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
        "ramp": 1
      },
      "onCombatStart": {
        "untapTeam": true,
        "buffAlly": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: busca 1 terreno básico para o campo de batalha.\nNo início do combate no seu turno: coloca marcador +1/+1 na criatura alvo; desvira todas as suas criaturas."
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
      "kind": "creature",
      "etb": {
        "proliferate": 2
      },
      "onAttack": {
        "proliferate": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Mutante Guerreiro",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo entrar no campo: prolifera 2 vezes.\nAo atacar: prolifera 2 vezes."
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
      "kind": "creature",
      "onCombatDamage": {
        "lifeLoss": 1,
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cavaleiro",
    "keywordsPt": [
      "Vínculo com a Vida",
      "Toque Mortífero"
    ],
    "oraclePt": "Vínculo com a Vida, Toque Mortífero.\nAo causar dano de combate a um jogador: você perde 1 PV; coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "entersWithCounters": 1,
      "activated": [
        {
          "label": "{1}, Sacrificar: Aliado recebe +1/+1 e Indestrutível",
          "cost": 1,
          "tap": false,
          "sacSelf": true,
          "oncePerTurn": false,
          "buffAlly": [
            1,
            1
          ],
          "grantKeywordsSelf": [
            "Indestructible"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Entra no campo de batalha com 1 marcador(es) +1/+1.\n• {1}, Sacrificar: Aliado recebe +1/+1 e Indestrutível."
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
      "kind": "manaDork",
      "color": "ANY",
      "amount": 1,
      "onUpkeep": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Xamã",
    "keywordsPt": [
      "Alcance"
    ],
    "oraclePt": "Alcance.\n{T}: Adiciona 1 mana de qualquer cor.\nNo início do seu turno: compre 1 carta."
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
      "kind": "creature",
      "yourTurnKeywords": [
        "Flying"
      ],
      "costReduction": {
        "equipment": true,
        "amount": 1
      },
      "activated": [
        {
          "label": "{2}, {T}: Recuperar Equipamento do cemitério para a mão",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "returnFromGrave": "equipment"
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Guerreiro Piloto",
    "keywordsPt": [],
    "oraclePt": "Mágicas de Equipamento e Veículo custam {1} a menos para conjurar.\n• {2}, {T}: Recuperar Equipamento do cemitério para a mão."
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
        "tutor": "equipment"
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado Mercenário",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: busca um card de Equipamento no grimório para a sua mão."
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
      },
      "onOppExtraDraw": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Anão Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta.\nSempre que o oponente comprar cartas extras: cria 1 ficha de Tesouro."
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
      "onLandfall": {
        "doublePowerTemp": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Monge",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAterrissagem (ao baixar terreno): dobra o poder desta criatura até o final do turno."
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
      "onLifeGain": {
        "buffSelf": [
          1,
          1
        ]
      },
      "onDies": {
        "buffTeam": [
          2,
          2
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Clérigo",
    "keywordsPt": [
      "Vínculo com a Vida"
    ],
    "oraclePt": "Vínculo com a Vida.\nSempre que você ganhar vida: coloca marcador +1/+1 nesta criatura.\nQuando esta permanente morrer: coloca marcador +2/+2 em todas as suas criaturas."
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
      },
      "onOtherDies": {
        "drain": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Avatar Soldado",
    "keywordsPt": [
      "Voar",
      "Ameaçar",
      "Vínculo com a Vida"
    ],
    "oraclePt": "Voar, Ameaçar, Vínculo com a Vida.\nAo entrar no campo: drena 2 PV do oponente.\nAo atacar: drena 2 PV do oponente; coloca -1/-1 na maior criatura inimiga.\nSempre que outra criatura morrer: drena 1 PV do oponente."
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
      },
      "onCombatStart": {
        "millSelf": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Mago Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: reanima uma criatura do cemitério (ou compra 1 carta).\nNo início do combate no seu turno: tritura 2 cartas."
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
      },
      "onTeamCombatDamage": {
        "draw": 1,
        "proliferate": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; coloca marcador +1/+1 em todas as suas criaturas.\nSempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta; prolifera."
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
      "kind": "creature",
      "onCastSpell": {
        "draw": 1
      },
      "activated": [
        {
          "label": "{7}, {T}: Exila criatura inimiga",
          "cost": 7,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "exileOpp": true
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Ancião Mago",
    "keywordsPt": [
      "Indestrutível"
    ],
    "oraclePt": "Indestrutível.\nSempre que você conjurar uma mágica: compre 1 carta.\n• {7}, {T}: Exila criatura inimiga."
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
      "onCastSpell": {
        "onlyNoncreature": true,
        "damageOpp": 1,
        "buffSelf": [
          1,
          1
        ]
      },
      "activated": [
        {
          "label": "{0}: Gerar +2 mana elemental (1× por turno)",
          "cost": 0,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "bonusMana": 2
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Mago",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica não de criatura: causa 1 de dano ao oponente; coloca marcador +1/+1 nesta criatura.\n• {0}: Gerar +2 mana elemental (1× por turno)."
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
      "kind": "creature",
      "onCastSpell": {
        "damageOpp": 2,
        "onlyNoncreature": true
      }
    },
    "typeLinePt": "Criatura Lendária — Mago",
    "keywordsPt": [
      "Toque Mortífero",
      "Voar"
    ],
    "oraclePt": "Toque Mortífero, Voar.\nSempre que você conjurar uma mágica não de criatura: causa 2 de dano ao oponente."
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
      "kind": "creature",
      "onOppLoseLife": {
        "oncePerTurn": true,
        "recastSpellFromGrave": true
      }
    },
    "typeLinePt": "Criatura Lendária — Ancião Mago",
    "keywordsPt": [],
    "oraclePt": "Sempre que o oponente perder vida (1× por turno): reconjura gratuitamente uma mágica instantânea ou feitiço do seu cemitério (exilando-a)."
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
      "kind": "creature",
      "onCombatStart": {
        "gogoMime": true
      }
    },
    "typeLinePt": "Criatura Lendária — Mago",
    "keywordsPt": [],
    "oraclePt": "No início do combate no seu turno: copia a força de outro aliado e concede +2/+0 e Ímpeto a ambos."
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
    "oraclePt": "Vínculo com a Vida.\nAo entrar no campo: compre 1 carta; coloca marcador +1/+1 nesta criatura."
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
        "drain": 2,
        "grantKeywordsSelf": [
          "Double strike"
        ]
      },
      "onCombatDamage": {
        "reanimate": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cavaleiro Mercenário",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: drena 2 PV do oponente; concede Golpe Duplo até o final do turno.\nAo causar dano de combate a um jogador: reanima uma criatura do seu cemitério."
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
      },
      "onUpkeep": {
        "draw": 1
      },
      "onCastSpell": {
        "heal": 2,
        "damageOpp": 2,
        "onlyNoncreature": true
      },
      "onEndStep": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Felino Bruxo",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: drena 2 PV do oponente; compre 1 carta.\nSempre que você conjurar uma mágica não de criatura: causa 2 de dano ao oponente; você ganha +2 PV.\nNo início do seu turno: compre 1 carta.\nNo início da sua etapa final: compre 1 carta."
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
      "etb": {
        "autoEquipSelf": true
      },
      "onAttack": {
        "tempBuffSelf": [
          2,
          0
        ],
        "draw": 1
      },
      "onCombatDamage": {
        "token": {
          "tokenKind": "treasure",
          "count": 2
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado Mercenário",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nAo entrar no campo: anexa automaticamente um Equipamento que você controla.\nAo atacar: compre 1 carta; recebe +2/+0 até o final do turno.\nAo causar dano de combate a um jogador: cria 2 fichas de Tesouro."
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
      "kind": "creature",
      "onAttack": {
        "bonusMana": 2,
        "manaColor": "C"
      }
    },
    "typeLinePt": "Criatura Lendária — Deus",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo atacar: adiciona +2 mana."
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
      },
      "onUpkeep": {
        "exileOpp": true
      }
    },
    "typeLinePt": "Criatura Lendária — Felino Druida",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: drena 2 PV do oponente; compre 1 carta.\nNo início do seu turno: exila a permanente inimiga alvo."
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
      "kind": "creature",
      "onDies": {
        "ringTempts": true
      }
    },
    "typeLinePt": "Criatura Lendária — Pequenino Horror",
    "keywordsPt": [],
    "oraclePt": "Quando esta permanente morrer: o Anel tenta você."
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
      "kind": "creature",
      "onOtherCreatureEtb": {
        "token": {
          "tokenKind": "food",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Pequenino Camponês",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura aliada entrar em campo: cria 1 ficha de Comida."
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
      "kind": "creature",
      "etb": {
        "returnFromGrave": "permanent",
        "ringTempts": true
      }
    },
    "typeLinePt": "Criatura Lendária — Pequenino Camponês",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo: o Anel tenta você; retorna uma permanente do seu cemitério para a sua mão."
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
      "activated": [
        {
          "label": "Sacrificar Boromir: Aliados ganham Indestrutível e O Anel tenta você",
          "cost": 0,
          "tap": false,
          "sacSelf": true,
          "oncePerTurn": false,
          "grantKeywordsTeam": [
            "Indestructible"
          ],
          "ringTempts": true
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\n• Sacrificar Boromir: Aliados ganham Indestrutível e O Anel tenta você."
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
      },
      "onCastSpell": {
        "token": {
          "name": "Humano Soldado",
          "power": 1,
          "toughness": 1,
          "count": 1,
          "tapped": false,
          "keywords": [],
          "color": "#f8e7b9"
        },
        "damageOpp": 3,
        "tempBuffSelf": [
          4,
          4
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Noble",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: causa 2 de dano ao oponente; você ganha +2 PV; cria 1 ficha Soldado de Gondor 2/2 com Vigilância.\nSempre que você conjurar uma mágica: causa 3 de dano ao oponente; recebe +4/+4 até o final do turno; cria 1 ficha Humano Soldado 1/1."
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
      "onRingTempts": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Mago",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nSempre que o Anel tentar você: compre 1 carta."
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
        "draw": 1
      },
      "onCastSpell": {
        "onlyInstantSorcery": true,
        "damageOpp": 3,
        "tapOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Mago",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta.\nSempre que você conjurar uma mágica instantânea ou feitiço: causa 3 de dano ao oponente; vira até 1 criatura inimiga."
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
    "oraclePt": "Lampejo.\nAo entrar no campo: compre 1 carta; coloca marcador +1/+1 em todas as suas criaturas."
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
      "onOppCastSpell": {
        "amass": 1,
        "amassName": "Exército Orc"
      },
      "onTeamCombatDamage": {
        "ringTempts": true,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Horror",
    "keywordsPt": [
      "Salvaguarda",
      "Ameaçar"
    ],
    "oraclePt": "Salvaguarda, Ameaçar.\nSempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta; o Anel tenta você.\nSempre que o oponente conjurar uma mágica: arregimenta Exército Orc 1."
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
      },
      "onDies": {
        "destroyOpp": true
      }
    },
    "typeLinePt": "Criatura Lendária — Avatar Demônio",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nAo entrar no campo: causa 3 de dano ao oponente.\nQuando esta permanente morrer: destrói a criatura inimiga alvo."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{2}, {T}: Imitar habilidade aliada (+1/+1 e comprar 1 carta)",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "buffSelf": [
            1,
            1
          ],
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura Artefato Lendária — Toy",
    "keywordsPt": [],
    "oraclePt": "• {2}, {T}: Imitar habilidade aliada (+1/+1 e comprar 1 carta)."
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
      "kind": "creature",
      "onCastSpell": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Tóptero",
    "keywordsPt": [
      "Voar",
      "Lampejo"
    ],
    "oraclePt": "Voar, Lampejo.\nSempre que você conjurar uma mágica: coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "onCastSpell": {
        "onlyArtifact": true,
        "token": {
          "name": "Tóptero",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Flying"
          ],
          "count": 1,
          "color": "#38bdf8"
        }
      },
      "activated": [
        {
          "label": "{2}, {T}: Comprar 1 carta",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Artífice",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica de artefato: cria 1 ficha Tóptero 1/1 com Voar.\n• {2}, {T}: Comprar 1 carta."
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
      "onOtherCreatureEtb": {
        "heal": 1,
        "buffEnteringSpider": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cidadão",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura aliada entrar em campo: você ganha +1 PV; se for uma Aranha, coloca um marcador +1/+1 nela."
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
      "kind": "creature",
      "onDrawCard": {
        "buffSelf": [
          1,
          1
        ],
        "maxPerTurn": 2
      },
      "activated": [
        {
          "label": "{T}: Conjurar Artefato da mão sem pagar mana (custo ≤ marcadores)",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "cheatArtifactByCounters": true
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Vilão",
    "keywordsPt": [],
    "oraclePt": "Nas suas 2 primeiras compras a cada turno: coloca marcador +1/+1 nesta criatura.\n• {T}: Conjurar Artefato da mão sem pagar mana (custo ≤ marcadores)."
  },
  {
    "id": "hobgoblin-mantled-marauder",
    "scryfallId": "50716fe3-7a19-431e-8758-984fc48d714e",
    "name": "Hobgoblin, Mantled Marauder",
    "fullName": "Hobgoblin, Mantled Marauder",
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
    "typeLine": "Legendary Creature — Goblin Human Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Haste"
    ],
    "oracleText": "Flying, haste Whenever you discard a card, Hobgoblin gets +2/+0 until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/5/0/50716fe3-7a19-431e-8758-984fc48d714e.jpg?1783905338",
    "art": "https://cards.scryfall.io/art_crop/front/5/0/50716fe3-7a19-431e-8758-984fc48d714e.jpg?1783905338",
    "effect": {
      "kind": "creature",
      "onDiscard": {
        "tempBuffSelf": [
          2,
          0
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Goblin Humano Vilão",
    "keywordsPt": [
      "Voar",
      "Ímpeto"
    ],
    "oraclePt": "Voar, Ímpeto.\nSempre que você descartar uma carta: recebe +2/+0 até o final do turno."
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
      "etb": {
        "buffUpToTwoAllies": [
          1,
          1
        ]
      },
      "activated": [
        {
          "label": "{6}: Transformar em Ultimate Spider-Man (+2/+2 e Voar)",
          "cost": 6,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "buffSelf": [
            2,
            2
          ],
          "grantKeywordsSelf": [
            "Flying"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Cidadão Herói",
    "keywordsPt": [
      "Iniciativa",
      "Ímpeto"
    ],
    "oraclePt": "Iniciativa, Ímpeto.\nAo entrar no campo: coloca marcador +1/+1 em até duas criaturas aliadas.\n• {6}: Transformar em Ultimate Spider-Man (+2/+2 e Voar)."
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
      },
      "onCombatDamage": {
        "draw": 1,
        "connive": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Vilão",
    "keywordsPt": [
      "Voar",
      "Ameaçar"
    ],
    "oraclePt": "Voar, Ameaçar.\nAo entrar no campo: causa 2 de dano ao oponente; cria 1 ficha Bomba-Abóbora 1/1 com Ímpeto.\nAo causar dano de combate a um jogador: compre 1 carta; faz Conluio (compra 1, descarta 1; se não for terreno, recebe marcador +1/+1)."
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
          "name": "Aranha",
          "power": 2,
          "toughness": 1,
          "keywords": [
            "Reach"
          ],
          "count": 1,
          "color": "#22c55e"
        }
      },
      "activated": [
        {
          "label": "{4}: Transformar em Amazing Spider-Man (+2/+2 e Vigilância)",
          "cost": 4,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "buffSelf": [
            2,
            2
          ],
          "grantKeywordsSelf": [
            "Vigilance"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Cientista Herói",
    "keywordsPt": [
      "Alcance",
      "Vigilância"
    ],
    "oraclePt": "Alcance, Vigilância.\nAo entrar no campo: cria 1 ficha Aranha 2/1 com Alcance.\n• {4}: Transformar em Amazing Spider-Man (+2/+2 e Vigilância)."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{1}: Ganha Voar até o fim do turno",
          "cost": 1,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "grantKeywordsSelf": [
            "Flying"
          ]
        },
        {
          "label": "{1}, Sacrificar: Aliados ganham Resistência à Magia e Indestrutível",
          "cost": 1,
          "tap": false,
          "sacSelf": true,
          "oncePerTurn": false,
          "grantKeywordsTeam": [
            "Hexproof",
            "Indestructible"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\n• {1}: Ganha Voar até o fim do turno.\n• {1}, Sacrificar: Aliados ganham Resistência à Magia e Indestrutível."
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
        "token": {
          "tokenKind": "food",
          "count": 1
        }
      },
      "staticBuff": {
        "excludeSelf": true,
        "teamPower": 1,
        "teamToughness": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Javali Herói",
    "keywordsPt": [],
    "oraclePt": "Outras criaturas que você controla recebem +1/+1.\nAo entrar no campo: cria 1 ficha de Comida."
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
      "kind": "creature",
      "onEndStep": {
        "damageOppEqualPower": true
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Vigilância",
      "Golpe Duplo"
    ],
    "oraclePt": "Vigilância, Golpe Duplo.\nNo início da sua etapa final: causa dano igual ao seu poder ao oponente."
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
    "oraclePt": "Arruaça (Riot) — Spider-Punk e outras Aranhas que você controla entram com um marcador +1/+1 e Ímpeto. O dano de combate não pode ser prevenido."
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
      "kind": "creature",
      "oppPermanentsEnterTapped": "all"
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nDisparo de Veneno — Artefatos e criaturas que seus oponentes controlam entram no campo de batalha virados."
  },
  {
    "id": "spiders-man-heroic-horde",
    "scryfallId": "1183262e-1f02-46b3-8cfa-fe30e0016c11",
    "name": "Spiders-Man, Heroic Horde",
    "fullName": "Spiders-Man, Heroic Horde",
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
    "typeLine": "Legendary Creature — Spider Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Web-slinging {4}{G}{G} (You may cast this spell for {4}{G}{G} if you also return a tapped creature you control to its owner's hand.) When Spiders-Man enters, if they were cast using web-slinging, you gain 3 life and create two 2/1 green Spider creature tokens with reach.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/1/1/1183262e-1f02-46b3-8cfa-fe30e0016c11.jpg?1783905323",
    "art": "https://cards.scryfall.io/art_crop/front/1/1/1183262e-1f02-46b3-8cfa-fe30e0016c11.jpg?1783905323",
    "effect": {
      "kind": "creature",
      "etb": {
        "heal": 3,
        "token": {
          "name": "Aranha",
          "power": 2,
          "toughness": 1,
          "count": 2,
          "keywords": [
            "Reach"
          ],
          "color": "#22c55e"
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +3 PV; cria 2 fichas Aranha 2/1 com Alcance."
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
      "kind": "creature",
      "onOtherDies": {
        "allyOnly": true,
        "nontokenOnly": true,
        "draw": 1,
        "lifeLoss": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Soldado Herói",
    "keywordsPt": [
      "Ameaçar",
      "Lampejo"
    ],
    "oraclePt": "Ameaçar, Lampejo.\nSempre que outra criatura morrer: você perde 1 PV; compre 1 carta."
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
      "kind": "creature",
      "onTeamAttack": {
        "buffAlly": [
          1,
          1
        ]
      },
      "onTeamCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Sempre que você atacar: coloca marcador +1/+1 na criatura alvo.\nSempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta."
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
      "etb": {
        "returnFromGrave": "creature",
        "returnToBattlefield": true,
        "returnMaxCmc": 2
      },
      "activated": [
        {
          "label": "{6}: Transformar em Venom (+2/+2, Ameaçar e comprar 1)",
          "cost": 6,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "buffSelf": [
            2,
            2
          ],
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Herói Vilão",
    "keywordsPt": [
      "Ímpeto",
      "Atropelar",
      "Ameaçar"
    ],
    "oraclePt": "Ímpeto, Atropelar, Ameaçar.\nAo entrar no campo: retorna uma criatura do seu cemitério ao campo de batalha.\n• {6}: Transformar em Venom (+2/+2, Ameaçar e comprar 1)."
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
      },
      "onCastSpell": {
        "bonusMana": 1,
        "onlyInstantSorcery": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Vilão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: causa 2 de dano ao oponente.\nSempre que você conjurar uma mágica instantânea ou feitiço: adiciona +1 mana."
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
      },
      "activated": [
        {
          "label": "{T}: +1/+1 marcador",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "buffSelf": [
            1,
            1
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Artefato Lendária — Aranha Herói",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: coloca marcador +1/+1 em todas as suas criaturas.\n• {T}: +1/+1 marcador."
  },
  {
    "id": "j-jonah-jameson",
    "scryfallId": "9ee905d6-b647-4eb1-a8d9-89add9bafc31",
    "name": "J. Jonah Jameson",
    "fullName": "J. Jonah Jameson",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "typeLine": "Legendary Creature — Human Citizen",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When J. Jonah Jameson enters, suspect up to one target creature. (A suspected creature has menace and can't block.) Whenever a creature you control with menace attacks, create a Treasure token.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/e/9ee905d6-b647-4eb1-a8d9-89add9bafc31.jpg?1783905336",
    "art": "https://cards.scryfall.io/art_crop/front/9/e/9ee905d6-b647-4eb1-a8d9-89add9bafc31.jpg?1783905336",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Cidadão",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: cria 1 ficha de Tesouro."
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
      "kind": "creature",
      "onLifeGain": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Performer",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nSempre que você ganhar vida: coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "onOtherCreatureEtb": {
        "connive": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Ladino Vilão",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nSempre que outra criatura aliada entrar em campo: faz Conluio (compra 1, descarta 1; se não for terreno, recebe marcador +1/+1)."
  },
  {
    "id": "sandman-shifting-scoundrel",
    "scryfallId": "609ac18c-ec58-4fa7-bbee-3912a69d0ec6",
    "name": "Sandman, Shifting Scoundrel",
    "fullName": "Sandman, Shifting Scoundrel",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{1}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 1
    },
    "cmc": 3,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Sand Elemental Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Sandman's power and toughness are each equal to the number of lands you control. Sandman can't be blocked by creatures with power 2 or less. {3}{G}{G}: Return this card and target land card from your graveyard to the battlefield tapped.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/0/609ac18c-ec58-4fa7-bbee-3912a69d0ec6.jpg?1783905324",
    "art": "https://cards.scryfall.io/art_crop/front/6/0/609ac18c-ec58-4fa7-bbee-3912a69d0ec6.jpg?1783905324",
    "effect": {
      "kind": "creature",
      "activated": [
        {
          "label": "{5}: Buscar 1 terreno básico direto para o campo",
          "cost": 5,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "ramp": 1
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Sand Elemental Vilão",
    "keywordsPt": [],
    "oraclePt": "O poder e a resistência de Sandman são iguais ao número de terrenos que você controla.\nSandman não pode ser bloqueado por criaturas com poder igual ou inferior a 2.\n{5}: Busque 1 terreno básico para o campo de batalha."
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
      "kind": "creature",
      "onAttack": {
        "tapOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: vira até 1 criatura inimiga."
  },
  {
    "id": "silver-sable-mercenary-leader",
    "scryfallId": "cf0d4116-acee-4d9a-985c-396d10e03838",
    "name": "Silver Sable, Mercenary Leader",
    "fullName": "Silver Sable, Mercenary Leader",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "typeLine": "Legendary Creature — Human Mercenary Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Silver Sable enters, put a +1/+1 counter on another target creature. Whenever Silver Sable attacks, target modified creature you control gains lifelink until end of turn. (Equipment, Auras you control, and counters are modifications.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/c/f/cf0d4116-acee-4d9a-985c-396d10e03838.jpg?1783905363",
    "art": "https://cards.scryfall.io/art_crop/front/c/f/cf0d4116-acee-4d9a-985c-396d10e03838.jpg?1783905363",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffAlly": [
          1,
          1
        ],
        "anotherOnly": true
      },
      "onAttack": {
        "grantKeywordsSelf": [
          "Lifelink"
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Mercenário Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: coloca marcador +1/+1 na criatura alvo.\nAo atacar: concede Vínculo com a Vida até o final do turno."
  },
  {
    "id": "spider-gwen-free-spirit",
    "scryfallId": "3bc04fa7-6265-4549-91f6-eebdcd67398a",
    "name": "Spider-Gwen, Free Spirit",
    "fullName": "Spider-Gwen, Free Spirit",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Reach"
    ],
    "oracleText": "Reach Whenever Spider-Gwen becomes tapped, you may discard a card. If you do, draw a card.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/3/b/3bc04fa7-6265-4549-91f6-eebdcd67398a.jpg?1783905333",
    "art": "https://cards.scryfall.io/art_crop/front/3/b/3bc04fa7-6265-4549-91f6-eebdcd67398a.jpg?1783905333",
    "effect": {
      "kind": "creature",
      "activated": [
        {
          "label": "{T}, Descartar 1: Comprar 1 carta",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "discardCost": 1,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Alcance"
    ],
    "oraclePt": "Alcance.\n• {T}, Descartar 1: Comprar 1 carta."
  },
  {
    "id": "spider-man-web-slinger",
    "scryfallId": "897418bc-df8c-4c97-b6bf-7c9133a8a577",
    "name": "Spider-Man, Web-Slinger",
    "fullName": "Spider-Man, Web-Slinger",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Web-slinging {W} (You may cast this spell for {W} if you also return a tapped creature you control to its owner's hand.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/8/9/897418bc-df8c-4c97-b6bf-7c9133a8a577.jpg?1783905360",
    "art": "https://cards.scryfall.io/art_crop/front/8/9/897418bc-df8c-4c97-b6bf-7c9133a8a577.jpg?1783905360",
    "effect": {
      "kind": "creature",
      "etb": {
        "tapOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: vira até 1 criatura inimiga."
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
      "kind": "creature",
      "etb": {
        "returnFromGrave": "villain"
      },
      "costReduction": {
        "villain": true,
        "amount": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Vilão",
    "keywordsPt": [],
    "oraclePt": "Mágicas de Vilão custam {1} a menos para conjurar.\nAo entrar no campo: retorna um Vilão do seu cemitério para a sua mão."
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
      "etb": {
        "returnFromGrave": "creature",
        "returnToBattlefield": true,
        "returnMaxCmc": 3
      },
      "onAttack": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Vilão",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo entrar no campo: retorna uma criatura do seu cemitério ao campo de batalha.\nAo atacar: causa 2 de dano ao oponente."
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
      "kind": "creature",
      "etb": {
        "buffSelf": [
          1,
          1
        ],
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Metamorfo Vilão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; coloca marcador +1/+1 nesta criatura."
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
      "onDiscard": {
        "nonlandBonus": {
          "buffSelf": [
            1,
            1
          ]
        },
        "landBonus": {
          "token": {
            "tokenKind": "treasure",
            "count": 1
          }
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Goblin Humano Vilão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nSempre que você descartar uma carta: recebe marcador +1/+1 (não-terreno) ou cria 1 Tesouro (terreno)."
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
    "id": "lizard-connors-s-curse",
    "scryfallId": "6add5d2a-950e-4bee-9850-e68f5f6d6142",
    "name": "Lizard, Connors's Curse",
    "fullName": "Lizard, Connors's Curse",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{2}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Legendary Creature — Lizard Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample Lizard Formula — When Lizard, Connors's Curse enters, up to one other target creature loses all abilities and becomes a green Lizard creature with base power and toughness 4/4.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/a/6add5d2a-950e-4bee-9850-e68f5f6d6142.jpg?1783905326",
    "art": "https://cards.scryfall.io/art_crop/front/6/a/6add5d2a-950e-4bee-9850-e68f5f6d6142.jpg?1783905326",
    "effect": {
      "kind": "creature",
      "etb": {
        "buffAlly": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Lagarto Vilão",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo entrar no campo: coloca marcador +1/+1 na criatura alvo."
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
      "kind": "creature",
      "onDrawCard": {
        "buffAlly": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Ilusão Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Sempre que você comprar uma carta, coloque um marcador +1/+1 na criatura alvo que você controla."
  },
  {
    "id": "morlun-devourer-of-spiders",
    "scryfallId": "1beb2eb9-90b5-43ba-8b04-cfce7dcb744b",
    "name": "Morlun, Devourer of Spiders",
    "fullName": "Morlun, Devourer of Spiders",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{X}{B}{B}",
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
    "typeLine": "Legendary Creature — Vampire Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Lifelink"
    ],
    "oracleText": "Lifelink Morlun enters with X +1/+1 counters on him. When Morlun enters, he deals X damage to target opponent.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/b/1beb2eb9-90b5-43ba-8b04-cfce7dcb744b.jpg?1783905345",
    "art": "https://cards.scryfall.io/art_crop/front/1/b/1beb2eb9-90b5-43ba-8b04-cfce7dcb744b.jpg?1783905345",
    "effect": {
      "kind": "creature",
      "entersWithCounters": 2,
      "etb": {
        "damageOpp": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Vampire Vilão",
    "keywordsPt": [
      "Vínculo com a Vida"
    ],
    "oraclePt": "Vínculo com a Vida.\nEntra no campo de batalha com 2 marcador(es) +1/+1.\nAo entrar no campo: causa 2 de dano ao oponente."
  },
  {
    "id": "mysterio-master-of-illusion",
    "scryfallId": "facbd96f-c088-4377-b740-5e0fe99102bb",
    "name": "Mysterio, Master of Illusion",
    "fullName": "Mysterio, Master of Illusion",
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
    "typeLine": "Legendary Creature — Human Villain",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When Mysterio enters, create a 3/3 blue Illusion Villain creature token for each nontoken Villain you control. Exile those tokens when Mysterio leaves the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/a/facbd96f-c088-4377-b740-5e0fe99102bb.jpg?1783905353",
    "art": "https://cards.scryfall.io/art_crop/front/f/a/facbd96f-c088-4377-b740-5e0fe99102bb.jpg?1783905353",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Ilusão Vilão",
          "power": 3,
          "toughness": 3,
          "count": 2,
          "color": "#38bdf8"
        }
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Vilão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: cria 2 fichas Ilusão Vilão 3/3."
  },
  {
    "id": "spider-uk",
    "scryfallId": "6beb4548-1fab-4b9e-bf24-f7b9aadecc87",
    "name": "Spider-UK",
    "fullName": "Spider-UK",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "type": "Creature",
    "typeLine": "Legendary Creature — Spider Human Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Web-slinging {2}{W} (You may cast this spell for {2}{W} if you also return a tapped creature you control to its owner's hand.) At the beginning of your end step, if two or more creatures entered the battlefield under your control this turn, you draw a card and gain 2 life.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/6/b/6beb4548-1fab-4b9e-bf24-f7b9aadecc87.jpg?1783905359",
    "art": "https://cards.scryfall.io/art_crop/front/6/b/6beb4548-1fab-4b9e-bf24-f7b9aadecc87.jpg?1783905359",
    "effect": {
      "kind": "creature",
      "onEndStep": {
        "draw": 1,
        "heal": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "No início da sua etapa final: você ganha +2 PV; compre 1 carta."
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
      "kind": "creature",
      "etb": {
        "buffSelf": [
          1,
          1
        ],
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; coloca marcador +1/+1 nesta criatura."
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
      },
      "activated": [
        {
          "label": "{3}: Exila criatura inimiga",
          "cost": 3,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "exileOpp": true
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Simbionte Vilão",
    "keywordsPt": [
      "Vigilância",
      "Ameaçar"
    ],
    "oraclePt": "Vigilância, Ameaçar.\nAo entrar no campo: drena 2 PV do oponente.\nAo atacar: coloca marcador +1/+1 nesta criatura.\n• {3}: Exila criatura inimiga."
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
        "heal": 4,
        "reanimate": true
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +4 PV; reanima uma criatura do seu cemitério."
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
      "kind": "creature",
      "etb": {
        "draw": 2
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Ladino Vilão",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 2 cartas."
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
      "onCombatStart": {
        "grantKeywordsTeam": [
          "Flying",
          "First strike",
          "Trample",
          "Lifelink",
          "Haste"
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
    "oraclePt": "Voar, Vínculo com a Vida, Iniciativa, Ímpeto, Atropelar.\nNo início do combate no seu turno: suas criaturas ganham Voar, Iniciativa, Atropelar, Vínculo com a Vida, Ímpeto até o final do turno."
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
    "oraclePt": "Vínculo com a Vida, Toque Mortífero.\nAo entrar no campo: drena 2 PV do oponente.\nAo atacar: coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "etb": {
        "buffSelf": [
          1,
          1
        ],
        "buffAlly": [
          1,
          1
        ]
      },
      "onCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Aranha Herói",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: coloca marcador +1/+1 nesta criatura; coloca marcador +1/+1 na criatura alvo.\nAo causar dano de combate a um jogador: compre 1 carta."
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
      "kind": "creature",
      "etb": {
        "bounceOpp": true
      },
      "onTeamCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: devolve uma criatura inimiga para a mão do dono.\nSempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta."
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
      "kind": "creature",
      "onCastSpell": {
        "buffSelf": [
          1,
          1
        ],
        "buffAlly": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica: coloca marcador +1/+1 nesta criatura; coloca marcador +1/+1 na criatura alvo."
  },
  {
    "id": "spider-man-noir",
    "scryfallId": "bc64366c-2691-48cd-bb4b-a4b088c6f16b",
    "name": "Spider-Man Noir",
    "fullName": "Spider-Man Noir",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{4}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 5,
    "colors": [
      "B"
    ],
    "colorIdentity": [
      "B"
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
    "oracleText": "Menace Whenever a creature you control attacks alone, put a +1/+1 counter on it. Then surveil X, where X is the number of counters on it. (Look at the top X cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/b/c/bc64366c-2691-48cd-bb4b-a4b088c6f16b.jpg?1783905339",
    "art": "https://cards.scryfall.io/art_crop/front/b/c/bc64366c-2691-48cd-bb4b-a4b088c6f16b.jpg?1783905339",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nAo atacar: coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "etb": {
        "ramp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: busca 1 terreno básico para o campo de batalha."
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
      "onLifeGain": {
        "buffAlly": [
          1,
          1
        ]
      },
      "activated": [
        {
          "label": "{2}: Ganha Indestrutível até o fim do turno",
          "cost": 2,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "grantKeywordsSelf": [
            "Indestructible"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nSempre que você ganhar vida: coloca marcador +1/+1 na criatura alvo.\n• {2}: Ganha Indestrutível até o fim do turno."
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
      "kind": "creature",
      "etb": {
        "buffTeam": [
          1,
          1
        ]
      },
      "onAttack": {
        "buffTeam": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Lendária — Aranha Humano Herói",
    "keywordsPt": [
      "Vigilância",
      "Atropelar"
    ],
    "oraclePt": "Vigilância, Atropelar.\nAo entrar no campo: coloca marcador +1/+1 em todas as suas criaturas.\nAo atacar: coloca marcador +1/+1 em todas as suas criaturas."
  },
  {
    "id": "spider-rex-daring-dino",
    "scryfallId": "5b6e0bea-f126-4adb-8808-901950a77c7b",
    "name": "Spider-Rex, Daring Dino",
    "fullName": "Spider-Rex, Daring Dino",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "typeLine": "Legendary Creature — Spider Dinosaur Hero",
    "isLegendary": true,
    "canBeCommander": true,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Reach",
      "Trample",
      "Ward"
    ],
    "oracleText": "Reach, trample Ward {2} (Whenever this creature becomes the target of a spell or ability an opponent controls, counter it unless that player pays {2}.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/5/b/5b6e0bea-f126-4adb-8808-901950a77c7b.jpg?1783905322",
    "art": "https://cards.scryfall.io/art_crop/front/5/b/5b6e0bea-f126-4adb-8808-901950a77c7b.jpg?1783905322",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura Lendária — Aranha Dinosaur Herói",
    "keywordsPt": [
      "Alcance",
      "Atropelar",
      "Salvaguarda"
    ],
    "oraclePt": "Alcance, Atropelar, Salvaguarda."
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
      "onOtherDies": {
        "buffSelf": [
          1,
          1
        ],
        "draw": 1,
        "oncePerTurn": true
      }
    },
    "typeLinePt": "Criatura Lendária — Simbionte Vilão",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nSempre que outra criatura morrer: compre 1 carta; coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "onAttack": {
        "damageOpp": 2
      },
      "activated": [
        {
          "label": "{2}: Compra 1 carta(s) · Ganha +2 PV",
          "cost": 2,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "draw": 1,
          "heal": 2
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: causa 2 de dano ao oponente.\n• {2}: Compra 1 carta(s) · Ganha +2 PV."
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
      "kind": "creature",
      "ghyrsonBonus": true
    },
    "typeLinePt": "Criatura Lendária — Tirânide Humano",
    "keywordsPt": [
      "Salvaguarda"
    ],
    "oraclePt": "Salvaguarda {2}.\nTrês Autostubs — Sempre que outra fonte que você controla causar exatamente 1 ponto de dano a uma criatura ou jogador, Ghyrson Starn causa +2 pontos de dano adicionais àquele alvo."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{T}, Sacrificar outra criatura: Gerar mana {B} igual ao custo dela",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "sacCreatureCost": true,
          "manaEqualSacCmc": true
        }
      ]
    },
    "typeLinePt": "Criatura Artefato Lendária — Necron",
    "keywordsPt": [],
    "oraclePt": "• {T}, Sacrificar outra criatura: Gerar mana {B} igual ao custo dela."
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
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Guerreiro Necron",
          "power": 2,
          "toughness": 2,
          "count": 2,
          "color": "#22c55e"
        }
      },
      "onOtherDies": {
        "token": {
          "name": "Guerreiro Necron",
          "power": 2,
          "toughness": 2,
          "count": 1,
          "color": "#22c55e"
        }
      },
      "onCombatStart": {
        "tempBuffSelf": [
          2,
          2
        ],
        "grantKeywordsSelf": [
          "Menace"
        ]
      }
    },
    "typeLinePt": "Criatura Artefato Lendária — Necron",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: cria 2 fichas Guerreiro Necron 2/2.\nNo início do combate no seu turno: recebe +2/+2 até o final do turno; concede Ameaçar até o final do turno.\nSempre que outra criatura morrer: cria 1 ficha Guerreiro Necron 2/2."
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
      "kind": "creature",
      "onAttack": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Astartes Furioso",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: compre 1 carta."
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
      "kind": "creature",
      "onEndStep": {
        "celestineReanimate": true
      }
    },
    "typeLinePt": "Criatura Lendária — Humano Guerreiro",
    "keywordsPt": [
      "Voar",
      "Vínculo com a Vida"
    ],
    "oraclePt": "Voar, Vínculo com a Vida.\nLágrimas Curativas — No início da sua etapa final, retorne uma criatura do seu cemitério para o campo de batalha com custo de mana menor ou igual à quantidade de vida que você ganhou neste turno."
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
      "costReduction": {
        "instSorcPerToken": true
      },
      "onCombatDamage": {
        "token": {
          "name": "Spawn do Caos",
          "power": 3,
          "toughness": 3,
          "count": 1,
          "color": "#a855f7"
        }
      },
      "onCastSpell": {
        "onlyInstantSorcery": true,
        "damageOpp": 1
      }
    },
    "typeLinePt": "Criatura Lendária — Demônio Primarch",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nMágicas instantâneas e feitiços custam {1} a menos para cada ficha de criatura que você controla.\nAo causar dano de combate a um jogador: cria 1 ficha Spawn do Caos 3/3.\nSempre que você conjurar uma mágica instantânea ou feitiço: causa 1 de dano ao oponente."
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
          ],
          "count": 2,
          "color": "#38bdf8"
        }
      },
      "onTokenCreated": {
        "draw": 1
      },
      "activated": [
        {
          "label": "{6}: Cria 2 fichas Astartes 2/2 com Vigilância",
          "cost": 6,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "token": {
            "name": "Astartes",
            "power": 2,
            "toughness": 2,
            "keywords": [
              "Vigilance"
            ],
            "count": 2,
            "color": "#38bdf8"
          }
        }
      ]
    },
    "typeLinePt": "Criatura Lendária — Astartes Guerreiro",
    "keywordsPt": [
      "Golpe Duplo"
    ],
    "oraclePt": "Golpe Duplo.\nAo entrar no campo: cria 2 fichas Astartes 2/2 com Vigilância.\nSempre que você criar uma ficha: compre 1 carta.\n• {6}: Cria 2 fichas Astartes 2/2 com Vigilância."
  },
  {
    "id": "assassin-initiate",
    "scryfallId": "3ce4e330-d878-48f3-b9fe-3158d69f2da2",
    "name": "Assassin Initiate",
    "fullName": "Assassin Initiate",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Creature",
    "typeLine": "Creature — Human Assassin",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{1}: This creature gains your choice of flying, deathtouch, or lifelink until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/3/c/3ce4e330-d878-48f3-b9fe-3158d69f2da2.jpg?1783910982",
    "art": "https://cards.scryfall.io/art_crop/front/3/c/3ce4e330-d878-48f3-b9fe-3158d69f2da2.jpg?1783910982",
    "effect": {
      "kind": "creature",
      "activated": [
        {
          "label": "{1}: Ganha Flying, Lifelink, Deathtouch",
          "cost": 1,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "grantKeywordsSelf": [
            "Flying",
            "Lifelink",
            "Deathtouch"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura — Humano Assassino",
    "keywordsPt": [],
    "oraclePt": "• {1}: Ganha Flying, Lifelink, Deathtouch."
  },
  {
    "id": "fatal-push",
    "scryfallId": "e6949e85-2db2-43a7-93bd-485c7b196298",
    "name": "Fatal Push",
    "fullName": "Fatal Push",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "oracleText": "Destroy target creature if it has mana value 2 or less. Revolt — Destroy that creature if it has mana value 4 or less instead if a permanent left the battlefield under your control this turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/6/e6949e85-2db2-43a7-93bd-485c7b196298.jpg?1783910959",
    "art": "https://cards.scryfall.io/art_crop/front/e/6/e6949e85-2db2-43a7-93bd-485c7b196298.jpg?1783910959",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo."
  },
  {
    "id": "hidden-footblade",
    "scryfallId": "e188fe5a-92ac-4c1c-a9a4-2dd5912cc14e",
    "name": "Hidden Footblade",
    "fullName": "Hidden Footblade",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "oracleText": "Flash When this Equipment enters, attach it to target creature you control. That creature gains first strike until end of turn. Equipped creature gets +1/+0 and has haste. Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/1/e188fe5a-92ac-4c1c-a9a4-2dd5912cc14e.jpg?1783910977",
    "art": "https://cards.scryfall.io/art_crop/front/e/1/e188fe5a-92ac-4c1c-a9a4-2dd5912cc14e.jpg?1783910977",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 1,
      "toughness": 0,
      "grantKeywords": [
        "Haste"
      ],
      "etbAttachAlly": true,
      "etbTempKeywords": [
        "First strike"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo de batalha, anexa-se automaticamente a uma criatura aliada.\nEquipar {2}: A criatura equipada recebe +1/+0 e Ímpeto."
  },
  {
    "id": "reconnaissance",
    "scryfallId": "f203ce7d-a079-44b8-bfda-4c63ec79b82d",
    "name": "Reconnaissance",
    "fullName": "Reconnaissance",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{0}: Remove target attacking creature you control from combat and untap it. (If you activate during end of combat, the creature will untap after it deals combat damage.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/f/2/f203ce7d-a079-44b8-bfda-4c63ec79b82d.jpg?1783910962",
    "art": "https://cards.scryfall.io/art_crop/front/f/2/f203ce7d-a079-44b8-bfda-4c63ec79b82d.jpg?1783910962",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "staticBuff": {
        "excludeSelf": false,
        "teamPower": 0,
        "teamToughness": 0,
        "teamKeywords": [
          "Vigilance"
        ]
      },
      "activated": [
        {
          "label": "{0}: Desvirar todas as suas criaturas",
          "cost": 0,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "untapTeam": true
        }
      ]
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas têm Vigilância.\n• {0}: Desvirar todas as suas criaturas."
  },
  {
    "id": "spartan-veteran",
    "scryfallId": "b16fba05-25d7-4495-a9f6-cec6b3aabbbd",
    "name": "Spartan Veteran",
    "fullName": "Spartan Veteran",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "typeLine": "Creature — Human Soldier",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "During your turn, this creature has first strike. (It deals combat damage before creatures without first strike.) {2}: This creature gets +1/+0 until end of turn.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/b/1/b16fba05-25d7-4495-a9f6-cec6b3aabbbd.jpg?1783910892",
    "art": "https://cards.scryfall.io/art_crop/front/b/1/b16fba05-25d7-4495-a9f6-cec6b3aabbbd.jpg?1783910892",
    "effect": {
      "kind": "creature",
      "yourTurnKeywords": [
        "First strike"
      ],
      "activated": [
        {
          "label": "{2}: +1/+0 até o fim do turno",
          "cost": 2,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "tempBuffSelf": [
            1,
            0
          ]
        }
      ]
    },
    "typeLinePt": "Criatura — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "• {2}: +1/+0 até o fim do turno."
  },
  {
    "id": "battlefield-improvisation",
    "scryfallId": "d2cf2cd1-f7b3-4a23-a23a-6eb0af5451cf",
    "name": "Battlefield Improvisation",
    "fullName": "Battlefield Improvisation",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Target creature gets +2/+2 until end of turn. If that creature is attacking, you may attach any number of Equipment you control to it.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/d/2/d2cf2cd1-f7b3-4a23-a23a-6eb0af5451cf.jpg?1783910897",
    "art": "https://cards.scryfall.io/art_crop/front/d/2/d2cf2cd1-f7b3-4a23-a23a-6eb0af5451cf.jpg?1783910897",
    "effect": {
      "kind": "pump",
      "power": 2,
      "toughness": 2,
      "autoEquipAll": true
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "A criatura aliada alvo recebe +2/+2 até o final do turno. Anexe seus Equipamentos a ela."
  },
  {
    "id": "cathartic-reunion",
    "scryfallId": "55aaab05-db3b-4317-ae32-553c76f6bade",
    "name": "Cathartic Reunion",
    "fullName": "Cathartic Reunion",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As an additional cost to cast this spell, discard two cards. Draw three cards.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/5/5/55aaab05-db3b-4317-ae32-553c76f6bade.jpg?1783910959",
    "art": "https://cards.scryfall.io/art_crop/front/5/5/55aaab05-db3b-4317-ae32-553c76f6bade.jpg?1783910959",
    "effect": {
      "kind": "draw",
      "discardCost": 2,
      "amount": 3
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Descarte 2 cartas: Compre 3 cartas."
  },
  {
    "id": "cover-of-darkness",
    "scryfallId": "512263f7-975a-4107-b58f-6c8ec85e375e",
    "name": "Cover of Darkness",
    "fullName": "Cover of Darkness",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As this enchantment enters, choose a creature type. Creatures of the chosen type have fear. (They can't be blocked except by artifact creatures and/or black creatures.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/1/512263f7-975a-4107-b58f-6c8ec85e375e.jpg?1783910960",
    "art": "https://cards.scryfall.io/art_crop/front/5/1/512263f7-975a-4107-b58f-6c8ec85e375e.jpg?1783910960",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Amedrontar — Suas criaturas não podem ser bloqueadas, exceto por criaturas artefato e/ou criaturas pretas."
  },
  {
    "id": "go-for-the-throat",
    "scryfallId": "4f95ad5d-d0c7-4a65-9e46-1d33abbf77aa",
    "name": "Go for the Throat",
    "fullName": "Go for the Throat",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy target nonartifact creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/f/4f95ad5d-d0c7-4a65-9e46-1d33abbf77aa.jpg?1783910960",
    "art": "https://cards.scryfall.io/art_crop/front/4/f/4f95ad5d-d0c7-4a65-9e46-1d33abbf77aa.jpg?1783910960",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo."
  },
  {
    "id": "haystack",
    "scryfallId": "46e791f0-297b-46bf-acd5-f62458009d76",
    "name": "Haystack",
    "fullName": "Haystack",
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
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{2}, {T}: Target creature you control phases out. (Treat it and anything attached to it as though they don't exist until your next turn.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/6/46e791f0-297b-46bf-acd5-f62458009d76.jpg?1783910987",
    "art": "https://cards.scryfall.io/art_crop/front/4/6/46e791f0-297b-46bf-acd5-f62458009d76.jpg?1783910987",
    "effect": {
      "kind": "etbArtifact",
      "activated": [
        {
          "label": "{2}, {T}: Proteger criatura aliada (Resistência à Magia e Indestrutível)",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "grantKeywordsSelf": [
            "Hexproof",
            "Indestructible"
          ]
        }
      ]
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "• {2}, {T}: Proteger criatura aliada (Resistência à Magia e Indestrutível)."
  },
  {
    "id": "headsplitter",
    "scryfallId": "59fcbf2a-46d5-4371-b4eb-a8dbebe18dcc",
    "name": "Headsplitter",
    "fullName": "Headsplitter",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this Equipment enters, create a 1/1 black Assassin creature token with menace, then attach this Equipment to it. Equipped creature gets +1/+0. Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/5/9/59fcbf2a-46d5-4371-b4eb-a8dbebe18dcc.jpg?1783910894",
    "art": "https://cards.scryfall.io/art_crop/front/5/9/59fcbf2a-46d5-4371-b4eb-a8dbebe18dcc.jpg?1783910894",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 1,
      "toughness": 0,
      "etb": {
        "token": {
          "name": "Assassino",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Menace"
          ],
          "count": 1,
          "color": "#94a3b8"
        },
        "attachEquipmentToToken": true
      }
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +1/+0.\nAo entrar no campo: cria 1 ficha Assassino 1/1 com Ameaçar."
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
      "power": 1,
      "toughness": 0,
      "grantKeywords": [
        "First strike",
        "Deathtouch"
      ],
      "etbAttachAlly": true
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo de batalha, anexa-se automaticamente a uma criatura aliada.\nEquipar {2}: A criatura equipada recebe +1/+0 e Iniciativa, Toque Mortífero."
  },
  {
    "id": "hookblade",
    "scryfallId": "e17eca56-f658-410f-b505-8cbc87d4f253",
    "name": "Hookblade",
    "fullName": "Hookblade",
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
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this Equipment enters, attach it to target creature you control. Equipped creature gets +1/+0. During your turn, equipped creature has flying. Equip {2} ({2}: Attach to target creature you control. Equip only as a sorcery.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/1/e17eca56-f658-410f-b505-8cbc87d4f253.jpg?1783910987",
    "art": "https://cards.scryfall.io/art_crop/front/e/1/e17eca56-f658-410f-b505-8cbc87d4f253.jpg?1783910987",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 1,
      "toughness": 0,
      "yourTurnGrantKeywords": [
        "Flying"
      ],
      "etbAttachAlly": true
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha, anexa-se automaticamente a uma criatura aliada.\nEquipar {2}: A criatura equipada recebe +1/+0 e Voar."
  },
  {
    "id": "hunter-s-bow",
    "scryfallId": "ca2765df-edff-4607-843c-8528d5d4fce9",
    "name": "Hunter's Bow",
    "fullName": "Hunter's Bow",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "oracleText": "When this Equipment enters, attach it to target creature you control. That creature deals damage equal to its power to up to one target creature you don't control. Equipped creature has reach and ward {2}. Equip {1}",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/c/a/ca2765df-edff-4607-843c-8528d5d4fce9.jpg?1783910976",
    "art": "https://cards.scryfall.io/art_crop/front/c/a/ca2765df-edff-4607-843c-8528d5d4fce9.jpg?1783910976",
    "effect": {
      "kind": "equipment",
      "equipCost": 1,
      "power": 0,
      "toughness": 0,
      "grantKeywords": [
        "Reach",
        "Ward"
      ],
      "etbAttachAlly": true,
      "etbBiteOpp": true
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha, anexa-se automaticamente a uma criatura aliada (que causa dano igual ao seu poder a uma criatura inimiga).\nEquipar {1}: A criatura equipada recebe Alcance, Salvaguarda."
  },
  {
    "id": "misthios-s-fury",
    "scryfallId": "e34a45ab-793e-4198-8327-e13287e0b74c",
    "name": "Misthios's Fury",
    "fullName": "Misthios's Fury",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "oracleText": "Misthios's Fury deals 3 damage to target creature. If you control an Equipment, Misthios's Fury also deals 2 damage to that creature's controller.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/e/3/e34a45ab-793e-4198-8327-e13287e0b74c.jpg?1783910892",
    "art": "https://cards.scryfall.io/art_crop/front/e/3/e34a45ab-793e-4198-8327-e13287e0b74c.jpg?1783910892",
    "effect": {
      "kind": "damage",
      "amount": 3,
      "target": "any",
      "bonusPlayerDamageIfEquipped": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Causa 3 de dano a qualquer alvo (criatura inimiga ou oponente). Se você controlar um Equipamento, causa +2 de dano ao oponente."
  },
  {
    "id": "rest-in-peace",
    "scryfallId": "98040e14-8182-4a94-9322-bbd967dc4dfe",
    "name": "Rest in Peace",
    "fullName": "Rest in Peace",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this enchantment enters, exile all graveyards. If a card or token would be put into a graveyard from anywhere, exile it instead.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/8/98040e14-8182-4a94-9322-bbd967dc4dfe.jpg?1783910962",
    "art": "https://cards.scryfall.io/art_crop/front/9/8/98040e14-8182-4a94-9322-bbd967dc4dfe.jpg?1783910962",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "etb": {
        "exileGraveyards": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: exila todos os cemitérios."
  },
  {
    "id": "tax-collector",
    "scryfallId": "a300b5af-9223-4e97-9d33-a9226bd900f3",
    "name": "Tax Collector",
    "fullName": "Tax Collector",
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
    "typeLine": "Creature — Human Advisor",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this creature enters, choose one — • Tax — Until your next turn, spells your opponents cast cost {1} more to cast. • Arrest — Detain target creature an opponent controls. (Until your next turn, that creature can't attack or block and its activated abilities can't be activated.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/3/a300b5af-9223-4e97-9d33-a9226bd900f3.jpg?1783910985",
    "art": "https://cards.scryfall.io/art_crop/front/a/3/a300b5af-9223-4e97-9d33-a9226bd900f3.jpg?1783910985",
    "effect": {
      "kind": "creature",
      "etb": {
        "tapOpp": 2
      }
    },
    "typeLinePt": "Criatura — Humano Conselheiro",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: vira até 2 criaturas inimigas."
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
      "kind": "etbArtifact",
      "onEndStep": {
        "buffAlly": [
          1,
          1
        ]
      },
      "activated": [
        {
          "label": "{T}: Fortalecer criatura aliada (+2/+2 neste turno)",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "tempBuffSelf": [
            2,
            2
          ]
        }
      ]
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "No início da sua etapa final: coloca marcador +1/+1 na criatura alvo.\n• {T}: Fortalecer criatura aliada (+2/+2 neste turno)."
  },
  {
    "id": "assassin-gauntlet",
    "scryfallId": "a9ebdd18-7f07-417c-8f30-470c1f14dfae",
    "name": "Assassin Gauntlet",
    "fullName": "Assassin Gauntlet",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Equipment",
    "typeLine": "Artifact — Equipment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this Equipment enters, attach it to up to one target creature you control. Tap all creatures target opponent controls. Equipped creature gets +1/+1 and has \"Whenever this creature deals combat damage to a player, draw a card, then discard a card.\" Equip {2}",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/9/a9ebdd18-7f07-417c-8f30-470c1f14dfae.jpg?1783910986",
    "art": "https://cards.scryfall.io/art_crop/front/a/9/a9ebdd18-7f07-417c-8f30-470c1f14dfae.jpg?1783910986",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 1,
      "toughness": 1,
      "etbAttachAlly": true,
      "etbTapAllOpp": true,
      "onCombatDamage": {
        "loot": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha, anexa-se automaticamente a uma criatura aliada e vira todas as criaturas do oponente.\nEquipar {2}: A criatura equipada recebe +1/+1.\nAo causar dano de combate ao oponente: compre 1 carta e descarte 1."
  },
  {
    "id": "ballad-of-the-black-flag",
    "scryfallId": "2d6b1b2f-903c-438c-baba-a3b3e60b1d4f",
    "name": "Ballad of the Black Flag",
    "fullName": "Ballad of the Black Flag",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after IV.) I, II, III — Mill three cards. You may put a historic card from among them into your hand. (Artifacts, legendaries, and Sagas are historic.) IV — Historic spells you cast this turn cost {2} less to cast.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/2/d/2d6b1b2f-903c-438c-baba-a3b3e60b1d4f.jpg?1783910985",
    "art": "https://cards.scryfall.io/art_crop/front/2/d/2d6b1b2f-903c-438c-baba-a3b3e60b1d4f.jpg?1783910985",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "etb": {
        "millSelf": 3,
        "returnFromGrave": "historic"
      },
      "onUpkeep": {
        "millSelf": 3,
        "returnFromGrave": "historic"
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: retorna um card histórico (Artefato, Lendário ou Saga) do seu cemitério para a sua mão; tritura 3 cartas.\nNo início do seu turno: retorna um card histórico (Artefato, Lendário ou Saga) do seu cemitério para a sua mão; tritura 3 cartas."
  },
  {
    "id": "black-market-connections",
    "scryfallId": "9bac8176-d0db-4397-820d-acbdd3264377",
    "name": "Black Market Connections",
    "fullName": "Black Market Connections",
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
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your first main phase, choose one or more — • Sell Contraband — Create a Treasure token. You lose 1 life. • Buy Information — Draw a card. You lose 2 life. • Hire a Mercenary — Create a 3/2 colorless Shapeshifter creature token with changeling. You lose 3 life. (It is every creature type.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/b/9bac8176-d0db-4397-820d-acbdd3264377.jpg?1783910961",
    "art": "https://cards.scryfall.io/art_crop/front/9/b/9bac8176-d0db-4397-820d-acbdd3264377.jpg?1783910961",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onUpkeep": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        },
        "draw": 1,
        "lifeLoss": 2
      },
      "activated": [
        {
          "label": "Contratar Metamorfo (-3 PV): Cria Ficha 3/2",
          "cost": 0,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "lifeLoss": 3,
          "token": {
            "name": "Metamorfo",
            "power": 3,
            "toughness": 2,
            "count": 1,
            "color": "#a855f7"
          }
        }
      ]
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início do seu turno: você perde 2 PV; compre 1 carta; cria 1 ficha de Tesouro.\n• Contratar Metamorfo (-3 PV): Cria Ficha 3/2."
  },
  {
    "id": "caduceus-staff-of-hermes",
    "scryfallId": "2b60f18e-4709-4b91-a342-74eb3fca71e1",
    "name": "Caduceus, Staff of Hermes",
    "fullName": "Caduceus, Staff of Hermes",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Equipment",
    "typeLine": "Legendary Artifact — Equipment",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Equipped creature has lifelink. As long as you have 30 or more life, equipped creature gets +5/+5 and has indestructible and \"Prevent all damage that would be dealt to this creature.\" Equip {W}{W}",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/b/2b60f18e-4709-4b91-a342-74eb3fca71e1.jpg?1783910988",
    "art": "https://cards.scryfall.io/art_crop/front/2/b/2b60f18e-4709-4b91-a342-74eb3fca71e1.jpg?1783910988",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 0,
      "toughness": 0,
      "grantKeywords": [
        "Lifelink"
      ],
      "life30Bonus": true
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +5/+5 e Indestrutível enquanto você tiver 30+ PV e Vínculo com a Vida."
  },
  {
    "id": "fall-of-the-first-civilization",
    "scryfallId": "85a8c84b-7d6c-4068-97b1-bc5dec46732c",
    "name": "Fall of the First Civilization",
    "fullName": "Fall of the First Civilization",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.) I — You and target opponent each draw two cards. II — Exile target artifact an opponent controls. III — Each player chooses three nonland permanents they control. Destroy all other nonland permanents.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/5/85a8c84b-7d6c-4068-97b1-bc5dec46732c.jpg?1783910987",
    "art": "https://cards.scryfall.io/art_crop/front/8/5/85a8c84b-7d6c-4068-97b1-bc5dec46732c.jpg?1783910987",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "etb": {
        "draw": 2
      },
      "onUpkeep": {
        "exileOpp": true
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 2 cartas.\nNo início do seu turno: exila a permanente inimiga alvo."
  },
  {
    "id": "loyal-inventor",
    "scryfallId": "be1e598a-840c-4166-88a6-92a8b9958536",
    "name": "Loyal Inventor",
    "fullName": "Loyal Inventor",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "typeLine": "Creature — Human Artificer",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance When this creature enters, you may search your library for an artifact card, reveal it, then shuffle. Put that card into your hand if you control an Assassin. Otherwise, put that card on top of your library.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/b/e/be1e598a-840c-4166-88a6-92a8b9958536.jpg?1783910982",
    "art": "https://cards.scryfall.io/art_crop/front/b/e/be1e598a-840c-4166-88a6-92a8b9958536.jpg?1783910982",
    "effect": {
      "kind": "creature",
      "etb": {
        "tutor": "artifact"
      }
    },
    "typeLinePt": "Criatura — Humano Artífice",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: busca um card de Artefato no grimório para a sua mão."
  },
  {
    "id": "monastery-raid",
    "scryfallId": "3e2e91f0-3a4e-4388-9460-6756f758316b",
    "name": "Monastery Raid",
    "fullName": "Monastery Raid",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Freerunning {X}{R} (You may cast this spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) Exile the top two cards of your library. If this spell's freerunning cost was paid, exile the top X cards of your library instead. You may play the exiled cards until the end of your next turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/3/e/3e2e91f0-3a4e-4388-9460-6756f758316b.jpg?1783910977",
    "art": "https://cards.scryfall.io/art_crop/front/3/e/3e2e91f0-3a4e-4388-9460-6756f758316b.jpg?1783910977",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "murder",
    "scryfallId": "86d73f4c-0bbd-4616-81a6-102db6cd7db9",
    "name": "Murder",
    "fullName": "Murder",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/6/86d73f4c-0bbd-4616-81a6-102db6cd7db9.jpg?1783910959",
    "art": "https://cards.scryfall.io/art_crop/front/8/6/86d73f4c-0bbd-4616-81a6-102db6cd7db9.jpg?1783910959",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo."
  },
  {
    "id": "palazzo-archers",
    "scryfallId": "d37a14c4-5398-491b-8b37-8c4eeff3054f",
    "name": "Palazzo Archers",
    "fullName": "Palazzo Archers",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "typeLine": "Creature — Human Archer",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Reach"
    ],
    "oracleText": "Reach Whenever a creature with flying attacks you or a planeswalker you control, this creature deals damage equal to its power to that creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/d/3/d37a14c4-5398-491b-8b37-8c4eeff3054f.jpg?1783910975",
    "art": "https://cards.scryfall.io/art_crop/front/d/3/d37a14c4-5398-491b-8b37-8c4eeff3054f.jpg?1783910975",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Humano Archer",
    "keywordsPt": [
      "Alcance"
    ],
    "oraclePt": "Alcance.\nSempre que uma criatura com Voar atacar você, Palazzo Archers causa dano igual ao seu poder àquela criatura."
  },
  {
    "id": "royal-assassin",
    "scryfallId": "0b18205d-cce3-4aef-90bd-06cfb4d8387f",
    "name": "Royal Assassin",
    "fullName": "Royal Assassin",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "typeLine": "Creature — Human Assassin",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Destroy target tapped creature.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/b/0b18205d-cce3-4aef-90bd-06cfb4d8387f.jpg?1783910958",
    "art": "https://cards.scryfall.io/art_crop/front/0/b/0b18205d-cce3-4aef-90bd-06cfb4d8387f.jpg?1783910958",
    "effect": {
      "kind": "creature",
      "activated": [
        {
          "label": "{T}: Destruir criatura inimiga virada",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "destroyTappedOpp": true
        }
      ]
    },
    "typeLinePt": "Criatura — Humano Assassino",
    "keywordsPt": [],
    "oraclePt": "• {T}: Destruir criatura inimiga virada."
  },
  {
    "id": "the-aesir-escape-valhalla",
    "scryfallId": "2efbcea0-53ba-444d-b2e0-6d184f945f92",
    "name": "The Aesir Escape Valhalla",
    "fullName": "The Aesir Escape Valhalla",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter.) I — Exile a permanent card from your graveyard. You gain life equal to its mana value. II — Put a number of +1/+1 counters on target creature you control equal to the mana value of the exiled card. III — Return this Saga and the exiled card to their owner's hand.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/2/e/2efbcea0-53ba-444d-b2e0-6d184f945f92.jpg?1783910976",
    "art": "https://cards.scryfall.io/art_crop/front/2/e/2efbcea0-53ba-444d-b2e0-6d184f945f92.jpg?1783910976",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "etb": {
        "heal": 3
      },
      "onUpkeep": {
        "buffAlly": [
          2,
          2
        ]
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +3 PV.\nNo início do seu turno: coloca marcador +2/+2 na criatura alvo."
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
      "draw": 1,
      "onAttack": {
        "buffSelf": [
          1,
          1
        ]
      },
      "onUpkeep": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Ao entrar em campo, compre 1 carta.\nAo entrar em campo, destrói a maior criatura inimiga.\nAo atacar: coloca marcador +1/+1 nesta criatura.\nNo início do seu turno: coloca marcador +1/+1 nesta criatura."
  },
  {
    "id": "the-spear-of-leonidas",
    "scryfallId": "160d6ce7-2452-41a2-aa70-41e1b8045c54",
    "name": "The Spear of Leonidas",
    "fullName": "The Spear of Leonidas",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Equipment",
    "typeLine": "Legendary Artifact — Equipment",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever equipped creature attacks, choose one — • Bull Rush — It gains double strike until end of turn. • Summon — Create Phobos, a legendary 3/2 red Horse creature token. • Revelation — Discard two cards, then draw two cards. Equip {2}",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/6/160d6ce7-2452-41a2-aa70-41e1b8045c54.jpg?1783910977",
    "art": "https://cards.scryfall.io/art_crop/front/1/6/160d6ce7-2452-41a2-aa70-41e1b8045c54.jpg?1783910977",
    "effect": {
      "kind": "equipment",
      "equipCost": 2,
      "power": 1,
      "toughness": 1,
      "onAttack": {
        "grantKeywordsSelf": [
          "Double strike"
        ],
        "token": {
          "name": "Phobos",
          "power": 3,
          "toughness": 2,
          "keywords": [
            "Haste"
          ],
          "count": 1,
          "color": "#ef4444"
        }
      }
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +1/+1.\nSempre que a criatura equipada/encantada atacar: concede Golpe Duplo até o final do turno; cria 1 ficha Phobos 3/2 com Ímpeto."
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
    "id": "become-anonymous",
    "scryfallId": "f321777f-399b-4f80-9baf-da6a0aaa325a",
    "name": "Become Anonymous",
    "fullName": "Become Anonymous",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Exile target nontoken creature you own and the top two cards of your library in a face-down pile, shuffle that pile, then cloak those cards. They enter tapped. (To cloak a card, put it onto the battlefield face down as a 2/2 creature with ward {2}. Turn it face up any time for its mana cost if it's a creature card.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/f/3/f321777f-399b-4f80-9baf-da6a0aaa325a.jpg?1783910985",
    "art": "https://cards.scryfall.io/art_crop/front/f/3/f321777f-399b-4f80-9baf-da6a0aaa325a.jpg?1783910985",
    "effect": {
      "kind": "exile",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Exila a criatura inimiga alvo."
  },
  {
    "id": "chain-assassination",
    "scryfallId": "d4bcd9c9-5957-48ee-9c12-f659c5fd07d0",
    "name": "Chain Assassination",
    "fullName": "Chain Assassination",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Freerunning {1}{B} (You may cast this spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) Destroy target creature. If another creature died this turn, draw a card.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/d/4/d4bcd9c9-5957-48ee-9c12-f659c5fd07d0.jpg?1783910981",
    "art": "https://cards.scryfall.io/art_crop/front/d/4/d4bcd9c9-5957-48ee-9c12-f659c5fd07d0.jpg?1783910981",
    "effect": {
      "kind": "destroy",
      "target": "creature",
      "extra": {
        "draw": 1
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo.\ncompre 1 carta."
  },
  {
    "id": "coastal-piracy",
    "scryfallId": "1bdc8ac7-a9aa-4323-84c9-fa0cade02bd1",
    "name": "Coastal Piracy",
    "fullName": "Coastal Piracy",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "oracleText": "Whenever a creature you control deals combat damage to an opponent, you may draw a card.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/1/b/1bdc8ac7-a9aa-4323-84c9-fa0cade02bd1.jpg?1783910961",
    "art": "https://cards.scryfall.io/art_crop/front/1/b/1bdc8ac7-a9aa-4323-84c9-fa0cade02bd1.jpg?1783910961",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onTeamCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Sempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta."
  },
  {
    "id": "crystal-skull-isu-spyglass",
    "scryfallId": "b10fa72b-6742-4b65-8654-ac70b6240e38",
    "name": "Crystal Skull, Isu Spyglass",
    "fullName": "Crystal Skull, Isu Spyglass",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "You may look at the top card of your library any time. You may play historic lands and cast historic spells from the top of your library. (Artifacts, legendaries, and Sagas are historic.) {T}: Add {U}.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/1/b10fa72b-6742-4b65-8654-ac70b6240e38.jpg?1783910985",
    "art": "https://cards.scryfall.io/art_crop/front/b/1/b10fa72b-6742-4b65-8654-ac70b6240e38.jpg?1783910985",
    "effect": {
      "kind": "manaArtifact",
      "amount": 1,
      "color": "U",
      "onUpkeep": {
        "draw": 1
      }
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona {U} à sua reserva de mana.\nNo início do seu turno: compre 1 carta."
  },
  {
    "id": "desynchronization",
    "scryfallId": "3ddd3561-0143-40b7-81bc-640a978b8b15",
    "name": "Desynchronization",
    "fullName": "Desynchronization",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Return each nonland permanent that's not historic to its owner's hand. (Artifacts, legendaries, and Sagas are historic.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/d/3ddd3561-0143-40b7-81bc-640a978b8b15.jpg?1783910985",
    "art": "https://cards.scryfall.io/art_crop/front/3/d/3ddd3561-0143-40b7-81bc-640a978b8b15.jpg?1783910985",
    "effect": {
      "kind": "bounceAllOpp",
      "nonHistoricBoth": true
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Devolve cada permanente não de terreno que não seja histórica para a mão de seu dono."
  },
  {
    "id": "labyrinth-adversary",
    "scryfallId": "ddc770fd-d513-420b-94f8-f2d28d8ed8d1",
    "name": "Labyrinth Adversary",
    "fullName": "Labyrinth Adversary",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "typeLine": "Creature — Minotaur",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 4,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Trample"
    ],
    "oracleText": "Trample (This creature can deal excess combat damage to the player it's attacking.) Whenever you attack, you may pay {1}{R}. When you do, target creature can't block this turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/d/d/ddc770fd-d513-420b-94f8-f2d28d8ed8d1.jpg?1783910893",
    "art": "https://cards.scryfall.io/art_crop/front/d/d/ddc770fd-d513-420b-94f8-f2d28d8ed8d1.jpg?1783910893",
    "effect": {
      "kind": "creature",
      "onTeamAttack": {
        "tapOpp": 1
      }
    },
    "typeLinePt": "Criatura — Minotaur",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nSempre que você atacar: vira até 1 criatura inimiga."
  },
  {
    "id": "origin-of-the-hidden-ones",
    "scryfallId": "14da80cd-d0b8-4094-bfe7-28811d655f8b",
    "name": "Origin of the Hidden Ones",
    "fullName": "Origin of the Hidden Ones",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.) I — This Saga deals 4 damage to any target. II — Create two 1/1 black Assassin creature tokens with menace. III — Whenever an Assassin you control attacks this turn, create a 1/1 black Assassin creature token with menace that's tapped and attacking.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/1/4/14da80cd-d0b8-4094-bfe7-28811d655f8b.jpg?1783910978",
    "art": "https://cards.scryfall.io/art_crop/front/1/4/14da80cd-d0b8-4094-bfe7-28811d655f8b.jpg?1783910978",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onAttack": {
        "token": {
          "name": "Assassino",
          "power": 1,
          "toughness": 1,
          "count": 1,
          "tapped": false,
          "keywords": [
            "Menace"
          ],
          "color": "#a855f7"
        }
      },
      "etb": {
        "damageOpp": 4
      },
      "onUpkeep": {
        "token": {
          "name": "Assassino",
          "power": 1,
          "toughness": 1,
          "count": 2,
          "tapped": false,
          "keywords": [
            "Menace"
          ],
          "color": "#a855f7"
        }
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo entrar no campo: causa 4 de dano ao oponente.\nAo atacar: cria 1 ficha Assassino 1/1 com Ameaçar.\nNo início do seu turno: cria 2 fichas Assassino 1/1 com Ameaçar."
  },
  {
    "id": "restart-sequence",
    "scryfallId": "9a2b1b20-e5fd-4ccb-8529-12dbde0e0811",
    "name": "Restart Sequence",
    "fullName": "Restart Sequence",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Freerunning {1}{B} (You may cast this spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) Return target creature card from your graveyard to the battlefield.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/9/a/9a2b1b20-e5fd-4ccb-8529-12dbde0e0811.jpg?1783910980",
    "art": "https://cards.scryfall.io/art_crop/front/9/a/9a2b1b20-e5fd-4ccb-8529-12dbde0e0811.jpg?1783910980",
    "effect": {
      "kind": "damage",
      "amount": 3,
      "target": "any",
      "extra": {
        "reanimate": true
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Causa 3 de dano a qualquer alvo (criatura inimiga ou oponente).\nreanima uma criatura do seu cemitério."
  },
  {
    "id": "conspiracy",
    "scryfallId": "fa3cbcbb-d865-42df-88e1-0c9bd24b5c79",
    "name": "Conspiracy",
    "fullName": "Conspiracy",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As this enchantment enters, choose a creature type. Creatures you control are the chosen type. The same is true for creature spells you control and creature cards you own that aren't on the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/a/fa3cbcbb-d865-42df-88e1-0c9bd24b5c79.jpg?1783910961",
    "art": "https://cards.scryfall.io/art_crop/front/f/a/fa3cbcbb-d865-42df-88e1-0c9bd24b5c79.jpg?1783910961",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1."
  },
  {
    "id": "eagle-vision",
    "scryfallId": "5197e8d6-cbfe-4469-95e1-f17eeb4715f1",
    "name": "Eagle Vision",
    "fullName": "Eagle Vision",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Freerunning {1}{U} (You may cast this spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) Draw three cards.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/5/1/5197e8d6-cbfe-4469-95e1-f17eeb4715f1.jpg?1783910987",
    "art": "https://cards.scryfall.io/art_crop/front/5/1/5197e8d6-cbfe-4469-95e1-f17eeb4715f1.jpg?1783910987",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "overpowering-attack",
    "scryfallId": "e4ad338e-88ee-4919-aec4-320071a7cfb5",
    "name": "Overpowering Attack",
    "fullName": "Overpowering Attack",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Freerunning {2}{R} (You may cast this spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) Untap all creatures you control that attacked this turn. If it's your main phase, there is an additional combat phase after this phase, followed by an additional main phase.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/4/e4ad338e-88ee-4919-aec4-320071a7cfb5.jpg?1783910978",
    "art": "https://cards.scryfall.io/art_crop/front/e/4/e4ad338e-88ee-4919-aec4-320071a7cfb5.jpg?1783910978",
    "effect": {
      "kind": "damage",
      "amount": 3,
      "target": "any"
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Causa 3 de dano a qualquer alvo (criatura inimiga ou oponente)."
  },
  {
    "id": "viewpoint-synchronization",
    "scryfallId": "b0f10999-c7c2-462e-bd75-e3710f7a3364",
    "name": "Viewpoint Synchronization",
    "fullName": "Viewpoint Synchronization",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "oracleText": "Freerunning {2}{G} (You may cast this spell for its freerunning cost if you dealt combat damage to a player this turn with an Assassin or commander.) Search your library for up to three basic land cards and reveal them. Put two of them onto the battlefield tapped and the other into your hand, then shuffle.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/b/0/b0f10999-c7c2-462e-bd75-e3710f7a3364.jpg?1783910975",
    "art": "https://cards.scryfall.io/art_crop/front/b/0/b0f10999-c7c2-462e-bd75-e3710f7a3364.jpg?1783910975",
    "effect": {
      "kind": "ramp",
      "lands": 2,
      "toBattlefield": 2,
      "toHand": 0
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha até 2 terrenos do seu grimório e coloque direto no campo de batalha."
  },
  {
    "id": "what-must-be-done",
    "scryfallId": "fe034544-e13f-45fc-ae43-83d0f399ed33",
    "name": "What Must Be Done",
    "fullName": "What Must Be Done",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose one — • Let the World Burn — Destroy all artifacts and creatures. • Release Juno — Return target historic permanent card from your graveyard to the battlefield. It enters with two additional +1/+1 counters on it if it's a creature. (Artifacts, legendaries, and Sagas are historic.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/e/fe034544-e13f-45fc-ae43-83d0f399ed33.jpg?1783910986",
    "art": "https://cards.scryfall.io/art_crop/front/f/e/fe034544-e13f-45fc-ae43-83d0f399ed33.jpg?1783910986",
    "effect": {
      "kind": "multi",
      "modes": [
        {
          "wipeArtifactsEnchantments": true,
          "label": "Destrói artefatos/encantamentos"
        },
        {
          "reanimate": true,
          "label": "Reanima criatura do cemitério"
        }
      ],
      "chooseCount": 1
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha um —\n• Destrói artefatos/encantamentos\n• Reanima criatura do cemitério"
  },
  {
    "id": "temporal-trespass",
    "scryfallId": "7385611f-d26f-4a6e-b141-adcf3dbfc438",
    "name": "Temporal Trespass",
    "fullName": "Temporal Trespass",
    "collab": "Assassin's Creed",
    "set": "ACR",
    "setName": "Assassin's Creed",
    "manaCost": "{8}{U}{U}{U}",
    "mana": {
      "W": 0,
      "U": 3,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 8
    },
    "cmc": 11,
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
    "oracleText": "Delve (Each card you exile from your graveyard while casting this spell pays for {1}.) Take an extra turn after this one. Exile Temporal Trespass.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/7/3/7385611f-d26f-4a6e-b141-adcf3dbfc438.jpg?1783910961",
    "art": "https://cards.scryfall.io/art_crop/front/7/3/7385611f-d26f-4a6e-b141-adcf3dbfc438.jpg?1783910961",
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
      "etb": {
        "token": {
          "name": "RMS Titanic",
          "power": 7,
          "toughness": 1,
          "keywords": [
            "Flying",
            "Trample",
            "Haste"
          ],
          "count": 1,
          "color": "#ef4444"
        }
      },
      "onUpkeep": {
        "token": {
          "tokenKind": "treasure",
          "count": 2
        }
      }
    },
    "typeLinePt": "Artefato Lendário — Veículo",
    "keywordsPt": [
      "Voar",
      "Atropelar"
    ],
    "oraclePt": "Voar, Atropelar.\nAo entrar no campo: cria 1 ficha RMS Titanic 7/1 com Voar, Atropelar, Ímpeto.\nNo início do seu turno: cria 2 fichas de Tesouro."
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
      "power": 1,
      "toughness": 1,
      "onAttack": {
        "loot": [
          1,
          1
        ],
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +1/+1.\nSempre que a criatura equipada/encantada atacar: compre 1 carta e descarte 1; coloca marcador +1/+1 nesta criatura."
  },
  {
    "id": "rancor",
    "scryfallId": "4073ecc9-5d3a-452f-b708-0572fa27a6f0",
    "name": "Rancor",
    "fullName": "Rancor",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant creature Enchanted creature gets +2/+0 and has trample. When this Aura is put into a graveyard from the battlefield, return it to its owner's hand.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/0/4073ecc9-5d3a-452f-b708-0572fa27a6f0.jpg?1783912355",
    "art": "https://cards.scryfall.io/art_crop/front/4/0/4073ecc9-5d3a-452f-b708-0572fa27a6f0.jpg?1783912355",
    "effect": {
      "kind": "allyAura",
      "power": 2,
      "toughness": 0,
      "grantKeywords": [
        "Trample"
      ],
      "returnToHandOnGrave": true
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura aliada: a criatura encantada recebe +2/+0 e Atropelar.\nQuando esta Aura for colocada em um cemitério vinda do campo, devolva-a para a mão de seu dono."
  },
  {
    "id": "sticky-fingers",
    "scryfallId": "f748393d-5845-45d7-96e9-bbdbb701151f",
    "name": "Sticky Fingers",
    "fullName": "Sticky Fingers",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant creature Enchanted creature has menace and \"Whenever this creature deals combat damage to a player, create a Treasure token.\" (It can't be blocked except by two or more creatures. The token is an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\") When enchanted creature dies, draw a card.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/f/7/f748393d-5845-45d7-96e9-bbdbb701151f.jpg?1783912360",
    "art": "https://cards.scryfall.io/art_crop/front/f/7/f748393d-5845-45d7-96e9-bbdbb701151f.jpg?1783912360",
    "effect": {
      "kind": "allyAura",
      "power": 0,
      "toughness": 0,
      "grantKeywords": [
        "Menace"
      ],
      "onCombatDamage": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      },
      "onDies": {
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura aliada: a criatura encantada recebe Ameaçar.\nAo causar dano de combate ao oponente: cria 1 ficha de Tesouro.\nQuando esta permanente morrer: compre 1 carta."
  },
  {
    "id": "wild-growth",
    "scryfallId": "16fdfa77-424a-4f83-bb48-1c43b6c84b17",
    "name": "Wild Growth",
    "fullName": "Wild Growth",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant land Whenever enchanted land is tapped for mana, its controller adds an additional {G}.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/6/16fdfa77-424a-4f83-bb48-1c43b6c84b17.jpg?1783912353",
    "art": "https://cards.scryfall.io/art_crop/front/1/6/16fdfa77-424a-4f83-bb48-1c43b6c84b17.jpg?1783912353",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "landExtraMana": 1
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar terreno — Seu terreno encantado gera +1 mana adicional ao ser virado."
  },
  {
    "id": "all-that-glitters",
    "scryfallId": "15d9fb74-9f2d-40f1-88b8-514a460a4f86",
    "name": "All That Glitters",
    "fullName": "All That Glitters",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant creature Enchanted creature gets +1/+1 for each artifact and/or enchantment you control.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/5/15d9fb74-9f2d-40f1-88b8-514a460a4f86.jpg?1783912372",
    "art": "https://cards.scryfall.io/art_crop/front/1/5/15d9fb74-9f2d-40f1-88b8-514a460a4f86.jpg?1783912372",
    "effect": {
      "kind": "allyAura",
      "power": 0,
      "toughness": 0,
      "scaleArtifactsEnchantments": true
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura aliada: a criatura encantada recebe +1/+1 para cada artefato e encantamento que você controla."
  },
  {
    "id": "assaultron-dominator",
    "scryfallId": "4112fadb-da03-441a-beeb-1dc90425e3f3",
    "name": "Assaultron Dominator",
    "fullName": "Assaultron Dominator",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Artifact Creature — Robot",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this creature enters, you get {E}{E} (two energy counters). Whenever an artifact creature you control attacks, you may pay {E}. If you do, put your choice of a +1/+1, first strike, or trample counter on that creature.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/1/4112fadb-da03-441a-beeb-1dc90425e3f3.jpg?1783912406",
    "art": "https://cards.scryfall.io/art_crop/front/4/1/4112fadb-da03-441a-beeb-1dc90425e3f3.jpg?1783912406",
    "effect": {
      "kind": "creature",
      "etb": {
        "addEnergy": 2
      },
      "onTeamAttack": {
        "buffAlly": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura Artefato — Robô",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você recebe 2 contadores de Energia {E}.\nSempre que você atacar: coloca marcador +1/+1 na criatura alvo."
  },
  {
    "id": "deadly-dispute",
    "scryfallId": "f1ee1e37-bde7-4208-8851-718f2ae1c540",
    "name": "Deadly Dispute",
    "fullName": "Deadly Dispute",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "oracleText": "As an additional cost to cast this spell, sacrifice an artifact or creature. Draw two cards and create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/f/1/f1ee1e37-bde7-4208-8851-718f2ae1c540.jpg?1783912361",
    "art": "https://cards.scryfall.io/art_crop/front/f/1/f1ee1e37-bde7-4208-8851-718f2ae1c540.jpg?1783912361",
    "effect": {
      "kind": "draw",
      "amount": 2,
      "extra": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas.\ncria 1 ficha de Tesouro."
  },
  {
    "id": "heroic-intervention",
    "scryfallId": "0bdaecd3-fc71-4c86-a65e-27681e1ba41f",
    "name": "Heroic Intervention",
    "fullName": "Heroic Intervention",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Permanents you control gain hexproof and indestructible until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/b/0bdaecd3-fc71-4c86-a65e-27681e1ba41f.jpg?1783912355",
    "art": "https://cards.scryfall.io/art_crop/front/0/b/0bdaecd3-fc71-4c86-a65e-27681e1ba41f.jpg?1783912355",
    "effect": {
      "kind": "multi",
      "extra": {
        "grantKeywordsSelf": [
          "Indestructible",
          "Hexproof"
        ]
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "concede Indestrutível, Resistência à Magia até o final do turno."
  },
  {
    "id": "intangible-virtue",
    "scryfallId": "805c99f1-ab4d-4072-a8b7-7e2818adbc97",
    "name": "Intangible Virtue",
    "fullName": "Intangible Virtue",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Creature tokens you control get +1/+1 and have vigilance.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/0/805c99f1-ab4d-4072-a8b7-7e2818adbc97.jpg?1783912369",
    "art": "https://cards.scryfall.io/art_crop/front/8/0/805c99f1-ab4d-4072-a8b7-7e2818adbc97.jpg?1783912369",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "staticBuff": {
        "tokensOnly": true,
        "teamPower": 1,
        "teamToughness": 1,
        "teamKeywords": [
          "Vigilance"
        ]
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Fichas de criatura que você controla recebem +1/+1 e têm Vigilância."
  },
  {
    "id": "loyal-apprentice",
    "scryfallId": "f5cd0e82-d2aa-4614-93a2-b84828866742",
    "name": "Loyal Apprentice",
    "fullName": "Loyal Apprentice",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Creature — Human Artificer",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Haste"
    ],
    "oracleText": "Haste Lieutenant — At the beginning of combat on your turn, if you control your commander, create a 1/1 colorless Thopter artifact creature token with flying. That token gains haste until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/f/5/f5cd0e82-d2aa-4614-93a2-b84828866742.jpg?1783912360",
    "art": "https://cards.scryfall.io/art_crop/front/f/5/f5cd0e82-d2aa-4614-93a2-b84828866742.jpg?1783912360",
    "effect": {
      "kind": "creature",
      "onCombatStart": {
        "token": {
          "name": "Tóptero",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Flying",
            "Haste"
          ],
          "count": 1,
          "color": "#cbd5e1"
        }
      }
    },
    "typeLinePt": "Criatura — Humano Artífice",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nNo início do combate no seu turno: cria 1 ficha Tóptero 1/1 com Voar, Ímpeto."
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
      "power": 0,
      "toughness": 0,
      "grantKeywords": [
        "Trample"
      ],
      "onCombatDamage": {
        "countersEqualDamage": true
      }
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe Atropelar.\nAo causar dano de combate ao oponente: coloca essa mesma quantidade de marcadores +1/+1 na criatura equipada."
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
      "equipCost": 3,
      "power": 3,
      "toughness": 3,
      "grantKeywords": [
        "Trample",
        "Vigilance"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {3}: A criatura equipada recebe +3/+3 e Atropelar, Vigilância."
  },
  {
    "id": "vexing-radgull",
    "scryfallId": "91580910-fe0e-4cd9-9e73-821af23abfe7",
    "name": "Vexing Radgull",
    "fullName": "Vexing Radgull",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Creature",
    "typeLine": "Creature — Bird Mutant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Whenever this creature deals combat damage to a player, that player gets two rad counters if they don't have any rad counters. Otherwise, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/9/1/91580910-fe0e-4cd9-9e73-821af23abfe7.jpg?1783912410",
    "art": "https://cards.scryfall.io/art_crop/front/9/1/91580910-fe0e-4cd9-9e73-821af23abfe7.jpg?1783912410",
    "effect": {
      "kind": "creature",
      "onCombatDamage": {
        "addRadOpp": 2,
        "proliferate": 1
      }
    },
    "typeLinePt": "Criatura — Ave Mutante",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo causar dano de combate a um jogador: prolifera; o oponente recebe 2 marcadores de Radiação."
  },
  {
    "id": "branching-evolution",
    "scryfallId": "f4b2c132-0e57-4273-aa30-e78870647dc7",
    "name": "Branching Evolution",
    "fullName": "Branching Evolution",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/4/f4b2c132-0e57-4273-aa30-e78870647dc7.jpg?1783912358",
    "art": "https://cards.scryfall.io/art_crop/front/f/4/f4b2c132-0e57-4273-aa30-e78870647dc7.jpg?1783912358",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "counterDoubler": true
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Se um ou mais marcadores +1/+1 seriam colocados em uma criatura que você controla, coloque o DOBRO de marcadores em vez disso."
  },
  {
    "id": "feral-ghoul",
    "scryfallId": "fbdef99d-6ce9-495d-a55b-e6ba799d3da7",
    "name": "Feral Ghoul",
    "fullName": "Feral Ghoul",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Creature — Zombie Mutant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Menace"
    ],
    "oracleText": "Menace Whenever another creature you control dies, put a +1/+1 counter on this creature. When this creature dies, each opponent gets a number of rad counters equal to its power.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/b/fbdef99d-6ce9-495d-a55b-e6ba799d3da7.jpg?1783912408",
    "art": "https://cards.scryfall.io/art_crop/front/f/b/fbdef99d-6ce9-495d-a55b-e6ba799d3da7.jpg?1783912408",
    "effect": {
      "kind": "creature",
      "onOtherDies": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Zumbi Mutante",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nSempre que outra criatura morrer: coloca marcador +1/+1 nesta criatura."
  },
  {
    "id": "fraying-sanity",
    "scryfallId": "72dbffda-f7cf-454f-b449-0fa7c6895add",
    "name": "Fraying Sanity",
    "fullName": "Fraying Sanity",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura Curse",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant player At the beginning of each end step, enchanted player mills X cards, where X is the number of cards put into their graveyard from anywhere this turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/2/72dbffda-f7cf-454f-b449-0fa7c6895add.jpg?1783912367",
    "art": "https://cards.scryfall.io/art_crop/front/7/2/72dbffda-f7cf-454f-b449-0fa7c6895add.jpg?1783912367",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onEndStep": {
        "millOpp": 4
      }
    },
    "typeLinePt": "Encantamento — Aura Curse",
    "keywordsPt": [],
    "oraclePt": "No início da sua etapa final: o oponente tritura 4 cartas."
  },
  {
    "id": "lord-of-the-undead",
    "scryfallId": "f7774935-41f4-438a-a1a8-790f9b85efc0",
    "name": "Lord of the Undead",
    "fullName": "Lord of the Undead",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Creature — Zombie",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Other Zombie creatures get +1/+1. {1}{B}, {T}: Return target Zombie card from your graveyard to your hand.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/7/f7774935-41f4-438a-a1a8-790f9b85efc0.jpg?1783912305",
    "art": "https://cards.scryfall.io/art_crop/front/f/7/f7774935-41f4-438a-a1a8-790f9b85efc0.jpg?1783912305",
    "effect": {
      "kind": "creature",
      "staticBuff": {
        "excludeSelf": true,
        "subtype": "zombie",
        "teamPower": 1,
        "teamToughness": 1
      },
      "activated": [
        {
          "label": "{2}, {T}: Recuperar Zumbi do cemitério para a mão",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "returnFromGrave": "zombie"
        }
      ]
    },
    "typeLinePt": "Criatura — Zumbi",
    "keywordsPt": [],
    "oraclePt": "Outras criaturas do tipo zombie recebem +1/+1.\n• {2}, {T}: Recuperar Zumbi do cemitério para a mão."
  },
  {
    "id": "nerd-rage",
    "scryfallId": "e9857669-5fad-458a-8eda-c1790298add7",
    "name": "Nerd Rage",
    "fullName": "Nerd Rage",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant creature When this Aura enters, draw two cards. Enchanted creature has \"You have no maximum hand size\" and \"Whenever this creature attacks, if you have ten or more cards in hand, it gets +10/+10 until end of turn.\"",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/e/9/e9857669-5fad-458a-8eda-c1790298add7.jpg?1783912412",
    "art": "https://cards.scryfall.io/art_crop/front/e/9/e9857669-5fad-458a-8eda-c1790298add7.jpg?1783912412",
    "effect": {
      "kind": "allyAura",
      "power": 1,
      "toughness": 1,
      "etb": {
        "draw": 2
      },
      "onAttack": {
        "tempBuffSelf": [
          3,
          3
        ]
      }
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura aliada: a criatura encantada recebe +1/+1.\nAo entrar no campo: compre 2 cartas.\nSempre que a criatura equipada/encantada atacar: recebe +3/+3 até o final do turno."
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
      "color": "ANY",
      "activated": [
        {
          "label": "{1}, {T}: Cria 1 Comida(s)",
          "cost": 1,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "token": {
            "tokenKind": "food",
            "count": 1
          }
        }
      ]
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor.\n• {1}, {T}: Cria 1 Comida(s)."
  },
  {
    "id": "secure-the-wastes",
    "scryfallId": "97649f03-262c-485d-8cb4-75cc4f65ec53",
    "name": "Secure the Wastes",
    "fullName": "Secure the Wastes",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{X}{W}",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Create X 1/1 white Warrior creature tokens.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/7/97649f03-262c-485d-8cb4-75cc4f65ec53.jpg?1783912366",
    "art": "https://cards.scryfall.io/art_crop/front/9/7/97649f03-262c-485d-8cb4-75cc4f65ec53.jpg?1783912366",
    "effect": {
      "kind": "token",
      "token": {
        "name": "Guerreiro",
        "power": 1,
        "toughness": 1,
        "count": 2,
        "tapped": false,
        "keywords": [],
        "color": "#f8e7b9"
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "cria 2 fichas Guerreiro 1/1."
  },
  {
    "id": "thirst-for-knowledge",
    "scryfallId": "5d4cc8d6-b366-4da8-a2d2-ff3be9092789",
    "name": "Thirst for Knowledge",
    "fullName": "Thirst for Knowledge",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw three cards. Then discard two cards unless you discard an artifact card.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/5/d/5d4cc8d6-b366-4da8-a2d2-ff3be9092789.jpg?1783912363",
    "art": "https://cards.scryfall.io/art_crop/front/5/d/5d4cc8d6-b366-4da8-a2d2-ff3be9092789.jpg?1783912363",
    "effect": {
      "kind": "draw",
      "amount": 3,
      "discardAfter": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 3 cartas. Depois descarte 1 carta."
  },
  {
    "id": "tireless-tracker",
    "scryfallId": "08b1bc46-e8be-4437-a50a-96b6f1ec4a08",
    "name": "Tireless Tracker",
    "fullName": "Tireless Tracker",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Creature — Human Scout",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Landfall — Whenever a land you control enters, investigate. (Create a Clue token. It's an artifact with \"{2}, Sacrifice this token: Draw a card.\") Whenever you sacrifice a Clue, put a +1/+1 counter on this creature.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/8/08b1bc46-e8be-4437-a50a-96b6f1ec4a08.jpg?1783912354",
    "art": "https://cards.scryfall.io/art_crop/front/0/8/08b1bc46-e8be-4437-a50a-96b6f1ec4a08.jpg?1783912354",
    "effect": {
      "kind": "creature",
      "onLandfall": {
        "token": {
          "tokenKind": "clue",
          "count": 1
        }
      },
      "activated": [
        {
          "label": "{2}, Sacrificar: Compra 1 carta(s)",
          "cost": 2,
          "tap": false,
          "sacSelf": true,
          "oncePerTurn": false,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura — Humano Batedor",
    "keywordsPt": [],
    "oraclePt": "Aterrissagem (ao baixar terreno): investiga (cria 1 ficha de Pista).\n• {2}, Sacrificar: Compra 1 carta(s)."
  },
  {
    "id": "wild-wasteland",
    "scryfallId": "ca1024d6-c5f1-48f5-9081-fb90d0c46fdb",
    "name": "Wild Wasteland",
    "fullName": "Wild Wasteland",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Skip your draw step. At the beginning of your upkeep, exile the top two cards of your library. You may play those cards this turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/a/ca1024d6-c5f1-48f5-9081-fb90d0c46fdb.jpg?1783912401",
    "art": "https://cards.scryfall.io/art_crop/front/c/a/ca1024d6-c5f1-48f5-9081-fb90d0c46fdb.jpg?1783912401",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onUpkeep": {
        "draw": 2
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início do seu turno: compre 2 cartas."
  },
  {
    "id": "guardian-project",
    "scryfallId": "4e1b0ed2-dc94-471d-9ea4-1a17f3cbb81a",
    "name": "Guardian Project",
    "fullName": "Guardian Project",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{3}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever a nontoken creature you control enters, if it doesn't have the same name as another creature you control or a creature card in your graveyard, draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/e/4e1b0ed2-dc94-471d-9ea4-1a17f3cbb81a.jpg?1783912356",
    "art": "https://cards.scryfall.io/art_crop/front/4/e/4e1b0ed2-dc94-471d-9ea4-1a17f3cbb81a.jpg?1783912356",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onOtherCreatureEtb": {
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura aliada entrar em campo: compre 1 carta."
  },
  {
    "id": "keeper-of-the-accord",
    "scryfallId": "367dad7f-774a-47c2-892b-b3952dbed683",
    "name": "Keeper of the Accord",
    "fullName": "Keeper of the Accord",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Creature",
    "typeLine": "Creature — Human Soldier",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of each opponent's end step, if that player controls more creatures than you, create a 1/1 white Soldier creature token. At the beginning of each opponent's end step, if that player controls more lands than you, you may search your library for a basic Plains card, put it onto the battlefield tapped, then shuffle.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/6/367dad7f-774a-47c2-892b-b3952dbed683.jpg?1783912368",
    "art": "https://cards.scryfall.io/art_crop/front/3/6/367dad7f-774a-47c2-892b-b3952dbed683.jpg?1783912368",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Soldado",
          "power": 1,
          "toughness": 1,
          "count": 1,
          "tapped": false,
          "keywords": [],
          "color": "#f8e7b9"
        }
      }
    },
    "typeLinePt": "Criatura — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: cria 1 ficha Soldado 1/1."
  },
  {
    "id": "lethal-scheme",
    "scryfallId": "1b2c44f7-7b54-4cdf-8f53-ab78c515795b",
    "name": "Lethal Scheme",
    "fullName": "Lethal Scheme",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.) Destroy target creature or planeswalker. Each creature that convoked this spell connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/b/1b2c44f7-7b54-4cdf-8f53-ab78c515795b.jpg?1783912362",
    "art": "https://cards.scryfall.io/art_crop/front/1/b/1b2c44f7-7b54-4cdf-8f53-ab78c515795b.jpg?1783912362",
    "effect": {
      "kind": "destroy",
      "target": "creature",
      "extra": {
        "draw": 1
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo.\ncompre 1 carta."
  },
  {
    "id": "martial-coup",
    "scryfallId": "7a3f7f71-625a-46ec-bce8-6bd934f2a275",
    "name": "Martial Coup",
    "fullName": "Martial Coup",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{X}{W}{W}",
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
    "oracleText": "Create X 1/1 white Soldier creature tokens. If X is 5 or more, destroy all other creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/a/7a3f7f71-625a-46ec-bce8-6bd934f2a275.jpg?1783912367",
    "art": "https://cards.scryfall.io/art_crop/front/7/a/7a3f7f71-625a-46ec-bce8-6bd934f2a275.jpg?1783912367",
    "effect": {
      "kind": "token",
      "token": {
        "name": "Soldado",
        "power": 1,
        "toughness": 1,
        "count": 2,
        "tapped": false,
        "keywords": [],
        "color": "#f8e7b9"
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "cria 2 fichas Soldado 1/1."
  },
  {
    "id": "mechanized-production",
    "scryfallId": "40dca7cb-4724-48d6-a0e0-2cbb5a7fa4f7",
    "name": "Mechanized Production",
    "fullName": "Mechanized Production",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant artifact you control At the beginning of your upkeep, create a token that's a copy of enchanted artifact. Then if you control eight or more artifacts with the same name as one another, you win the game.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/4/0/40dca7cb-4724-48d6-a0e0-2cbb5a7fa4f7.jpg?1783912364",
    "art": "https://cards.scryfall.io/art_crop/front/4/0/40dca7cb-4724-48d6-a0e0-2cbb5a7fa4f7.jpg?1783912364",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onUpkeep": {
        "token": {
          "name": "Cópia de Mechanized Pro",
          "power": 2,
          "toughness": 2,
          "count": 1,
          "keywords": [],
          "color": "#38bdf8"
        }
      }
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nNo início do seu turno: cria 1 ficha Cópia de Mechanized Pro 2/2."
  },
  {
    "id": "nuclear-fallout",
    "scryfallId": "e717e4b0-a8c1-4411-b18a-1d17e7225503",
    "name": "Nuclear Fallout",
    "fullName": "Nuclear Fallout",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{X}{B}{B}",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Each creature gets twice -X/-X until end of turn. Each player gets X rad counters.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/7/e717e4b0-a8c1-4411-b18a-1d17e7225503.jpg?1783912408",
    "art": "https://cards.scryfall.io/art_crop/front/e/7/e717e4b0-a8c1-4411-b18a-1d17e7225503.jpg?1783912408",
    "effect": {
      "kind": "multi",
      "extra": {
        "massWeaken": 3,
        "addRadOpp": 2
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "o oponente recebe 2 marcadores de Radiação; todas as criaturas recebem -3/-3 até o final do turno."
  },
  {
    "id": "one-with-the-machine",
    "scryfallId": "0f555efc-4314-4111-8c61-9548c5bae2e0",
    "name": "One with the Machine",
    "fullName": "One with the Machine",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw cards equal to the greatest mana value among artifacts you control.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/f/0f555efc-4314-4111-8c61-9548c5bae2e0.jpg?1783912364",
    "art": "https://cards.scryfall.io/art_crop/front/0/f/0f555efc-4314-4111-8c61-9548c5bae2e0.jpg?1783912364",
    "effect": {
      "kind": "draw",
      "amount": 3,
      "scaleMaxArtifactCmc": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre cartas iguais ao maior custo de mana entre os artefatos que você controla."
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
      "kind": "multi",
      "extra": {
        "proliferate": 2
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "prolifera 2 vezes."
  },
  {
    "id": "struggle-for-project-purity",
    "scryfallId": "04c60155-9337-4ea2-b9a2-5b72d96743ff",
    "name": "Struggle for Project Purity",
    "fullName": "Struggle for Project Purity",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As this enchantment enters, choose Brotherhood or Enclave. • Brotherhood — At the beginning of your upkeep, each opponent draws a card. You draw a card for each card drawn this way. • Enclave — Whenever a player attacks you with one or more creatures, that player gets twice that many rad counters.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/4/04c60155-9337-4ea2-b9a2-5b72d96743ff.jpg?1794586181",
    "art": "https://cards.scryfall.io/art_crop/front/0/4/04c60155-9337-4ea2-b9a2-5b72d96743ff.jpg?1794586181",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onUpkeep": {
        "draw": 2
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início do seu turno: compre 2 cartas."
  },
  {
    "id": "unexpected-windfall",
    "scryfallId": "c5261d46-bf8c-4c29-8683-9a4fe4b23b8d",
    "name": "Unexpected Windfall",
    "fullName": "Unexpected Windfall",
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
    "img": "https://cards.scryfall.io/normal/front/c/5/c5261d46-bf8c-4c29-8683-9a4fe4b23b8d.jpg?1783912360",
    "art": "https://cards.scryfall.io/art_crop/front/c/5/c5261d46-bf8c-4c29-8683-9a4fe4b23b8d.jpg?1783912360",
    "effect": {
      "kind": "draw",
      "discardCost": 1,
      "amount": 2,
      "extra": {
        "token": {
          "tokenKind": "treasure",
          "count": 2
        }
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Descarte 1 carta: Compre 2 cartas.\ncria 2 fichas de Tesouro."
  },
  {
    "id": "v-a-t-s",
    "scryfallId": "512df222-0db0-4b24-9372-d0c01b181b91",
    "name": "V.A.T.S.",
    "fullName": "V.A.T.S.",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Split second (As long as this spell is on the stack, players can't cast spells or activate abilities that aren't mana abilities.) Choose any number of target creatures with equal toughness. Destroy the chosen creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/1/512df222-0db0-4b24-9372-d0c01b181b91.jpg?1783912406",
    "art": "https://cards.scryfall.io/art_crop/front/5/1/512df222-0db0-4b24-9372-d0c01b181b91.jpg?1783912406",
    "effect": {
      "kind": "wipe",
      "oneSided": true,
      "equalToughnessOpp": true
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Escolha criaturas inimigas com a mesma resistência e destrua todas elas."
  },
  {
    "id": "whirler-rogue",
    "scryfallId": "91323e0e-5384-4571-a7c0-0e2c2ed45f02",
    "name": "Whirler Rogue",
    "fullName": "Whirler Rogue",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Creature",
    "typeLine": "Creature — Human Rogue Artificer",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this creature enters, create two 1/1 colorless Thopter artifact creature tokens with flying. Tap two untapped artifacts you control: Target creature can't be blocked this turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/9/1/91323e0e-5384-4571-a7c0-0e2c2ed45f02.jpg?1783912362",
    "art": "https://cards.scryfall.io/art_crop/front/9/1/91323e0e-5384-4571-a7c0-0e2c2ed45f02.jpg?1783912362",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Tóptero",
          "power": 1,
          "toughness": 1,
          "count": 2,
          "tapped": false,
          "keywords": [
            "Flying"
          ],
          "color": "#cbd5e1"
        }
      }
    },
    "typeLinePt": "Criatura — Humano Ladino Artífice",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: cria 2 fichas Tóptero 1/1 com Voar."
  },
  {
    "id": "black-market",
    "scryfallId": "275b4c56-e17e-49ec-8946-0e95a4bfa1ae",
    "name": "Black Market",
    "fullName": "Black Market",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever a creature dies, put a charge counter on this enchantment. At the beginning of your first main phase, add {B} for each charge counter on this enchantment.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/2/7/275b4c56-e17e-49ec-8946-0e95a4bfa1ae.jpg?1783912362",
    "art": "https://cards.scryfall.io/art_crop/front/2/7/275b4c56-e17e-49ec-8946-0e95a4bfa1ae.jpg?1783912362",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onUpkeep": {
        "bonusMana": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nNo início do seu turno: adiciona +1 mana."
  },
  {
    "id": "bottle-cap-blast",
    "scryfallId": "8bdceec0-0950-4d52-86fc-d0f04e8487ce",
    "name": "Bottle-Cap Blast",
    "fullName": "Bottle-Cap Blast",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Improvise (Your artifacts can help cast this spell. Each artifact you tap after you're done activating mana abilities pays for {1}.) Bottle-Cap Blast deals 5 damage to any target. If excess damage was dealt to a permanent this way, create that many tapped Treasure tokens. (They're artifacts with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/b/8bdceec0-0950-4d52-86fc-d0f04e8487ce.jpg?1783912404",
    "art": "https://cards.scryfall.io/art_crop/front/8/b/8bdceec0-0950-4d52-86fc-d0f04e8487ce.jpg?1783912404",
    "effect": {
      "kind": "damage",
      "amount": 5,
      "target": "any",
      "extra": {
        "token": {
          "tokenKind": "treasure",
          "count": 2
        }
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Causa 5 de dano a qualquer alvo (criatura inimiga ou oponente).\ncria 2 fichas de Tesouro."
  },
  {
    "id": "grim-reaper-s-sprint",
    "scryfallId": "18e76286-9e06-42de-b322-eb8aa2cdca3a",
    "name": "Grim Reaper's Sprint",
    "fullName": "Grim Reaper's Sprint",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Morbid — This spell costs {3} less to cast if a creature died this turn. Enchant creature When this Aura enters, untap each creature you control. If it's your main phase, there is an additional combat phase after this phase. Enchanted creature gets +2/+2 and has haste.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/8/18e76286-9e06-42de-b322-eb8aa2cdca3a.jpg?1783912404",
    "art": "https://cards.scryfall.io/art_crop/front/1/8/18e76286-9e06-42de-b322-eb8aa2cdca3a.jpg?1783912404",
    "effect": {
      "kind": "allyAura",
      "power": 2,
      "toughness": 2,
      "grantKeywords": [
        "Haste"
      ],
      "untapTeamOnEtb": true
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura aliada: a criatura encantada recebe +2/+2 e Ímpeto.\nAo entrar em campo, desvira todas as criaturas que você controla."
  },
  {
    "id": "mirelurk-queen",
    "scryfallId": "6e6d1843-9e05-4cdd-ad4e-15d7913d87f7",
    "name": "Mirelurk Queen",
    "fullName": "Mirelurk Queen",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Creature — Crab Mutant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance When this creature enters, target player gets two rad counters. Whenever one or more nonland cards are milled, draw a card, then put a +1/+1 counter on this creature. This ability triggers only once each turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/e/6e6d1843-9e05-4cdd-ad4e-15d7913d87f7.jpg?1783912412",
    "art": "https://cards.scryfall.io/art_crop/front/6/e/6e6d1843-9e05-4cdd-ad4e-15d7913d87f7.jpg?1783912412",
    "effect": {
      "kind": "creature",
      "etb": {
        "addRadOpp": 2
      },
      "onMill": {
        "oncePerTurn": true,
        "draw": 1,
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Crab Mutante",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: o oponente recebe 2 marcadores de Radiação.\nSempre que cartas não de terreno forem trituradas (1×/turno): compre 1 carta; coloca marcador +1/+1 nesta criatura."
  },
  {
    "id": "stolen-strategy",
    "scryfallId": "40f0adad-207a-4504-9636-75f7ccb5b60c",
    "name": "Stolen Strategy",
    "fullName": "Stolen Strategy",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your upkeep, exile the top card of each opponent's library. Until end of turn, you may cast spells from among those exiled cards, and you may spend mana as though it were mana of any color to cast those spells.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/0/40f0adad-207a-4504-9636-75f7ccb5b60c.jpg?1783912359",
    "art": "https://cards.scryfall.io/art_crop/front/4/0/40f0adad-207a-4504-9636-75f7ccb5b60c.jpg?1783912359",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onUpkeep": {
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início do seu turno: compre 1 carta."
  },
  {
    "id": "grave-titan",
    "scryfallId": "6942178d-6e44-4801-8692-8a4007b4d060",
    "name": "Grave Titan",
    "fullName": "Grave Titan",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Creature — Giant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Deathtouch"
    ],
    "oracleText": "Deathtouch Whenever this creature enters or attacks, create two 2/2 black Zombie creature tokens.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/6/9/6942178d-6e44-4801-8692-8a4007b4d060.jpg?1783912306",
    "art": "https://cards.scryfall.io/art_crop/front/6/9/6942178d-6e44-4801-8692-8a4007b4d060.jpg?1783912306",
    "effect": {
      "kind": "creature",
      "etb": {
        "token": {
          "name": "Zumbi",
          "power": 2,
          "toughness": 2,
          "count": 2,
          "tapped": false,
          "keywords": [],
          "color": "#a855f7"
        }
      },
      "onAttack": {
        "token": {
          "name": "Zumbi",
          "power": 2,
          "toughness": 2,
          "count": 2,
          "tapped": false,
          "keywords": [],
          "color": "#a855f7"
        }
      }
    },
    "typeLinePt": "Criatura — Giant",
    "keywordsPt": [
      "Toque Mortífero"
    ],
    "oraclePt": "Toque Mortífero.\nAo entrar no campo: cria 2 fichas Zumbi 2/2.\nAo atacar: cria 2 fichas Zumbi 2/2."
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
      "kind": "reanimate",
      "openVaults": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Retorna todos os cards de artefato e encantamento dos cemitérios ao campo de batalha."
  },
  {
    "id": "screeching-scorchbeast",
    "scryfallId": "967dbb24-3073-4c33-bfdf-b3eb9e8fe443",
    "name": "Screeching Scorchbeast",
    "fullName": "Screeching Scorchbeast",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "typeLine": "Creature — Bat Mutant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 5,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Menace"
    ],
    "oracleText": "Flying, menace Whenever this creature attacks, each player gets two rad counters. Whenever one or more nonland cards are milled, you may create that many 2/2 black Zombie Mutant creature tokens. Do this only once each turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/6/967dbb24-3073-4c33-bfdf-b3eb9e8fe443.jpg?1783912407",
    "art": "https://cards.scryfall.io/art_crop/front/9/6/967dbb24-3073-4c33-bfdf-b3eb9e8fe443.jpg?1783912407",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "addRadOpp": 2
      },
      "onMill": {
        "oncePerTurn": true,
        "token": {
          "name": "Zumbi Mutante",
          "power": 2,
          "toughness": 2,
          "count": 1,
          "color": "#a855f7"
        }
      }
    },
    "typeLinePt": "Criatura — Bat Mutante",
    "keywordsPt": [
      "Voar",
      "Ameaçar"
    ],
    "oraclePt": "Voar, Ameaçar.\nAo atacar: o oponente recebe 2 marcadores de Radiação.\nSempre que cartas não de terreno forem trituradas (1×/turno): cria 1 ficha Zumbi Mutante 2/2."
  },
  {
    "id": "hour-of-reckoning",
    "scryfallId": "ca614808-4e09-4839-ae80-7c3ea6cf61fd",
    "name": "Hour of Reckoning",
    "fullName": "Hour of Reckoning",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{4}{W}{W}{W}",
    "mana": {
      "W": 3,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 4
    },
    "cmc": 7,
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
    "oracleText": "Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.) Destroy all nontoken creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/a/ca614808-4e09-4839-ae80-7c3ea6cf61fd.jpg?1783912370",
    "art": "https://cards.scryfall.io/art_crop/front/c/a/ca614808-4e09-4839-ae80-7c3ea6cf61fd.jpg?1783912370",
    "effect": {
      "kind": "wipe",
      "nonTokenOnly": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas que não sejam fichas."
  },
  {
    "id": "hullbreaker-horror",
    "scryfallId": "9c19303a-89eb-4d05-bc0a-13a7e283d408",
    "name": "Hullbreaker Horror",
    "fullName": "Hullbreaker Horror",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
    "manaCost": "{5}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 5
    },
    "cmc": 7,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Creature — Kraken Horror",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 7,
    "toughness": 8,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash This spell can't be countered. Whenever you cast a spell, choose up to one — • Return target spell you don't control to its owner's hand. • Return target nonland permanent to its owner's hand.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/c/9c19303a-89eb-4d05-bc0a-13a7e283d408.jpg?1783912305",
    "art": "https://cards.scryfall.io/art_crop/front/9/c/9c19303a-89eb-4d05-bc0a-13a7e283d408.jpg?1783912305",
    "effect": {
      "kind": "creature",
      "onCastSpell": {
        "bounceOpp": 1
      }
    },
    "typeLinePt": "Criatura — Kraken Horror",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nSempre que você conjurar uma mágica: devolve uma criatura inimiga para a mão do dono."
  },
  {
    "id": "blasphemous-act",
    "scryfallId": "de9c16b7-63c2-4071-9117-184cb1a04f14",
    "name": "Blasphemous Act",
    "fullName": "Blasphemous Act",
    "collab": "Fallout",
    "set": "PIP",
    "setName": "Fallout",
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
    "img": "https://cards.scryfall.io/normal/front/d/e/de9c16b7-63c2-4071-9117-184cb1a04f14.jpg?1783912360",
    "art": "https://cards.scryfall.io/art_crop/front/d/e/de9c16b7-63c2-4071-9117-184cb1a04f14.jpg?1783912360",
    "effect": {
      "kind": "wipe",
      "damageAll": 13
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Causa 13 pontos de dano a cada criatura no campo de batalha (custa {1} a menos por criatura em campo)."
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
    "id": "authority-of-the-consuls",
    "scryfallId": "53e3fa87-8de0-4e3a-90bf-780dd0a9fb48",
    "name": "Authority of the Consuls",
    "fullName": "Authority of the Consuls",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Creatures your opponents control enter tapped. Whenever a creature an opponent controls enters, you gain 1 life.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/3/53e3fa87-8de0-4e3a-90bf-780dd0a9fb48.jpg?1783906294",
    "art": "https://cards.scryfall.io/art_crop/front/5/3/53e3fa87-8de0-4e3a-90bf-780dd0a9fb48.jpg?1783906294",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "oppPermanentsEnterTapped": "creatures",
      "onOppCreatureEtb": {
        "heal": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "As criaturas que seus oponentes controlam entram no campo de batalha viradas.\nSempre que uma criatura inimiga entrar em campo: você ganha +1 PV."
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
    "id": "dispatch",
    "scryfallId": "2ecc0fcb-9141-465c-90b1-7652d3c9a4ab",
    "name": "Dispatch",
    "fullName": "Dispatch",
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
    "oracleText": "Tap target creature. Metalcraft — If you control three or more artifacts, exile that creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/2/e/2ecc0fcb-9141-465c-90b1-7652d3c9a4ab.jpg?1783906290",
    "art": "https://cards.scryfall.io/art_crop/front/2/e/2ecc0fcb-9141-465c-90b1-7652d3c9a4ab.jpg?1783906290",
    "effect": {
      "kind": "multi",
      "extra": {
        "tapOpp": 1
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "vira até 1 criatura inimiga."
  },
  {
    "id": "hardened-scales",
    "scryfallId": "1219d294-22b3-45de-91d9-8d80e27c2fd6",
    "name": "Hardened Scales",
    "fullName": "Hardened Scales",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/2/1219d294-22b3-45de-91d9-8d80e27c2fd6.jpg?1783906258",
    "art": "https://cards.scryfall.io/art_crop/front/1/2/1219d294-22b3-45de-91d9-8d80e27c2fd6.jpg?1783906258",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "counterBonus": 1
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Se um ou mais marcadores +1/+1 seriam colocados em uma criatura que você controla, coloque essa quantidade mais +1 marcador adicional."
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
    "oraclePt": "Exila a criatura inimiga alvo."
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
    "oraclePt": "Retorna uma criatura do seu cemitério para o campo de batalha."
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
      "kind": "creature",
      "onLandfall": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Ave",
    "keywordsPt": [],
    "oraclePt": "Aterrissagem (ao baixar terreno): coloca marcador +1/+1 nesta criatura."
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
      "drawOnDeath": 2,
      "onDies": {
        "draw": 2
      }
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {1}: A criatura equipada recebe +1/-1.\nQuando a criatura equipada morrer, compre 2 cartas.\nQuando esta permanente morrer: compre 2 cartas."
  },
  {
    "id": "stitcher-s-supplier",
    "scryfallId": "fa6c734a-672b-44cb-9232-5688e3534ccc",
    "name": "Stitcher's Supplier",
    "fullName": "Stitcher's Supplier",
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
    "type": "Creature",
    "typeLine": "Creature — Zombie",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this creature enters or dies, mill three cards. (Put the top three cards of your library into your graveyard.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/f/a/fa6c734a-672b-44cb-9232-5688e3534ccc.jpg?1783906265",
    "art": "https://cards.scryfall.io/art_crop/front/f/a/fa6c734a-672b-44cb-9232-5688e3534ccc.jpg?1783906265",
    "effect": {
      "kind": "creature",
      "etb": {
        "millSelf": 3
      },
      "onDies": {
        "millSelf": 3
      }
    },
    "typeLinePt": "Criatura — Zumbi",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: tritura 3 cartas.\nQuando esta permanente morrer: tritura 3 cartas."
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
    "oraclePt": "Exila a criatura inimiga alvo. O controlador dela ganha vida igual ao poder da criatura."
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
    "oraclePt": "Destrói a criatura inimiga alvo."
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
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha."
  },
  {
    "id": "incubation-druid",
    "scryfallId": "348d4546-3da5-4f78-82f3-9a79d2f9b0d1",
    "name": "Incubation Druid",
    "fullName": "Incubation Druid",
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
    "typeLine": "Creature — Elf Druid",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 0,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add one mana of any type that a land you control could produce. If this creature has a +1/+1 counter on it, add three mana of that type instead. {3}{G}{G}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/4/348d4546-3da5-4f78-82f3-9a79d2f9b0d1.jpg?1783906258",
    "art": "https://cards.scryfall.io/art_crop/front/3/4/348d4546-3da5-4f78-82f3-9a79d2f9b0d1.jpg?1783906258",
    "effect": {
      "kind": "manaDork",
      "color": "ANY",
      "amount": 1,
      "counterBoostMana": 3,
      "activated": [
        {
          "label": "{5}: Adaptar 3 (+3/+3 marcadores, passa a gerar 3 manas)",
          "cost": 5,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "buffSelf": [
            3,
            3
          ]
        }
      ]
    },
    "typeLinePt": "Criatura — Elfo Druida",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor (ou 3 manas se tiver marcador +1/+1).\n• {5}: Adaptar 3 (+3/+3 marcadores, passa a gerar 3 manas)."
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
        "Haste"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {0}: A criatura equipada recebe +1/+0 e Ímpeto."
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
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha."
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
    "oraclePt": "Compre 2 cartas. Você perde 2 PV."
  },
  {
    "id": "puresteel-paladin",
    "scryfallId": "b7f768ce-e30e-4da6-a2e3-3e67315b1766",
    "name": "Puresteel Paladin",
    "fullName": "Puresteel Paladin",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "typeLine": "Creature — Human Knight",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever an Equipment you control enters, you may draw a card. Metalcraft — Equipment you control have equip {0} as long as you control three or more artifacts.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/7/b7f768ce-e30e-4da6-a2e3-3e67315b1766.jpg?1783906284",
    "art": "https://cards.scryfall.io/art_crop/front/b/7/b7f768ce-e30e-4da6-a2e3-3e67315b1766.jpg?1783906284",
    "effect": {
      "kind": "creature",
      "onEquipmentEtb": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura — Humano Cavaleiro",
    "keywordsPt": [],
    "oraclePt": "Metalurgia — Seus Equipamentos têm Equipar {0} enquanto você controlar 3 ou mais artefatos.\nSempre que um Equipamento entrar sob seu controle: compre 1 carta."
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
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha."
  },
  {
    "id": "sabotender",
    "scryfallId": "12df1295-8b08-4c8e-bac9-55b4f514c0be",
    "name": "Sabotender",
    "fullName": "Sabotender",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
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
    "typeLine": "Creature — Plant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Reach"
    ],
    "oracleText": "Reach Landfall — Whenever a land you control enters, this creature deals 1 damage to each opponent.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/2/12df1295-8b08-4c8e-bac9-55b4f514c0be.jpg?1783906599",
    "art": "https://cards.scryfall.io/art_crop/front/1/2/12df1295-8b08-4c8e-bac9-55b4f514c0be.jpg?1783906599",
    "effect": {
      "kind": "creature",
      "onLandfall": {
        "damageOpp": 1
      }
    },
    "typeLinePt": "Criatura — Plant",
    "keywordsPt": [
      "Alcance"
    ],
    "oraclePt": "Alcance.\nAterrissagem (ao baixar terreno): causa 1 de dano ao oponente."
  },
  {
    "id": "snapcaster-mage",
    "scryfallId": "4790a887-26dd-4a5f-9b85-10346cb6328b",
    "name": "Snapcaster Mage",
    "fullName": "Snapcaster Mage",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Creature",
    "typeLine": "Creature — Human Wizard",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash When this creature enters, target instant or sorcery card in your graveyard gains flashback until end of turn. The flashback cost is equal to its mana cost. (You may cast that card from your graveyard for its flashback cost. Then exile it.)",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/4/7/4790a887-26dd-4a5f-9b85-10346cb6328b.jpg?1783904647",
    "art": "https://cards.scryfall.io/art_crop/front/4/7/4790a887-26dd-4a5f-9b85-10346cb6328b.jpg?1783904647",
    "effect": {
      "kind": "creature",
      "etb": {
        "recastSpellFromGrave": true
      }
    },
    "typeLinePt": "Criatura — Humano Mago",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo: reconjura gratuitamente uma mágica instantânea ou feitiço do seu cemitério (exilando-a)."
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
        "Haste",
        "Hexproof"
      ]
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {1}: A criatura equipada recebe +1/+1 e Ímpeto, Resistência à Magia."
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
    "oraclePt": "Escolha até 1 terreno do seu grimório e coloque direto no campo de batalha."
  },
  {
    "id": "archaeomancer-s-map",
    "scryfallId": "c6ff5063-c93f-4b21-8d08-ab0e8e046d39",
    "name": "Archaeomancer's Map",
    "fullName": "Archaeomancer's Map",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this artifact enters, search your library for up to two basic Plains cards, reveal them, put them into your hand, then shuffle. Whenever a land an opponent controls enters, if that player controls more lands than you, you may put a land card from your hand onto the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/6/c6ff5063-c93f-4b21-8d08-ab0e8e046d39.jpg?1783906295",
    "art": "https://cards.scryfall.io/art_crop/front/c/6/c6ff5063-c93f-4b21-8d08-ab0e8e046d39.jpg?1783906295",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha: compre 1 carta."
  },
  {
    "id": "bastion-of-remembrance",
    "scryfallId": "68846892-3cdb-4a17-aef7-dd7a3aed22ff",
    "name": "Bastion of Remembrance",
    "fullName": "Bastion of Remembrance",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this enchantment enters, create a 1/1 white Human Soldier creature token. Whenever a creature you control dies, each opponent loses 1 life and you gain 1 life.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/6/8/68846892-3cdb-4a17-aef7-dd7a3aed22ff.jpg?1783906272",
    "art": "https://cards.scryfall.io/art_crop/front/6/8/68846892-3cdb-4a17-aef7-dd7a3aed22ff.jpg?1783906272",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "etb": {
        "token": {
          "name": "Humano Soldado",
          "power": 1,
          "toughness": 1,
          "count": 1,
          "tapped": false,
          "keywords": [],
          "color": "#f8e7b9"
        }
      },
      "onOtherDies": {
        "drain": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo entrar no campo: cria 1 ficha Humano Soldado 1/1.\nSempre que outra criatura morrer: drena 1 PV do oponente."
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
      "drawOnHit": true,
      "onCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Artefato — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +3/+2 e Iniciativa.\nAo causar dano de combate ao oponente: compre 1 carta."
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
    "oraclePt": "Destrói a criatura inimiga alvo."
  },
  {
    "id": "chasm-skulker",
    "scryfallId": "886ce333-44d7-458e-a3bb-a58d1d7fc69b",
    "name": "Chasm Skulker",
    "fullName": "Chasm Skulker",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "typeLine": "Creature — Squid Horror",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you draw a card, put a +1/+1 counter on this creature. When this creature dies, create X 1/1 blue Squid creature tokens with islandwalk, where X is the number of +1/+1 counters on this creature. (They can't be blocked as long as defending player controls an Island.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/8/886ce333-44d7-458e-a3bb-a58d1d7fc69b.jpg?1783906278",
    "art": "https://cards.scryfall.io/art_crop/front/8/8/886ce333-44d7-458e-a3bb-a58d1d7fc69b.jpg?1783906278",
    "effect": {
      "kind": "creature",
      "onDrawCard": {
        "buffSelf": [
          1,
          1
        ]
      },
      "onDies": {
        "token": {
          "name": "Lula",
          "power": 1,
          "toughness": 1,
          "count": 2,
          "color": "#38bdf8"
        }
      }
    },
    "typeLinePt": "Criatura — Squid Horror",
    "keywordsPt": [],
    "oraclePt": "Sempre que você comprar uma carta: coloca marcador +1/+1 nesta criatura.\nQuando esta permanente morrer: cria 2 fichas Lula 1/1."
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
    "oraclePt": "Escolha até 2 terrenos do seu grimório: coloque 1 no campo de batalha e 1 na sua mão."
  },
  {
    "id": "inspiring-call",
    "scryfallId": "be938240-214d-4726-ba2a-aaedc5bbe7ba",
    "name": "Inspiring Call",
    "fullName": "Inspiring Call",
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
    "img": "https://cards.scryfall.io/normal/front/b/e/be938240-214d-4726-ba2a-aaedc5bbe7ba.jpg?1783906256",
    "art": "https://cards.scryfall.io/art_crop/front/b/e/be938240-214d-4726-ba2a-aaedc5bbe7ba.jpg?1783906256",
    "effect": {
      "kind": "multi",
      "extra": {
        "draw": 1,
        "grantKeywordsSelf": [
          "Indestructible"
        ]
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "compre 1 carta; concede Indestrutível até o final do turno."
  },
  {
    "id": "laughing-mad",
    "scryfallId": "cd5b9daf-6325-4eb4-a069-4a8cc7807884",
    "name": "Laughing Mad",
    "fullName": "Laughing Mad",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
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
    "oracleText": "As an additional cost to cast this spell, discard a card. Draw two cards. Flashback {3}{R} (You may cast this card from your graveyard for its flashback cost and any additional costs. Then exile it.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/c/d/cd5b9daf-6325-4eb4-a069-4a8cc7807884.jpg?1783906603",
    "art": "https://cards.scryfall.io/art_crop/front/c/d/cd5b9daf-6325-4eb4-a069-4a8cc7807884.jpg?1783906603",
    "effect": {
      "kind": "draw",
      "discardCost": 1,
      "amount": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Descarte 1 carta: Compre 2 cartas."
  },
  {
    "id": "morbid-opportunist",
    "scryfallId": "44b14a83-ba66-4c94-8b67-ebe577024532",
    "name": "Morbid Opportunist",
    "fullName": "Morbid Opportunist",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "typeLine": "Creature — Human Rogue",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever one or more other creatures die, draw a card. This ability triggers only once each turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/4/44b14a83-ba66-4c94-8b67-ebe577024532.jpg?1783906271",
    "art": "https://cards.scryfall.io/art_crop/front/4/4/44b14a83-ba66-4c94-8b67-ebe577024532.jpg?1783906271",
    "effect": {
      "kind": "creature",
      "onOtherDies": {
        "oncePerTurn": true,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura — Humano Ladino",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura morrer: compre 1 carta."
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
    "id": "professional-face-breaker",
    "scryfallId": "d5a53791-d4e9-49e9-9daf-c8b378925afe",
    "name": "Professional Face-Breaker",
    "fullName": "Professional Face-Breaker",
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
    "type": "Creature",
    "typeLine": "Creature — Human Warrior",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Menace"
    ],
    "oracleText": "Menace Whenever one or more creatures you control deal combat damage to a player, create a Treasure token. Sacrifice a Treasure: Exile the top card of your library. You may play that card this turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/5/d5a53791-d4e9-49e9-9daf-c8b378925afe.jpg?1783906267",
    "art": "https://cards.scryfall.io/art_crop/front/d/5/d5a53791-d4e9-49e9-9daf-c8b378925afe.jpg?1783906267",
    "effect": {
      "kind": "creature",
      "onTeamCombatDamage": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura — Humano Guerreiro",
    "keywordsPt": [
      "Ameaçar"
    ],
    "oraclePt": "Ameaçar.\nSempre que uma criatura sua causar dano de combate ao oponente: cria 1 ficha de Tesouro."
  },
  {
    "id": "propaganda",
    "scryfallId": "8fdbe10e-4a5c-43ee-abb5-20a8d5be9727",
    "name": "Propaganda",
    "fullName": "Propaganda",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Creatures can't attack you unless their controller pays {2} for each creature they control that's attacking you.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/f/8fdbe10e-4a5c-43ee-abb5-20a8d5be9727.jpg?1783906281",
    "art": "https://cards.scryfall.io/art_crop/front/8/f/8fdbe10e-4a5c-43ee-abb5-20a8d5be9727.jpg?1783906281",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onUpkeep": {
        "tapOpp": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início do seu turno: vira até 1 criatura inimiga."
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
    "oraclePt": "Ao entrar no campo: busca 1 terreno básico para o campo de batalha."
  },
  {
    "id": "anger",
    "scryfallId": "484ade24-6c2c-4f7e-b561-da802a80e0bb",
    "name": "Anger",
    "fullName": "Anger",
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
    "typeLine": "Creature — Incarnation",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Haste"
    ],
    "oracleText": "Haste As long as this card is in your graveyard and you control a Mountain, creatures you control have haste.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/8/484ade24-6c2c-4f7e-b561-da802a80e0bb.jpg?1783906264",
    "art": "https://cards.scryfall.io/art_crop/front/4/8/484ade24-6c2c-4f7e-b561-da802a80e0bb.jpg?1783906264",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Incarnation",
    "keywordsPt": [
      "Ímpeto"
    ],
    "oraclePt": "Ímpeto.\nEnquanto Anger estiver no seu cemitério e você controlar um terreno/Montanha, todas as criaturas que você controla têm Ímpeto."
  },
  {
    "id": "archmage-emeritus",
    "scryfallId": "e85c555a-f034-4c79-92d8-610527d16529",
    "name": "Archmage Emeritus",
    "fullName": "Archmage Emeritus",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Creature",
    "typeLine": "Creature — Human Wizard",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Magecraft — Whenever you cast or copy an instant or sorcery spell, draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/8/e85c555a-f034-4c79-92d8-610527d16529.jpg?1783906279",
    "art": "https://cards.scryfall.io/art_crop/front/e/8/e85c555a-f034-4c79-92d8-610527d16529.jpg?1783906279",
    "effect": {
      "kind": "creature",
      "onCastSpell": {
        "draw": 1,
        "onlyInstantSorcery": true
      }
    },
    "typeLinePt": "Criatura — Humano Mago",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica instantânea ou feitiço: compre 1 carta."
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
      "discardCost": 1,
      "amount": 2,
      "extra": {
        "token": {
          "tokenKind": "treasure",
          "count": 2
        }
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Descarte 1 carta: Compre 2 cartas.\ncria 2 fichas de Tesouro."
  },
  {
    "id": "clever-concealment",
    "scryfallId": "4836e220-5c89-49fc-8918-a51adf026ab4",
    "name": "Clever Concealment",
    "fullName": "Clever Concealment",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.) Any number of target nonland permanents you control phase out. (Treat them and anything attached to them as though they don't exist until your next turn.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/8/4836e220-5c89-49fc-8918-a51adf026ab4.jpg?1783906290",
    "art": "https://cards.scryfall.io/art_crop/front/4/8/4836e220-5c89-49fc-8918-a51adf026ab4.jpg?1783906290",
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
    "id": "exsanguinate",
    "scryfallId": "333c8e71-fe90-408c-aabd-c5b7d83d0f03",
    "name": "Exsanguinate",
    "fullName": "Exsanguinate",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{X}{B}{B}",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Each opponent loses X life. You gain life equal to the life lost this way.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/3/3/333c8e71-fe90-408c-aabd-c5b7d83d0f03.jpg?1783906272",
    "art": "https://cards.scryfall.io/art_crop/front/3/3/333c8e71-fe90-408c-aabd-c5b7d83d0f03.jpg?1783906272",
    "effect": {
      "kind": "multi",
      "extra": {
        "drain": 4
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "drena 4 PV do oponente."
  },
  {
    "id": "forgotten-ancient",
    "scryfallId": "de0f3be6-4e5b-4186-af49-fe3dadadcd01",
    "name": "Forgotten Ancient",
    "fullName": "Forgotten Ancient",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{3}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Creature",
    "typeLine": "Creature — Elemental",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 0,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever a player casts a spell, you may put a +1/+1 counter on this creature. At the beginning of your upkeep, you may move any number of +1/+1 counters from this creature onto other creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/e/de0f3be6-4e5b-4186-af49-fe3dadadcd01.jpg?1783906259",
    "art": "https://cards.scryfall.io/art_crop/front/d/e/de0f3be6-4e5b-4186-af49-fe3dadadcd01.jpg?1783906259",
    "effect": {
      "kind": "creature",
      "onCastSpell": {
        "buffSelf": [
          1,
          1
        ]
      },
      "onOppCastSpell": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Elemental",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica: coloca marcador +1/+1 nesta criatura.\nSempre que o oponente conjurar uma mágica: coloca marcador +1/+1 nesta criatura."
  },
  {
    "id": "harmonize",
    "scryfallId": "978410dd-aace-4a70-8028-6dd11c14156e",
    "name": "Harmonize",
    "fullName": "Harmonize",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{2}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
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
    "oracleText": "Draw three cards.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/9/7/978410dd-aace-4a70-8028-6dd11c14156e.jpg?1783906259",
    "art": "https://cards.scryfall.io/art_crop/front/9/7/978410dd-aace-4a70-8028-6dd11c14156e.jpg?1783906259",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "pitiless-plunderer",
    "scryfallId": "8ba8b02a-8a05-40cd-8b83-51fd0cc0a7a5",
    "name": "Pitiless Plunderer",
    "fullName": "Pitiless Plunderer",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "typeLine": "Creature — Human Pirate",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever another creature you control dies, create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/b/8ba8b02a-8a05-40cd-8b83-51fd0cc0a7a5.jpg?1783906270",
    "art": "https://cards.scryfall.io/art_crop/front/8/b/8ba8b02a-8a05-40cd-8b83-51fd0cc0a7a5.jpg?1783906270",
    "effect": {
      "kind": "creature",
      "onOtherDies": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura — Humano Pirata",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura morrer: cria 1 ficha de Tesouro."
  },
  {
    "id": "pull-from-tomorrow",
    "scryfallId": "31d56cda-ee00-4037-a2e3-e17286750b0b",
    "name": "Pull from Tomorrow",
    "fullName": "Pull from Tomorrow",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{X}{U}{U}",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw X cards, then discard a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/1/31d56cda-ee00-4037-a2e3-e17286750b0b.jpg?1783906275",
    "art": "https://cards.scryfall.io/art_crop/front/3/1/31d56cda-ee00-4037-a2e3-e17286750b0b.jpg?1783906275",
    "effect": {
      "kind": "draw",
      "amount": 3,
      "discardAfter": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 3 cartas. Depois descarte 1 carta."
  },
  {
    "id": "rite-of-replication",
    "scryfallId": "e1d1c0ab-6f75-4144-baab-59b2194742f9",
    "name": "Rite of Replication",
    "fullName": "Rite of Replication",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Kicker {5} (You may pay an additional {5} as you cast this spell.) Create a token that's a copy of target creature. If this spell was kicked, create five of those tokens instead.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/1/e1d1c0ab-6f75-4144-baab-59b2194742f9.jpg?1783906278",
    "art": "https://cards.scryfall.io/art_crop/front/e/1/e1d1c0ab-6f75-4144-baab-59b2194742f9.jpg?1783906278",
    "effect": {
      "kind": "token",
      "token": {
        "name": "Cópia de Rite of Replic",
        "power": 2,
        "toughness": 2,
        "count": 1,
        "keywords": [],
        "color": "#38bdf8"
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "cria 1 ficha Cópia de Rite of Replic 2/2."
  },
  {
    "id": "snuff-out",
    "scryfallId": "a3b1fc65-3620-4052-a1f8-1779d95029c7",
    "name": "Snuff Out",
    "fullName": "Snuff Out",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "If you control a Swamp, you may pay 4 life rather than pay this spell's mana cost. Destroy target nonblack creature. It can't be regenerated.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/a/3/a3b1fc65-3620-4052-a1f8-1779d95029c7.jpg?1783906269",
    "art": "https://cards.scryfall.io/art_crop/front/a/3/a3b1fc65-3620-4052-a1f8-1779d95029c7.jpg?1783906269",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo."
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
      },
      "onDies": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Artefato — Golem",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; busca 1 terreno básico para o campo de batalha.\nQuando esta permanente morrer: compre 1 carta."
  },
  {
    "id": "syphon-mind",
    "scryfallId": "601be092-2353-4b86-ac01-e8fbdbed29b7",
    "name": "Syphon Mind",
    "fullName": "Syphon Mind",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Each other player discards a card. You draw a card for each card discarded this way.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/6/0/601be092-2353-4b86-ac01-e8fbdbed29b7.jpg?1783906265",
    "art": "https://cards.scryfall.io/art_crop/front/6/0/601be092-2353-4b86-ac01-e8fbdbed29b7.jpg?1783906265",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "the-darkness-crystal",
    "scryfallId": "0f93b6ac-54ce-45d0-8549-19307406e6e5",
    "name": "The Darkness Crystal",
    "fullName": "The Darkness Crystal",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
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
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Black spells you cast cost {1} less to cast. If a nontoken creature an opponent controls would die, instead exile it and you gain 2 life. {4}{B}{B}, {T}: Put target creature card exiled with The Darkness Crystal onto the battlefield tapped under your control with two additional +1/+1 counters on it.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/f/0f93b6ac-54ce-45d0-8549-19307406e6e5.jpg?1783906621",
    "art": "https://cards.scryfall.io/art_crop/front/0/f/0f93b6ac-54ce-45d0-8549-19307406e6e5.jpg?1783906621",
    "effect": {
      "kind": "etbArtifact",
      "costReduction": {
        "color": "B",
        "amount": 1
      },
      "onOtherDies": {
        "heal": 2
      },
      "activated": [
        {
          "label": "{6}, {T}: Reanimar criatura com +2/+2",
          "cost": 6,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "reanimate": true,
          "buffAlly": [
            2,
            2
          ]
        }
      ]
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Mágicas pretas que você conjura custam {1} a menos.\nSempre que outra criatura morrer: você ganha +2 PV.\n• {6}, {T}: Reanimar criatura com +2/+2."
  },
  {
    "id": "the-earth-crystal",
    "scryfallId": "d585e218-3dc8-4fbd-8ad2-795fbc9b2155",
    "name": "The Earth Crystal",
    "fullName": "The Earth Crystal",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
    "manaCost": "{2}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 2
    },
    "cmc": 4,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Green spells you cast cost {1} less to cast. If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on that creature instead. {4}{G}{G}, {T}: Distribute two +1/+1 counters among one or two target creatures you control.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/5/d585e218-3dc8-4fbd-8ad2-795fbc9b2155.jpg?1783906588",
    "art": "https://cards.scryfall.io/art_crop/front/d/5/d585e218-3dc8-4fbd-8ad2-795fbc9b2155.jpg?1783906588",
    "effect": {
      "kind": "etbArtifact",
      "costReduction": {
        "color": "G",
        "amount": 1
      },
      "counterDoubler": true,
      "activated": [
        {
          "label": "{6}, {T}: Colocar +2/+2 em criatura aliada",
          "cost": 6,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "buffAlly": [
            2,
            2
          ]
        }
      ]
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Mágicas verdes que você conjura custam {1} a menos.\nSe um ou mais marcadores +1/+1 seriam colocados em uma criatura que você controla, coloque o DOBRO de marcadores em vez disso.\n• {6}, {T}: Colocar +2/+2 em criatura aliada."
  },
  {
    "id": "the-fire-crystal",
    "scryfallId": "ea430b17-2014-4b8e-b53f-43bcfc06f7cd",
    "name": "The Fire Crystal",
    "fullName": "The Fire Crystal",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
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
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Red spells you cast cost {1} less to cast. Creatures you control have haste. {4}{R}{R}, {T}: Create a token that's a copy of target creature you control. Sacrifice it at the beginning of the next end step.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/a/ea430b17-2014-4b8e-b53f-43bcfc06f7cd.jpg?1783906605",
    "art": "https://cards.scryfall.io/art_crop/front/e/a/ea430b17-2014-4b8e-b53f-43bcfc06f7cd.jpg?1783906605",
    "effect": {
      "kind": "etbArtifact",
      "costReduction": {
        "color": "R",
        "amount": 1
      },
      "staticBuff": {
        "excludeSelf": false,
        "teamPower": 0,
        "teamToughness": 0,
        "teamKeywords": [
          "Haste"
        ]
      },
      "activated": [
        {
          "label": "{6}, {T}: Criar ficha Reflexo Ígneo 3/3 com Ímpeto",
          "cost": 6,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "token": {
            "name": "Reflexo Ígneo",
            "power": 3,
            "toughness": 3,
            "keywords": [
              "Haste"
            ],
            "count": 1,
            "color": "#ef4444"
          }
        }
      ]
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Mágicas vermelhas que você conjura custam {1} a menos.\nSuas criaturas têm Ímpeto.\n• {6}, {T}: Criar ficha Reflexo Ígneo 3/3 com Ímpeto."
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
    "oraclePt": "Ímpeto.\nAo entrar no campo de batalha: cria 1 ficha Regalia (Veículo) 4/4 com Ímpeto."
  },
  {
    "id": "the-water-crystal",
    "scryfallId": "e0af8436-797b-4e1f-b21a-d8e93701c3c9",
    "name": "The Water Crystal",
    "fullName": "The Water Crystal",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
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
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Blue spells you cast cost {1} less to cast. If an opponent would mill one or more cards, they mill that many cards plus four instead. {4}{U}{U}, {T}: Each opponent mills cards equal to the number of cards in your hand.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/0/e0af8436-797b-4e1f-b21a-d8e93701c3c9.jpg?1783906626",
    "art": "https://cards.scryfall.io/art_crop/front/e/0/e0af8436-797b-4e1f-b21a-d8e93701c3c9.jpg?1783906626",
    "effect": {
      "kind": "etbArtifact",
      "costReduction": {
        "color": "U",
        "amount": 1
      },
      "oppMillBonus": 4,
      "activated": [
        {
          "label": "{6}, {T}: Oponente tritura cartas iguais à sua mão",
          "cost": 6,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "millOpp": "handSize"
        }
      ]
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Mágicas azuis que você conjura custam {1} a menos.\nSe o oponente fosse triturar uma ou mais cartas, ele tritura essa quantidade mais 4 cartas.\n• {6}, {T}: Oponente tritura cartas iguais à sua mão."
  },
  {
    "id": "the-wind-crystal",
    "scryfallId": "19bd0885-baaa-40f2-9c59-b1ea53807540",
    "name": "The Wind Crystal",
    "fullName": "The Wind Crystal",
    "collab": "Final Fantasy",
    "set": "FIN",
    "setName": "Final Fantasy",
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
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "White spells you cast cost {1} less to cast. If you would gain life, you gain twice that much life instead. {4}{W}{W}, {T}: Creatures you control gain flying and lifelink until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/9/19bd0885-baaa-40f2-9c59-b1ea53807540.jpg?1783906641",
    "art": "https://cards.scryfall.io/art_crop/front/1/9/19bd0885-baaa-40f2-9c59-b1ea53807540.jpg?1783906641",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1,
      "activated": [
        {
          "label": "{6}, {T}: Aliados ganham Flying, Lifelink",
          "cost": 6,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "grantKeywordsTeam": [
            "Flying",
            "Lifelink"
          ]
        }
      ]
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo de batalha: compre 1 carta.\n• {6}, {T}: Aliados ganham Flying, Lifelink."
  },
  {
    "id": "inexorable-tide",
    "scryfallId": "a992fad9-1dd1-47fe-b315-a62f7875f3be",
    "name": "Inexorable Tide",
    "fullName": "Inexorable Tide",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you cast a spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/9/a992fad9-1dd1-47fe-b315-a62f7875f3be.jpg?1783906279",
    "art": "https://cards.scryfall.io/art_crop/front/a/9/a992fad9-1dd1-47fe-b315-a62f7875f3be.jpg?1783906279",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onCastSpell": {
        "proliferate": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica: prolifera."
  },
  {
    "id": "austere-command",
    "scryfallId": "93e3dbd9-20f6-47a2-8246-c260b2ead9dc",
    "name": "Austere Command",
    "fullName": "Austere Command",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "oracleText": "Choose two — • Destroy all artifacts. • Destroy all enchantments. • Destroy all creatures with mana value 3 or less. • Destroy all creatures with mana value 4 or greater.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/3/93e3dbd9-20f6-47a2-8246-c260b2ead9dc.jpg?1783906292",
    "art": "https://cards.scryfall.io/art_crop/front/9/3/93e3dbd9-20f6-47a2-8246-c260b2ead9dc.jpg?1783906292",
    "effect": {
      "kind": "multi",
      "modes": [
        {
          "wipeArtifactsEnchantments": true,
          "label": "Destrói artefatos/encantamentos"
        },
        {
          "wipeArtifactsEnchantments": true,
          "label": "Destrói artefatos/encantamentos"
        },
        {
          "wipeAll": true,
          "label": "Destrói todas as criaturas"
        },
        {
          "wipeAll": true,
          "label": "Destrói todas as criaturas"
        }
      ],
      "chooseCount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha dois —\n• Destrói artefatos/encantamentos\n• Destrói artefatos/encantamentos\n• Destrói todas as criaturas\n• Destrói todas as criaturas"
  },
  {
    "id": "combustible-gearhulk",
    "scryfallId": "07cc036d-f46e-490d-adbb-d6974c4e10fd",
    "name": "Combustible Gearhulk",
    "fullName": "Combustible Gearhulk",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "typeLine": "Artifact Creature — Construct",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "First strike"
    ],
    "oracleText": "First strike When this creature enters, target opponent may have you draw three cards. If the player doesn't, you mill three cards, then this creature deals damage to that player equal to the total mana value of those cards.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/7/07cc036d-f46e-490d-adbb-d6974c4e10fd.jpg?1783906264",
    "art": "https://cards.scryfall.io/art_crop/front/0/7/07cc036d-f46e-490d-adbb-d6974c4e10fd.jpg?1783906264",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1
      }
    },
    "typeLinePt": "Criatura Artefato — Constructo",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa.\nAo entrar no campo: compre 1 carta."
  },
  {
    "id": "farewell",
    "scryfallId": "4d8b6418-da30-4c68-b87c-3936eb77620c",
    "name": "Farewell",
    "fullName": "Farewell",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "oracleText": "Choose one or more — • Exile all artifacts. • Exile all creatures. • Exile all enchantments. • Exile all graveyards.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/d/4d8b6418-da30-4c68-b87c-3936eb77620c.jpg?1783906289",
    "art": "https://cards.scryfall.io/art_crop/front/4/d/4d8b6418-da30-4c68-b87c-3936eb77620c.jpg?1783906289",
    "effect": {
      "kind": "multi",
      "modes": [
        {
          "wipeArtifactsEnchantments": true,
          "label": "Destrói artefatos/encantamentos"
        },
        {
          "wipeAll": true,
          "label": "Destrói todas as criaturas"
        },
        {
          "wipeArtifactsEnchantments": true,
          "label": "Destrói artefatos/encantamentos"
        },
        {
          "exileGraveyards": true,
          "label": "Ativar efeito"
        }
      ],
      "chooseCount": "any"
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha um ou mais —\n• Destrói artefatos/encantamentos\n• Destrói todas as criaturas\n• Destrói artefatos/encantamentos\n• Ativar efeito"
  },
  {
    "id": "hellkite-tyrant",
    "scryfallId": "97ff9946-af2c-4568-847e-b828a71d0217",
    "name": "Hellkite Tyrant",
    "fullName": "Hellkite Tyrant",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "power": 6,
    "toughness": 5,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Trample"
    ],
    "oracleText": "Flying, trample Whenever this creature deals combat damage to a player, gain control of all artifacts that player controls. At the beginning of your upkeep, if you control twenty or more artifacts, you win the game.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/7/97ff9946-af2c-4568-847e-b828a71d0217.jpg?1783906264",
    "art": "https://cards.scryfall.io/art_crop/front/9/7/97ff9946-af2c-4568-847e-b828a71d0217.jpg?1783906264",
    "effect": {
      "kind": "creature"
    },
    "typeLinePt": "Criatura — Dragão",
    "keywordsPt": [
      "Voar",
      "Atropelar"
    ],
    "oraclePt": "Voar, Atropelar."
  },
  {
    "id": "sublime-epiphany",
    "scryfallId": "a71d0330-ae9b-48c4-802b-b2383958e0d4",
    "name": "Sublime Epiphany",
    "fullName": "Sublime Epiphany",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose one or more — • Counter target spell. • Counter target activated or triggered ability. • Return target nonland permanent to its owner's hand. • Create a token that's a copy of target creature you control. • Target player draws a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/7/a71d0330-ae9b-48c4-802b-b2383958e0d4.jpg?1783906277",
    "art": "https://cards.scryfall.io/art_crop/front/a/7/a71d0330-ae9b-48c4-802b-b2383958e0d4.jpg?1783906277",
    "effect": {
      "kind": "multi",
      "modes": [
        {
          "bounceOpp": true,
          "label": "Devolve criatura à mão"
        },
        {
          "bounceOpp": true,
          "label": "Devolve criatura à mão"
        },
        {
          "bounceOpp": true,
          "label": "Devolve criatura à mão"
        },
        {
          "token": {
            "name": "Cópia de Sublime Epipha",
            "power": 2,
            "toughness": 2,
            "count": 1,
            "keywords": [],
            "color": "#38bdf8"
          },
          "label": "Cria 1× Cópia de Sublime Epipha 2/2"
        },
        {
          "draw": 1,
          "label": "Compra 1 carta(s)"
        }
      ],
      "chooseCount": "any"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Escolha um ou mais —\n• Devolve criatura à mão\n• Devolve criatura à mão\n• Devolve criatura à mão\n• Cria 1× Cópia de Sublime Epipha 2/2\n• Compra 1 carta(s)"
  },
  {
    "id": "sun-titan",
    "scryfallId": "e135d544-2a3e-4b22-ae4d-6c2203769e2a",
    "name": "Sun Titan",
    "fullName": "Sun Titan",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "typeLine": "Creature — Giant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Vigilance"
    ],
    "oracleText": "Vigilance Whenever this creature enters or attacks, you may return target permanent card with mana value 3 or less from your graveyard to the battlefield.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/e/1/e135d544-2a3e-4b22-ae4d-6c2203769e2a.jpg?1783906282",
    "art": "https://cards.scryfall.io/art_crop/front/e/1/e135d544-2a3e-4b22-ae4d-6c2203769e2a.jpg?1783906282",
    "effect": {
      "kind": "creature",
      "etb": {
        "returnFromGrave": "permanent",
        "returnToBattlefield": true,
        "returnMaxCmc": 3
      },
      "onAttack": {
        "returnFromGrave": "permanent",
        "returnToBattlefield": true,
        "returnMaxCmc": 3
      }
    },
    "typeLinePt": "Criatura — Giant",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: retorna uma permanente do seu cemitério ao campo de batalha.\nAo atacar: retorna uma permanente do seu cemitério ao campo de batalha."
  },
  {
    "id": "dig-through-time",
    "scryfallId": "766b2e52-6ba1-4222-a9f4-01a2bf3e9443",
    "name": "Dig Through Time",
    "fullName": "Dig Through Time",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{6}{U}{U}",
    "mana": {
      "W": 0,
      "U": 2,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 6
    },
    "cmc": 8,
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
    "oracleText": "Delve (Each card you exile from your graveyard while casting this spell pays for {1}.) Look at the top seven cards of your library. Put two of them into your hand and the rest on the bottom of your library in any order.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/6/766b2e52-6ba1-4222-a9f4-01a2bf3e9443.jpg?1783906278",
    "art": "https://cards.scryfall.io/art_crop/front/7/6/766b2e52-6ba1-4222-a9f4-01a2bf3e9443.jpg?1783906278",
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
    "id": "vanquish-the-horde",
    "scryfallId": "5bb0f6ec-6448-40bd-a819-b828b85b2118",
    "name": "Vanquish the Horde",
    "fullName": "Vanquish the Horde",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
    "manaCost": "{6}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 6
    },
    "cmc": 8,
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
    "oracleText": "This spell costs {1} less to cast for each creature on the battlefield. Destroy all creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/b/5bb0f6ec-6448-40bd-a819-b828b85b2118.jpg?1783906281",
    "art": "https://cards.scryfall.io/art_crop/front/5/b/5bb0f6ec-6448-40bd-a819-b828b85b2118.jpg?1783906281",
    "effect": {
      "kind": "wipe",
      "oneSided": false
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas no campo de batalha."
  },
  {
    "id": "rise-of-the-dark-realms",
    "scryfallId": "953c7338-e30d-452c-89ff-0c5fca690b2f",
    "name": "Rise of the Dark Realms",
    "fullName": "Rise of the Dark Realms",
    "collab": "Final Fantasy",
    "set": "FIC",
    "setName": "Final Fantasy Commander",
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
    "oracleText": "Put all creature cards from all graveyards onto the battlefield under your control.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/9/5/953c7338-e30d-452c-89ff-0c5fca690b2f.jpg?1783906272",
    "art": "https://cards.scryfall.io/art_crop/front/9/5/953c7338-e30d-452c-89ff-0c5fca690b2f.jpg?1783906272",
    "effect": {
      "kind": "reanimate",
      "allGraveyards": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Coloca todos os cards de criatura de todos os cemitérios no campo de batalha sob seu controle."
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
        "destroyWeakest": true,
        "draw": 2,
        "destroyOpp": true
      },
      "onUpkeep": {
        "destroyOpp": true
      }
    },
    "typeLinePt": "Criatura Encantamento — Saga Dragão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: causa 4 de dano ao oponente; compre 2 cartas; destrói a criatura inimiga alvo.\nNo início do seu turno: destrói a criatura inimiga alvo."
  },
  {
    "id": "pact-of-negation",
    "scryfallId": "09535dd7-5d14-426e-8bbb-efdfe9b7543d",
    "name": "Pact of Negation",
    "fullName": "Pact of Negation",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Counter target spell. At the beginning of your next upkeep, pay {3}{U}{U}. If you don't, you lose the game.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/0/9/09535dd7-5d14-426e-8bbb-efdfe9b7543d.jpg?1783914186",
    "art": "https://cards.scryfall.io/art_crop/front/0/9/09535dd7-5d14-426e-8bbb-efdfe9b7543d.jpg?1783914186",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 0
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio)."
  },
  {
    "id": "consider",
    "scryfallId": "1668af50-abd3-4b12-974a-b19fd010dc3e",
    "name": "Consider",
    "fullName": "Consider",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Surveil 1. (Look at the top card of your library. You may put it into your graveyard.) Draw a card.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/6/1668af50-abd3-4b12-974a-b19fd010dc3e.jpg?1783915952",
    "art": "https://cards.scryfall.io/art_crop/front/1/6/1668af50-abd3-4b12-974a-b19fd010dc3e.jpg?1783915952",
    "effect": {
      "kind": "draw",
      "amount": 1,
      "millSelf": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 1 carta. Triture 1 carta."
  },
  {
    "id": "delighted-halfling",
    "scryfallId": "71384418-173a-4f77-adab-56e52fa23692",
    "name": "Delighted Halfling",
    "fullName": "Delighted Halfling",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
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
    "typeLine": "Creature — Halfling Citizen",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}: Add {C}. {T}: Add one mana of any color. Spend this mana only to cast a legendary spell, and that spell can't be countered.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/1/71384418-173a-4f77-adab-56e52fa23692.jpg?1783916276",
    "art": "https://cards.scryfall.io/art_crop/front/7/1/71384418-173a-4f77-adab-56e52fa23692.jpg?1783916276",
    "effect": {
      "kind": "manaDork",
      "color": "ANY",
      "amount": 1
    },
    "typeLinePt": "Criatura — Pequenino Cidadão",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 1 mana de qualquer cor."
  },
  {
    "id": "faithless-looting",
    "scryfallId": "57102ba6-79ab-4487-a62a-926b30682421",
    "name": "Faithless Looting",
    "fullName": "Faithless Looting",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Draw two cards, then discard two cards. Flashback {2}{R} (You may cast this card from your graveyard for its flashback cost. Then exile it.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/5/7/57102ba6-79ab-4487-a62a-926b30682421.jpg?1783915937",
    "art": "https://cards.scryfall.io/art_crop/front/5/7/57102ba6-79ab-4487-a62a-926b30682421.jpg?1783915937",
    "effect": {
      "kind": "draw",
      "amount": 2,
      "discardAfter": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas. Depois descarte 2 cartas."
  },
  {
    "id": "preordain",
    "scryfallId": "6e681c39-aa00-4c6d-b077-affe3b90bed8",
    "name": "Preordain",
    "fullName": "Preordain",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Scry 2, then draw a card. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/6/e/6e681c39-aa00-4c6d-b077-affe3b90bed8.jpg?1783915948",
    "art": "https://cards.scryfall.io/art_crop/front/6/e/6e681c39-aa00-4c6d-b077-affe3b90bed8.jpg?1783915948",
    "effect": {
      "kind": "draw",
      "amount": 1
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 1 carta."
  },
  {
    "id": "soul-s-attendant",
    "scryfallId": "8116dc0c-e994-4cfd-8049-e2c82f7c2659",
    "name": "Soul's Attendant",
    "fullName": "Soul's Attendant",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Whenever another creature enters, you may gain 1 life.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/1/8116dc0c-e994-4cfd-8049-e2c82f7c2659.jpg?1783914187",
    "art": "https://cards.scryfall.io/art_crop/front/8/1/8116dc0c-e994-4cfd-8049-e2c82f7c2659.jpg?1783914187",
    "effect": {
      "kind": "creature",
      "onOtherCreatureEtb": {
        "heal": 1
      },
      "onOppCreatureEtb": {
        "heal": 1
      }
    },
    "typeLinePt": "Criatura — Humano Clérigo",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura aliada entrar em campo: você ganha +1 PV.\nSempre que uma criatura inimiga entrar em campo: você ganha +1 PV."
  },
  {
    "id": "swan-song",
    "scryfallId": "67c5aa41-9c40-4bd3-8e74-29f216b9bc77",
    "name": "Swan Song",
    "fullName": "Swan Song",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Counter target enchantment, instant, or sorcery spell. Its controller creates a 2/2 blue Bird creature token with flying.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/7/67c5aa41-9c40-4bd3-8e74-29f216b9bc77.jpg?1783915948",
    "art": "https://cards.scryfall.io/art_crop/front/6/7/67c5aa41-9c40-4bd3-8e74-29f216b9bc77.jpg?1783915948",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 0
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio)."
  },
  {
    "id": "arcane-denial",
    "scryfallId": "7e0cc18d-c6b8-4db1-ac07-0f17ae6d6c95",
    "name": "Arcane Denial",
    "fullName": "Arcane Denial",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Counter target spell. Its controller may draw up to two cards at the beginning of the next turn's upkeep. You draw a card at the beginning of the next turn's upkeep.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/7/e/7e0cc18d-c6b8-4db1-ac07-0f17ae6d6c95.jpg?1783915955",
    "art": "https://cards.scryfall.io/art_crop/front/7/e/7e0cc18d-c6b8-4db1-ac07-0f17ae6d6c95.jpg?1783915955",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio). Compre +1 carta."
  },
  {
    "id": "borne-upon-a-wind",
    "scryfallId": "a9379675-1a32-4e2b-8aaf-5f908c595f31",
    "name": "Borne Upon a Wind",
    "fullName": "Borne Upon a Wind",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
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
    "oracleText": "You may cast spells this turn as though they had flash. Draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/9/a9379675-1a32-4e2b-8aaf-5f908c595f31.jpg?1783916321",
    "art": "https://cards.scryfall.io/art_crop/front/a/9/a9379675-1a32-4e2b-8aaf-5f908c595f31.jpg?1783916321",
    "effect": {
      "kind": "draw",
      "amount": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 1 carta."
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
      "teamPower": 0,
      "teamToughness": 0,
      "onUpkeep": {
        "ringTempts": true
      },
      "onRingTempts": {
        "lifeLoss": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Sempre que o Anel tentar você: você perde 2 PV; compre 1 carta.\nNo início do seu turno: o Anel tenta você."
  },
  {
    "id": "diabolic-intent",
    "scryfallId": "0f2917bc-d7db-4b7b-8366-6c992869603f",
    "name": "Diabolic Intent",
    "fullName": "Diabolic Intent",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "As an additional cost to cast this spell, sacrifice a creature. Search your library for a card, put that card into your hand, then shuffle.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/f/0f2917bc-d7db-4b7b-8366-6c992869603f.jpg?1783914184",
    "art": "https://cards.scryfall.io/art_crop/front/0/f/0f2917bc-d7db-4b7b-8366-6c992869603f.jpg?1783914184",
    "effect": {
      "kind": "tutor",
      "filter": "any",
      "sacCreatureCost": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Custo adicional: sacrifique uma criatura. Procure em seu grimório por um card, revele-o, coloque-o na sua mão e embaralhe."
  },
  {
    "id": "feed-the-swarm",
    "scryfallId": "029e2a27-46f2-44fa-ac7c-462c69feab95",
    "name": "Feed the Swarm",
    "fullName": "Feed the Swarm",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Destroy target creature or enchantment an opponent controls. You lose life equal to that permanent's mana value.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/0/2/029e2a27-46f2-44fa-ac7c-462c69feab95.jpg?1783915946",
    "art": "https://cards.scryfall.io/art_crop/front/0/2/029e2a27-46f2-44fa-ac7c-462c69feab95.jpg?1783915946",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo."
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
      "teamPower": 0,
      "teamToughness": 0,
      "staticBuff": {
        "excludeSelf": false,
        "teamPower": 1,
        "teamToughness": 1,
        "extraLegendaryPower": 1,
        "teamKeywords": []
      }
    },
    "typeLinePt": "Encantamento Lendário",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1 (criaturas lendárias recebem +1/+0 extra)."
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
      "equipCost": 3,
      "power": 0,
      "toughness": 0,
      "grantKeywords": [
        "First strike"
      ],
      "scaleInstSorcGrave": true,
      "onCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {3}: A criatura equipada recebe +1/+0 para cada mágica instantânea e feitiço no seu cemitério e Iniciativa.\nAo causar dano de combate ao oponente: compre 1 carta."
  },
  {
    "id": "orcish-bowmasters",
    "scryfallId": "7c024bae-5631-4e20-ac69-df392ac9e109",
    "name": "Orcish Bowmasters",
    "fullName": "Orcish Bowmasters",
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
    "typeLine": "Creature — Orc Archer",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash When this creature enters and whenever an opponent draws a card except the first one they draw in each of their draw steps, this creature deals 1 damage to any target. Then amass Orcs 1.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/c/7c024bae-5631-4e20-ac69-df392ac9e109.jpg?1783916299",
    "art": "https://cards.scryfall.io/art_crop/front/7/c/7c024bae-5631-4e20-ac69-df392ac9e109.jpg?1783916299",
    "effect": {
      "kind": "creature",
      "etb": {
        "damageOpp": 1,
        "amass": 1,
        "amassName": "Exército Orc"
      },
      "onOppExtraDraw": {
        "damageOpp": 1,
        "amass": 1,
        "amassName": "Exército Orc"
      }
    },
    "typeLinePt": "Criatura — Orc Archer",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo: causa 1 de dano ao oponente; arregimenta Exército Orc 1.\nSempre que o oponente comprar cartas extras: causa 1 de dano ao oponente; arregimenta Exército Orc 1."
  },
  {
    "id": "reprieve",
    "scryfallId": "1bd3fa8a-6c50-4f7f-9ae3-0810eec5e3db",
    "name": "Reprieve",
    "fullName": "Reprieve",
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
    "oracleText": "Return target spell to its owner's hand. Draw a card.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/1/b/1bd3fa8a-6c50-4f7f-9ae3-0810eec5e3db.jpg?1783916330",
    "art": "https://cards.scryfall.io/art_crop/front/1/b/1bd3fa8a-6c50-4f7f-9ae3-0810eec5e3db.jpg?1783916330",
    "effect": {
      "kind": "counterOrBounce",
      "draw": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio). Compre +1 carta."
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
      "kind": "flicker",
      "ringTempts": true
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Exila e retorna sua criatura aliada ao campo de batalha desvirada (reativando seus efeitos de entrada). O Anel tenta você."
  },
  {
    "id": "thrill-of-possibility",
    "scryfallId": "7f81cdab-2a4e-4518-bfc3-7ccda8f2e806",
    "name": "Thrill of Possibility",
    "fullName": "Thrill of Possibility",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "As an additional cost to cast this spell, discard a card. Draw two cards.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/7/f/7f81cdab-2a4e-4518-bfc3-7ccda8f2e806.jpg?1783915927",
    "art": "https://cards.scryfall.io/art_crop/front/7/f/7f81cdab-2a4e-4518-bfc3-7ccda8f2e806.jpg?1783915927",
    "effect": {
      "kind": "draw",
      "discardCost": 1,
      "amount": 2
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Descarte 1 carta: Compre 2 cartas."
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
      "power": 3,
      "toughness": 1,
      "onAttack": {
        "token": {
          "name": "Espírito",
          "power": 1,
          "toughness": 1,
          "count": 2,
          "tapped": true,
          "keywords": [
            "Flying"
          ],
          "color": "#f8e7b9"
        }
      }
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {2}: A criatura equipada recebe +3/+1.\nSempre que a criatura equipada/encantada atacar: cria 2 fichas Espírito 1/1 com Voar."
  },
  {
    "id": "beast-within",
    "scryfallId": "2baf505b-ea99-470b-ac87-fd4fb8f5f322",
    "name": "Beast Within",
    "fullName": "Beast Within",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Destroy target permanent. Its controller creates a 3/3 green Beast creature token.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/2/b/2baf505b-ea99-470b-ac87-fd4fb8f5f322.jpg?1783915927",
    "art": "https://cards.scryfall.io/art_crop/front/2/b/2baf505b-ea99-470b-ac87-fd4fb8f5f322.jpg?1783915927",
    "effect": {
      "kind": "destroy",
      "target": "creature",
      "oppBeastToken": true
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo. O controlador dela cria uma ficha de Fera 3/3."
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
      "equipCost": 3,
      "power": 0,
      "toughness": 0,
      "grantKeywords": [
        "Hexproof"
      ],
      "onAttack": {
        "unblockableSelf": true,
        "draw": 1,
        "lifeLoss": 1
      }
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [],
    "oraclePt": "Equipar {3}: A criatura equipada recebe Resistência à Magia.\nSempre que a criatura equipada/encantada atacar: você perde 1 PV; compre 1 carta; torna-se imbloqueável neste turno."
  },
  {
    "id": "combat-celebrant",
    "scryfallId": "0be1c60b-511b-4d88-93d3-7910c082245a",
    "name": "Combat Celebrant",
    "fullName": "Combat Celebrant",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "typeLine": "Creature — Human Warrior",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 4,
    "toughness": 1,
    "loyalty": null,
    "keywords": [],
    "oracleText": "If this creature hasn't been exerted this turn, you may exert it as it attacks. When you do, untap all other creatures you control and after this phase, there is an additional combat phase. (An exerted creature won't untap during your next untap step.)",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/b/0be1c60b-511b-4d88-93d3-7910c082245a.jpg?1783915939",
    "art": "https://cards.scryfall.io/art_crop/front/0/b/0be1c60b-511b-4d88-93d3-7910c082245a.jpg?1783915939",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "untapTeam": true,
        "tempBuffTeam": [
          1,
          0
        ]
      }
    },
    "typeLinePt": "Criatura — Humano Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: suas criaturas recebem +1/+0 até o final do turno; desvira todas as suas criaturas."
  },
  {
    "id": "fiery-inscription",
    "scryfallId": "8c321159-43e5-40fc-9f0c-4ecc4f6cfd20",
    "name": "Fiery Inscription",
    "fullName": "Fiery Inscription",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this enchantment enters, the Ring tempts you. Whenever you cast an instant or sorcery spell, this enchantment deals 2 damage to each opponent.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/c/8c321159-43e5-40fc-9f0c-4ecc4f6cfd20.jpg?1783916287",
    "art": "https://cards.scryfall.io/art_crop/front/8/c/8c321159-43e5-40fc-9f0c-4ecc4f6cfd20.jpg?1783916287",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onCastSpell": {
        "damageOpp": 2,
        "onlyInstantSorcery": true
      },
      "etb": {
        "ringTempts": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo entrar no campo: o Anel tenta você.\nSempre que você conjurar uma mágica instantânea ou feitiço: causa 2 de dano ao oponente."
  },
  {
    "id": "forge-anew",
    "scryfallId": "56274b88-6e3f-4538-bb0c-eb5e52a58ef3",
    "name": "Forge Anew",
    "fullName": "Forge Anew",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this enchantment enters, return target Equipment card from your graveyard to the battlefield. During your turn, you may activate equip abilities any time you could cast an instant. You may pay {0} rather than pay the equip cost of the first equip ability you activate during each of your turns.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/6/56274b88-6e3f-4538-bb0c-eb5e52a58ef3.jpg?1783916332",
    "art": "https://cards.scryfall.io/art_crop/front/5/6/56274b88-6e3f-4538-bb0c-eb5e52a58ef3.jpg?1783916332",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "freeFirstEquip": true,
      "etb": {
        "returnFromGrave": "equipment",
        "returnToBattlefield": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Você pode pagar {0} na primeira habilidade de Equipar que ativar em cada um dos seus turnos.\nAo entrar no campo: retorna um card de Equipamento do seu cemitério ao campo de batalha."
  },
  {
    "id": "guttersnipe",
    "scryfallId": "d1ade999-a59c-4594-a787-b68fbf90bbb2",
    "name": "Guttersnipe",
    "fullName": "Guttersnipe",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "typeLine": "Creature — Goblin Shaman",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you cast an instant or sorcery spell, this creature deals 2 damage to each opponent.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/d/1/d1ade999-a59c-4594-a787-b68fbf90bbb2.jpg?1783915932",
    "art": "https://cards.scryfall.io/art_crop/front/d/1/d1ade999-a59c-4594-a787-b68fbf90bbb2.jpg?1783915932",
    "effect": {
      "kind": "creature",
      "onCastSpell": {
        "damageOpp": 2,
        "onlyInstantSorcery": true
      }
    },
    "typeLinePt": "Criatura — Goblin Xamã",
    "keywordsPt": [],
    "oraclePt": "Sempre que você conjurar uma mágica instantânea ou feitiço: causa 2 de dano ao oponente."
  },
  {
    "id": "mentor-of-the-meek",
    "scryfallId": "baaf85d2-3595-45ec-8257-f7bc301d308b",
    "name": "Mentor of the Meek",
    "fullName": "Mentor of the Meek",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "typeLine": "Creature — Human Soldier",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever another creature you control with power 2 or less enters, you may pay {1}. If you do, draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/a/baaf85d2-3595-45ec-8257-f7bc301d308b.jpg?1783915961",
    "art": "https://cards.scryfall.io/art_crop/front/b/a/baaf85d2-3595-45ec-8257-f7bc301d308b.jpg?1783915961",
    "effect": {
      "kind": "creature",
      "onOtherCreatureEtb": {
        "maxPower": 2,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura aliada entrar em campo: compre 1 carta."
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
      "equipCost": 3,
      "power": 0,
      "toughness": 0,
      "grantKeywords": [
        "Indestructible"
      ],
      "etbAttachAlly": true,
      "preferLegendary": true
    },
    "typeLinePt": "Artefato Lendário — Equipamento",
    "keywordsPt": [
      "Indestrutível",
      "Lampejo"
    ],
    "oraclePt": "Indestrutível, Lampejo.\nAo entrar no campo de batalha, anexa-se automaticamente a uma criatura aliada.\nEquipar {3}: A criatura equipada recebe Indestrutível."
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
        "ringTempts": true
      },
      "onRingTempts": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Espectro Cavaleiro",
    "keywordsPt": [
      "Toque Mortífero"
    ],
    "oraclePt": "Toque Mortífero.\nAo entrar no campo: o Anel tenta você.\nSempre que o Anel tentar você: coloca marcador +1/+1 nesta criatura."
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
      "kind": "tutor",
      "filter": "any",
      "ringTempts": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Procure em seu grimório por um card, revele-o, coloque-o na sua mão e embaralhe. O Anel tenta você."
  },
  {
    "id": "rising-of-the-day",
    "scryfallId": "d4fbcac6-8ac9-44a8-9d1a-03d0799ac253",
    "name": "Rising of the Day",
    "fullName": "Rising of the Day",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Creatures you control have haste. Legendary creatures you control get +1/+0.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/d/4/d4fbcac6-8ac9-44a8-9d1a-03d0799ac253.jpg?1783916282",
    "art": "https://cards.scryfall.io/art_crop/front/d/4/d4fbcac6-8ac9-44a8-9d1a-03d0799ac253.jpg?1783916282",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "staticBuff": {
        "excludeSelf": false,
        "teamPower": 0,
        "teamToughness": 0,
        "extraLegendaryPower": 1,
        "teamKeywords": [
          "Haste"
        ]
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas têm Ímpeto (criaturas lendárias recebem +1/+0 extra)."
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
      "kind": "counterOrBounce",
      "draw": 0,
      "extra": {
        "amass": 1,
        "amassName": "Exército Orc"
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Anula o avanço inimigo devolvendo a criatura alvo para a mão do dono (ou compra 1 carta se o campo inimigo estiver vazio).\narregimenta Exército Orc 1."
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
      "kind": "draw",
      "amount": 2,
      "millSelf": 2,
      "ringTempts": true
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas. Triture 2 cartas. O Anel tenta você."
  },
  {
    "id": "shared-animosity",
    "scryfallId": "7e735f1a-3925-43f8-bc95-2cadcd44d5e0",
    "name": "Shared Animosity",
    "fullName": "Shared Animosity",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever a creature you control attacks, it gets +1/+0 until end of turn for each other attacking creature that shares a creature type with it.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/e/7e735f1a-3925-43f8-bc95-2cadcd44d5e0.jpg?1783915930",
    "art": "https://cards.scryfall.io/art_crop/front/7/e/7e735f1a-3925-43f8-bc95-2cadcd44d5e0.jpg?1783915930",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onAttack": {
        "tempBuffSelf": [
          1,
          0
        ]
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo atacar: recebe +1/+0 até o final do turno."
  },
  {
    "id": "shiny-impetus",
    "scryfallId": "a02cac8f-6d0f-439d-bd0e-e76514c1a685",
    "name": "Shiny Impetus",
    "fullName": "Shiny Impetus",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant creature Enchanted creature gets +2/+2 and is goaded. (It attacks each combat if able and attacks a player other than you if able.) Whenever enchanted creature attacks, you create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/0/a02cac8f-6d0f-439d-bd0e-e76514c1a685.jpg?1783915930",
    "art": "https://cards.scryfall.io/art_crop/front/a/0/a02cac8f-6d0f-439d-bd0e-e76514c1a685.jpg?1783915930",
    "effect": {
      "kind": "allyAura",
      "power": 2,
      "toughness": 2,
      "onAttack": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura aliada: a criatura encantada recebe +2/+2.\nSempre que a criatura equipada/encantada atacar: cria 1 ficha de Tesouro."
  },
  {
    "id": "tireless-provisioner",
    "scryfallId": "995938ee-3ba7-42c9-9e0f-76b4a105f55e",
    "name": "Tireless Provisioner",
    "fullName": "Tireless Provisioner",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "typeLine": "Creature — Elf Scout",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Landfall — Whenever a land you control enters, create a Food token or a Treasure token. (Food is an artifact with \"{2}, {T}, Sacrifice this token: You gain 3 life.\" Treasure is an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/9/9/995938ee-3ba7-42c9-9e0f-76b4a105f55e.jpg?1783915909",
    "art": "https://cards.scryfall.io/art_crop/front/9/9/995938ee-3ba7-42c9-9e0f-76b4a105f55e.jpg?1783915909",
    "effect": {
      "kind": "creature",
      "onLandfall": {
        "token": {
          "tokenKind": "food",
          "count": 1
        },
        "heal": 3
      }
    },
    "typeLinePt": "Criatura — Elfo Batedor",
    "keywordsPt": [],
    "oraclePt": "Aterrissagem (ao baixar terreno): você ganha +3 PV; cria 1 ficha de Comida."
  },
  {
    "id": "toxic-deluge",
    "scryfallId": "dc988247-1072-4e47-a656-8c5b1391dfca",
    "name": "Toxic Deluge",
    "fullName": "Toxic Deluge",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "As an additional cost to cast this spell, pay X life. All creatures get -X/-X until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/c/dc988247-1072-4e47-a656-8c5b1391dfca.jpg?1783915939",
    "art": "https://cards.scryfall.io/art_crop/front/d/c/dc988247-1072-4e47-a656-8c5b1391dfca.jpg?1783915939",
    "effect": {
      "kind": "multi",
      "extra": {
        "lifeLoss": 3,
        "massWeaken": 3
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "você perde 3 PV; todas as criaturas recebem -3/-3 até o final do turno."
  },
  {
    "id": "unbreakable-formation",
    "scryfallId": "d5da52b2-cc09-49ac-8091-737f23a77165",
    "name": "Unbreakable Formation",
    "fullName": "Unbreakable Formation",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Creatures you control gain indestructible until end of turn. Addendum — If you cast this spell during your main phase, put a +1/+1 counter on each of those creatures and they gain vigilance until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/5/d5da52b2-cc09-49ac-8091-737f23a77165.jpg?1783915958",
    "art": "https://cards.scryfall.io/art_crop/front/d/5/d5da52b2-cc09-49ac-8091-737f23a77165.jpg?1783915958",
    "effect": {
      "kind": "multi",
      "extra": {
        "buffSelf": [
          1,
          1
        ],
        "grantKeywordsTeam": [
          "Vigilance",
          "Indestructible"
        ]
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "coloca marcador +1/+1 nesta criatura; suas criaturas ganham Vigilância, Indestrutível até o final do turno."
  },
  {
    "id": "deep-analysis",
    "scryfallId": "801d2482-f35a-4155-9925-335d5f4adfd9",
    "name": "Deep Analysis",
    "fullName": "Deep Analysis",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Target player draws two cards. Flashback—{1}{U}, Pay 3 life. (You may cast this card from your graveyard for its flashback cost. Then exile it.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/8/0/801d2482-f35a-4155-9925-335d5f4adfd9.jpg?1783915950",
    "art": "https://cards.scryfall.io/art_crop/front/8/0/801d2482-f35a-4155-9925-335d5f4adfd9.jpg?1783915950",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "fact-or-fiction",
    "scryfallId": "74d189fc-48fe-40f5-ae56-34b4dfc068d0",
    "name": "Fact or Fiction",
    "fullName": "Fact or Fiction",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Reveal the top five cards of your library. An opponent separates those cards into two piles. Put one pile into your hand and the other into your graveyard.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/7/4/74d189fc-48fe-40f5-ae56-34b4dfc068d0.jpg?1783915950",
    "art": "https://cards.scryfall.io/art_crop/front/7/4/74d189fc-48fe-40f5-ae56-34b4dfc068d0.jpg?1783915950",
    "effect": {
      "kind": "draw",
      "amount": 2,
      "millSelf": 3
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas. Triture 3 cartas."
  },
  {
    "id": "mirkwood-bats",
    "scryfallId": "15f035df-784a-4dc8-b7f5-77139a4e6e99",
    "name": "Mirkwood Bats",
    "fullName": "Mirkwood Bats",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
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
    "typeLine": "Creature — Bat",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Whenever you create or sacrifice a token, each opponent loses 1 life.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/5/15f035df-784a-4dc8-b7f5-77139a4e6e99.jpg?1783916303",
    "art": "https://cards.scryfall.io/art_crop/front/1/5/15f035df-784a-4dc8-b7f5-77139a4e6e99.jpg?1783916303",
    "effect": {
      "kind": "creature",
      "onTokenCreated": {
        "damageOpp": 1
      }
    },
    "typeLinePt": "Criatura — Bat",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nSempre que você criar uma ficha: causa 1 de dano ao oponente."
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
      "teamPower": 0,
      "teamToughness": 0,
      "etb": {
        "ringTempts": true,
        "millBoth": 2
      },
      "onUpkeep": {
        "damageOpp": 3
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: o Anel tenta você; cada jogador tritura 2 cartas.\nNo início do seu turno: causa 3 de dano ao oponente."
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
      "shieldTurn": true,
      "onUpkeep": {
        "lifeLoss": 1
      },
      "activated": [
        {
          "label": "{T}: Compra 1 carta(s)",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [
      "Indestrutível"
    ],
    "oraclePt": "Indestrutível.\nAo entrar no campo de batalha: compre 2 cartas; ganhe +3 PV; proteção total contra dano até seu próximo turno.\nNo início do seu turno: você perde 1 PV.\n• {T}: Compra 1 carta(s)."
  },
  {
    "id": "fumigate",
    "scryfallId": "50a2bca4-8bac-4b8d-970e-1f438c9ee6bb",
    "name": "Fumigate",
    "fullName": "Fumigate",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy all creatures. You gain 1 life for each creature destroyed this way.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/5/0/50a2bca4-8bac-4b8d-970e-1f438c9ee6bb.jpg?1783915963",
    "art": "https://cards.scryfall.io/art_crop/front/5/0/50a2bca4-8bac-4b8d-970e-1f438c9ee6bb.jpg?1783915963",
    "effect": {
      "kind": "wipe",
      "oneSided": false,
      "extra": {
        "heal": 1
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas no campo de batalha.\nvocê ganha +1 PV."
  },
  {
    "id": "l-rien-revealed",
    "scryfallId": "0ce44270-a684-4489-9077-521456e6dfaa",
    "name": "Lórien Revealed",
    "fullName": "Lórien Revealed",
    "collab": "Lord of the Rings",
    "set": "LTR",
    "setName": "The Lord of the Rings: Tales of Middle-earth",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Draw three cards. Islandcycling {1} ({1}, Discard this card: Search your library for an Island card, reveal it, put it into your hand, then shuffle.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/0/c/0ce44270-a684-4489-9077-521456e6dfaa.jpg?1783916314",
    "art": "https://cards.scryfall.io/art_crop/front/0/c/0ce44270-a684-4489-9077-521456e6dfaa.jpg?1783916314",
    "effect": {
      "kind": "draw",
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas."
  },
  {
    "id": "mystic-confluence",
    "scryfallId": "9ba59aaf-d2f8-4f26-a58b-5245d686714d",
    "name": "Mystic Confluence",
    "fullName": "Mystic Confluence",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Choose three. You may choose the same mode more than once. • Counter target spell unless its controller pays {3}. • Return target creature to its owner's hand. • Draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/b/9ba59aaf-d2f8-4f26-a58b-5245d686714d.jpg?1783915948",
    "art": "https://cards.scryfall.io/art_crop/front/9/b/9ba59aaf-d2f8-4f26-a58b-5245d686714d.jpg?1783915948",
    "effect": {
      "kind": "multi",
      "modes": [
        {
          "bounceOpp": true,
          "label": "Devolve criatura à mão"
        },
        {
          "bounceOpp": true,
          "label": "Devolve criatura à mão"
        },
        {
          "draw": 1,
          "label": "Compra 1 carta(s)"
        }
      ],
      "chooseCount": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Escolha um —\n• Devolve criatura à mão\n• Devolve criatura à mão\n• Compra 1 carta(s)"
  },
  {
    "id": "raise-the-palisade",
    "scryfallId": "7966eb7a-0ef7-470f-9769-0d5f45f0395b",
    "name": "Raise the Palisade",
    "fullName": "Raise the Palisade",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose a creature type. Return all creatures that aren't of the chosen type to their owners' hands.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/9/7966eb7a-0ef7-470f-9769-0d5f45f0395b.jpg?1783916033",
    "art": "https://cards.scryfall.io/art_crop/front/7/9/7966eb7a-0ef7-470f-9769-0d5f45f0395b.jpg?1783916033",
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
    "id": "sanguine-bond",
    "scryfallId": "61248b5d-3f4b-4329-a1af-7252443883a0",
    "name": "Sanguine Bond",
    "fullName": "Sanguine Bond",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Whenever you gain life, target opponent loses that much life.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/1/61248b5d-3f4b-4329-a1af-7252443883a0.jpg?1783915940",
    "art": "https://cards.scryfall.io/art_crop/front/6/1/61248b5d-3f4b-4329-a1af-7252443883a0.jpg?1783915940",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onLifeGain": {
        "oppLoseEqualLife": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Sempre que você ganhar vida: o oponente perde essa mesma quantidade de pontos de vida."
  },
  {
    "id": "scourge-of-the-throne",
    "scryfallId": "89b46f36-6115-4d86-82a3-9397a123091c",
    "name": "Scourge of the Throne",
    "fullName": "Scourge of the Throne",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "oracleText": "Flying Dethrone (Whenever this creature attacks the player with the most life or tied for most life, put a +1/+1 counter on it.) Whenever this creature attacks for the first time each turn, if it's attacking the player with the most life or tied for most life, untap all attacking creatures. After this phase, there is an additional combat phase.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/8/9/89b46f36-6115-4d86-82a3-9397a123091c.jpg?1783915930",
    "art": "https://cards.scryfall.io/art_crop/front/8/9/89b46f36-6115-4d86-82a3-9397a123091c.jpg?1783915930",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Dragão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo atacar: coloca marcador +1/+1 nesta criatura."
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
      "teamPower": 0,
      "teamToughness": 0
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [
      "Salvaguarda"
    ],
    "oraclePt": "Salvaguarda {3}.\nSempre que você conjurar sua segunda mágica a cada turno, copie aquela mágica!"
  },
  {
    "id": "cavern-hoard-dragon",
    "scryfallId": "c67e509e-a219-4f7f-b7eb-8c446cc0620a",
    "name": "Cavern-Hoard Dragon",
    "fullName": "Cavern-Hoard Dragon",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
    "manaCost": "{7}{R}{R}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 2,
      "G": 0,
      "C": 0,
      "generic": 7
    },
    "cmc": 9,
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
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Haste",
      "Trample"
    ],
    "oracleText": "This spell costs {X} less to cast, where X is the greatest number of artifacts an opponent controls. Flying, trample, haste Whenever this creature deals combat damage to a player, you create a Treasure token for each artifact that player controls.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/c/6/c67e509e-a219-4f7f-b7eb-8c446cc0620a.jpg?1783916028",
    "art": "https://cards.scryfall.io/art_crop/front/c/6/c67e509e-a219-4f7f-b7eb-8c446cc0620a.jpg?1783916028",
    "effect": {
      "kind": "creature",
      "onCombatDamage": {
        "token": {
          "tokenKind": "treasure",
          "count": 1
        }
      }
    },
    "typeLinePt": "Criatura — Dragão",
    "keywordsPt": [
      "Voar",
      "Ímpeto",
      "Atropelar"
    ],
    "oraclePt": "Voar, Ímpeto, Atropelar.\nAo causar dano de combate a um jogador: cria 1 ficha de Tesouro."
  },
  {
    "id": "dusk",
    "scryfallId": "13aab303-8693-4d67-87af-09188a3f617c",
    "name": "Dusk",
    "fullName": "Dusk // Dawn",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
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
    "cmc": 9,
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
    "oracleText": "",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/3/13aab303-8693-4d67-87af-09188a3f617c.jpg?1783915965",
    "art": "https://cards.scryfall.io/art_crop/front/1/3/13aab303-8693-4d67-87af-09188a3f617c.jpg?1783915965",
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
    "id": "the-great-henge",
    "scryfallId": "064efadf-fdba-41fb-bf2f-ef42b274e934",
    "name": "The Great Henge",
    "fullName": "The Great Henge",
    "collab": "Lord of the Rings",
    "set": "LTC",
    "setName": "Tales of Middle-earth Commander",
    "manaCost": "{7}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 7
    },
    "cmc": 9,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Artifact",
    "typeLine": "Legendary Artifact",
    "isLegendary": true,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "This spell costs {X} less to cast, where X is the greatest power among creatures you control. {T}: Add {G}{G}. You gain 2 life. Whenever a nontoken creature you control enters, put a +1/+1 counter on it and draw a card.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/6/064efadf-fdba-41fb-bf2f-ef42b274e934.jpg?1783915849",
    "art": "https://cards.scryfall.io/art_crop/front/0/6/064efadf-fdba-41fb-bf2f-ef42b274e934.jpg?1783915849",
    "effect": {
      "kind": "etbArtifact",
      "draw": 1,
      "etb": {
        "draw": 1,
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Artefato Lendário",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: compre 1 carta; coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "onAttack": {
        "tapOpp": 1
      }
    },
    "typeLinePt": "Criatura — Goblin Furioso",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: vira até 1 criatura inimiga."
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
      },
      "activated": [
        {
          "label": "{T}: Ganha +1 PV",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "heal": 1
        }
      ]
    },
    "typeLinePt": "Criatura — Humano Clérigo",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +2 PV.\n• {T}: Ganha +1 PV."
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
      },
      "onLifeGain": {
        "buffSelf": [
          1,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Felino Soldado",
    "keywordsPt": [],
    "oraclePt": "Ao entrar no campo: você ganha +2 PV; coloca marcador +1/+1 nesta criatura.\nSempre que você ganhar vida: coloca marcador +1/+1 nesta criatura."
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
      "kind": "creature",
      "onUpkeep": {
        "token": {
          "name": "Mina Goblin",
          "power": 1,
          "toughness": 1,
          "keywords": [
            "Haste"
          ],
          "count": 1,
          "color": "#ef4444"
        },
        "damageOpp": 1
      }
    },
    "typeLinePt": "Criatura — Goblin Guerreiro",
    "keywordsPt": [],
    "oraclePt": "No início do seu turno: causa 1 de dano ao oponente; cria 1 ficha Mina Goblin 1/1 com Ímpeto."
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
    "oraclePt": "Causa 3 de dano a qualquer alvo (criatura inimiga ou oponente)."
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
      "onCombatStart": {
        "token": {
          "name": "Goblin",
          "power": 1,
          "toughness": 1,
          "count": 1,
          "keywords": [
            "Haste"
          ],
          "color": "#ef4444"
        }
      },
      "onAttack": {
        "tempBuffSelf": [
          2,
          0
        ]
      }
    },
    "typeLinePt": "Criatura — Goblin Guerreiro",
    "keywordsPt": [],
    "oraclePt": "No início do combate no seu turno: cria 1 ficha Goblin 1/1 com Ímpeto.\nAo atacar: recebe +2/+0 até o final do turno."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{T}, Descartar 1: Comprar 1 carta",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "discardCost": 1,
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Criatura — Goblin Ladino",
    "keywordsPt": [],
    "oraclePt": "• {T}, Descartar 1: Comprar 1 carta."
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
    "oraclePt": "Destrói a criatura inimiga alvo."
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
      "onOtherCreatureEtb": {
        "minPower": 3,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura — Fera",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura aliada entrar em campo: compre 1 carta."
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
    "oraclePt": "Escolha até 2 terrenos do seu grimório e coloque direto no campo de batalha."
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
      "kind": "creature",
      "onDies": {
        "damageOpp": 6
      }
    },
    "typeLinePt": "Criatura Artefato — Constructo",
    "keywordsPt": [],
    "oraclePt": "Quando esta permanente morrer: causa 6 de dano ao oponente."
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
      "kind": "creature",
      "activated": [
        {
          "label": "{1}: +1/+0 (turno)",
          "cost": 1,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "tempBuffSelf": [
            1,
            0
          ]
        }
      ]
    },
    "typeLinePt": "Criatura — Dragão",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\n• {1}: +1/+0 (turno)."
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
    "oraclePt": "Toque Mortífero.\nAo entrar no campo: drena 2 PV do oponente; compre 2 cartas."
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
      },
      "activated": [
        {
          "label": "{5}: Ganha Indestructible",
          "cost": 5,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "grantKeywordsSelf": [
            "Indestructible"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura Artefato — Phyrexiano Avatar",
    "keywordsPt": [
      "Atropelar"
    ],
    "oraclePt": "Atropelar.\nAo entrar no campo: coloca marcador +1/+1 em todas as suas criaturas.\n• {5}: Ganha Indestructible."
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
      },
      "activated": [
        {
          "label": "{5}: 3 dano no oponente",
          "cost": 5,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "damageOpp": 3
        }
      ]
    },
    "typeLinePt": "Criatura — Avatar",
    "keywordsPt": [
      "Iniciativa"
    ],
    "oraclePt": "Iniciativa.\nAo entrar no campo: causa 3 de dano ao oponente.\n• {5}: 3 dano no oponente."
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
      },
      "activated": [
        {
          "label": "{6}: Aliados ganham First strike, Lifelink",
          "cost": 6,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "grantKeywordsTeam": [
            "First strike",
            "Lifelink"
          ]
        }
      ]
    },
    "typeLinePt": "Criatura — Avatar",
    "keywordsPt": [
      "Vigilância"
    ],
    "oraclePt": "Vigilância.\nAo entrar no campo: você ganha +3 PV; coloca marcador +2/+2 em todas as suas criaturas.\n• {6}: Aliados ganham First strike, Lifelink."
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
    "oraclePt": "Destrói todas as criaturas e planeswalkers que o oponente controla."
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
    "oraclePt": "Causa 3 de dano a qualquer alvo (criatura inimiga ou oponente)."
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
    "oraclePt": "Compre 1 carta. Ganhe +1 PV."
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
      "draw": 1,
      "onAttack": {
        "draw": 1
      }
    },
    "typeLinePt": "Artefato — Veículo",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo de batalha: compre 1 carta.\nAo atacar: compre 1 carta."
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
      "draw": 1,
      "onUpkeep": {
        "token": {
          "name": "Tóptero",
          "power": 1,
          "toughness": 1,
          "count": 1,
          "tapped": false,
          "keywords": [
            "Flying"
          ],
          "color": "#cbd5e1"
        }
      },
      "onCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Ao entrar em campo, compre 1 carta.\nAo entrar em campo, cria 1 ficha Tóptero 1/1 com Voar.\nAo causar dano de combate a um jogador: compre 1 carta.\nNo início do seu turno: cria 1 ficha Tóptero 1/1 com Voar."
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
    "oraclePt": "Destrói todas as criaturas no campo de batalha."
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
    "id": "heroes-hangout",
    "scryfallId": "4148d7e8-6371-468c-858b-35254995409a",
    "name": "Heroes' Hangout",
    "fullName": "Heroes' Hangout",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose one — • Date Night — Exile the top two cards of your library. Choose one of them. Until the end of your next turn, you may play that card. • Patrol Night — One or two target creatures each get +1/+0 and gain first strike until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/1/4148d7e8-6371-468c-858b-35254995409a.jpg?1783905337",
    "art": "https://cards.scryfall.io/art_crop/front/4/1/4148d7e8-6371-468c-858b-35254995409a.jpg?1783905337",
    "effect": {
      "kind": "multi",
      "chooseCount": 1,
      "modes": [
        {
          "label": "Encontro — Comprar 1 carta adicional",
          "draw": 1
        },
        {
          "label": "Patrulha — Criatura aliada recebe +1/+0 e Iniciativa",
          "tempBuffSelf": [
            1,
            0
          ],
          "grantKeywordsSelf": [
            "First strike"
          ]
        }
      ]
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha um —\n• Encontro — Comprar 1 carta adicional\n• Patrulha — Criatura aliada recebe +1/+0 e Iniciativa"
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
      "entersWithExtraCounters": 3,
      "activated": [
        {
          "label": "{2}, {T}: Copiar efeito (+1/+1 aliado e comprar 1 carta)",
          "cost": 2,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "buffAlly": [
            1,
            1
          ],
          "draw": 1
        }
      ]
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "• {2}, {T}: Copiar efeito (+1/+1 aliado e comprar 1 carta)."
  },
  {
    "id": "radioactive-spider",
    "scryfallId": "f2d267f5-7f12-45f8-8fcb-e0ba3fbdeddc",
    "name": "Radioactive Spider",
    "fullName": "Radioactive Spider",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "typeLine": "Creature — Spider",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 1,
    "loyalty": null,
    "keywords": [
      "Reach",
      "Deathtouch"
    ],
    "oracleText": "Reach, deathtouch Fateful Bite — {2}, Sacrifice this creature: Search your library for a Spider Hero card, reveal it, put it into your hand, then shuffle. Activate only as a sorcery.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/2/f2d267f5-7f12-45f8-8fcb-e0ba3fbdeddc.jpg?1783905323",
    "art": "https://cards.scryfall.io/art_crop/front/f/2/f2d267f5-7f12-45f8-8fcb-e0ba3fbdeddc.jpg?1783905323",
    "effect": {
      "kind": "creature",
      "activated": [
        {
          "label": "{2}, Sacrificar: Buscar Herói Aranha no grimório",
          "cost": 2,
          "tap": false,
          "sacSelf": true,
          "oncePerTurn": false,
          "tutor": "spider"
        }
      ]
    },
    "typeLinePt": "Criatura — Aranha",
    "keywordsPt": [
      "Alcance",
      "Toque Mortífero"
    ],
    "oraclePt": "Alcance, Toque Mortífero.\n• {2}, Sacrificar: Buscar Herói Aranha no grimório."
  },
  {
    "id": "secret-identity",
    "scryfallId": "37a31d84-e87b-406e-9249-fae1b5e23e72",
    "name": "Secret Identity",
    "fullName": "Secret Identity",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose one — • Conceal — Until end of turn, target creature you control becomes a Citizen with base power and toughness 1/1 and gains hexproof. • Reveal — Until end of turn, target creature you control becomes a Hero with base power and toughness 3/4 and gains flying and vigilance.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/3/7/37a31d84-e87b-406e-9249-fae1b5e23e72.jpg?1783905350",
    "art": "https://cards.scryfall.io/art_crop/front/3/7/37a31d84-e87b-406e-9249-fae1b5e23e72.jpg?1783905350",
    "effect": {
      "kind": "multi",
      "chooseCount": 1,
      "modes": [
        {
          "label": "Ocultar — Criatura aliada ganha Resistência à Magia",
          "grantKeywordsSelf": [
            "Hexproof"
          ]
        },
        {
          "label": "Revelar — Criatura aliada ganha +2/+2, Voar e Vigilância",
          "tempBuffSelf": [
            2,
            2
          ],
          "grantKeywordsSelf": [
            "Flying",
            "Vigilance"
          ]
        }
      ]
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Escolha um —\n• Ocultar — Criatura aliada ganha Resistência à Magia\n• Revelar — Criatura aliada ganha +2/+2, Voar e Vigilância"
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
    "oraclePt": "Causa 2 de dano a qualquer alvo (criatura inimiga ou oponente)."
  },
  {
    "id": "costume-closet",
    "scryfallId": "cc641f4a-ddbe-4f7d-bb55-eabf11f8b7fb",
    "name": "Costume Closet",
    "fullName": "Costume Closet",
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
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "This artifact enters with two +1/+1 counters on it. {T}: Move a +1/+1 counter from this artifact onto target creature you control. Activate only as a sorcery. Whenever a modified creature you control leaves the battlefield, put a +1/+1 counter on this artifact. (Equipment, Auras you control, and counters are modifications.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/c/c/cc641f4a-ddbe-4f7d-bb55-eabf11f8b7fb.jpg?1783905363",
    "art": "https://cards.scryfall.io/art_crop/front/c/c/cc641f4a-ddbe-4f7d-bb55-eabf11f8b7fb.jpg?1783905363",
    "effect": {
      "kind": "etbArtifact",
      "entersWithExtraCounters": 2,
      "activated": [
        {
          "label": "{T}: Colocar marcador +1/+1 em criatura aliada",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "buffAlly": [
            1,
            1
          ]
        }
      ]
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "• {T}: Colocar marcador +1/+1 em criatura aliada."
  },
  {
    "id": "pumpkin-bombs",
    "scryfallId": "6e9a83b6-2881-4ba3-96d4-0fd89110837d",
    "name": "Pumpkin Bombs",
    "fullName": "Pumpkin Bombs",
    "collab": "Spider-Man",
    "set": "SPE",
    "setName": "Marvel's Spider-Man Eternal",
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
    "type": "Artifact",
    "typeLine": "Artifact",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "{T}, Discard two cards: Draw three cards, then put a fuse counter on this artifact. It deals damage equal to the number of fuse counters on it to target opponent. They gain control of this artifact.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/e/6e9a83b6-2881-4ba3-96d4-0fd89110837d.jpg?1783905367",
    "art": "https://cards.scryfall.io/art_crop/front/6/e/6e9a83b6-2881-4ba3-96d4-0fd89110837d.jpg?1783905367",
    "effect": {
      "kind": "etbArtifact",
      "activated": [
        {
          "label": "{T}, Descartar 2: Comprar 3 cartas e causar 2 de dano",
          "cost": 0,
          "tap": true,
          "sacSelf": false,
          "oncePerTurn": false,
          "discardCost": 2,
          "draw": 3,
          "damageOpp": 2
        }
      ]
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "• {T}, Descartar 2: Comprar 3 cartas e causar 2 de dano."
  },
  {
    "id": "romantic-rendezvous",
    "scryfallId": "38120361-153f-414e-8a45-f86bb2e35a17",
    "name": "Romantic Rendezvous",
    "fullName": "Romantic Rendezvous",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Discard a card, then draw two cards.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/3/8/38120361-153f-414e-8a45-f86bb2e35a17.jpg?1783905333",
    "art": "https://cards.scryfall.io/art_crop/front/3/8/38120361-153f-414e-8a45-f86bb2e35a17.jpg?1783905333",
    "effect": {
      "kind": "draw",
      "discardCost": 1,
      "amount": 2
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Descarte 1 carta: Compre 2 cartas."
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
      "onUpkeep": {
        "discardCost": 1,
        "draw": 1,
        "damageOpp": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+0.\nNo início do seu turno: causa 1 de dano ao oponente; compre 1 carta."
  },
  {
    "id": "spectacular-tactics",
    "scryfallId": "836b4246-f1f2-4495-8664-650dda70ed4f",
    "name": "Spectacular Tactics",
    "fullName": "Spectacular Tactics",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Choose one — • Put a +1/+1 counter on target creature you control. It gains hexproof until end of turn. • Destroy target creature with power 4 or greater.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/8/3/836b4246-f1f2-4495-8664-650dda70ed4f.jpg?1783905361",
    "art": "https://cards.scryfall.io/art_crop/front/8/3/836b4246-f1f2-4495-8664-650dda70ed4f.jpg?1783905361",
    "effect": {
      "kind": "multi",
      "modes": [
        {
          "buffAlly": [
            1,
            1
          ],
          "grantKeywordsSelf": [
            "Hexproof"
          ],
          "label": "+1/+1 em criatura aliada · Ganha Hexproof"
        },
        {
          "destroyOpp": true,
          "label": "Destrói criatura inimiga"
        }
      ],
      "chooseCount": 1
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Escolha um —\n• +1/+1 em criatura aliada · Ganha Hexproof\n• Destrói criatura inimiga"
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
      "kind": "manaDork",
      "produces": [
        "R",
        "G"
      ],
      "amount": 1,
      "untapOnCmc4": true
    },
    "typeLinePt": "Criatura — Aranha Avatar",
    "keywordsPt": [
      "Alcance"
    ],
    "oraclePt": "Alcance.\n{T}: Adiciona {R} ou {G}.\nSempre que você conjurar uma mágica com custo 4 ou maior, desvire esta criatura."
  },
  {
    "id": "spider-man-no-more",
    "scryfallId": "72dbab11-96ed-43db-8b59-ceca47c8cd22",
    "name": "Spider-Man No More",
    "fullName": "Spider-Man No More",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant creature Enchanted creature is a Citizen with base power and toughness 1/1. It has defender and loses all other abilities. (It also loses all other creature types.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/7/2/72dbab11-96ed-43db-8b59-ceca47c8cd22.jpg?1783905348",
    "art": "https://cards.scryfall.io/art_crop/front/7/2/72dbab11-96ed-43db-8b59-ceca47c8cd22.jpg?1783905348",
    "effect": {
      "kind": "curseAura",
      "setBasePT": [
        1,
        1
      ],
      "forceDefender": true,
      "stripAbilities": true
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura inimiga.\nA criatura encantada torna-se um Cidadão 1/1 com Defensor e perde todas as outras habilidades (não pode atacar)."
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
    "id": "sudden-strike",
    "scryfallId": "6eea2718-93d2-4d83-9b5d-eb943a0f1d11",
    "name": "Sudden Strike",
    "fullName": "Sudden Strike",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy target attacking or blocking creature.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/6/e/6eea2718-93d2-4d83-9b5d-eb943a0f1d11.jpg?1783905359",
    "art": "https://cards.scryfall.io/art_crop/front/6/e/6eea2718-93d2-4d83-9b5d-eb943a0f1d11.jpg?1783905359",
    "effect": {
      "kind": "destroy",
      "target": "creature"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Destrói a criatura inimiga alvo."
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
      "color": "ANY",
      "onUpkeep": {
        "reanimate": true
      }
    },
    "typeLinePt": "Artefato Lendário — Joia do Infinito",
    "keywordsPt": [
      "Indestrutível"
    ],
    "oraclePt": "Indestrutível.\n{T}: Adiciona 1 mana de qualquer cor.\nNo início do seu turno: reanima uma criatura do seu cemitério."
  },
  {
    "id": "unstable-experiment",
    "scryfallId": "be9d5985-0a39-4ee3-80de-30d17d08f404",
    "name": "Unstable Experiment",
    "fullName": "Unstable Experiment",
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
    "oracleText": "Target player draws a card, then up to one target creature you control connives. (Draw a card, then discard a card. If you discarded a nonland card, put a +1/+1 counter on that creature.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/b/e/be9d5985-0a39-4ee3-80de-30d17d08f404.jpg?1783905348",
    "art": "https://cards.scryfall.io/art_crop/front/b/e/be9d5985-0a39-4ee3-80de-30d17d08f404.jpg?1783905348",
    "effect": {
      "kind": "draw",
      "amount": 1,
      "extra": {
        "connive": true
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Compre 1 carta.\nfaz Conluio (compra 1, descarta 1; se não for terreno, recebe marcador +1/+1)."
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
      "kind": "multi",
      "chooseCount": 2,
      "modes": [
        {
          "label": "Anular/devolver ameaça inimiga para a mão",
          "bounceOpp": true
        },
        {
          "label": "Virar até 2 criaturas inimigas",
          "tapOpp": 2
        }
      ]
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Escolha dois —\n• Anular/devolver ameaça inimiga para a mão\n• Virar até 2 criaturas inimigas"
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
      "kind": "flicker"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Exila e retorna sua criatura aliada ao campo de batalha desvirada (reativando seus efeitos de entrada)."
  },
  {
    "id": "kapow",
    "scryfallId": "cec575f6-43c9-41c6-a996-bb806bf82185",
    "name": "Kapow!",
    "fullName": "Kapow!",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "oracleText": "Put a +1/+1 counter on target creature you control. It fights target creature an opponent controls. (Each deals damage equal to its power to the other.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/c/e/cec575f6-43c9-41c6-a996-bb806bf82185.jpg?1783905326",
    "art": "https://cards.scryfall.io/art_crop/front/c/e/cec575f6-43c9-41c6-a996-bb806bf82185.jpg?1783905326",
    "effect": {
      "kind": "bite",
      "isFight": true,
      "plusCounters": [
        1,
        1
      ]
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Coloque um marcador +1/+1 na sua criatura mais forte. Sua criatura luta contra a criatura inimiga alvo."
  },
  {
    "id": "parker-luck",
    "scryfallId": "e375bcf0-7fcb-4fe4-a7e8-a4cbf9b23e3c",
    "name": "Parker Luck",
    "fullName": "Parker Luck",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your end step, two target players each reveal the top card of their library. They each lose life equal to the mana value of the card revealed by the other player. Then they each put the card they revealed into their hand.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/3/e375bcf0-7fcb-4fe4-a7e8-a4cbf9b23e3c.jpg?1783905343",
    "art": "https://cards.scryfall.io/art_crop/front/e/3/e375bcf0-7fcb-4fe4-a7e8-a4cbf9b23e3c.jpg?1783905343",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onEndStep": {
        "parkerLuck": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início da sua etapa final: revela o topo dos grimórios: causa dano igual ao custo da sua carta ao oponente e coloca-a na sua mão."
  },
  {
    "id": "risky-research",
    "scryfallId": "1f8aa705-6177-42e9-95cb-e7f880c186e3",
    "name": "Risky Research",
    "fullName": "Risky Research",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Surveil 2, then draw two cards. You lose 2 life. (To surveil 2, look at the top two cards of your library, then put any number of them into your graveyard and the rest on top of your library in any order.)",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/f/1f8aa705-6177-42e9-95cb-e7f880c186e3.jpg?1783905342",
    "art": "https://cards.scryfall.io/art_crop/front/1/f/1f8aa705-6177-42e9-95cb-e7f880c186e3.jpg?1783905342",
    "effect": {
      "kind": "draw",
      "amount": 2,
      "lifeLoss": 2,
      "millSelf": 1
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Compre 2 cartas. Triture 1 carta. Você perde 2 PV."
  },
  {
    "id": "the-death-of-gwen-stacy",
    "scryfallId": "690f1f31-f8c5-4336-9ec9-72ff761e3adc",
    "name": "The Death of Gwen Stacy",
    "fullName": "The Death of Gwen Stacy",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.) I — Destroy target creature. II — Each player may discard a card. Each player who doesn't loses 3 life. III — Exile any number of target players' graveyards.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/9/690f1f31-f8c5-4336-9ec9-72ff761e3adc.jpg?1783905346",
    "art": "https://cards.scryfall.io/art_crop/front/6/9/690f1f31-f8c5-4336-9ec9-72ff761e3adc.jpg?1783905346",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "etb": {
        "destroyOpp": true
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo entrar no campo: destrói a criatura inimiga alvo."
  },
  {
    "id": "web-up",
    "scryfallId": "1ab7c1e6-54af-4002-8a81-23a1ccafa3ff",
    "name": "Web Up",
    "fullName": "Web Up",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this enchantment enters, exile target nonland permanent an opponent controls until this enchantment leaves the battlefield.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/1/a/1ab7c1e6-54af-4002-8a81-23a1ccafa3ff.jpg?1783905358",
    "art": "https://cards.scryfall.io/art_crop/front/1/a/1ab7c1e6-54af-4002-8a81-23a1ccafa3ff.jpg?1783905358",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "etb": {
        "exileOpp": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo entrar no campo: exila a permanente inimiga alvo."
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
      "kind": "manaArtifact",
      "amount": 2,
      "color": "ANY",
      "etb": {
        "draw": 2
      }
    },
    "typeLinePt": "Artefato",
    "keywordsPt": [],
    "oraclePt": "{T}: Adiciona 2 mana de qualquer cor.\nAo entrar no campo: compre 2 cartas."
  },
  {
    "id": "the-clone-saga",
    "scryfallId": "976432b3-bc17-4edb-86d6-00fd1baf9670",
    "name": "The Clone Saga",
    "fullName": "The Clone Saga",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Saga",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.) I — Surveil 3. II — When you next cast a creature spell this turn, copy it, except the copy isn't legendary. III — Choose a card name. Whenever a creature with the chosen name deals combat damage to a player this turn, draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/9/7/976432b3-bc17-4edb-86d6-00fd1baf9670.jpg?1783905356",
    "art": "https://cards.scryfall.io/art_crop/front/9/7/976432b3-bc17-4edb-86d6-00fd1baf9670.jpg?1783905356",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo causar dano de combate a um jogador: compre 1 carta."
  },
  {
    "id": "wall-crawl",
    "scryfallId": "97a2a1ab-57ec-4210-9412-765ae4f02db0",
    "name": "Wall Crawl",
    "fullName": "Wall Crawl",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{3}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 1,
      "C": 0,
      "generic": 3
    },
    "cmc": 4,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "When this enchantment enters, create a 2/1 green Spider creature token with reach, then you gain 1 life for each Spider you control. Spiders you control get +1/+1 and can't be blocked by creatures with defender.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/9/7/97a2a1ab-57ec-4210-9412-765ae4f02db0.jpg?1783905321",
    "art": "https://cards.scryfall.io/art_crop/front/9/7/97a2a1ab-57ec-4210-9412-765ae4f02db0.jpg?1783905321",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "etb": {
        "token": {
          "name": "Aranha",
          "power": 2,
          "toughness": 1,
          "count": 1,
          "tapped": false,
          "keywords": [
            "Reach"
          ],
          "color": "#22c55e"
        },
        "heal": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo entrar no campo: você ganha +1 PV; cria 1 ficha Aranha 2/1 com Alcance."
  },
  {
    "id": "with-great-power",
    "scryfallId": "f717c096-e161-426e-a8d7-c93b117e16b9",
    "name": "With Great Power . . .",
    "fullName": "With Great Power . . .",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "type": "Enchantment",
    "typeLine": "Enchantment — Aura",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Enchant creature you control Enchanted creature gets +2/+2 for each Aura and Equipment attached to it. All damage that would be dealt to you is dealt to enchanted creature instead.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/7/f717c096-e161-426e-a8d7-c93b117e16b9.jpg?1783905357",
    "art": "https://cards.scryfall.io/art_crop/front/f/7/f717c096-e161-426e-a8d7-c93b117e16b9.jpg?1783905357",
    "effect": {
      "kind": "allyAura",
      "power": 0,
      "toughness": 0,
      "scaleAttachments": true
    },
    "typeLinePt": "Encantamento — Aura",
    "keywordsPt": [],
    "oraclePt": "Encantar criatura aliada: a criatura encantada recebe +2/+2 para cada Aura e Equipamento anexado a ela."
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
      "etbDamageOpp": 3,
      "onUpkeep": {
        "bonusMana": 3
      }
    },
    "typeLinePt": "Encantamento — Saga",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +2/+0.\nAo entrar em campo, causa 3 de dano ao oponente.\nNo início do seu turno: adiciona +3 mana."
  },
  {
    "id": "spider-verse",
    "scryfallId": "f8779eb2-1210-430d-8d42-3077053441ee",
    "name": "Spider-Verse",
    "fullName": "Spider-Verse",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "The \"legend rule\" doesn't apply to Spiders you control. Whenever you cast a spell from anywhere other than your hand, you may copy it. If you do, you may choose new targets for the copy. If the copy is a permanent spell, it gains haste. Do this only once each turn.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/f/8/f8779eb2-1210-430d-8d42-3077053441ee.jpg?1783905331",
    "art": "https://cards.scryfall.io/art_crop/front/f/8/f8779eb2-1210-430d-8d42-3077053441ee.jpg?1783905331",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onCastSpell": {
        "oncePerTurn": true,
        "token": {
          "name": "Aranha do Multiverso",
          "power": 2,
          "toughness": 2,
          "keywords": [
            "Haste",
            "Reach"
          ],
          "count": 1,
          "color": "#ef4444"
        }
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nSempre que você conjurar uma mágica: cria 1 ficha Aranha do Multiverso 2/2 com Ímpeto, Alcance."
  },
  {
    "id": "villainous-wrath",
    "scryfallId": "d78e36fd-5817-4c4a-8880-dabe6dd4ba81",
    "name": "Villainous Wrath",
    "fullName": "Villainous Wrath",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Target opponent loses life equal to the number of creatures they control. Then destroy all creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/d/7/d78e36fd-5817-4c4a-8880-dabe6dd4ba81.jpg?1783905338",
    "art": "https://cards.scryfall.io/art_crop/front/d/7/d78e36fd-5817-4c4a-8880-dabe6dd4ba81.jpg?1783905338",
    "effect": {
      "kind": "wipe",
      "oneSided": false
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas no campo de batalha."
  },
  {
    "id": "impostor-syndrome",
    "scryfallId": "08da9f92-0e25-4f39-aaa4-d8974af81a41",
    "name": "Impostor Syndrome",
    "fullName": "Impostor Syndrome",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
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
    "keywords": [],
    "oracleText": "Whenever a nontoken creature you control deals combat damage to a player, create a token that's a copy of it, except it isn't legendary.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/0/8/08da9f92-0e25-4f39-aaa4-d8974af81a41.jpg?1783905354",
    "art": "https://cards.scryfall.io/art_crop/front/0/8/08da9f92-0e25-4f39-aaa4-d8974af81a41.jpg?1783905354",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "draw": 1,
      "onCombatDamage": {
        "token": {
          "name": "Cópia de Impostor Syndr",
          "power": 2,
          "toughness": 2,
          "count": 1,
          "keywords": [],
          "color": "#38bdf8"
        }
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nAo entrar em campo, compre 1 carta.\nAo causar dano de combate a um jogador: cria 1 ficha Cópia de Impostor Syndr 2/2."
  },
  {
    "id": "behold-the-sinister-six",
    "scryfallId": "1919bfec-1906-4178-ad32-d4589842e563",
    "name": "Behold the Sinister Six!",
    "fullName": "Behold the Sinister Six!",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{6}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 1,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 6
    },
    "cmc": 7,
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
    "oracleText": "Return up to six target creature cards with different names from your graveyard to the battlefield.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/1/9/1919bfec-1906-4178-ad32-d4589842e563.jpg?1783905348",
    "art": "https://cards.scryfall.io/art_crop/front/1/9/1919bfec-1906-4178-ad32-d4589842e563.jpg?1783905348",
    "effect": {
      "kind": "reanimate",
      "massCount": 6
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Retorna até 6 criaturas com nomes diferentes do seu cemitério para o campo de batalha."
  },
  {
    "id": "web-of-life-and-destiny",
    "scryfallId": "3b3c609e-f7c9-4fe5-84d9-4f4c76020a4b",
    "name": "Web of Life and Destiny",
    "fullName": "Web of Life and Destiny",
    "collab": "Spider-Man",
    "set": "SPM",
    "setName": "Marvel's Spider-Man",
    "manaCost": "{6}{G}{G}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 2,
      "C": 0,
      "generic": 6
    },
    "cmc": 8,
    "colors": [
      "G"
    ],
    "colorIdentity": [
      "G"
    ],
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Convoke (Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.) At the beginning of combat on your turn, look at the top five cards of your library. You may put a creature card from among them onto the battlefield. Put the rest on the bottom of your library in a random order.",
    "rarity": "mythic",
    "img": "https://cards.scryfall.io/normal/front/3/b/3b3c609e-f7c9-4fe5-84d9-4f4c76020a4b.jpg?1783905321",
    "art": "https://cards.scryfall.io/art_crop/front/3/b/3b3c609e-f7c9-4fe5-84d9-4f4c76020a4b.jpg?1783905321",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onCombatStart": {
        "webOfLifeCheat": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início do combate no seu turno: olha as 5 cartas do topo do grimório e coloca uma criatura dentre elas direto no campo."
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
    "id": "darkness",
    "scryfallId": "ed94c73e-25d3-43bb-bdaa-b05f9b972216",
    "name": "Darkness",
    "fullName": "Darkness",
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
    "oracleText": "Prevent all combat damage that would be dealt this turn.",
    "rarity": "common",
    "img": "https://cards.scryfall.io/normal/front/e/d/ed94c73e-25d3-43bb-bdaa-b05f9b972216.jpg?1783920791",
    "art": "https://cards.scryfall.io/art_crop/front/e/d/ed94c73e-25d3-43bb-bdaa-b05f9b972216.jpg?1783920791",
    "effect": {
      "kind": "fog"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "Previne todo o dano de combate que seria causado neste turno."
  },
  {
    "id": "defile",
    "scryfallId": "ae79f72a-0f44-4a79-a640-582282706a1b",
    "name": "Defile",
    "fullName": "Defile",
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
    "oracleText": "Target creature gets -1/-1 until end of turn for each Swamp you control.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/a/e/ae79f72a-0f44-4a79-a640-582282706a1b.jpg?1783920788",
    "art": "https://cards.scryfall.io/art_crop/front/a/e/ae79f72a-0f44-4a79-a640-582282706a1b.jpg?1783920788",
    "effect": {
      "kind": "multi",
      "extra": {
        "scaleWeakenOppSwamps": true
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "a criatura inimiga alvo recebe -1/-1 para cada terreno/Pântano que você controla."
  },
  {
    "id": "and-they-shall-know-no-fear",
    "scryfallId": "84d1bcef-907c-4c3a-8b52-6e633fa19667",
    "name": "And They Shall Know No Fear",
    "fullName": "And They Shall Know No Fear",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "oracleText": "Choose a creature type. Creatures you control of the chosen type get +1/+0 and gain indestructible until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/8/4/84d1bcef-907c-4c3a-8b52-6e633fa19667.jpg?1783920949",
    "art": "https://cards.scryfall.io/art_crop/front/8/4/84d1bcef-907c-4c3a-8b52-6e633fa19667.jpg?1783920949",
    "effect": {
      "kind": "multi",
      "extra": {
        "tempBuffTeam": [
          1,
          0
        ],
        "grantKeywordsTeam": [
          "Indestructible"
        ]
      }
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "suas criaturas recebem +1/+0 até o final do turno; suas criaturas ganham Indestrutível até o final do turno."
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
    "oraclePt": "Você pode baixar +1 terreno adicional neste turno. Compre 1 carta."
  },
  {
    "id": "bastion-protector",
    "scryfallId": "ba272fed-6e1f-47a6-96f5-2ccefbccfa01",
    "name": "Bastion Protector",
    "fullName": "Bastion Protector",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "typeLine": "Creature — Human Soldier",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Commander creatures you control get +2/+2 and have indestructible.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/a/ba272fed-6e1f-47a6-96f5-2ccefbccfa01.jpg?1783920804",
    "art": "https://cards.scryfall.io/art_crop/front/b/a/ba272fed-6e1f-47a6-96f5-2ccefbccfa01.jpg?1783920804",
    "effect": {
      "kind": "creature",
      "staticBuff": {
        "commanderOnly": true,
        "teamPower": 2,
        "teamToughness": 2,
        "teamKeywords": [
          "Indestructible"
        ]
      }
    },
    "typeLinePt": "Criatura — Humano Soldado",
    "keywordsPt": [],
    "oraclePt": "Seus Comandantes recebem +2/+2 e têm Indestrutível."
  },
  {
    "id": "collective-effort",
    "scryfallId": "75958e64-6d12-4c80-b321-9bc0cceb17fd",
    "name": "Collective Effort",
    "fullName": "Collective Effort",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Escalate—Tap an untapped creature you control. (Pay this cost for each mode chosen beyond the first.) Choose one or more — • Destroy target creature with power 4 or greater. • Destroy target enchantment. • Put a +1/+1 counter on each creature target player controls.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/5/75958e64-6d12-4c80-b321-9bc0cceb17fd.jpg?1783920803",
    "art": "https://cards.scryfall.io/art_crop/front/7/5/75958e64-6d12-4c80-b321-9bc0cceb17fd.jpg?1783920803",
    "effect": {
      "kind": "multi",
      "chooseCount": "any",
      "modes": [
        {
          "label": "Destruir criatura inimiga poderosa",
          "destroyOpp": true
        },
        {
          "label": "Destruir artefato/encantamento",
          "wipeArtifactsEnchantments": true
        },
        {
          "label": "Colocar marcador +1/+1 em cada criatura aliada",
          "buffTeam": [
            1,
            1
          ]
        }
      ]
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Escolha um ou mais —\n• Destruir criatura inimiga poderosa\n• Destruir artefato/encantamento\n• Colocar marcador +1/+1 em cada criatura aliada"
  },
  {
    "id": "fabricate",
    "scryfallId": "3a45e3c3-6825-4cfa-88e0-e390cc06a747",
    "name": "Fabricate",
    "fullName": "Fabricate",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "oracleText": "Search your library for an artifact card, reveal it, put it into your hand, then shuffle.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/a/3a45e3c3-6825-4cfa-88e0-e390cc06a747.jpg?1783920804",
    "art": "https://cards.scryfall.io/art_crop/front/3/a/3a45e3c3-6825-4cfa-88e0-e390cc06a747.jpg?1783920804",
    "effect": {
      "kind": "tutor",
      "filter": "artifact"
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Procure em seu grimório por um card de Artefato, revele-o, coloque-o na sua mão e embaralhe."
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
    "oraclePt": "Escolha até 2 terrenos do seu grimório e coloque direto no campo de batalha."
  },
  {
    "id": "out-of-the-tombs",
    "scryfallId": "f1170bfa-9623-44c3-a15e-bd8c2627fe6e",
    "name": "Out of the Tombs",
    "fullName": "Out of the Tombs",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "At the beginning of your upkeep, put two eon counters on this enchantment, then mill cards equal to the number of eon counters on it. If you would draw a card while your library has no cards in it, instead return a creature card from your graveyard to the battlefield. If you can't, you lose the game.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/1/f1170bfa-9623-44c3-a15e-bd8c2627fe6e.jpg?1783920916",
    "art": "https://cards.scryfall.io/art_crop/front/f/1/f1170bfa-9623-44c3-a15e-bd8c2627fe6e.jpg?1783920916",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onUpkeep": {
        "millSelf": 2
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "No início da sua manutenção, triture 2 cartas.\nSe você fosse comprar uma carta com o grimório vazio, em vez disso reanime uma criatura do seu cemitério para o campo de batalha!"
  },
  {
    "id": "sicarian-infiltrator",
    "scryfallId": "cc0aa0eb-dc26-49d8-bbff-74fb3d597a72",
    "name": "Sicarian Infiltrator",
    "fullName": "Sicarian Infiltrator",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "typeLine": "Artifact Creature — Human Soldier",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 1,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.) Benediction of the Omnissiah — When this creature enters, draw a card.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/c/c/cc0aa0eb-dc26-49d8-bbff-74fb3d597a72.jpg?1783920932",
    "art": "https://cards.scryfall.io/art_crop/front/c/c/cc0aa0eb-dc26-49d8-bbff-74fb3d597a72.jpg?1783920932",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 1
      },
      "activated": [
        {
          "label": "{2}: Esquadrão — Cria cópia ficha 1/2",
          "cost": 2,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "token": {
            "name": "Sicarian Infiltrat",
            "power": 1,
            "toughness": 2,
            "count": 1,
            "keywords": [
              "Flash"
            ],
            "color": "#38bdf8"
          }
        }
      ]
    },
    "typeLinePt": "Criatura Artefato — Humano Soldado",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo: compre 1 carta.\n• {2}: Esquadrão — Cria cópia ficha 1/2."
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
    "oraclePt": "Devolve todas as criaturas do oponente para a mão dele."
  },
  {
    "id": "biotransference",
    "scryfallId": "75a787a3-5838-4121-bbaf-745d22c4b0bc",
    "name": "Biotransference",
    "fullName": "Biotransference",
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
    "type": "Enchantment",
    "typeLine": "Enchantment",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Creatures you control are artifacts in addition to their other types. The same is true for creature spells you control and creature cards you own that aren't on the battlefield. Whenever you cast an artifact spell, you lose 1 life and create a 2/2 black Necron Warrior artifact creature token.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/5/75a787a3-5838-4121-bbaf-745d22c4b0bc.jpg?1783920930",
    "art": "https://cards.scryfall.io/art_crop/front/7/5/75a787a3-5838-4121-bbaf-745d22c4b0bc.jpg?1783920930",
    "effect": {
      "kind": "enchantment",
      "teamPower": 1,
      "teamToughness": 1,
      "onCastSpell": {
        "token": {
          "name": "Necron Guerreiro",
          "power": 2,
          "toughness": 2,
          "count": 1,
          "tapped": false,
          "keywords": [],
          "color": "#a855f7"
        },
        "lifeLoss": 1,
        "onlyArtifact": true
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Suas criaturas recebem +1/+1.\nSempre que você conjurar uma mágica de artefato: você perde 1 PV; cria 1 ficha Necron Guerreiro 2/2."
  },
  {
    "id": "dread-return",
    "scryfallId": "6a73b481-8e62-4742-bbd0-33b8048602d7",
    "name": "Dread Return",
    "fullName": "Dread Return",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Return target creature card from your graveyard to the battlefield. Flashback—Sacrifice three creatures. (You may cast this card from your graveyard for its flashback cost. Then exile it.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/6/a/6a73b481-8e62-4742-bbd0-33b8048602d7.jpg?1783920787",
    "art": "https://cards.scryfall.io/art_crop/front/6/a/6a73b481-8e62-4742-bbd0-33b8048602d7.jpg?1783920787",
    "effect": {
      "kind": "multi",
      "extra": {
        "reanimate": true
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "reanima uma criatura do seu cemitério."
  },
  {
    "id": "entrapment-maneuver",
    "scryfallId": "7643bb9a-49b3-4163-9b24-0fefffc69b56",
    "name": "Entrapment Maneuver",
    "fullName": "Entrapment Maneuver",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "type": "Instant",
    "typeLine": "Instant",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Target player sacrifices an attacking creature of their choice. You create X 1/1 white Soldier creature tokens, where X is that creature's toughness.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/6/7643bb9a-49b3-4163-9b24-0fefffc69b56.jpg?1783920801",
    "art": "https://cards.scryfall.io/art_crop/front/7/6/7643bb9a-49b3-4163-9b24-0fefffc69b56.jpg?1783920801",
    "effect": {
      "kind": "token",
      "dynamicTokens": "entrapment"
    },
    "typeLinePt": "Mágica Instantânea",
    "keywordsPt": [],
    "oraclePt": "O oponente sacrifica uma criatura atacante/ameaçadora e você cria fichas de Soldado 1/1 iguais à resistência dela."
  },
  {
    "id": "genestealer-locus",
    "scryfallId": "4cdc3172-6df0-48a8-85d6-c4b727202f83",
    "name": "Genestealer Locus",
    "fullName": "Genestealer Locus",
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
    "type": "Creature",
    "typeLine": "Creature — Tyranid Human",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Neurotraumal Rod — Whenever a creature attacks you, it gets -1/-0 until end of turn. Whenever a creature attacks one of your opponents, it gets +0/+1 until end of turn.",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/4/c/4cdc3172-6df0-48a8-85d6-c4b727202f83.jpg?1783920939",
    "art": "https://cards.scryfall.io/art_crop/front/4/c/4cdc3172-6df0-48a8-85d6-c4b727202f83.jpg?1783920939",
    "effect": {
      "kind": "creature",
      "onAttack": {
        "weakenOpp": 1,
        "tempBuffSelf": [
          0,
          1
        ]
      }
    },
    "typeLinePt": "Criatura — Tirânide Humano",
    "keywordsPt": [],
    "oraclePt": "Ao atacar: recebe +0/+1 até o final do turno; coloca -1/-1 na maior criatura inimiga."
  },
  {
    "id": "mutilate",
    "scryfallId": "b931c7cb-ef83-440c-9195-ace311f4a601",
    "name": "Mutilate",
    "fullName": "Mutilate",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "All creatures get -1/-1 until end of turn for each Swamp you control.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/b/9/b931c7cb-ef83-440c-9195-ace311f4a601.jpg?1783920785",
    "art": "https://cards.scryfall.io/art_crop/front/b/9/b931c7cb-ef83-440c-9195-ace311f4a601.jpg?1783920785",
    "effect": {
      "kind": "multi",
      "extra": {
        "massWeaken": "swamps"
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "todas as criaturas recebem -X/-X (pelos seus Pântanos) até o final do turno."
  },
  {
    "id": "reconnaissance-mission",
    "scryfallId": "009f7603-a6a3-461b-bc73-810db1ab2898",
    "name": "Reconnaissance Mission",
    "fullName": "Reconnaissance Mission",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "oracleText": "Whenever a creature you control deals combat damage to a player, you may draw a card. Cycling {2} ({2}, Discard this card: Draw a card.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/0/0/009f7603-a6a3-461b-bc73-810db1ab2898.jpg?1783920792",
    "art": "https://cards.scryfall.io/art_crop/front/0/0/009f7603-a6a3-461b-bc73-810db1ab2898.jpg?1783920792",
    "effect": {
      "kind": "enchantment",
      "teamPower": 0,
      "teamToughness": 0,
      "onTeamCombatDamage": {
        "draw": 1
      }
    },
    "typeLinePt": "Encantamento",
    "keywordsPt": [],
    "oraclePt": "Sempre que uma criatura sua causar dano de combate ao oponente: compre 1 carta."
  },
  {
    "id": "ultramarines-honour-guard",
    "scryfallId": "8e1915c3-6dda-49fd-be5e-9d4713f00cfd",
    "name": "Ultramarines Honour Guard",
    "fullName": "Ultramarines Honour Guard",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "type": "Creature",
    "typeLine": "Creature — Astartes Warrior",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 2,
    "toughness": 2,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.) Other creatures you control get +1/+1.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/8/e/8e1915c3-6dda-49fd-be5e-9d4713f00cfd.jpg?1783920940",
    "art": "https://cards.scryfall.io/art_crop/front/8/e/8e1915c3-6dda-49fd-be5e-9d4713f00cfd.jpg?1783920940",
    "effect": {
      "kind": "creature",
      "staticBuff": {
        "excludeSelf": true,
        "teamPower": 1,
        "teamToughness": 1
      },
      "activated": [
        {
          "label": "{2}: Esquadrão — Cria cópia ficha 2/2",
          "cost": 2,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "token": {
            "name": "Guarda de Honra",
            "power": 2,
            "toughness": 2,
            "count": 1,
            "color": "#38bdf8"
          }
        }
      ]
    },
    "typeLinePt": "Criatura — Astartes Guerreiro",
    "keywordsPt": [],
    "oraclePt": "Outras criaturas que você controla recebem +1/+1.\n• {2}: Esquadrão — Cria cópia ficha 2/2."
  },
  {
    "id": "vanguard-suppressor",
    "scryfallId": "3331d7dd-95c8-4813-a1eb-3966a2c08502",
    "name": "Vanguard Suppressor",
    "fullName": "Vanguard Suppressor",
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
    "type": "Creature",
    "typeLine": "Creature — Astartes Warrior",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 2,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Squad {2} (As an additional cost to cast this spell, you may pay {2} any number of times. When this creature enters, create that many tokens that are copies of it.) Flying Suppressing Fire — Whenever this creature deals combat damage to a player, draw a card.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/3/3/3331d7dd-95c8-4813-a1eb-3966a2c08502.jpg?1783920932",
    "art": "https://cards.scryfall.io/art_crop/front/3/3/3331d7dd-95c8-4813-a1eb-3966a2c08502.jpg?1783920932",
    "effect": {
      "kind": "creature",
      "onCombatDamage": {
        "draw": 1
      },
      "activated": [
        {
          "label": "{2}: Esquadrão — Cria cópia ficha 3/2",
          "cost": 2,
          "tap": false,
          "sacSelf": false,
          "oncePerTurn": true,
          "token": {
            "name": "Vanguard Suppresso",
            "power": 3,
            "toughness": 2,
            "count": 1,
            "keywords": [
              "Flying"
            ],
            "color": "#38bdf8"
          }
        }
      ]
    },
    "typeLinePt": "Criatura — Astartes Guerreiro",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo causar dano de combate a um jogador: compre 1 carta.\n• {2}: Esquadrão — Cria cópia ficha 3/2."
  },
  {
    "id": "vexilus-praetor",
    "scryfallId": "6584cc58-c88e-4cf6-9983-5e08fd8609c3",
    "name": "Vexilus Praetor",
    "fullName": "Vexilus Praetor",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "type": "Creature",
    "typeLine": "Creature — Custodes Warrior",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 4,
    "loyalty": null,
    "keywords": [
      "Vigilance",
      "Flash"
    ],
    "oracleText": "Flash Vigilance Aegis of the Emperor — Commanders you control have protection from everything.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/6/5/6584cc58-c88e-4cf6-9983-5e08fd8609c3.jpg?1783920939",
    "art": "https://cards.scryfall.io/art_crop/front/6/5/6584cc58-c88e-4cf6-9983-5e08fd8609c3.jpg?1783920939",
    "effect": {
      "kind": "creature",
      "staticBuff": {
        "commanderOnly": true,
        "teamPower": 0,
        "teamToughness": 0,
        "teamKeywords": [
          "Hexproof",
          "Indestructible"
        ]
      }
    },
    "typeLinePt": "Criatura — Custodes Guerreiro",
    "keywordsPt": [
      "Vigilância",
      "Lampejo"
    ],
    "oraclePt": "Vigilância, Lampejo.\nSeus Comandantes têm Resistência à Magia, Indestrutível."
  },
  {
    "id": "beacon-of-unrest",
    "scryfallId": "e313ae8b-f77b-47a4-9202-305bf6deb3dc",
    "name": "Beacon of Unrest",
    "fullName": "Beacon of Unrest",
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
    "oracleText": "Put target artifact or creature card from a graveyard onto the battlefield under your control. Shuffle Beacon of Unrest into its owner's library.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/3/e313ae8b-f77b-47a4-9202-305bf6deb3dc.jpg?1783920793",
    "art": "https://cards.scryfall.io/art_crop/front/e/3/e313ae8b-f77b-47a4-9202-305bf6deb3dc.jpg?1783920793",
    "effect": {
      "kind": "reanimate",
      "anyGraveArtifactOrCreature": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Coloca um card de artefato ou criatura de um cemitério no campo de batalha sob seu controle."
  },
  {
    "id": "fell-the-mighty",
    "scryfallId": "7b28bdec-927a-4737-9b55-d5565c5c69f2",
    "name": "Fell the Mighty",
    "fullName": "Fell the Mighty",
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
    "type": "Sorcery",
    "typeLine": "Sorcery",
    "isLegendary": false,
    "canBeCommander": false,
    "power": null,
    "toughness": null,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Destroy all creatures with power greater than target creature's power.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/7/b/7b28bdec-927a-4737-9b55-d5565c5c69f2.jpg?1783920801",
    "art": "https://cards.scryfall.io/art_crop/front/7/b/7b28bdec-927a-4737-9b55-d5565c5c69f2.jpg?1783920801",
    "effect": {
      "kind": "wipe",
      "aboveWeakestAlly": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas com poder maior que o da sua criatura de menor poder."
  },
  {
    "id": "genestealer-patriarch",
    "scryfallId": "a0df01d1-6131-4ef7-abea-ba084f3b0954",
    "name": "Genestealer Patriarch",
    "fullName": "Genestealer Patriarch",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "typeLine": "Creature — Tyranid",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 4,
    "toughness": 4,
    "loyalty": null,
    "keywords": [],
    "oracleText": "Genestealer's Kiss — Whenever this creature attacks, put an infection counter on target creature defending player controls. Children of the Cult — Whenever a creature with an infection counter on it dies, you create a token that's a copy of that creature, except it's a Tyranid in addition to its other types.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/0/a0df01d1-6131-4ef7-abea-ba084f3b0954.jpg?1783920938",
    "art": "https://cards.scryfall.io/art_crop/front/a/0/a0df01d1-6131-4ef7-abea-ba084f3b0954.jpg?1783920938",
    "effect": {
      "kind": "creature",
      "onOtherDies": {
        "token": {
          "name": "Cópia de Genestealer Pa",
          "power": 4,
          "toughness": 4,
          "count": 1,
          "keywords": [],
          "color": "#38bdf8"
        }
      }
    },
    "typeLinePt": "Criatura — Tirânide",
    "keywordsPt": [],
    "oraclePt": "Sempre que outra criatura morrer: cria 1 ficha Cópia de Genestealer Pa 4/4."
  },
  {
    "id": "heralds-of-tzeentch",
    "scryfallId": "0aeba983-c525-42d0-997d-1b678ea30d82",
    "name": "Heralds of Tzeentch",
    "fullName": "Heralds of Tzeentch",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "typeLine": "Creature — Demon",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Flying"
    ],
    "oracleText": "Flying Cascade (When you cast this spell, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order.)",
    "rarity": "uncommon",
    "img": "https://cards.scryfall.io/normal/front/0/a/0aeba983-c525-42d0-997d-1b678ea30d82.jpg?1783920937",
    "art": "https://cards.scryfall.io/art_crop/front/0/a/0aeba983-c525-42d0-997d-1b678ea30d82.jpg?1783920937",
    "effect": {
      "kind": "creature",
      "etb": {
        "cascade": 4
      }
    },
    "typeLinePt": "Criatura — Demônio",
    "keywordsPt": [
      "Voar"
    ],
    "oraclePt": "Voar.\nAo entrar no campo: Cascata — revela cartas do topo do grimório até encontrar uma mágica não de terreno de custo ≤ 4 e a conjura sem pagar seu custo de mana."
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
    "oraclePt": "Destrói todas as criaturas em campo e reanima uma criatura do seu cemitério."
  },
  {
    "id": "sister-of-silence",
    "scryfallId": "15d56042-db45-40dc-a197-e2b7a3e6ab06",
    "name": "Sister of Silence",
    "fullName": "Sister of Silence",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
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
    "typeLine": "Creature — Human Knight",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 3,
    "toughness": 3,
    "loyalty": null,
    "keywords": [
      "Flash"
    ],
    "oracleText": "Flash Psychic Abomination — When this creature enters, counter target instant spell, sorcery spell, activated ability, or triggered ability.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/1/5/15d56042-db45-40dc-a197-e2b7a3e6ab06.jpg?1783920931",
    "art": "https://cards.scryfall.io/art_crop/front/1/5/15d56042-db45-40dc-a197-e2b7a3e6ab06.jpg?1783920931",
    "effect": {
      "kind": "creature",
      "etb": {
        "bounceOpp": true,
        "draw": 1
      }
    },
    "typeLinePt": "Criatura — Humano Cavaleiro",
    "keywordsPt": [
      "Lampejo"
    ],
    "oraclePt": "Lampejo.\nAo entrar no campo: compre 1 carta; devolve uma criatura inimiga para a mão do dono."
  },
  {
    "id": "their-name-is-death",
    "scryfallId": "ea5ddc28-dfc1-4b96-b6e2-590fcb1f83ef",
    "name": "Their Name Is Death",
    "fullName": "Their Name Is Death",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{3}{B}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 3,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 3
    },
    "cmc": 6,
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
    "oracleText": "Destroy all nonartifact creatures.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/e/a/ea5ddc28-dfc1-4b96-b6e2-590fcb1f83ef.jpg?1783920903",
    "art": "https://cards.scryfall.io/art_crop/front/e/a/ea5ddc28-dfc1-4b96-b6e2-590fcb1f83ef.jpg?1783920903",
    "effect": {
      "kind": "wipe",
      "nonArtifactOnly": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas que não sejam artefatos."
  },
  {
    "id": "deploy-to-the-front",
    "scryfallId": "aa5f9580-4ee8-49bc-9524-44072d6b3a8b",
    "name": "Deploy to the Front",
    "fullName": "Deploy to the Front",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{5}{W}{W}",
    "mana": {
      "W": 2,
      "U": 0,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 5
    },
    "cmc": 7,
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
    "oracleText": "Create X 1/1 white Soldier creature tokens, where X is the number of creatures on the battlefield.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/a/a/aa5f9580-4ee8-49bc-9524-44072d6b3a8b.jpg?1783920801",
    "art": "https://cards.scryfall.io/art_crop/front/a/a/aa5f9580-4ee8-49bc-9524-44072d6b3a8b.jpg?1783920801",
    "effect": {
      "kind": "token",
      "dynamicTokens": "creaturesOnBoard",
      "token": {
        "name": "Soldado",
        "power": 1,
        "toughness": 1,
        "color": "#f8e7b9"
      }
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Cria X fichas de Soldado 1/1, onde X é o número total de criaturas no campo de batalha."
  },
  {
    "id": "lord-of-change",
    "scryfallId": "f9099d82-c13a-480d-b4bc-ecf8b810427c",
    "name": "Lord of Change",
    "fullName": "Lord of Change",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{6}{U}",
    "mana": {
      "W": 0,
      "U": 1,
      "B": 0,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 6
    },
    "cmc": 7,
    "colors": [
      "U"
    ],
    "colorIdentity": [
      "U"
    ],
    "type": "Creature",
    "typeLine": "Creature — Demon",
    "isLegendary": false,
    "canBeCommander": false,
    "power": 6,
    "toughness": 6,
    "loyalty": null,
    "keywords": [
      "Flying",
      "Ward"
    ],
    "oracleText": "Flying, ward {3} Architect of Deception — When this creature enters, draw three cards.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/f/9/f9099d82-c13a-480d-b4bc-ecf8b810427c.jpg?1783920935",
    "art": "https://cards.scryfall.io/art_crop/front/f/9/f9099d82-c13a-480d-b4bc-ecf8b810427c.jpg?1783920935",
    "effect": {
      "kind": "creature",
      "etb": {
        "draw": 3
      }
    },
    "typeLinePt": "Criatura — Demônio",
    "keywordsPt": [
      "Voar",
      "Salvaguarda"
    ],
    "oraclePt": "Voar, Salvaguarda.\nAo entrar no campo: compre 3 cartas."
  },
  {
    "id": "decree-of-pain",
    "scryfallId": "458b4f09-7c59-4e72-b37f-f1a69ec0fb05",
    "name": "Decree of Pain",
    "fullName": "Decree of Pain",
    "collab": "Warhammer 40K",
    "set": "40K",
    "setName": "Warhammer 40,000 Commander",
    "manaCost": "{6}{B}{B}",
    "mana": {
      "W": 0,
      "U": 0,
      "B": 2,
      "R": 0,
      "G": 0,
      "C": 0,
      "generic": 6
    },
    "cmc": 8,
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
    "oracleText": "Destroy all creatures. They can't be regenerated. Draw a card for each creature destroyed this way. Cycling {3}{B}{B} ({3}{B}{B}, Discard this card: Draw a card.) When you cycle this card, all creatures get -2/-2 until end of turn.",
    "rarity": "rare",
    "img": "https://cards.scryfall.io/normal/front/4/5/458b4f09-7c59-4e72-b37f-f1a69ec0fb05.jpg?1783920790",
    "art": "https://cards.scryfall.io/art_crop/front/4/5/458b4f09-7c59-4e72-b37f-f1a69ec0fb05.jpg?1783920790",
    "effect": {
      "kind": "wipe",
      "drawPerDestroyed": true
    },
    "typeLinePt": "Feitiço",
    "keywordsPt": [],
    "oraclePt": "Destrói todas as criaturas. Compre 1 carta para cada criatura destruída desta forma."
  }
];

  MtgGame.CARDS_BY_ID = {};
  MtgGame.CARDS_BY_NAME = {};
  MtgGame.CARDS.forEach(function (c) {
    MtgGame.CARDS_BY_ID[c.id] = c;
    MtgGame.CARDS_BY_NAME[c.name.toLowerCase()] = c;
  });

  MtgGame.CUSTOM_ART = {};

  MtgGame.BASIC_LAND_IDS = ["plains","island","swamp","mountain","forest","wastes"];
})(window);
