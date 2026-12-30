const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const rd = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const wr = (p, s) => fs.writeFileSync(path.join(root, p), s);

/* ---------- screens.js ---------- */
let s = rd('src/ui/screens.js');
// 1. remove renderHome antiga
const a = s.indexOf('  /**\n   * AUTHENTIC MAGIC 2015');
const b = s.indexOf('  /**\n   * MODO HIST');
if (a === -1 || b === -1) throw new Error('markers nao encontrados ' + a + ' ' + b);
s = s.slice(0, a) + s.slice(b);
s = s.replace('renderHome: renderHome,', "renderHome: function (app) { return MtgGame.HomeView.render(app); },");
// 2. helper ic
s = s.replace('  function cardArt(cardId) {', "  const ic = function (n, c) { return MtgGame.icon(n, c); };\n\n  function cardArt(cardId) {");
// 3. emojis -> icones SVG
const map = { '👑': "crown", '⚔': 'crossed-swords', '✎': 'open-book', '🔍': 'magnifying-glass', '✓': 'laurel-crown', '✦': 'falling-star', '🔒': 'padlock' };
Object.keys(map).forEach((e) => { s = s.split(e).join("' + ic('" + map[e] + "') + '"); });
// 4. temas por deck nos cards de escolha
s = s.replace(/data-pick-camp-deck="' \+ d\.id \+ '">/g, `data-pick-camp-deck="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">`);
s = s.replace(/data-pick-camp-cmd="' \+ d\.id \+ '">/g, `data-pick-camp-cmd="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">`);
s = s.replace(/data-sk-pdeck="' \+ d\.id \+ '" ' \+ \(unlocked/g, `data-sk-pdeck="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '" ' + (unlocked`);
s = s.replace(/data-sk-bdeck="' \+ d\.id \+ '">/g, `data-sk-bdeck="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">`);
s = s.replace(/data-view-deck="' \+ d\.id \+ '">/g, `data-view-deck="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">`);
s = s.replace(`'<button class="cmd-select-card' + sel + '" ' + attrName + '="' + d.id + '">'`, `'<button class="cmd-select-card' + sel + '" ' + attrName + '="' + d.id + '" data-theme="' + MtgGame.themeIdForDeck(d) + '">'`);
s = s.replace(`'" style="--plane-accent:' + ch.accent + ';">'`, `'" data-theme="' + MtgGame.themeIdForDeck(MtgGame.DECKS_BY_ID[ch.deckId]) + '">'`);
wr('src/ui/screens.js', s);

/* ---------- rules.js: remove emojis dos logs ---------- */
let r = rd('src/engine/rules.js');
r = r.replace(/'⚔ COMANDANTE /g, "'COMANDANTE ").replace(/'⚔ '/g, "''").replace(/'🏆 VITÓRIA/g, "'VITÓRIA").replace(/'👑 VITÓRIA/g, "'VITÓRIA");
wr('src/engine/rules.js', r);

/* ---------- board.js: icone inexistente ---------- */
let bd = rd('src/ui/board.js');
bd = bd.split("ic('check-mark')").join("ic('laurel-crown')");
wr('src/ui/board.js', bd);

/* ---------- theme.js: id correto ---------- */
let th = rd('src/ui/theme.js');
th = th.replace("'altair-ibn-la-ahad'", "'alta-r-ibn-la-ahad'");
wr('src/ui/theme.js', th);
console.log('ok');
