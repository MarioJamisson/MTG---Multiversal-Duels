# MTG — Multiversal Duels

Simulador single-player de **Magic: The Gathering** construído em HTML5 + CSS3 + JavaScript modular puro (zero instalação), com **249 cards reais da API oficial do Scryfall** (incluindo collabs *Universes Beyond* como **Final Fantasy**, **Marvel's Spider-Man**, **O Senhor dos Anéis**, **Fallout**, **Assassin's Creed**, **Warhammer 40K**, **Doctor Who** e **Magic 2015**), **Modo História**, **Jogo Livre** e **Modo Commander (EDH)**.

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
Escolha entre **7 Comandantes lendários prontos** (*Cloud, Ex-SOLDIER*, *Cosmic Spider-Man*, *Eddie Brock // Venom*, *Sephiroth*, *Sauron*, *Dogmeat* e *Ezio Auditore*) ou monte seu próprio deck Singleton escolhendo qualquer uma das **120 criaturas lendárias** reais.
![Seleção de Comandante](docs/screenshots/03-commander-lobby.png)

### Arena de Combate Temática (Tema Teia do Homem-Aranha · 40 PV)
Cada arquétipo transforma a interface da batalha com arte vetorial própria nas bordas e fundo, **Zona de Comando** dedicada com Taxa de Comandante (`+2`), contador de **21 de Dano de Comandante**, ícones vetoriais reais (sem emojis), símbolos de mana oficiais do Scryfall, **Spotlight para toda ação do oponente**, **voo de compra de carta** e **colisão física em combate**.
![Arena de Combate — Tema Homem-Aranha](docs/screenshots/04-battle-arena-spiderman.png)

### Zoom 3D em Tela Cheia com Tradução PT-BR
Passe o mouse em qualquer carta para leitura rápida ou clique com o botão direito / tecla `Z` (ou botão `ZOOM` no celular) para abrir o **Inspetor 3D em tela cheia** com arte em alta resolução, símbolos de mana oficiais e **tipos, palavras-chave e textos traduzidos para PT-BR**.
![Zoom 3D em Tela Cheia — Cloud Ex-SOLDIER](docs/screenshots/05-card-zoom-ptbr.png)

### Suporte Mobile em Tela Cheia (Vertical & Horizontal + PWA)
Totalmente adaptado para jogar no celular tanto na **vertical (retrato)** quanto na **horizontal (paisagem)**, com botão `ZOOM` dedicado e navegação por toque.

| Mobile Vertical / Retrato (`390×844`) | Mobile Horizontal / Paisagem (`844×390`) |
| :---: | :---: |
| ![Arena Mobile Retrato](docs/screenshots/06-mobile-portrait.png) | ![Arena Mobile Paisagem](docs/screenshots/07-mobile-landscape.png) |

---

## Principais Recursos

- **Identidade Visual por Tipo de Deck:** Teias do *Homem-Aranha*, *Simbionte*, Cristais de *Final Fantasy*, *Anjo de Uma Asa*, Chamas de *Mordor*, Terra Devastada de *Fallout*, Animus de *Assassin's Creed* e Floresta de *Garruk*.
- **Assets Reais (Zero Emojis):** 79 ícones vetoriais (`game-icons.net`, CC BY 3.0), 30 símbolos de mana oficiais do Scryfall e fontes *Cinzel* e *Inter*.
- **249 Cards Reais + Busca Ao Vivo no Scryfall:** Inclui Final Fantasy (`FIN`/`FIC`), Marvel's Spider-Man (`SPM`/`SPE`), O Senhor dos Anéis (`LTR`), Fallout (`PIP`), Assassin's Creed (`ACR`), Warhammer 40K (`40K`), Doctor Who (`WHO`) e Magic 2015 (`M15`), além de busca em tempo real na API do Scryfall na tela de Decks.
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
