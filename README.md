# MTG — Multiversal Duels

Simulador single-player de **Magic: The Gathering** construído em HTML5 + CSS3 + JavaScript modular puro (zero instalação), com **474 cards reais da API oficial do Scryfall**, **36 decks Padrão** (incluindo **1 deck mono-cor de cada cor W/U/B/R/G para cada collab**) e **12 decks Commander (EDH)** de **Final Fantasy**, **Marvel's Spider-Man**, **O Senhor dos Anéis**, **Fallout**, **Assassin's Creed**, **Warhammer 40K**, **Doctor Who** e **Magic 2015**.

> **Jogar Online Agora (GitHub Pages):** https://mariojamisson.github.io/MTG---Multiversal-Duels/

---

## Prints da Interface

### Menu Inicial com Live Wallpaper Dinâmico (Tema Teia do Aranhaverso)
Fundo animado 60fps em Canvas que muda em tempo real conforme o modo/collab selecionado (*Teias do Homem-Aranha*, *Cristais de Final Fantasy*, *Chamas de Mordor*, *Terra Devastada de Fallout*, *Animus de Assassin's Creed*, *Floresta de Garruk*), com tipografia **Cinzel + Inter** e cartas reais em destaque 3D.
![Menu Inicial Live Wallpaper](docs/screenshots/01-home-live-wallpaper.png)

### Modo História — Mapa Planar do Multiverso (6 Capítulos)
Atravesse 6 planos em dificuldade crescente (**Shandalar → Midgar → Nova York → Terra-Média → Wasteland Commander → Vórtice Final contra Sephiroth**), escolha seu deck e desbloqueie novos arquétipos.
![Modo História — Mapa Planar](docs/screenshots/02-campaign-planes.png)

### Modo Commander (EDH — 40 Pontos de Vida)
Escolha entre **12 Comandantes lendários prontos** (*Cloud, Ex-SOLDIER*, *Cosmic Spider-Man*, *Eddie Brock // Venom*, *Sephiroth*, *Sauron*, *Dogmeat*, *Ezio Auditore*, *Marneus Calgar*, *Magnus the Red*, *Imotekh the Stormlord*, *Altaïr Ibn-La'Ahad* e *The Thirteenth Doctor*) ou monte seu próprio deck Singleton escolhendo qualquer uma das **138 criaturas lendárias** reais.
![Seleção de Comandante](docs/screenshots/03-commander-lobby.png)

### Arena de Combate Temática (Tema Teia do Homem-Aranha · 40 PV)
Cada arquétipo transforma a interface da batalha com arte vetorial própria nas bordas e fundo, **Zona de Comando** dedicada com Taxa de Comandante (`+2`), contador de **21 de Dano de Comandante**, ícones vetoriais reais (sem emojis), símbolos de mana oficiais do Scryfall, **Spotlight para toda ação do oponente**, **voo de compra de carta** e **colisão física em combate**.
![Arena de Combate — Tema Homem-Aranha](docs/screenshots/04-battle-arena-spiderman.png)

### Zoom 3D em Tela Cheia com Tradução PT-BR
No PC, passe o mouse em qualquer carta para leitura rápida ou clique com o botão direito / tecla `Z`. No **mobile**, basta **tocar em qualquer carta** para abrir imediatamente o **Inspetor 3D em tela cheia** (lado a lado em paisagem) com arte instantânea, símbolos de mana oficiais e **tipos, palavras-chave e textos traduzidos para PT-BR**.
![Zoom 3D em Tela Cheia — Cloud Ex-SOLDIER](docs/screenshots/05-card-zoom-ptbr.png)

### Suporte Mobile em Tela Cheia (Vertical & Horizontal + Tap-to-Zoom & Drag-to-Play)
Totalmente adaptado para jogar no celular tanto na **vertical (retrato)** quanto na **horizontal (paisagem)** em `100dvh` sem barras ocupando espaço: **cartas ampliadas**, **toque na carta para abrir Zoom imediato** e **arraste para cima até a mesa para jogar/conjurar** (inclusive mirando diretamente em criaturas ou no oponente).

| Mobile Vertical / Retrato (`390×844`) | Mobile Horizontal / Paisagem (`844×390`) |
| :---: | :---: |
| ![Arena Mobile Retrato](docs/screenshots/06-mobile-portrait.png) | ![Arena Mobile Paisagem](docs/screenshots/07-mobile-landscape.png) |

---

## Principais Recursos

- **Identidade Visual por Tipo de Deck:** Teias do *Homem-Aranha*, *Simbionte*, Cristais de *Final Fantasy*, *Anjo de Uma Asa*, Chamas de *Mordor*, Terra Devastada de *Fallout*, Animus de *Assassin's Creed*, Império de *Warhammer 40K* e Floresta de *Garruk*.
- **Assets Reais (Zero Emojis):** 79 ícones vetoriais (`game-icons.net`, CC BY 3.0), 30 símbolos de mana oficiais do Scryfall e fontes *Cinzel* e *Inter*.
- **474 Cards Reais + 48 Decks Prontos (36 Padrão + 12 Commander):** Inclui 1 deck de cada cor (Branco, Azul, Preto, Vermelho e Verde) para **Final Fantasy**, **Spider-Man**, **Senhor dos Anéis**, **Fallout**, **Assassin's Creed** e **Warhammer 40K** (com filtros por Collab e Cor no Jogo Livre), além de **Doctor Who**, **Magic 2015** e busca ao vivo na API do Scryfall na tela de Decks.
- **Motor Completo de Magic + Commander:**
  - Fases oficiais, auto-tap inteligente de mana, 15 palavras-chave (*Voar*, *Alcance*, *Iniciativa*, *Golpe Duplo*, *Atropelar*, *Vínculo com a Vida*, *Toque Mortífero*, *Vigilância*, *Ímpeto*, *Ameaçar*, *Indestrutível*, *Resistência à Magia*, *Lampejo*, *Defensor*, *Salvaguarda*), Equipamentos e Planeswalkers com habilidades de Lealdade (`+` / `-`).
  - **Seletor Interativo de Terrenos:** cartas de busca como *Cultivate* (1 no campo + 1 na mão), *Rampant Growth*, *Nissa's Expedition* (2 no campo), *Harrow* e *Explore* (+1 terreno extra no turno) funcionam fielmente às regras.
  - **Animações Completas:** Spotlight traduzido de toda jogada do oponente, voo de compra de carta (Grimório → Mão), colisão física de combate com onda de choque/faíscas e recuo.

## Como Jogar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/MarioJamisson/MTG---Multiversal-Duels.git
   ```
2. Dê duplo clique em **`jogar.bat`** (Windows) ou abra **`index.html`** diretamente no navegador.
3. Para rodar os testes automatizados das regras e da IA, abra **`tests/verify.html`**.

## Aviso Legal

Projeto não oficial feito por fãs sem fins comerciais. *Magic: The Gathering* e as propriedades *Universes Beyond* pertencem aos seus respectivos detentores; cartas e artes oficiais exibidas via API do Scryfall.
