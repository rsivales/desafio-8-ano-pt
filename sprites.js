/* Desenhos do jogo de plataformas. Tudo original. */
const HEROIS = { cookie: 'Cookie', amora: 'Amora', dragao: 'Dragão', coruja: 'Coruja', principe: 'Príncipe', leonardo: 'Leonardo da Vinci', ciborgue: 'Ciborgue', modelo: 'Supermodelo', cavaleiro: 'Cavaleiro' };
const ALVOS = { gelo: ['a Rainha do Gelo', 'Rainha do Gelo'], avo: ['a Avó', 'Avó'], gala: ['o Galã de Cinema', 'Galã de Cinema'], passerelle: ['a Rainha da Passerelle', 'Rainha da Passerelle'], banda: ['a banda Os Trovões', 'Banda Os Trovões'] };

const bola = (c, x, y, r, cor) => { c.fillStyle = cor; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill() };
const caixa = (c, x, y, w, h, cor) => { c.fillStyle = cor; c.fillRect(x, y, w, h) };
const poli = (c, cor, ...p) => { c.fillStyle = cor; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.fill() };
const olhos = (c, x, y, d = 6) => { bola(c, x, y, 2, '#1a1c3a'); bola(c, x + d, y, 2, '#1a1c3a') };

function pessoa(c, o, pa) {
  caixa(c, -7 + pa, 24, 5, 7, o.pernas || '#2b2f55'); caixa(c, 2 - pa, 24, 5, 7, o.pernas || '#2b2f55');
  if (o.saia) poli(c, o.corpo, -6, 13, 6, 13, 12, 27, -12, 27); else caixa(c, -9, 13, 18, 13, o.corpo);
  if (o.cabeloLongo) { caixa(c, -10, 3, 20, 15, o.cabelo) }
  bola(c, 1, 8, 8, o.pele || '#f4c7a1');
  if (o.cabelo) { c.fillStyle = o.cabelo; c.beginPath(); c.arc(1, 6, 8.5, Math.PI, 0); c.fill() }
  olhos(c, 1, 8, 5);
}
function heroi(c, id, x, y, w, h, lado, passo) {
  c.save(); c.translate(x + w / 2, y); c.scale(lado * w / 30, h / 31);
  const pa = passo % 16 < 8 ? 3 : -3;
  if (id === 'cookie' || id === 'amora') {
    const a = id === 'amora', corpo = a ? '#2a2326' : '#5b5f73', cab = a ? '#33292c' : '#c98b49';
    caixa(c, -12 + pa, 22, 6, 9, a ? '#f3efe8' : '#b57a3d'); caixa(c, 5 - pa, 22, 6, 9, a ? '#f3efe8' : '#b57a3d');
    c.fillStyle = corpo; c.beginPath(); c.ellipse(-2, 18, 15, 9, 0, 0, 7); c.fill(); caixa(c, -19, 6, 5, 12, corpo);
    if (a) { bola(c, -17, 6, 5, corpo); bola(c, 4, 20, 5, '#f3efe8'); [[6, 5], [11, 3], [4, 10], [-8, 14], [0, 13]].forEach(p => bola(c, p[0], p[1], 4.5, cab)) }
    bola(c, 9, 10, 10, cab);
    if (a) { c.fillStyle = corpo; c.beginPath(); c.ellipse(1, 12, 4, 9, .3, 0, 7); c.fill(); bola(c, 16, 14, 5, '#f3efe8') } else { poli(c, cab, 1, 5, 2, -7, 9, 1); poli(c, cab, 11, 1, 18, -6, 18, 7) }
    bola(c, 12, 8, 2, a ? '#fff' : '#1a1c3a'); bola(c, 18, 13, 2.5, '#1a1c3a');
    poli(c, '#e0303f', 7, 0, 2, -4, 2, 4); poli(c, '#e0303f', 7, 0, 12, -4, 12, 4);
  } else if (id === 'dragao') {
    caixa(c, -8 + pa, 24, 6, 7, '#2f7d46'); caixa(c, 3 - pa, 24, 6, 7, '#2f7d46');
    poli(c, '#2f7d46', -6, 20, -22, 28, -8, 27); poli(c, '#8ad18f', -3, 14, -18, -2, -14, 16);
    bola(c, 0, 19, 10, '#46a564'); bola(c, 1, 20, 6, '#f4e29a'); bola(c, 7, 8, 9, '#46a564'); caixa(c, 10, 8, 10, 6, '#46a564');
    poli(c, '#ffd23f', 2, 1, 4, -8, 8, 0); poli(c, '#ffd23f', 9, 0, 14, -6, 14, 3); bola(c, 9, 6, 2.5, '#1a1c3a'); bola(c, 18, 10, 1.5, '#1a1c3a');
  } else if (id === 'coruja') {
    caixa(c, -6 + pa / 2, 28, 4, 3, '#e08a1e'); caixa(c, 3 - pa / 2, 28, 4, 3, '#e08a1e');
    c.fillStyle = '#8a5a34'; c.beginPath(); c.ellipse(0, 17, 12, 13, 0, 0, 7); c.fill(); c.fillStyle = '#c9a06a'; c.beginPath(); c.ellipse(2, 21, 7, 8, 0, 0, 7); c.fill();
    poli(c, '#8a5a34', -11, 10, -10, -1, -3, 6); poli(c, '#8a5a34', 11, 10, 10, -1, 3, 6);
    bola(c, -3, 11, 5, '#fff'); bola(c, 7, 11, 5, '#fff'); olhos(c, -2, 11, 10); poli(c, '#ffb020', 0, 14, 5, 14, 2, 19);
    poli(c, '#6d4526', -11, 14, -17, 24 + pa, -7, 24);
  } else if (id === 'principe') {
    poli(c, '#c8243f', -6, 13, -15, 29 + pa / 2, -4, 27); pessoa(c, { corpo: '#1763c6', cabelo: '#7a4b2a' }, pa);
    poli(c, '#ffd23f', -6, 1, -6, -8, -2, -3, 1, -10, 4, -3, 8, -8, 8, 1);
  } else if (id === 'leonardo') {
    pessoa(c, { corpo: '#7a4b2a', pernas: '#3f2d20' }, pa);
    poli(c, '#d8dbe2', -6, 10, 10, 10, 6, 24, 1, 20, -3, 24); olhos(c, 1, 7, 5);
    c.fillStyle = '#8a2f3f'; c.beginPath(); c.ellipse(0, 1, 11, 5, -.15, 0, 7); c.fill(); caixa(c, 12, 12, 2, 16, '#c9a06a'); bola(c, 13, 11, 3, '#1763c6');
  } else if (id === 'cavaleiro') {
    poli(c, '#6a2f8a', -6, 13, -16, 29 + pa / 2, -4, 27); pessoa(c, { corpo: '#b9c0cc', pernas: '#8d93a3' }, pa);
    bola(c, 1, 8, 9, '#d8dbe2'); caixa(c, -5, 6, 14, 4, '#1a1c3a'); poli(c, '#c8243f', -1, 0, 3, -9, 12, -4, 5, 1); bola(c, 10, 19, 6, '#ffd23f');
  } else if (id === 'ciborgue') {
    pessoa(c, { corpo: '#30323c', pernas: '#15161c', cabelo: '#4a3a2a' }, pa);
    c.fillStyle = '#9aa2b1'; c.beginPath(); c.arc(1, 8, 8, -Math.PI / 2, Math.PI / 2); c.fill(); bola(c, 6, 8, 2.5, '#ff2a2a'); caixa(c, -6, 6, 7, 3, '#0d0e12'); caixa(c, 8, 15, 5, 10, '#9aa2b1');
  } else {
    pessoa(c, { corpo: '#e75a9b', cabelo: '#c98a2d', cabeloLongo: true, saia: true, pernas: '#f4c7a1' }, pa);
    bola(c, 5, 12, 1.5, '#c8243f'); caixa(c, -2, 5, 11, 3, '#1a1c3a');
  }
  c.restore();
}

/* quem está à espera no castelo, com os pés em (x, y) */
function alvo(c, id, x, y) {
  c.save(); c.translate(x, y - 46); c.scale(1.5, 1.5);
  if (id === 'gelo') { pessoa(c, { corpo: '#7fd0ef', cabelo: '#eef6ff', cabeloLongo: true, saia: true }, 0); poli(c, '#bfe9ff', -6, 0, -3, -9, 0, -3, 2, -12, 5, -3, 8, -9, 9, 0); [[-13, 14], [14, 6], [13, 24]].forEach(p => bola(c, p[0], p[1], 1.6, '#fff')) }
  else if (id === 'avo') { pessoa(c, { corpo: '#8a5fa8', cabelo: '#d8dbe2', saia: true }, 0); bola(c, -6, 0, 4.5, '#d8dbe2'); c.strokeStyle = '#1a1c3a'; c.lineWidth = 1; for (const gx of [1, 6]) { c.beginPath(); c.arc(gx, 8, 3, 0, 7); c.stroke() } }
  else if (id === 'gala') { pessoa(c, { corpo: '#1a1c3a', cabelo: '#d9a441' }, 0); poli(c, '#fff', -3, 13, 3, 13, 0, 22); poli(c, '#c8243f', -4, 14, 4, 18, 4, 14, -4, 18) }
  else if (id === 'passerelle') { pessoa(c, { corpo: '#c8243f', cabelo: '#4a2c1a', cabeloLongo: true, saia: true }, 0); poli(c, '#ffd23f', -6, 0, -4, -6, 0, -2, 2, -8, 4, -2, 8, -6, 8, 0) }
  else { for (const [dx, cor, cab] of [[-16, '#333', '#c8243f'], [16, '#333', '#ffd23f'], [0, '#6a2f8a', '#1a1c3a']]) { c.save(); c.translate(dx, 0); pessoa(c, { corpo: cor, cabelo: cab }, 0); c.restore() } caixa(c, -4, 18, 18, 3, '#c9803f'); bola(c, -5, 20, 5, '#c8243f') }
  c.restore();
}

/* vilões: desenhados dentro da sua caixa {x, y, w, h} */
function vilao(c, m, t) {
  const { x, y, w, h } = m, cx = x + w / 2;
  c.save();
  if (m.tipo === 'borrao') { bola(c, cx, y + h / 2 + 2, h / 2 + 2, '#241a3d'); caixa(c, x, y + h - 8, w, 8, '#241a3d'); caixa(c, cx - 7, y + 6, 5, 7, '#fff'); caixa(c, cx + 3, y + 6, 5, 7, '#fff') }
  else if (m.tipo === 'lagarta') { const n = 5; for (let i = 0; i < n; i++) bola(c, x + 9 + i * (w - 18) / (n - 1), y + 10 + (i % 2) * 2, 9, i % 2 ? '#7fae2a' : '#9ccf34'); const bx = m.v > 0 ? x + w - 9 : x + 9; olhos(c, bx - 3, y + 6, 6); for (let i = -2; i < 3; i++) poli(c, '#fff', bx + i * 3, y + 12, bx + i * 3 + 1.5, y + 17, bx + i * 3 + 3, y + 12) }
  else if (m.tipo === 'porco') { caixa(c, x + 4, y + h - 5, 6, 5, '#c97a85'); caixa(c, x + w - 10, y + h - 5, 6, 5, '#c97a85'); bola(c, cx, y + 16, 14, '#f0a0ab'); caixa(c, x + 4, y + 16, w - 8, 10, '#8d93a3'); poli(c, '#f0a0ab', x + 3, y + 8, x + 6, y - 2, x + 12, y + 5); poli(c, '#f0a0ab', x + w - 3, y + 8, x + w - 6, y - 2, x + w - 12, y + 5); bola(c, cx, y + 16, 5, '#c97a85'); olhos(c, cx - 5, y + 9, 10); const s = m.v > 0 ? 1 : -1; c.strokeStyle = '#7a4a28'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - s * 8, y + 22); c.lineTo(cx + s * 24, y + 14); c.stroke(); poli(c, '#dfe6ee', cx + s * 22, y + 10, cx + s * 33, y + 11, cx + s * 24, y + 19) }
  else if (m.tipo === 'soldado') { caixa(c, x + 5, y + 30, 6, 10, '#5a6070'); caixa(c, x + w - 11, y + 30, 6, 10, '#5a6070'); caixa(c, x + 2, y + 14, w - 4, 18, '#8d93a3'); bola(c, cx, y + 10, 10, '#b9c0cc'); caixa(c, cx - 8, y + 8, 16, 4, '#1a1c3a'); poli(c, '#c8243f', cx - 3, y, cx, y - 8, cx + 5, y); caixa(c, x - 3, y + 16, 9, 16, '#3f5d8f') }
  else if (m.tipo === 'bruxa') { caixa(c, x - 4, y + 20, w + 8, 3, '#7a4a28'); poli(c, '#d9a441', x - 4, y + 16, x - 14, y + 27, x - 2, y + 26); poli(c, '#4b2a6b', cx - 10, y + 22, cx, y + 6, cx + 10, y + 22); bola(c, cx, y + 8, 7, '#a7d08c'); poli(c, '#1a1c3a', cx - 11, y + 4, cx + 2, y - 14, cx + 9, y + 4); olhos(c, cx - 2, y + 8, 5) }
  else if (m.tipo === 'vampiro') { poli(c, '#3a0d1a', cx, y + 12, x - 6, y + h, x + w + 6, y + h); caixa(c, x + 6, y + 18, w - 12, 16, '#1a1c3a'); bola(c, cx, y + 11, 9, '#e8e4f0'); poli(c, '#1a1c3a', cx - 9, y + 8, cx, y - 2, cx + 9, y + 8, cx, y + 5); bola(c, cx - 3, y + 11, 2, '#c8243f'); bola(c, cx + 4, y + 11, 2, '#c8243f'); poli(c, '#fff', cx - 4, y + 16, cx - 2, y + 20, cx - 1, y + 16); poli(c, '#fff', cx + 2, y + 16, cx + 4, y + 20, cx + 5, y + 16) }
  else if (m.tipo === 'ogre') { const s = w / 40; c.translate(x, y); c.scale(s, h / 50); caixa(c, 6, 40, 10, 10, '#5d7a34'); caixa(c, 24, 40, 10, 10, '#5d7a34'); bola(c, 20, 31, 16, '#7fa045'); caixa(c, 8, 34, 24, 8, '#6d4a2f'); bola(c, 20, 13, 13, '#8fb254'); bola(c, 5, 12, 5, '#8fb254'); bola(c, 35, 12, 5, '#8fb254'); olhos(c, 15, 10, 10); caixa(c, 12, 18, 16, 5, '#3a1a1a'); poli(c, '#fff', 13, 23, 15, 16, 17, 23); poli(c, '#fff', 23, 23, 25, 16, 27, 23); caixa(c, 36, 14, 6, 26, '#7a4a28') }
  else if (m.tipo === 'fantasma') { c.globalAlpha = .85; bola(c, cx, y + 13, 13, '#eef4ff'); caixa(c, x + 1, y + 13, w - 2, 12, '#eef4ff'); for (let i = 0; i < 4; i++) bola(c, x + 4 + i * 7, y + 25 + Math.sin(t / 8 + i) * 2, 4, '#eef4ff'); olhos(c, cx - 5, y + 11, 10); bola(c, cx, y + 19, 3, '#1a1c3a') }
  else if (m.tipo === 'morcego') { const a = Math.sin(t / 5) * 8; poli(c, '#33284a', cx, y + 8, x - 12, y + a, x - 2, y + 14); poli(c, '#33284a', cx, y + 8, x + w + 12, y + a, x + w + 2, y + 14); bola(c, cx, y + 10, 8, '#4a3a68'); bola(c, cx - 3, y + 9, 2, '#ffd23f'); bola(c, cx + 3, y + 9, 2, '#ffd23f') }
  else { caixa(c, x + 4, y + 24, 7, 6, '#555c6b'); caixa(c, x + w - 11, y + 24, 7, 6, '#555c6b'); caixa(c, x, y + 10, w, 15, '#7b8494'); caixa(c, x + 5, y, w - 10, 11, '#9aa2b1'); caixa(c, x + 8, y + 3, w - 16, 4, '#ff2a2a'); bola(c, cx, y + 17, 4, '#ffd23f') }
  if (m.gelado) { c.globalAlpha = .6; caixa(c, x - 4, y - 4, w + 8, h + 8, '#bfe9ff'); c.globalAlpha = 1; c.strokeStyle = '#5aa9d6'; c.lineWidth = 2; c.strokeRect(x - 4, y - 4, w + 8, h + 8) }
  c.restore();
}
function chefe(c, qual, w, h) {
  c.clearRect(0, 0, w, h);
  if (qual === 'ogre') vilao(c, { tipo: 'ogre', x: w / 2 - 44, y: 10, w: 88, h: 110 }, 0), poli(c, '#ffd23f', w / 2 - 22, 18, w / 2 - 18, -2, w / 2 - 6, 12, w / 2, -4, w / 2 + 6, 12, w / 2 + 18, -2, w / 2 + 22, 18);
  else if (qual === 'bruxa') { c.save(); c.translate(w / 2, 62); c.scale(3, 3); vilao(c, { tipo: 'bruxa', x: -18, y: -8, w: 36, h: 30 }, 0); c.restore() }
  else if (qual !== 'sombra') { /* um vilão normal, em tamanho gigante, com coroa */
    const [mw, mh] = { borrao: [28, 24], lagarta: [55, 18], porco: [32, 30], soldado: [26, 40], fantasma: [28, 30], vampiro: [24, 38], robo: [28, 30] }[qual];
    const k = Math.min((w - 60) / mw, (h - 34) / mh);
    c.save(); c.translate(w / 2, h - 12); c.scale(k, k); vilao(c, { tipo: qual, x: -mw / 2, y: -mh, w: mw, h: mh, v: -1 }, 0); c.restore();
    poli(c, '#ffd23f', w / 2 - 18, 20, w / 2 - 15, 2, w / 2 - 6, 12, w / 2, 0, w / 2 + 6, 12, w / 2 + 15, 2, w / 2 + 18, 20);
  }
  else { bola(c, w / 2, 70, 48, '#1a1030'); poli(c, '#1a1030', w / 2 - 44, 50, w / 2 - 56, 0, w / 2 - 14, 30); poli(c, '#1a1030', w / 2 + 44, 50, w / 2 + 56, 0, w / 2 + 14, 30); caixa(c, w / 2 - 40, 80, 80, 40, '#1a1030'); poli(c, '#ff3b3b', w / 2 - 28, 56, w / 2 - 8, 68, w / 2 - 26, 70); poli(c, '#ff3b3b', w / 2 + 28, 56, w / 2 + 8, 68, w / 2 + 26, 70); for (let i = -3; i < 3; i++) poli(c, '#fff', w / 2 + i * 10, 88, w / 2 + i * 10 + 5, 99, w / 2 + i * 10 + 10, 88) }
}
/* o velho mago das dicas */
function mago(c) {
  poli(c, '#6b7391', 30, 120, 48, 56, 80, 56, 100, 120); bola(c, 64, 48, 17, '#f4c7a1'); poli(c, '#e8eaf0', 46, 52, 82, 52, 70, 100, 64, 88, 56, 100);
  poli(c, '#4a5275', 40, 40, 68, -4, 90, 40); c.fillStyle = '#4a5275'; c.beginPath(); c.ellipse(64, 39, 34, 7, 0, 0, 7); c.fill(); olhos(c, 58, 47, 12);
  caixa(c, 102, 26, 5, 94, '#7a4a28'); bola(c, 104, 22, 9, '#bff4ff'); bola(c, 104, 22, 4, '#fff');
}
