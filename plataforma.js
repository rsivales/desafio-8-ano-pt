/* Cookie e o Castelo: jogo de plataformas original. Os blocos ? fazem perguntas e cada resposta certa dá uma chave. */
const NIVEIS = [
  { nome: 'O jardim', ceu: '#8fd3ff', chao: '#4c9a3f', buracos: [[620, 690], [1420, 1500]], plataformas: [[360, 210, 110], [840, 200, 120], [1620, 205, 130]], blocos: [[400, 110], [1060, 170], [1840, 170]], bichos: [[900, 820, 1200], [1750, 1650, 2000]], fim: 2200 },
  { nome: 'A floresta', ceu: '#b7a6f0', chao: '#2f6f5a', buracos: [[520, 600], [1000, 1095], [1700, 1790]], plataformas: [[270, 205, 100], [710, 215, 100], [860, 150, 90], [1240, 200, 120], [1900, 200, 100]], blocos: [[885, 60], [1450, 170], [2080, 170]], bichos: [[750, 660, 960], [1350, 1150, 1650], [2000, 1830, 2250]], fim: 2450 },
  { nome: 'O castelo', ceu: '#3a2f63', chao: '#6b6b7d', buracos: [[450, 540], [860, 950], [1360, 1455], [1980, 2070]], plataformas: [[250, 205, 100], [640, 200, 110], [1100, 210, 100], [1230, 145, 90], [1660, 200, 120]], blocos: [[680, 100], [1255, 55], [2230, 170]], bichos: [[700, 570, 820], [1150, 980, 1320], [1700, 1500, 1930], [2250, 2100, 2400]], fim: 2600 }
];
const SOLO = 270, ALT = 320;
/* no telemóvel ao alto a câmara fica mais perto, para a Cookie não ficar minúscula */
const LARG = () => innerWidth <= 600 && innerHeight > innerWidth ? 400 : 640;
/* deitado, o chão é mais alto para os botões não taparem a Cookie */
const ALTURA = () => innerHeight < 500 ? 380 : ALT;

function cookie(c, x, y, lado, passo) {
  c.save(); c.translate(x + 15, y); c.scale(lado, 1);
  const pata = passo % 16 < 8 ? 3 : -3;
  c.fillStyle = '#b57a3d'; c.fillRect(-12 + pata, 22, 6, 9); c.fillRect(5 - pata, 22, 6, 9);
  c.fillStyle = '#5b5f73'; c.beginPath(); c.ellipse(-2, 18, 15, 9, 0, 0, 7); c.fill();
  c.fillRect(-19, 6, 5, 12);
  c.fillStyle = '#c98b49'; c.beginPath(); c.arc(9, 10, 10, 0, 7); c.fill();
  c.beginPath(); c.moveTo(1, 5); c.lineTo(2, -7); c.lineTo(9, 1); c.moveTo(11, 1); c.lineTo(18, -6); c.lineTo(18, 7); c.fill();
  c.fillStyle = '#1a1c3a'; c.beginPath(); c.arc(12, 8, 2, 0, 7); c.arc(18, 13, 2.5, 0, 7); c.fill();
  c.fillStyle = '#e0303f'; c.beginPath(); c.moveTo(7, 0); c.lineTo(2, -4); c.lineTo(2, 4); c.moveTo(7, 0); c.lineTo(12, -4); c.lineTo(12, 4); c.fill();
  c.restore();
}
function princesa(c, x, y) {
  c.fillStyle = '#e75a9b'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 18, y + 40); c.lineTo(x + 18, y + 40); c.fill();
  c.fillStyle = '#f4c7a1'; c.beginPath(); c.arc(x, y - 6, 10, 0, 7); c.fill();
  c.fillStyle = '#ffd23f'; c.beginPath(); c.moveTo(x - 10, y - 13); c.lineTo(x - 10, y - 25); c.lineTo(x - 4, y - 18); c.lineTo(x, y - 27); c.lineTo(x + 4, y - 18); c.lineTo(x + 10, y - 25); c.lineTo(x + 10, y - 13); c.fill();
  c.fillStyle = '#1a1c3a'; c.fillRect(x - 5, y - 8, 3, 3); c.fillRect(x + 2, y - 8, 3, 3);
}

function criarNivel(n) {
  const N = NIVEIS[n];
  const chao = []; let x = 0;
  for (const [a, b] of [...N.buracos, [N.fim + 400, N.fim + 400]]) { chao.push({ x, y: SOLO, w: a - x, h: 60 }); x = b }
  const moedinhas = [...N.plataformas.map(([px, py, w]) => [px + w / 2, py - 20]), ...N.buracos.map(([a, b]) => [(a + b) / 2, SOLO - 80])];
  return { N, n, solidos: [...chao, ...N.plataformas.map(([px, py, w]) => ({ x: px, y: py, w, h: 14, plat: true }))],
    blocos: N.blocos.map(([bx, by]) => ({ x: bx, y: by, w: 32, h: 32, aberto: false })),
    bichos: N.bichos.map(([bx, a, b]) => ({ x: bx, a, b, v: 1.2, vivo: true })),
    moedas: moedinhas.map(([mx, my]) => ({ x: mx, y: my, ha: true })) };
}

function montarSalto(el, jogo) {
  el.innerHTML = `<div class="salto"><div class="bar hud"></div><div class="tela"><canvas width="${LARG()}" height="${ALTURA()}" aria-label="Jogo de plataformas: a Cookie vai salvar a princesa"></canvas><div class="popup" hidden></div></div>
    <div class="comandos"><div><button data-k="e" aria-label="Andar para a esquerda">◀</button><button data-k="d" aria-label="Andar para a direita">▶</button></div><button data-k="s" aria-label="Saltar">▲ Saltar</button></div>
    <p class="dica">No computador: setas para andar e espaço para saltar.</p></div>`;
  const W = LARG(), H = ALTURA();
  const canvas = el.querySelector('canvas'), c = canvas.getContext('2d'), hud = el.querySelector('.hud'), popup = el.querySelector('.popup');
  const teclas = {};
  let L, p, vidas, chaves, pausa = false, cam = 0, passo = 0, antes = null, sobra = 0, monte = [];
  let pontos = 0;
  const pergunta_ = () => { if (!monte.length) monte = shuffle(banco(indicesDe(jogo.escolha)).map(x => x.p)); return monte.pop() };
  const placar = () => { hud.innerHTML = `<b>Nível ${L.n + 1}: ${L.N.nome}</b><b>${'❤'.repeat(vidas)}${'♡'.repeat(3 - vidas)}</b><b>🔑 ${chaves}/3</b><b>${pontos} moedas</b>` };
  const largar = () => { for (const k in teclas) teclas[k] = false };
  const repor = x => { p = { x, y: SOLO - 31, vx: 0, vy: 0, w: 30, h: 31, no: true, lado: 1, imune: 90, seguro: x } };
  function nivel(n) { L = criarNivel(n); vidas = 3; chaves = 0; repor(40); cam = 0; pausa = false; popup.hidden = true; placar() }
  function janela(html, botoes) {
    pausa = true; largar(); popup.hidden = false;
    popup.innerHTML = `<div class="card center">${html}</div>`;
    popup.querySelectorAll('[data-sq]').forEach((b, i) => b.onclick = () => botoes[i]());
  }
  const fechar = () => { popup.hidden = true; popup.innerHTML = ''; pausa = false; antes = null };
  function perder(motivo) {
    vidas--; placar(); beep([220, 165]);
    if (vidas > 0) return false;
    janela(`<h3>${motivo}</h3><p>A Cookie ficou sem vidas. A princesa continua à espera!</p><button class="go" data-sq>Repetir o nível</button>`, [() => { nivel(L.n); fechar() }]);
    return true;
  }
  function perguntar(bloco) {
    const prep_ = prep(pergunta_()), q = prep_.p;
    janela(`<p><b>${fmt(textoP(q))}</b></p>${q.m ? `<div class="math">${fmt(q.m)}</div>` : ''}${q.som ? '<button class="ver" data-sq>🔊 Ouvir</button>' : ''}<div class="answers">${prep_.opts.map((o, i) => `<button class="ans" data-sq><span class="s" aria-hidden="true">${SHAPES[i]}</span><span>${fmt(o.t)}</span></button>`).join('')}</div>`,
      [...(q.som ? [() => dizer(`voz/${q.som}.mp3`, () => {})] : []), ...prep_.opts.map(o => () => {
        calar();
        if (o.ok) { bloco.aberto = true; chaves++; pontos += 100; placar(); beep([523, 659, 784]) }
        else if (perder('Resposta errada!')) return;
        janela(`<h3>${o.ok ? 'Certo! Ganhaste uma chave 🔑' : 'Errado! Perdeste uma vida.'}</h3><p>${o.ok ? '' : 'Certo: ' + fmt(prep_.opts.find(x => x.ok).t) + '<br>'}${fmt(q.e)}</p><button class="go" data-sq>Continuar</button>`, [fechar]);
      })]);
  }
  function chegou() {
    if (chaves < 3) { p.x = L.N.fim - 70; p.vx = 0; return janela(`<h3>A porta está fechada</h3><p>Faltam ${3 - chaves} ${3 - chaves > 1 ? 'chaves' : 'chave'}. Volta atrás e salta contra os blocos <b>?</b> por baixo.</p><button class="go" data-sq>Voltar</button>`, [fechar]) }
    pontos += vidas * 50; placar(); beep([523, 659, 784, 1047]);
    if (L.n < NIVEIS.length - 1) return janela(`<h3>Nível ganho!</h3><p>${vidas} ${vidas > 1 ? 'vidas sobraram' : 'vida sobrou'}: +${vidas * 50} moedas.</p><button class="go" data-sq>Próximo nível</button>`, [() => { nivel(L.n + 1); fechar() }]);
    const antigo = (save.rec || {}).salto || 0; save.rec = { ...save.rec, salto: Math.max(antigo, pontos) }; persist();
    janela(`<div class="big">👑</div><h3>A princesa está salva!</h3><p>A Cookie fez ${pontos} moedas${pontos > antigo ? ', um recorde novo' : ''}.</p><button class="go" data-sq>Jogar outra vez</button>`, [() => { pontos = 0; nivel(0); fechar() }]);
  }

  const toca = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  function andar() {
    passo++;
    p.vx = (teclas.d ? 3.6 : 0) - (teclas.e ? 3.6 : 0); if (p.vx) p.lado = Math.sign(p.vx);
    if (teclas.s && p.no) { p.vy = -11; p.no = false; beep([440]) }
    p.vy = Math.min(p.vy + .55, 11);
    p.x = Math.max(0, p.x + p.vx);
    for (const s of [...L.solidos.filter(s => !s.plat), ...L.blocos]) if (toca(p, s)) p.x = p.vx > 0 ? s.x - p.w : s.x + s.w;
    const pes = p.y + p.h; p.y += p.vy; p.no = false;
    for (const s of L.solidos) if (toca(p, s) && p.vy >= 0 && pes <= s.y + 1) { p.y = s.y - p.h; p.vy = 0; p.no = true; if (!s.plat) p.seguro = Math.min(Math.max(p.x - p.lado * 40, s.x + 4), s.x + s.w - p.w - 4) }
    for (const b of L.blocos) if (toca(p, b)) {
      if (p.vy < 0) { p.y = b.y + b.h; p.vy = 1; if (!b.aberto) return perguntar(b) }
      else if (pes <= b.y + 1) { p.y = b.y - p.h; p.vy = 0; p.no = true }
    }
    if (p.y > ALT + 40) { if (!perder('Caíste num buraco!')) repor(p.seguro); return }
    if (p.imune) p.imune--;
    for (const m of L.moedas) if (m.ha && Math.hypot(p.x + 15 - m.x, p.y + 15 - m.y) < 24) { m.ha = false; pontos += 10; placar(); beep([880]) }
    for (const b of L.bichos) {
      if (!b.vivo) continue;
      b.x += b.v; if (b.x < b.a || b.x > b.b) b.v = -b.v;
      if (!toca(p, { x: b.x, y: SOLO - 24, w: 28, h: 24 })) continue;
      if (p.vy > 0 && pes <= SOLO - 12) { b.vivo = false; p.vy = -8; pontos += 20; placar(); beep([330, 660]) }
      else if (!p.imune) { p.imune = 90; p.vy = -6; if (perder('Um borrão apanhou-te!')) return }
    }
    if (p.x + p.w > L.N.fim) chegou();
  }

  function desenhar() {
    cam = Math.max(0, Math.min(p.x - W * .375, L.N.fim + 120 - W));
    c.fillStyle = L.N.ceu; c.fillRect(0, 0, W, H);
    c.fillStyle = '#ffffff55';
    for (let i = 0; i < 14; i++) { const x = i * 230 - cam * .4; c.beginPath(); c.arc(x, 60 + (i % 3) * 22, 18, 0, 7); c.arc(x + 22, 55 + (i % 3) * 22, 24, 0, 7); c.arc(x + 46, 62 + (i % 3) * 22, 16, 0, 7); c.fill() }
    c.save(); c.translate(-cam, 0);
    for (const s of L.solidos) { c.fillStyle = s.plat ? '#a9713f' : '#7a4f2e'; c.fillRect(s.x, s.y, s.w, s.plat ? s.h : H); c.fillStyle = L.N.chao; c.fillRect(s.x, s.y, s.w, s.plat ? 5 : 12) }
    for (const b of L.blocos) {
      c.fillStyle = b.aberto ? '#8a8a99' : '#ffd23f'; c.fillRect(b.x, b.y, 32, 32); c.strokeStyle = '#1a1c3a'; c.lineWidth = 3; c.strokeRect(b.x, b.y, 32, 32);
      c.fillStyle = '#1a1c3a'; c.font = 'bold 22px sans-serif'; c.textAlign = 'center'; c.fillText(b.aberto ? '✓' : '?', b.x + 16, b.y + 24);
    }
    for (const m of L.moedas) if (m.ha) { c.fillStyle = '#ffd23f'; c.beginPath(); c.ellipse(m.x, m.y, 7, 9, 0, 0, 7); c.fill(); c.strokeStyle = '#a66a00'; c.lineWidth = 2; c.stroke() }
    for (const b of L.bichos) if (b.vivo) { c.fillStyle = '#241a3d'; c.beginPath(); c.arc(b.x + 14, SOLO - 11, 14, 0, 7); c.fill(); c.fillRect(b.x, SOLO - 9, 28, 9); c.fillStyle = '#fff'; c.fillRect(b.x + 7, SOLO - 18, 5, 7); c.fillRect(b.x + 17, SOLO - 18, 5, 7) }
    const f = L.N.fim;
    if (L.n === NIVEIS.length - 1) {
      c.fillStyle = '#9a9ab0'; c.fillRect(f, 110, 100, 160); for (let i = 0; i < 4; i++) c.fillRect(f + i * 28, 94, 16, 18);
      c.fillStyle = '#1a1c3a'; c.fillRect(f + 25, 130, 50, 62); princesa(c, f + 50, 150);
    }
    c.fillStyle = chaves === 3 ? '#58e07a' : '#5b3a22'; c.fillRect(f, SOLO - 62, 38, 62); c.fillStyle = '#ffd23f'; c.fillRect(f + 28, SOLO - 32, 5, 5);
    if (!(p.imune % 12 > 6)) cookie(c, p.x, p.y, p.lado, p.vx && p.no ? passo : 0);
    c.restore();
  }

  const vivo = () => canvas.isConnected;
  function ciclo(t) {
    if (!vivo()) { removeEventListener('keydown', tecla); removeEventListener('keyup', tecla); return }
    sobra += antes == null ? 0 : Math.min(t - antes, 100); antes = t;
    while (sobra >= 1000 / 60) { sobra -= 1000 / 60; if (!pausa) andar() } /* a mesma velocidade em ecrãs de 60 ou 120 Hz */
    desenhar(); requestAnimationFrame(ciclo);
  }
  const MAPA = { ArrowLeft: 'e', ArrowRight: 'd', ArrowUp: 's', ' ': 's' };
  function tecla(e) { const k = MAPA[e.key]; if (!k || pausa) return; e.preventDefault(); teclas[k] = e.type === 'keydown' }
  addEventListener('keydown', tecla); addEventListener('keyup', tecla);
  el.querySelectorAll('[data-k]').forEach(b => {
    const por = v => e => { e.preventDefault(); if (v) ligarAudio(); teclas[b.dataset.k] = v && !pausa };
    b.addEventListener('pointerdown', por(true));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, por(false)));
    b.addEventListener('contextmenu', e => e.preventDefault());
  });
  nivel(0); requestAnimationFrame(ciclo);
  if (innerHeight < 500) requestAnimationFrame(() => el.scrollIntoView());
}
