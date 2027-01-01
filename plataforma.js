/*
  O Resgate no Castelo: plataformas em 10 níveis. Os blocos fazem perguntas e dão chaves, poderes e vidas.
  Labirinto nos níveis 3, 6 e 9. Chefes nos níveis 4, 8 e 10 (5 respostas certas para os vencer).
*/
const NOMES = ['O jardim', 'A floresta', 'As grutas', 'A toca do ogre', 'O pântano', 'A aldeia assombrada', 'A fortaleza', 'A torre da bruxa', 'As catacumbas', 'O castelo das sombras'];
const CEUS = ['#8fd3ff', '#b7e0a8', '#5a4a6a', '#f2c48b', '#8fb0a0', '#3a2f63', '#a9b8cc', '#4b2a6b', '#2b2430', '#1a1030'];
const CHAOS = ['#4c9a3f', '#2f6f3a', '#8a7a6a', '#a8762f', '#4f6b3a', '#555a70', '#7d828f', '#5b3f7a', '#6a5a50', '#6b2f3f'];
const MONSTROS = { borrao: [28, 24, 1], lagarta: [40, 18, 1], porco: [32, 30, 0], soldado: [26, 40, 2], bruxa: [36, 30, 1], vampiro: [24, 38, 1], ogre: [40, 50, 3], fantasma: [28, 30, 0], morcego: [26, 18, 1], robo: [28, 30, 2] };
const ENTRA = [['borrao'], ['lagarta'], ['porco', 'morcego'], ['soldado'], ['fantasma'], ['bruxa'], ['vampiro'], ['ogre'], ['robo'], []];
const PODERES = { fogo: ['🔥', 'Fogo', 'Carrega em ✨ para lançar fogo. Destrói fantasmas.'], gigante: ['🍄', 'Gigante', 'Durante 20 segundos ficas enorme: os vilões não te magoam e passas por cima dos buracos estreitos.'], gelo: ['❄️', 'Gelo', 'Carrega em ✨ para congelar os vilões.'], raio: ['⚡', 'Eletricidade', 'Carrega em ✨ para eletrificar tudo à tua volta.'], voar: ['🪽', 'Voar', 'Mantém o salto carregado para voar durante 20 segundos.'], escudo: ['🛡️', 'Escudo', 'Ninguém te toca durante 15 segundos.'], iman: ['🧲', 'Íman', 'As moedas vêm ter contigo até ao fim do nível.'], invisivel: ['👻', 'Invisibilidade', 'Durante 15 segundos os vilões não te veem nem te magoam.'], trovao: ['🌩️', 'Trovão', 'Carrega em ✨: cai um raio do céu e pulveriza os vilões por perto. Tens 3 raios.'], lingua: ['🐸', 'Língua de sapo', 'Carrega em ✨ para apanhar os vilões à tua frente e engoli-los.'] };
const CHEFES = [['borrao', 'O Borrão Gigante'], ['lagarta', 'A Lagarta Comilona'], ['porco', 'O Porco de Ferro'], ['ogre', 'O Ogre Rei'], ['fantasma', 'O Fantasma do Pântano'], ['vampiro', 'O Conde Vampiro'], ['soldado', 'O General de Pedra'], ['bruxa', 'A Bruxa Suprema'], ['robo', 'O Robô das Catacumbas'], ['sombra', 'O Senhor das Sombras']];
const NOVIDADES = ['Apanha moedas: 25 valem uma vida quando estiveres aflito.', 'Patamares altos e camas elásticas que te atiram lá para cima.', 'Melaço: cola-te os pés até acertares numa pergunta.', 'Alçapões: não fiques parado em cima deles.', 'Bolas de fogo que caem por baixo dos patamares.', 'Escadarias mais altas e mais vilões.', 'Mais alçapões e melaço.', 'Patamares quase no céu.', 'Chuva de fogo.', 'Tudo junto. Boa sorte.'];
const PRECO_VIDA = 25;
const LABIRINTOS = [2, 5, 8];
const SOLO = 270, ALT = 320;
/* no telemóvel ao alto a câmara fica mais perto; deitado, o chão é mais alto para os botões não taparem o herói */
const LARG = () => innerWidth <= 600 && innerHeight > innerWidth ? 400 : 640;
const ALTURA = () => innerHeight < 500 ? 380 : ALT;

const semente = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 };

function criarNivel(n) {
  const R = semente(n * 7919 + 13), fim = 2500 + n * 420;
  /* blocos primeiro: nunca ficam por cima de um buraco */
  const blocos = [];
  const bloco = (f, tipo, extra) => blocos.push({ x: Math.round(f * fim), y: 150, w: 32, h: 32, tipo, aberto: false, ...extra });
  const pod = ['fogo', 'lingua', 'gigante', 'invisivel', 'trovao', 'gelo', 'raio', 'voar', 'escudo', 'iman'];
  bloco(.14, 'poder', { poder: pod[(n * 2) % pod.length] }); bloco(.26, 'chave'); bloco(.40, 'vida'); bloco(.52, 'chave'); bloco(.64, 'poder', { poder: pod[(n * 2 + 1) % pod.length] }); bloco(.76, 'chave');
  if (n === 2 || n === 6) bloco(.87, 'amuleto', { teto: n === 2 ? 7 : 10 });
  const livre = (x, m) => blocos.every(b => Math.abs(b.x + 16 - x) > m);
  const buracos = [], largura = Math.min(104, 62 + n * 5);
  for (let i = 0; i < 300 && buracos.length < 2 + Math.floor(n * .7); i++) {
    const a = Math.round(420 + R() * (fim - 750)), vao = buracos.length % 2 ? largura : 56;
    if (livre(a + vao / 2, vao / 2 + 70) && buracos.every(([p]) => Math.abs(p - a) > 260)) buracos.push([a, a + vao]);
  }
  buracos.sort((a, b) => a[0] - b[0]);
  const plataformas = [], escadas = [], fogos = [];
  const degraus = Math.min(5, 2 + Math.floor(n / 2));
  for (let i = 0; i < 300 && escadas.length < (n ? 1 + Math.floor(n / 3) : 0); i++) {
    const x = Math.round(320 + R() * (fim - 900)), largo = degraus * 105;
    if (Array.from({ length: degraus }, (_, k) => x + k * 105 + 45).every(m => livre(m, 100)) && escadas.every(([a, b]) => x > b + 120 || x + largo < a - 120)) {
      escadas.push([x, x + largo]);
      for (let k = 0; k < degraus; k++) plataformas.push([x + k * 105, 200 - k * 68, 90]);
    }
  }
  const altas = plataformas.filter(([, y]) => y <= 132);
  for (let i = 0; i < altas.length && fogos.length < (n >= 4 ? n - 2 : 0); i += 2) fogos.push({ x: altas[i][0] + 45, y: altas[i][1] + 14, t: Math.floor(R() * 150), by: null, v: 0 });
  const soltas = plataformas.length + 3 + Math.floor(n / 2);
  for (let i = 0; i < 200 && plataformas.length < soltas; i++) {
    const x = Math.round(280 + R() * (fim - 500));
    if (livre(x + 50, 140) && plataformas.every(([p]) => Math.abs(p - x) > 190)) plataformas.push([x, 200, 100]);
  }
  /* armadilhas no chão, cada uma a partir do seu nível */
  const ocupado = [...buracos], alcapoes = [], molas = [], melacos = [];
  const sitio = largo => {
    for (let i = 0; i < 200; i++) {
      const a = Math.round(450 + R() * (fim - 850));
      if (livre(a + largo / 2, largo / 2 + 50) && ocupado.every(([p, q]) => a > q + 90 || a + largo < p - 90)) { ocupado.push([a, a + largo]); return a }
    }
    return null;
  };
  for (const [x0] of escadas) { const a = x0 - 70; if (a > 420 && livre(a + 22, 60) && ocupado.every(([p, q]) => a > q + 10 || a + 44 < p - 10)) { molas.push({ x: a, w: 44 }); ocupado.push([a, a + 44]) } }
  for (let i = 0; i < (n >= 3 ? n - 2 : 0); i++) { const a = sitio(70); if (a != null) alcapoes.push({ x: a, y: SOLO, w: 70, h: 14, alcapao: true, t: 0 }) }
  for (let i = molas.length; i < (n >= 1 ? 1 + Math.floor(n / 3) : 0); i++) { const a = sitio(44); if (a != null) molas.push({ x: a, w: 44 }) }
  for (let i = 0; i < (n >= 2 ? Math.ceil((n - 1) / 2) : 0); i++) { const a = sitio(54); if (a != null) melacos.push({ x: a, w: 54, usado: false }) }
  const chao = []; let x = 0;
  const vaos = [...buracos, ...alcapoes.map(t => [t.x, t.x + t.w])].sort((a, b) => a[0] - b[0]);
  for (const [a, b] of [...vaos, [fim + 700, fim + 700]]) { chao.push({ x, y: SOLO, w: a - x, h: 60 }); x = b }
  /* vilões: só em pedaços de chão com espaço, longe da partida */
  const tipos = ENTRA.slice(0, n + 1).flat(), novos = ENTRA[n], bichos = [];
  for (let i = 0; i < 900 && bichos.length < 4 + 2 * n; i++) {
    const tipo = bichos.length < novos.length * 2 && novos.length ? novos[bichos.length % novos.length] : tipos[Math.floor(R() * tipos.length)];
    const bx = 420 + R() * (fim - 620), s = chao.find(c => bx > c.x && bx < c.x + c.w);
    if (!s || bichos.some(m => Math.abs(m.x - bx) < 100)) continue;
    const a = Math.max(s.x + 6, bx - 110, 360), b = Math.min(s.x + s.w - 44, bx + 110, fim - 90);
    if (b - a < 60) continue;
    const [w, h, vidas] = MONSTROS[tipo];
    bichos.push({ tipo, x: Math.min(Math.max(bx, a), b), y: SOLO - h, w, h, a, b, golpes: vidas || 2, pisa: vidas, v: (tipo === 'ogre' ? .7 : 1 + n * .06), vivo: true, gelado: false, fase: R() * 7 });
  }
  const moedas = [];
  const moeda = (mx, my) => moedas.push({ x: mx, y: my, ha: true });
  plataformas.forEach(([px, py]) => [25, 50, 75].forEach(d => moeda(px + d, py - 20)));
  buracos.forEach(([a, b]) => moeda((a + b) / 2, SOLO - 80));
  for (const [, b] of escadas) for (let k = 0; k < 4; k++) moeda(b - 95 + k * 22, 200 - (degraus - 1) * 68 - 24); /* o prémio lá em cima */
  /* bandeiras: guardam o caminho */
  const bandeiras = [];
  for (let k = 1, q = Math.floor(fim / 1100); k <= q; k++) {
    let bx = Math.round(fim * k / (q + 1));
    while (vaos.some(([a, b]) => bx > a - 60 && bx < b + 40)) bx += 40;
    bandeiras.push(bx);
  }
  for (let i = 0; i < 6 + n; i++) { const mx = 300 + R() * (fim - 450); if (chao.some(c => mx > c.x + 10 && mx < c.x + c.w - 60)) for (let k = 0; k < 3; k++) moeda(mx + k * 24, SOLO - 18) }
  return { n, fim, solidos: [...chao, ...alcapoes, ...plataformas.map(([px, py, w]) => ({ x: px, y: py, w, h: 14, plat: true }))], blocos, bichos, moedas, buracos, alcapoes, molas, melacos, fogos, bandeiras };
}

/* labirinto visto de cima: 13 por 11 casas, sempre com saída */
function criarLabirinto(n) {
  const R = semente(n * 131 + 7), C = 13, L = 11, g = Array.from({ length: L }, () => Array(C).fill(1));
  const pilha = [[1, 1]]; g[1][1] = 0;
  while (pilha.length) {
    const [x, y] = pilha[pilha.length - 1];
    const v = [[2, 0], [-2, 0], [0, 2], [0, -2]].map(([dx, dy]) => [x + dx, y + dy, dx, dy]).filter(([a, b]) => g[b]?.[a] === 1 && a > 0 && a < C - 1 && b > 0 && b < L - 1);
    if (!v.length) { pilha.pop(); continue }
    const [a, b, dx, dy] = v[Math.floor(R() * v.length)]; g[b - dy / 2][a - dx / 2] = 0; g[b][a] = 0; pilha.push([a, b]);
  }
  const becos = [];
  for (let y = 1; y < L - 1; y++) for (let x = 1; x < C - 1; x++) if (!g[y][x] && (x + y > 3) && !(x === C - 2 && y === L - 2) && [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !g[y + dy][x + dx]).length === 1) becos.push({ x, y, ha: true });
  return { g, C, L, moedas: becos, fantasmas: LABIRINTOS.indexOf(n) ? Array.from({ length: LABIRINTOS.indexOf(n) }, (_, i) => ({ x: i ? 1 : 11, y: i ? 9 : 1, ax: i ? 1 : 11, ay: i ? 9 : 1, t: 0 })) : [] };
}

/* música: uma diferente em cada nível, outra no labirinto e outra nos chefes */
const ESCALAS = [[0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 9, 10], [0, 2, 3, 5, 7, 8, 11], [0, 2, 4, 7, 9, 12, 14], [0, 2, 4, 5, 7, 9, 10], [0, 1, 4, 5, 7, 8, 10]];
const temas = {};
function compor(k) {
  if (temas[k]) return temas[k];
  const R = semente(k * 977 + 5), esc = ESCALAS[k % ESCALAS.length], base = 66 + (k * 5) % 10;
  const nota = g => base + esc[((g % esc.length) + esc.length) % esc.length] + 12 * Math.floor(g / esc.length);
  const frase = () => { let g = Math.floor(R() * 5); return Array.from({ length: 8 }, (_, i) => { g = Math.max(0, Math.min(11, g + Math.floor(R() * 5) - 2)); return i && R() < (k === 11 ? .45 : .2) ? 0 : nota(g) }) };
  const a = frase(), b = frase(), fecho = [...b.slice(0, 5), base + 12, 0, 0];
  const graus = [0, 3, 4, 0];
  return temas[k] = { m: [...a, ...b, ...a, ...fecho], b: [0, 1, 2, 3].flatMap(i => { const r = base - 24 + esc[graus[i] % esc.length]; return [r, r + 7, r, r + 7] }),
    r: k === 10 ? .105 : k === 11 ? .19 : .17 - (k % 5) * .008 };
}
let temaAtual = 0;
const temaSalto = () => compor(temaAtual);

function montarSalto(el, jogo) {
  const ano = conta.ano || 3, CHAVE = 'aventura' + ano, guardado = jogo.continuar && save[CHAVE];
  const W = LARG(), H = ALTURA();
  el.innerHTML = `<div class="salto"><div class="bar hud"></div><div class="tela"><canvas width="${W}" height="${H}" aria-label="Jogo de plataformas"></canvas><div class="popup" hidden></div></div>
    <div class="comandos"><div><button data-k="e" aria-label="Andar para a esquerda">◀</button><button data-k="d" aria-label="Andar para a direita">▶</button></div><div><button data-k="p" class="poder" aria-label="Usar o poder" hidden>✨</button><button data-k="b" class="baixo" aria-label="Descer" hidden>▼</button><button data-k="s" class="saltar" aria-label="Saltar">▲ <span>Saltar</span></button></div></div>
    <p class="dica">No computador: setas para andar, espaço para saltar e X para usar o poder.</p></div>`;
  const canvas = el.querySelector('canvas'), c = canvas.getContext('2d'), hud = el.querySelector('.hud'), popup = el.querySelector('.popup');
  const botaoP = el.querySelector('.poder'), botaoB = el.querySelector('.baixo'), rotuloS = el.querySelector('.saltar span');
  const quem = jogo.heroi, quemSalvar = jogo.alvo, lendario = !!jogo.lendario, vezes = lendario ? 2 : 1;
  const teclas = {}, banca = banco(indicesDe(jogo.escolha)), usadas = new Set();
  let n = 0, L, p, lab = null, vidas = 3, teto = 5, chaves = 0, pontos = 0, aoEntrar = 0, ajudas = 2;
  let carteira = 0, ck = null, passouLab = false, camY = 0, preso = null;
  let pausa = false, cam = 0, t = 0, antes = null, sobra = 0, tiros = [], clarao = 0, raios = [];

  const pergunta_ = dificil => {
    let l = banca.filter(x => (x.nivel >= .6) === dificil && !usadas.has(x.p));
    if (!l.length) l = banca.filter(x => !usadas.has(x.p));
    if (!l.length) { usadas.clear(); l = banca }
    const x = shuffle(l)[0].p; usadas.add(x); return x;
  };
  const temAtaque = () => p && ['fogo', 'gelo', 'raio', 'trovao', 'lingua'].includes(p.poder);
  function placar() {
    hud.innerHTML = `<b>${n + 1}. ${NOMES[n]}</b><b class="vidas">❤ ${vidas}/${teto}</b><b>${lab ? 'Labirinto' : `🔑 ${chaves}/3`}</b><b>🪙 ${carteira}</b><b>${p && p.poder ? PODERES[p.poder][0] + (p.tempo ? ' ' + Math.ceil(p.tempo / 60) + 's' : '') + (p.poder === 'trovao' ? ' ×' + p.cargas : '') + ' ' : ''}⭐ ${pontos}</b>`;
    botaoP.hidden = !!lab || !temAtaque(); botaoB.hidden = !lab; rotuloS.textContent = lab ? '' : 'Saltar';
  }
  const largar = () => { for (const k in teclas) teclas[k] = false };
  const corpo = x => ({ x, y: SOLO - 31, vx: 0, vy: 0, w: 30, h: 31, no: true, lado: 1, imune: 90, seguro: x, poder: null, tempo: 0, espera: 0 });
  function tamanho(grande) { const h = grande ? 56 : 31, w = grande ? 46 : 30; p.y += p.h - h; p.h = h; p.w = w }
  function perderPoder() { if (p.poder === 'gigante') tamanho(false); p.poder = null; p.tempo = 0; placar() }
  function nivel(k) {
    n = k; L = criarNivel(k); lab = null; chaves = 0; ajudas = 2; p = corpo(40); tiros = []; raios = []; cam = 0; camY = 0; ck = null; passouLab = false; preso = null; aoEntrar = pontos; temaAtual = k; placar();
  }
  function janela(html, botoes) {
    pausa = true; largar(); popup.hidden = false;
    popup.innerHTML = `<div class="card center">${html}</div>`;
    const ch = popup.querySelector('.chefe'), mg = popup.querySelector('.feiticeiro canvas');
    if (ch) chefe(ch.getContext('2d'), CHEFES[n][0], 200, 130);
    const hi = popup.querySelector('.historia'); if (hi) historia(hi);
    if (mg) mago(mg.getContext('2d'));
    popup.querySelectorAll('[data-sq]').forEach((b, i) => b.onclick = () => botoes[i] && botoes[i]());
    popup.scrollTop = 0;
  }
  const fechar = () => { popup.hidden = true; popup.innerHTML = ''; pausa = false; antes = null };
  const grava = (k = n) => { save[CHAVE] = { nivel: k, vidas, teto, pontos, carteira, ck: k === n ? ck : null, heroi: quem, alvo: quemSalvar, escolha: jogo.escolha, lendario }; persist() };
  /* checkpoint: o sítio, as chaves e os blocos já abertos */
  function marcar(x) {
    ck = { x, chaves, lab: passouLab, abertos: L.blocos.map((b, i) => b.aberto ? i : -1).filter(i => i >= 0) };
    grava();
  }
  function voltarAoCheckpoint() {
    p = corpo(ck ? ck.x : 40); preso = null; tiros = []; for (const f of L.fogos) f.by = null;
  }
  function retomar(x) {
    ck = x; chaves = x.chaves; passouLab = x.lab; x.abertos.forEach(i => L.blocos[i].aberto = true); voltarAoCheckpoint(); placar();
  }
  /* a história do nível: o chefe leva quem tens de salvar */
  function historia(cv) {
    const x = cv.getContext('2d'); let k = 0;
    const m = document.createElement('canvas'); m.width = 130; m.height = 110; chefe(m.getContext('2d'), CHEFES[n][0], 130, 110);
    const passo = () => {
      if (!cv.isConnected) return;
      k = (k + 1) % 300;
      x.fillStyle = CEUS[n]; x.fillRect(0, 0, 300, 150); x.fillStyle = CHAOS[n]; x.fillRect(0, 128, 300, 22);
      const chega = Math.min(1, k / 90), foge = Math.max(0, (k - 130) / 110);
      const bx = 340 - 210 * chega + 260 * foge, by = 128 - 80 * foge;
      alvo(x, quemSalvar, k < 130 ? 80 : bx - 50, k < 130 ? 128 : by);
      x.drawImage(m, bx - 65, by - 104);
      if (k > 90 && k < 160) { x.fillStyle = '#fff'; x.font = 'bold 22px sans-serif'; x.textAlign = 'center'; x.fillText('Socorro!', 80, 24) }
      requestAnimationFrame(passo);
    };
    passo();
  }
  function apresentar() {
    janela(`<canvas class="historia" width="300" height="150" style="width:100%;border-radius:12px"></canvas><h3>Nível ${n + 1}: ${NOMES[n]}</h3>
      <p><b>${CHEFES[n][1]}</b> levou ${ALVOS[quemSalvar][0]}!</p><p>Junta 3 chaves, chega à porta e dá-lhe 5 golpes: cada resposta certa é um golpe.</p><p>⚠️ ${NOVIDADES[n]}</p>
      <button class="go" data-sq>Vamos</button>`, [fechar]);
  }

  function fimDeVidas(continuar) {
    const pode = carteira >= PRECO_VIDA;
    const desistir = () => { save.jogou = Date.now(); vidas = 3; temaAtual = n; lab = null; voltarAoCheckpoint(); placar(); grava(); if (!avaliar()) fechar() };
    janela(`<h3>Acabaram as vidas</h3>${pode ? `<p>Tens 🪙 ${carteira} moedas. Troca ${PRECO_VIDA} por uma vida e continuas já daqui.</p><button class="go" data-sq>Trocar ${PRECO_VIDA} moedas por ❤</button>`
      : `<p>Tens 🪙 ${carteira} moedas. Com ${PRECO_VIDA} compravas uma vida.</p>`}<p>${ck ? 'Ou voltas à última bandeira' : `Ou recomeças o nível ${n + 1}`} com 3 vidas.</p><button class="${pode ? 'ver' : 'go'}" data-sq>${ck ? 'Voltar à bandeira' : 'Tentar outra vez'}</button>`,
      [...(pode ? [() => { carteira -= PRECO_VIDA; vidas = 1; placar(); grava(); continuar() }] : []), () => { if (!ck) { pontos = aoEntrar; passouLab = false; const c = carteira; nivel(n); carteira = c } desistir() }]);
  }
  /* devolve true se o jogo acabou; um poder serve de escudo a uma pancada */
  function perder(queda) {
    if (!queda && p && p.poder && p.poder !== 'iman') { perderPoder(); p.imune = 90; beep([300, 200]); return false }
    vidas--; placar(); beep([220, 165]);
    if (vidas > 0) return false;
    fimDeVidas(() => { fechar(); if (!lab) { if (queda) { p.x = p.seguro; p.y = SOLO - p.h; p.vy = 0 } p.imune = 120 } }); return true;
  }

  /* pergunta: feito(certa) diz o que acontece a seguir */
  function perguntar(titulo, dificil, feito, cabeca = '', modo = 'vida') {
    const gratis = modo !== 'vida';
    dificil = dificil || lendario;
    const valor = (dificil ? 200 : 100) * vezes;
    const prep_ = prep(pergunta_(dificil)), q = prep_.p, fora = new Set();
    let dica = '';
    const certaTxt = prep_.opts.find(x => x.ok).t;
    const desenhar_ = () => {
      janela(`${cabeca}<p><b>${titulo}</b>${dificil ? ' <span class="aviso">Pergunta difícil: vale o dobro</span>' : ''}</p>
        ${dica}<p class="enunciado"><b>${fmt(textoP(q))}</b></p>${q.m ? `<div class="math">${fmt(q.m)}</div>` : ''}${q.som ? '<button class="ver" data-sq>🔊 Ouvir</button>' : ''}
        <div class="answers">${prep_.opts.map((o, i) => `<button class="ans" data-sq ${fora.has(i) ? 'disabled' : ''}><span class="s" aria-hidden="true">${SHAPES[i]}</span><span>${fora.has(i) ? '' : fmt(o.t)}</span></button>`).join('')}</div>
        ${!dica ? `<button class="ver mago" data-sq ${ajudas ? '' : 'disabled'}>🧙 Chamar o Velho Mago (${ajudas})</button>` : ''}`,
        [...(q.som ? [() => dizer(`voz/${q.som}.mp3`, () => {})] : []), ...prep_.opts.map((o, i) => () => { if (!fora.has(i)) responder(o.ok) }),
          () => { if (!ajudas) return; ajudas--; const erradas = shuffle(prep_.opts.map((o, i) => i).filter(i => !prep_.opts[i].ok));
            erradas.slice(0, Math.min(2, erradas.length - 1)).forEach(i => fora.add(i)); /* fica sempre pelo menos uma errada */
            dica = `<div class="feiticeiro"><canvas width="128" height="122"></canvas><p>${fmt(q.d || 'Lê a pergunta outra vez, devagar, e pensa no que já sabes.')} <br><small>${fora.size ? `Tirei ${fora.size > 1 ? 'duas respostas erradas' : 'uma resposta errada'}. ` : ''}Podes pedir ajuda a quem está contigo.</small></p></div>`;
            beep([880, 1047, 1319]); desenhar_() }]);
    };
    function responder(ok) {
      calar();
      if (ok) { pontos += valor; beep([523, 659, 784]) }
      if (!ok) beep([220, 165]);
      const acabou = !ok && !gratis && --vidas <= 0;
      placar();
      resultado(ok, acabou);
    }
    function resultado(ok, acabou) {
      const origem = !ok && licaoDe(q);
      if (!ok && modo === 'estudar') { /* para tentar outra vez tem de ver a explicação */
        const seguir = () => { fechar(); feito(false) };
        janela(`<h3>Errado! Não perdes vida.</h3><p>${origem ? 'Vê a explicação até ao fim para poderes tentar outra vez.' : 'Certo: ' + fmt(certaTxt) + '<br>' + fmt(q.e)}</p><button class="go" data-sq ${origem ? '' : 'disabled'}>${origem ? '📖 Ver a explicação' : 'Lê com atenção…'}</button>`,
          [() => origem ? aprender(origem, seguir) : seguir()]);
        if (!origem) setTimeout(() => popup.querySelector('[data-sq]')?.removeAttribute('disabled'), 6000);
        return;
      }
      janela(`${cabeca}<h3>${ok ? `Certo! +${valor}` : gratis ? 'Errado! Não perdes vida, podes tentar outra vez.' : 'Errado! Perdeste uma vida.'}</h3><p>${ok ? '' : 'Certo: ' + fmt(certaTxt) + '<br>'}${fmt(q.e)}</p>${origem ? '<button class="ver" data-sq>📖 Quero aprender isto</button>' : ''}<button class="go" data-sq>Continuar</button>`,
        [...(origem ? [() => aprender(origem)] : []), () => { if (acabou) return fimDeVidas(() => { fechar(); feito(ok) }); fechar(); feito(ok) }]);
    }
    desenhar_();
  }

  const ganharVida = () => { if (vidas < teto) { vidas++; return 'Ganhaste uma vida ❤' } pontos += 200; return 'Já tens as vidas todas: +200 pontos.' };
  function baterNoBloco(b) {
    const titulo = { chave: '🔑 Bloco da chave', poder: '★ Bloco de poder', vida: '❤ Bloco da vida', amuleto: '✦ Amuleto das vidas' }[b.tipo];
    const pede = (t, feito) => perguntar(t, b.tipo === 'amuleto' || n >= 5, feito, '', b.tipo === 'chave' ? 'vida' : 'estudar');
    const premio = ok => {
      if (!ok) { p.vy = 1; return }
      b.aberto = true;
      let msg;
      if (b.tipo === 'chave') { chaves++; msg = '<h3>Uma chave 🔑</h3>' }
      else if (b.tipo === 'vida') msg = `<h3>${ganharVida()}</h3>`;
      else if (b.tipo === 'amuleto') { teto = Math.max(teto, b.teto); ganharVida(); msg = `<h3>Amuleto! Agora podes juntar até ${teto} vidas.</h3>` }
      else {
        if (p.poder === 'gigante') tamanho(false);
        p.poder = b.poder; p.cargas = 3; p.tempo = { voar: 1200, escudo: 900, invisivel: 900, gigante: 1200 }[b.poder] || 0; if (b.poder === 'gigante') tamanho(true);
        const [ic, nome, como] = PODERES[b.poder]; msg = `<div class="big">${ic}</div><h3>Poder: ${nome}</h3><p>${como}</p>`;
      }
      placar(); janela(`${msg}<button class="go" data-sq>Vamos</button>`, [fechar]);
    };
    /* o trovão é um poder divino: só com duas respostas certas seguidas */
    if (b.poder === 'trovao') return pede('🌩️ Poder divino: pergunta 1 de 2', ok => { if (ok) pede('🌩️ Poder divino: pergunta 2 de 2', premio) });
    pede(titulo, premio);
  }
  function licaoDe(q) {
    for (let m = 0; m < MATERIAS.length; m++) for (let k = 0; k < MATERIAS[m].missoes.length; k++) {
      const s = MATERIAS[m].missoes[k];
      if (s.perguntas.includes(q) && s.licoes && s.licoes.length) return { m, k, i: q.l ?? Math.max(0, s.licoes.findIndex(l => l[0] && l[0] === q.p)) };
    }
    return null;
  }
  function aprender({ m, k, i }, obrigatorio) {
    S.m = m; S.k = k; modal.style.zIndex = 20;
    modal.innerHTML = '<div><div class="ctl"><button class="sair-aula">✕ Voltar ao castelo</button></div><div></div></div>'; modal.style.display = 'block';
    const sair = modal.querySelector('.sair-aula'), licoes = MATERIAS[m].missoes[k].licoes;
    sair.onclick = e => { e.stopPropagation(); fecharAula(); modal.style.zIndex = ''; delete S.m; delete S.k; if (obrigatorio) obrigatorio() };
    abrirAula(modal.firstChild.lastChild, licoes, i);
    if (obrigatorio) { /* o botão só abre depois do último passo */
      sair.disabled = true; sair.textContent = '👀 Vê até ao fim';
      const ver = setInterval(() => {
        if (!sair.isConnected) return clearInterval(ver);
        if (A && A.i === i && A.j === licoes[i][2].length - 1) { clearInterval(ver); sair.disabled = false; sair.textContent = '✓ Já vi, voltar ao castelo' }
      }, 300);
    }
  }
  /* depois do primeiro jogo, a avaliação: o progresso no castelo já ficou guardado */
  const avaliar = () => { if (!Avaliacao.pendente()) return false; S = { view: 'home' }; render(); scrollTo(0, 0); return true };

  function combate() {
    const nome = CHEFES[n][1]; let falta = 5; temaAtual = 10;
    const cab = () => `<canvas class="chefe" width="200" height="130"></canvas><p><b>${nome}</b> ${'🟥'.repeat(falta)}${'⬜'.repeat(5 - falta)}</p>`;
    const ronda = () => perguntar(`Acerta para atacar. Faltam ${falta} golpes.`, n >= 5, ok => { if (ok) { falta--; clarao = 14 } if (falta) return ronda(); pontos += 500; placar(); vencer() }, cab());
    janela(`${cab()}<h3>${nome} está no caminho!</h3><p>Só cai com 5 respostas certas. Cada erro custa uma vida.</p><button class="go" data-sq>Lutar</button>`, [ronda]);
  }
  const depoisDoCaminho = () => combate();
  function vencer() {
    pontos += vidas * 50; const bonus = vidas * 50; beep([523, 659, 784, 1047]);
    if (n < NOMES.length - 1) {
      vidas = Math.min(teto, vidas + 1); save.jogou = Date.now(); grava(n + 1); placar();
      return janela(`<h3>Nível ${n + 1} ganho!</h3><p>+${bonus} pelas vidas que sobraram, e levas mais uma: ${vidas}/${teto}.</p><button class="go" data-sq>Nível ${n + 2}</button>`, [() => { if (!avaliar()) { nivel(n + 1); apresentar() } }]);
    }
    save.jogou = Date.now(); const antigo = (save.rec || {}).salto || 0; save.rec = { ...save.rec, salto: Math.max(antigo, pontos) }; save[CHAVE] = null; persist();
    temaAtual = 0;
    janela(`<canvas class="resgate" width="200" height="110"></canvas><h3>Salvaste ${ALVOS[quemSalvar][0]}!</h3><p>${HEROIS[quem]} fez ${pontos} pontos${pontos > antigo ? ', um recorde novo' : ''}.</p><button class="go" data-sq>Jogar outra vez</button>`,
      [() => concurso({ v: 'abrir', i: 'salto' })]);
    const x = popup.querySelector('.resgate').getContext('2d'); heroi(x, quem, 20, 45, 60, 62, 1, 0); alvo(x, quemSalvar, 140, 105);
  }
  function chegou() {
    if (chaves < 3) { p.x = L.fim - 80; p.vx = 0; return janela(`<h3>A porta está fechada</h3><p>Faltam ${3 - chaves} ${3 - chaves > 1 ? 'chaves' : 'chave'}. Volta atrás e salta contra os blocos <b>?</b> por baixo.</p><button class="go" data-sq>Voltar</button>`, [fechar]) }
    marcar(L.fim - 120); /* se perderes com o chefe, voltas aqui */
    if (!LABIRINTOS.includes(n) || passouLab) return depoisDoCaminho();
    janela('<h3>O labirinto</h3><p>Para sair daqui tens de atravessar o labirinto. Usa as quatro setas e chega à porta verde.</p><button class="go" data-sq>Entrar</button>', [() => { perderPoder(); lab = criarLabirinto(n); lab.x = lab.ax = 1; lab.y = lab.ay = 1; lab.t = 0; temaAtual = 11; placar(); fechar() }]);
  }

  const toca = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  function atacar() {
    if (p.espera || !temAtaque()) return;
    if (p.poder === 'trovao') {
      const perto = L.bichos.filter(m => m.vivo && Math.abs(m.x + m.w / 2 - p.x - p.w / 2) < 340);
      if (!perto.length) return; /* não gasta o raio sem ninguém por perto */
      p.espera = 90; clarao = 14; beep([90, 70, 1400, 60]);
      raios = perto.map(m => ({ x: m.x + m.w / 2, y: m.y + m.h / 2, resta: 24 }));
      for (const m of perto) ferir(m, 99);
      if (--p.cargas <= 0) perderPoder(); else placar();
    } else if (p.poder === 'lingua') {
      p.espera = 60; beep([300, 500, 200]);
      for (const m of L.bichos) {
        const dx = (m.x + m.w / 2 - p.x - p.w / 2) * p.lado;
        if (m.vivo && !m.puxado && dx > -10 && dx < 200 && Math.abs(m.y + m.h / 2 - p.y - p.h / 2) < 90) m.puxado = 24;
      }
      p.lingua = 24;
    } else if (p.poder === 'raio') {
      p.espera = 80; clarao = 14; beep([1200, 900, 1500]);
      for (const m of L.bichos) if (m.vivo && Math.abs(m.x + m.w / 2 - p.x - p.w / 2) < 230) ferir(m, 2);
    } else { p.espera = 24; tiros.push({ x: p.x + p.w / 2, y: p.y + p.h / 2 - 5, w: 12, h: 12, v: p.lado * 7, tipo: p.poder, resta: 48 }); beep([p.poder === 'fogo' ? 700 : 1000]) }
  }
  function ferir(m, forca) { m.golpes -= forca; if (m.golpes <= 0) { m.vivo = false; pontos += Math.round((20 + m.h) * 1.5); placar() } } /* destruir vale mais meio */

  function andarLabirinto() {
    if (lab.t) { lab.t--; }
    else {
      const d = teclas.e ? [-1, 0] : teclas.d ? [1, 0] : teclas.s ? [0, -1] : teclas.b ? [0, 1] : null;
      if (d && !lab.g[lab.y + d[1]][lab.x + d[0]]) { lab.ax = lab.x; lab.ay = lab.y; lab.x += d[0]; lab.y += d[1]; lab.t = 9 }
      else { lab.ax = lab.x; lab.ay = lab.y }
    }
    for (const m of lab.moedas) if (m.ha && m.x === lab.x && m.y === lab.y) { m.ha = false; pontos += 30; carteira++; placar(); beep([880]) }
    for (const f of lab.fantasmas) {
      if (f.t) f.t--; else {
        const v = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !lab.g[f.y + dy][f.x + dx]);
        const semVoltar = v.filter(([dx, dy]) => f.x + dx !== f.ax || f.y + dy !== f.ay);
        const [dx, dy] = (semVoltar.length ? semVoltar : v)[Math.floor(Math.random() * (semVoltar.length || v.length))];
        f.ax = f.x; f.ay = f.y; f.x += dx; f.y += dy; f.t = 28;
      }
      if (f.x === lab.x && f.y === lab.y) { lab.x = lab.ax = 1; lab.y = lab.ay = 1; lab.t = 0; f.x = f.ax = 11; f.y = f.ay = 1; if (perder(true)) return }
    }
    if (lab.x === lab.C - 2 && lab.y === lab.L - 2 && !lab.t) { lab = null; temaAtual = n; pontos += 150; passouLab = true; marcar(L.fim - 120); placar(); depoisDoCaminho() }
  }

  function andar() {
    t++;
    if (lab) return andarLabirinto();
    p.vx = (teclas.d ? 3.6 : 0) - (teclas.e ? 3.6 : 0); if (p.vx) p.lado = Math.sign(p.vx);
    if (teclas.s && p.no) { p.vy = -11; p.no = false; beep([440]) }
    p.vy = Math.min(p.vy + .55, 11);
    if (p.poder === 'voar' && teclas.s && !p.no && p.vy > -3) p.vy = -3;
    if (teclas.p) atacar();
    if (p.espera) p.espera--;
    if (p.tempo) { if (--p.tempo === 0) perderPoder(); else if (p.tempo % 60 === 0) placar() }
    p.x = Math.max(0, p.x + p.vx);
    for (const b of L.blocos) if (toca(p, b)) p.x = p.vx > 0 ? b.x - p.w : b.x + b.w;
    const pes = p.y + p.h; p.y += p.vy; p.no = false;
    if (p.y < -420) { p.y = -420; p.vy = 0 }
    for (const s of L.solidos) {
      if (s.alcapao && s.t > 30) continue; /* aberto */
      if (toca(p, s) && p.vy >= 0 && pes <= s.y + 1) { p.y = s.y - p.h; p.vy = 0; p.no = true; if (s.alcapao && !s.t) s.t = 1; if (!s.plat && !s.alcapao) p.seguro = Math.min(Math.max(p.x - p.lado * 40, s.x + 4), s.x + s.w - p.w - 4) }
      else if (!s.plat && !s.alcapao && toca(p, s) && p.y + p.h > SOLO + 14) p.x = p.vx > 0 ? s.x - p.w : s.x + s.w; /* parede do buraco */
    }
    if (p.poder === 'gigante' && p.vy >= 0 && pes <= SOLO + 1 && p.y + p.h >= SOLO && L.buracos.some(([a, b]) => b - a <= 60 && p.x + p.w > a && p.x < b)) { p.y = SOLO - p.h; p.vy = 0; p.no = true }
    for (const b of L.blocos) if (toca(p, b)) {
      if (p.vy < 0) { p.y = b.y + b.h; p.vy = 1; if (!b.aberto) return baterNoBloco(b) }
      else if (pes <= b.y + 1) { p.y = b.y - p.h; p.vy = 0; p.no = true }
    }
    for (const a of L.alcapoes) if (a.t && ++a.t > 180) a.t = 0;
    const meio = p.x + p.w / 2;
    if (p.no && p.y + p.h >= SOLO - 1) {
      if (L.molas.some(m => meio > m.x && meio < m.x + m.w)) { p.vy = -15.5; p.no = false; beep([330, 660, 990]) }
      const cola = L.melacos.find(m => !m.usado && meio > m.x && meio < m.x + m.w);
      if (cola) {
        const tentar = () => perguntar('🍯 Pés presos no melaço! Acerta para saíres.', false, ok => { if (!ok) return tentar(); cola.usado = true; p.imune = 90 }, '', 'livre');
        p.vx = 0; return tentar();
      }
    }
    for (const f of L.fogos) {
      if (f.by == null) { if (++f.t >= 150) { f.t = 0; f.by = f.y; f.v = 1 } continue }
      f.v += .18; f.by += f.v;
      if (f.by > SOLO) f.by = null;
      else if (toca(p, { x: f.x - 7, y: f.by - 7, w: 14, h: 14 })) { f.by = null; if (p.poder !== 'escudo' && !p.imune) { p.imune = 90; if (perder(false)) return } }
    }
    for (const bx of L.bandeiras) if (p.x > bx && (!ck || ck.x < bx)) { marcar(bx); beep([523, 784]) }
    if (p.y > H + 40) { if (!perder(true)) { p.x = p.seguro; p.y = SOLO - p.h; p.vy = 0; p.imune = 90 } return }
    if (p.imune) p.imune--;
    const iman = p.poder === 'iman';
    for (const m of L.moedas) if (m.ha) {
      const dx = p.x + p.w / 2 - m.x, dy = p.y + p.h / 2 - m.y, d = Math.hypot(dx, dy);
      if (iman && d < 150) { m.x += dx / d * 6; m.y += dy / d * 6 }
      if (d < 14 + p.w / 2) { m.ha = false; pontos += 10; carteira++; placar(); beep([880]) }
    }
    for (const b of tiros) {
      b.x += b.v; b.resta--;
      for (const m of L.bichos) if (m.vivo && b.resta > 0 && toca(b, m)) { b.resta = 0; if (b.tipo === 'gelo') { m.gelado = true; m.y = SOLO - m.h; pontos += 10; placar() } else ferir(m, 1) }
    }
    tiros = tiros.filter(b => b.resta > 0);
    for (const m of L.bichos) {
      if (!m.vivo || (m.gelado && !m.puxado)) continue;
      if (m.puxado) { /* vem na língua até à boca */
        m.x += (p.x + p.w / 2 - m.w / 2 - m.x) / m.puxado; m.y += (p.y + p.h / 3 - m.h / 2 - m.y) / m.puxado;
        if (!--m.puxado) { ferir(m, 99); p.barriga = 90; beep([200, 120]) }
        continue;
      }
      if (m.dorme) { m.dorme--; if (toca(p, m) && p.vy > 0 && pes <= m.y + 14) p.vy = -8; continue }
      m.x += m.v * (lendario ? 1.6 : 1); if (m.x < m.a || m.x > m.b) { m.v = -m.v; m.x = Math.min(Math.max(m.x, m.a), m.b) }
      if (m.tipo === 'lagarta') m.w = 40 + 30 * (1 + Math.sin(t / 22 + m.fase)) / 2;
      if (m.tipo === 'bruxa') m.y = SOLO - 110 + Math.sin(t / 30 + m.fase) * 46;
      if (m.tipo === 'morcego') m.y = SOLO - 78 + Math.sin(t / 18 + m.fase) * 40;
      if (m.tipo === 'fantasma') m.y = SOLO - 44 + Math.sin(t / 40 + m.fase) * 12;
      if (m.tipo === 'vampiro') m.y = SOLO - m.h - Math.max(0, Math.sin(t / 24 + m.fase)) * 44;
      if (!toca(p, m)) continue;
      if (p.poder === 'escudo') ferir(m, 9);
      else if (p.vy > 0 && pes <= m.y + 14) { /* saltar em cima: fracos desaparecem, fortes adormecem */
        p.vy = -8; p.imune = Math.max(p.imune, 20); beep([330, 660]);
        if (m.pisa >= 2) { m.dorme = 480; m.y = SOLO - m.h; pontos += 20; placar() } else ferir(m, 99);
      } else if (p.poder !== 'invisivel' && p.poder !== 'gigante' && !p.imune) { p.imune = 90; p.vy = -6; if (perder(false)) return }
    }
    if (p.x + p.w > L.fim) chegou();
  }

  const ICONE = { chave: ['?', '#ffd23f'], poder: ['★', '#c79bff'], vida: ['♥', '#ff9db5'], amuleto: ['✦', '#6fe3d6'] };
  function desenharLabirinto() {
    const T = 28, ox = (W - lab.C * T) / 2, oy = (H - lab.L * T) / 2;
    c.fillStyle = '#14101f'; c.fillRect(0, 0, W, H);
    lab.g.forEach((l, y) => l.forEach((v, x) => { c.fillStyle = v ? CHAOS[n] : '#d8cfb8'; c.fillRect(ox + x * T, oy + y * T, T, T); if (v) { c.fillStyle = '#0003'; c.fillRect(ox + x * T, oy + y * T + T - 5, T, 5) } }));
    c.fillStyle = '#2fae5a'; c.fillRect(ox + (lab.C - 2) * T + 3, oy + (lab.L - 2) * T + 2, T - 6, T - 4);
    for (const m of lab.moedas) if (m.ha) bola(c, ox + m.x * T + T / 2, oy + m.y * T + T / 2, 6, '#e8a800');
    const meio = (o, passos) => { const k = o.t / passos; return [ox + (o.x - (o.x - o.ax) * k) * T, oy + (o.y - (o.y - o.ay) * k) * T] };
    const [hx, hy] = meio(lab, 9); heroi(c, quem, hx + 2, hy + 2, 24, 25, lab.x < lab.ax ? -1 : 1, lab.t ? t : 0);
    for (const f of lab.fantasmas) { const [fx, fy] = meio(f, 28); vilao(c, { tipo: 'fantasma', x: fx + 3, y: fy + 1, w: 22, h: 22 }, t) }
  }
  function desenhar() {
    if (lab) return desenharLabirinto();
    cam = Math.max(0, Math.min(p.x - W * .375, L.fim + 130 - W));
    camY += (Math.min(0, p.y - H * .35) - camY) * .15;
    c.fillStyle = CEUS[n]; c.fillRect(0, 0, W, H);
    c.fillStyle = '#ffffff30';
    for (let i = 0; i < 20; i++) { const x = i * 230 - cam * .4; c.beginPath(); c.arc(x, 60 + (i % 3) * 22, 18, 0, 7); c.arc(x + 22, 55 + (i % 3) * 22, 24, 0, 7); c.arc(x + 46, 62 + (i % 3) * 22, 16, 0, 7); c.fill() }
    c.save(); c.translate(-cam, -camY);
    for (const s of L.solidos) { if (s.alcapao) continue; c.fillStyle = s.plat ? '#a9713f' : '#6d4630'; c.fillRect(s.x, s.y, s.w, s.plat ? s.h : H); c.fillStyle = CHAOS[n]; c.fillRect(s.x, s.y, s.w, s.plat ? 5 : 12) }
    for (const a of L.alcapoes) {
      if (a.t > 30) { c.fillStyle = '#5b3a22'; c.fillRect(a.x, a.y, 7, 34); c.fillRect(a.x + a.w - 7, a.y, 7, 34); continue }
      const treme = a.t ? (t % 4) - 2 : 0; c.fillStyle = '#8a5a34'; c.fillRect(a.x + treme, a.y, a.w, 12); c.strokeStyle = '#3f2d20'; c.lineWidth = 2; c.strokeRect(a.x + treme, a.y, a.w / 2, 12); c.strokeRect(a.x + a.w / 2 + treme, a.y, a.w / 2, 12);
    }
    for (const m of L.molas) { c.fillStyle = '#2b2f55'; c.fillRect(m.x + 4, SOLO - 7, 5, 7); c.fillRect(m.x + m.w - 9, SOLO - 7, 5, 7); c.fillStyle = '#ff5fa2'; c.fillRect(m.x, SOLO - 12, m.w, 6) }
    for (const m of L.melacos) if (!m.usado) { c.fillStyle = '#6b3a0a'; c.beginPath(); c.ellipse(m.x + m.w / 2, SOLO, m.w / 2, 7, 0, 0, 7); c.fill(); bola(c, m.x + 14, SOLO - 4, 4, '#a8691c'); bola(c, m.x + 36, SOLO - 2, 3, '#a8691c') }
    for (const f of L.fogos) { bola(c, f.x, f.y, f.t > 110 ? 7 : 4, f.t > 110 ? '#ffd23f' : '#a8431c'); if (f.by != null) { bola(c, f.x, f.by, 8, '#ff7a1a'); bola(c, f.x, f.by, 4, '#ffd23f') } }
    for (const bx of L.bandeiras) { c.fillStyle = '#d8dbe2'; c.fillRect(bx, SOLO - 54, 4, 54); poli(c, ck && ck.x >= bx ? '#58e07a' : '#c8243f', bx + 4, SOLO - 54, bx + 30, SOLO - 44, bx + 4, SOLO - 34) }
    for (const b of L.blocos) {
      const [ic, cor] = ICONE[b.tipo];
      c.fillStyle = b.aberto ? '#8a8a99' : cor; c.fillRect(b.x, b.y, 32, 32); c.strokeStyle = '#1a1c3a'; c.lineWidth = 3; c.strokeRect(b.x, b.y, 32, 32);
      c.fillStyle = '#1a1c3a'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.fillText(b.aberto ? '✓' : ic, b.x + 16, b.y + 24);
    }
    for (const m of L.moedas) if (m.ha) { c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(m.x, m.y, 7, 9, 0, 0, 7); c.fill(); c.strokeStyle = '#a66a00'; c.lineWidth = 2; c.stroke() }
    for (const m of L.bichos) if (m.vivo) { vilao(c, m, t); if (m.dorme) { c.fillStyle = '#fff'; c.font = 'bold 18px sans-serif'; c.textAlign = 'center'; c.fillText('z Z z', m.x + m.w / 2, m.y - 6 - (t % 40) / 8) } }
    for (const r of raios) if (r.resta > 0) { r.resta--; c.strokeStyle = '#fff36b'; c.lineWidth = 6; c.beginPath(); c.moveTo(r.x + 18, camY); for (let k = 1; k <= 6; k++) c.lineTo(r.x + (k === 6 ? 0 : k % 2 ? -16 : 14), camY + (r.y - camY) * k / 6); c.stroke(); bola(c, r.x, r.y, r.resta, '#ffffffaa') }
    for (const b of tiros) { bola(c, b.x + 6, b.y + 6, 8, b.tipo === 'fogo' ? '#ff7a1a' : '#9fe0ff'); bola(c, b.x + 6, b.y + 6, 4, b.tipo === 'fogo' ? '#ffd23f' : '#fff') }
    const f = L.fim;
    if (n === NOMES.length - 1) { c.fillStyle = '#6b6b80'; c.fillRect(f + 40, 130, 90, 140); for (let i = 0; i < 4; i++) c.fillRect(f + 40 + i * 25, 114, 15, 18); alvo(c, quemSalvar, f + 85, SOLO) }
    c.fillStyle = chaves === 3 ? '#58e07a' : '#5b3a22'; c.fillRect(f, SOLO - 66, 38, 66); c.fillStyle = '#ffd23f'; c.fillRect(f + 28, SOLO - 34, 5, 5);
    if (p.poder === 'escudo') { c.strokeStyle = '#7fe0ff'; c.lineWidth = 3; c.beginPath(); c.arc(p.x + p.w / 2, p.y + p.h / 2, p.h * .8, 0, 7); c.stroke() }
    if (clarao) { clarao--; c.strokeStyle = '#fff36b'; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i * .8 + t; let x = p.x + p.w / 2, y = p.y + p.h / 2; c.beginPath(); c.moveTo(x, y); for (let k = 1; k < 5; k++) c.lineTo(x + Math.cos(a) * k * 45 + (k % 2 ? 12 : -12), y + Math.sin(a) * k * 25); c.stroke() } }
    if (!(p.imune % 12 > 6)) { c.globalAlpha = p.poder === 'invisivel' ? .3 : 1; heroi(c, quem, p.x, p.y, p.w, p.h, p.lado, p.vx && p.no ? t : 0); c.globalAlpha = 1 }
    const boca = [p.x + p.w / 2 + p.lado * p.w * .3, p.y + p.h * .4];
    if (p.lingua > 0) { p.lingua--; const presos = L.bichos.filter(m => m.vivo && m.puxado); c.strokeStyle = '#ff6f91'; c.lineWidth = 9; c.lineCap = 'round';
      for (const [x, y] of presos.length ? presos.map(m => [m.x + m.w / 2, m.y + m.h / 2]) : [[boca[0] + p.lado * 190 * Math.sin(p.lingua / 24 * Math.PI), boca[1]]]) { c.beginPath(); c.moveTo(...boca); c.lineTo(x, y); c.stroke(); bola(c, x, y, 8, '#ff6f91') } }
    if (p.barriga > 0) { p.barriga--; const r = 8 + 14 * Math.min(1, p.barriga / 45); bola(c, p.x + p.w / 2 + p.lado * 6, p.y + p.h - r * .7, r, '#7fd66b') }
    c.restore();
  }

  function ciclo(agora) {
    if (!canvas.isConnected) { removeEventListener('keydown', tecla); removeEventListener('keyup', tecla); return }
    sobra += antes == null ? 0 : Math.min(agora - antes, 100); antes = agora;
    while (sobra >= 1000 / 60) { sobra -= 1000 / 60; if (!pausa) andar() } /* a mesma velocidade em ecrãs de 60 ou 120 Hz */
    desenhar(); requestAnimationFrame(ciclo);
  }
  const MAPA = { ArrowLeft: 'e', ArrowRight: 'd', ArrowUp: 's', ' ': 's', ArrowDown: 'b', x: 'p', X: 'p' };
  function tecla(e) { const k = MAPA[e.key]; if (!k || pausa) return; e.preventDefault(); teclas[k] = e.type === 'keydown' }
  addEventListener('keydown', tecla); addEventListener('keyup', tecla);
  el.querySelectorAll('[data-k]').forEach(b => {
    const por = v => e => { e.preventDefault(); if (v) ligarAudio(); teclas[b.dataset.k] = v && !pausa };
    b.addEventListener('pointerdown', por(true));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(x => b.addEventListener(x, por(false)));
    b.addEventListener('contextmenu', e => e.preventDefault());
  });
  if (guardado) { ({ vidas, teto, pontos } = guardado); nivel(guardado.nivel); carteira = guardado.carteira || 0; if (guardado.ck) retomar(guardado.ck); placar() } else nivel(0);
  apresentar();
  /*gancho*/
  requestAnimationFrame(ciclo);
  if (innerHeight < 500) requestAnimationFrame(() => el.scrollIntoView());
}
