(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  const DIFFICULTIES = {
    novice: {
      id: 'novice',
      name: 'Iniciante',
      badge: 'NÍVEL 1',
      color: '#22c55e',
      description: 'Ideal para aprender Magic. Joga de forma direta e raramente faz bloqueios táticos perfeitos.',
      mistakeRate: 0.30,
      smartBlock: 0.50,
      smartInstant: 0.30
    },
    mage: {
      id: 'mage',
      name: 'Mago de Guilda',
      badge: 'NÍVEL 2',
      color: '#eab308',
      description: 'Curva de mana sólida, usa remoções em ameaças fortes e busca trocas favoráveis em combate.',
      mistakeRate: 0.12,
      smartBlock: 0.80,
      smartInstant: 0.65
    },
    planeswalker: {
      id: 'planeswalker',
      name: 'Planeswalker',
      badge: 'NÍVEL 3',
      color: '#38bdf8',
      description: 'Explora Voar, Ameaçar, Equipamentos e reserva mana para Instantâneas decisivas.',
      mistakeRate: 0.03,
      smartBlock: 0.94,
      smartInstant: 0.88
    },
    archmage: {
      id: 'archmage',
      name: 'Arquimago / Predador',
      badge: 'NÍVEL 4',
      color: '#ef4444',
      description: 'IA implacável estilo chefe de Magic 2015: calcula dano letal, otimiza equipamentos e protege sua vida.',
      mistakeRate: 0,
      smartBlock: 1.0,
      smartInstant: 1.0
    }
  };

  /**
   * 6-CHAPTER STORY CAMPAIGN — Inspired by Magic 2015: Duels of the Planeswalkers Planar Hunt!
   */
  const CAMPAIGN_CHAPTERS = [
    {
      id: 'ch-shandalar',
      stage: 1,
      plane: 'SHANDALAR',
      realmTag: 'PLANO I · MAGIC 2015 CLÁSSICO',
      collab: 'Magic 2015',
      name: 'Garruk, o Caçador',
      title: 'A Trilha do Predador',
      difficulty: 'novice',
      personality: 'midrange',
      mode: 'standard',
      deckId: 'deck-m15-garruk',
      bossCardId: 'garruk-apex-predator',
      accent: '#f59e0b',
      rewardDeckId: null,
      rewardText: 'Desbloqueia a Fenda Planar para Midgar (+500 Ouro)',
      bio: 'A centelha desperta em Shandalar, exatamente como em Magic 2015. Garruk testa sua força com feras colossais e Planeswalkers clássicos.',
      quotes: {
        intro: 'A caçada começou, Planeswalker. Mostre se merece atravessar o Multiverso!',
        play: 'As feras de Shandalar respondem ao meu chamado!',
        attack: 'Sinta a fúria do Predador!',
        win: 'Você não passou de mais uma presa.',
        lose: 'Hmph... sua centelha é forte. A fenda está aberta!'
      }
    },
    {
      id: 'ch-midgar',
      stage: 2,
      plane: 'MIDGAR // GAIA',
      realmTag: 'PLANO II · FINAL FANTASY',
      collab: 'Final Fantasy',
      name: 'Cloud Strife',
      title: 'Ex-SOLDIER de Primeira Classe',
      difficulty: 'mage',
      personality: 'aggro',
      mode: 'standard',
      deckId: 'deck-ff-midgar',
      bossCardId: 'cloud-ex-soldier',
      accent: '#38bdf8',
      rewardDeckId: 'deck-spm-symbiote',
      rewardText: 'Desbloqueia o deck "Simbiontes & Duende (Spider-Man)"',
      bio: 'Os reatores de Mako de Midgar rasgaram o Véu Cego! Enfrente Cloud, Tifa, Aerith e a Buster Sword sob a luz do Lifestream.',
      quotes: {
        intro: 'Não tenho interesse em guerras planares, mas não vou recuar. Vamos duelar.',
        play: 'Limit Break carregado! Buster Sword em posição!',
        attack: 'Omnislash! Tente bloquear isso!',
        win: 'Ainda não está pronto para encarar Midgar.',
        lose: 'Impressionante... você luta como um verdadeiro SOLDIER.'
      }
    },
    {
      id: 'ch-newyork',
      stage: 3,
      plane: 'NOVA YORK · TERRA-616',
      realmTag: 'PLANO III · MARVEL\'S SPIDER-MAN',
      collab: 'Spider-Man',
      name: 'Venom & Duende Verde',
      title: 'Carnificina na Torre Oscorp',
      difficulty: 'mage',
      personality: 'aggro',
      mode: 'standard',
      deckId: 'deck-spm-symbiote',
      bossCardId: 'venom-eddie-brock',
      accent: '#ef4444',
      rewardDeckId: 'deck-ltr-ring',
      rewardText: 'Desbloqueia o deck "Sombras de Mordor (Senhor dos Anéis)"',
      bio: 'Os simbiontes invadiram Manhattan! Vença Venom, Carnage, Electro e Norman Osborn antes que Maximum Carnage destrua a cidade.',
      quotes: {
        intro: 'NÓS SOMOS VENOM! E o Duende trouxe bombas-abóbora para sua festa!',
        play: 'O simbionte se alimenta da sua mana!',
        attack: 'Carnificina total! Ninguém escapa de nós!',
        win: 'Mais um herói devorado por Nova York!',
        lose: 'AARGH! O som... recuar para a Oscorp!'
      }
    },
    {
      id: 'ch-mordor',
      stage: 4,
      plane: 'TERRA-MÉDIA // MORDOR',
      realmTag: 'PLANO IV · O SENHOR DOS ANÉIS',
      collab: 'Lord of the Rings',
      name: 'Sauron, o Senhor do Escuro',
      title: 'Olho de Barad-dûr',
      difficulty: 'planeswalker',
      personality: 'control',
      mode: 'standard',
      deckId: 'deck-ltr-ring',
      bossCardId: 'sauron-the-dark-lord',
      accent: '#eab308',
      rewardDeckId: null,
      rewardText: 'Forja a Coroa do Comandante (+1000 Ouro)',
      bio: 'Nas cinzas da Montanha da Perdição, Sauron empunha O Um Anel, Nazgûl e o Balrog de Morgoth para escravizar o Multiverso.',
      quotes: {
        intro: 'Um Anel para a todos governar... e para na escuridão aprisionar seu grimório!',
        play: 'Os Nazgûl sentem o cheiro do seu medo.',
        attack: 'Mordor marcha sobre o seu plano!',
        win: 'A Terra-Média — e o Multiverso — pertencem a mim.',
        lose: 'NÃO! O poder do Anel foi quebrado!'
      }
    },
    {
      id: 'ch-wasteland',
      stage: 5,
      plane: 'WASTELAND // COMMANDER',
      realmTag: 'PLANO V · FALLOUT · DUELO COMMANDER (40 PV)',
      collab: 'Fallout',
      name: 'Dogmeat & Irmandade',
      title: 'Sobrevivente da Wasteland (Commander)',
      difficulty: 'planeswalker',
      personality: 'midrange',
      mode: 'commander',
      deckId: 'cmd-dogmeat',
      bossCardId: 'dogmeat-ever-loyal',
      accent: '#22c55e',
      rewardDeckId: null,
      rewardText: 'Abre o Vórtice Final contra Sephiroth!',
      bio: 'Um confronto oficial no formato COMMANDER (40 PV & Zona de Comando)! Sobreviva às Power Armors, Pip-Boys e Minutemen da Wasteland.',
      quotes: {
        intro: 'A guerra... a guerra nunca muda. Prepare seu Comandante para 40 pontos de vida!',
        play: 'T-45 Power Armor ativada! Nuka-Cola gelada na mesa!',
        attack: 'Pela Commonwealth! Avançar!',
        win: 'Você virou sucata na Wasteland.',
        lose: 'Bom duelo, Vault Dweller. Boa sorte no Vórtice!'
      }
    },
    {
      id: 'ch-vortex',
      stage: 6,
      plane: 'VÓRTICE DO MULTIVERSO',
      realmTag: 'CAPÍTULO FINAL · CHEFE SUPREMO',
      collab: 'Final Fantasy',
      name: 'Sephiroth, One-Winged Angel',
      title: 'Destruidor de Planos',
      difficulty: 'archmage',
      personality: 'boss',
      mode: 'standard',
      deckId: 'deck-ff-sephiroth',
      bossCardId: 'sephiroth-fabled-soldier',
      accent: '#a855f7',
      rewardDeckId: 'deck-ff-sephiroth',
      rewardText: 'Desbloqueia "One-Winged Angel (FF)" + Título Lenda do Multiverso',
      bio: 'No epicentro da convergência entre Magic, Final Fantasy e Marvel, Sephiroth conjura Kefka, Emet-Selch e Summon: Bahamut no nível Arquimago!',
      quotes: {
        intro: 'Eu lhe trarei desespero, Planeswalker. O Multiverso inteiro se curvará à Nova Estrela.',
        play: 'Sinta o peso da Masamune e do Lifestream corrompido.',
        attack: 'Supernova! Nada restará do seu campo!',
        win: 'Eu nunca serei apenas uma memória.',
        lose: 'Impossível... a centelha do Multiverso brilha mais forte do que eu previ.'
      }
    }
  ];

  const CHAPTERS_BY_ID = {};
  CAMPAIGN_CHAPTERS.forEach(function (ch) { CHAPTERS_BY_ID[ch.id] = ch; });

  MtgGame.DIFFICULTIES = DIFFICULTIES;
  MtgGame.CAMPAIGN_CHAPTERS = CAMPAIGN_CHAPTERS;
  MtgGame.CHAPTERS_BY_ID = CHAPTERS_BY_ID;
})(window);
