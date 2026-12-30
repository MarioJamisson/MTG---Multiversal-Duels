# MTG — Multiversal Duels

Simulador single-player de **Magic: The Gathering** construído em HTML5 + CSS3 + JavaScript modular puro (zero instalação), com **249 cards reais da API oficial do Scryfall** (incluindo collabs *Universes Beyond* como **Final Fantasy**, **Marvel's Spider-Man**, **O Senhor dos Anéis**, **Fallout**, **Assassin's Creed**, **Warhammer 40K**, **Doctor Who** e **Magic 2015**), **Modo História**, **Jogo Livre** e **Modo Commander (EDH)**.

> **Jogar Online (GitHub Pages):** https://mariojamisson.github.io/MTG---Multiversal-Duels/

## Principais Recursos

- **Menu Live Wallpaper Dinâmico:** Fundo animado 60fps em Canvas que muda em tempo real conforme o modo/collab em foco, com tipografia **Cinzel + Inter** e navegação por mouse, teclado ou controle Xbox.
- **Identidade Visual por Tipo de Deck:** Cada arquétipo transforma a interface da arena com arte SVG própria e paleta dedicada (Teias do *Homem-Aranha*, *Simbionte*, Cristais de *Final Fantasy*, Chamas de *Mordor*, Terra Devastada de *Fallout*, Animus de *Assassin's Creed*, Floresta de *Garruk*).
- **Assets Reais (Zero Emojis):** 79 ícones vetoriais (game-icons.net) e 30 símbolos de mana oficiais do Scryfall.
- **249 Cards Reais Traduzidos para PT-BR + Busca Ao Vivo Scryfall:** Tipos, palavras-chave e textos de regras em português no hover zoom, no **Zoom 3D em tela cheia** (botão direito ou tecla `Z`) e no Spotlight das ações do oponente.
- **Animações Completas de Combate e Turno:** Spotlight de carta para toda ação do oponente, voo de compra de carta (Grimório → Mão), colisão física de cartas batendo em criaturas ou no retrato do oponente com onda de choque/faíscas e seletor interativo de terrenos (*Cultivate*, *Rampant Growth*, *Nissa's Expedition*, *Explore*, etc.).
- **Modos de Jogo:**
  - **Modo História (6 Capítulos Planares):** Shandalar → Midgar → Nova York → Terra-Média → Wasteland (Commander 40 PV) → Vórtice Final (Sephiroth).
  - **Jogo Livre (20 PV):** 6 decks oficiais + Editor Custom, 4 níveis de IA e 5 personalidades.
  - **Modo Commander (40 PV):** Zona de Comando, Taxa de Comandante (`+2`), Regra dos **21 de Dano de Comandante**, 7 Comandantes lendários prontos (*Cloud*, *Cosmic Spider-Man*, *Venom*, *Sephiroth*, *Sauron*, *Dogmeat* e *Ezio*) + Editor Singleton.
- **Mobile Retrato e Paisagem (PWA):** Adaptado para celulares tanto na vertical quanto na horizontal, com botão `ZOOM` dedicado.

## Como Jogar Localmente

1. Dê duplo clique em **`jogar.bat`** (Windows) ou abra **`index.html`** diretamente no navegador.
2. Para rodar os testes automatizados das regras e da IA, abra **`tests/verify.html`**.
