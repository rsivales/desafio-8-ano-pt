/* Espetáculo dos concursos: apresentador, voz, sons de dinheiro, notas e moedas, estátua, pote, raio e cenas por tema */
const Espetaculo = (() => {
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.head.insertAdjacentHTML('beforeend', `<style>
.palco{display:grid;grid-template-columns:96px 1fr;gap:10px;align-items:end;margin:8px 0}
.palco svg{width:96px;height:124px}.balao{background:#fff;color:#1c1f45;border-radius:16px;padding:10px 12px;border:3px solid #ffd447;font-weight:600}
.palco .balao{font-size:16px;line-height:1.35;text-align:left;min-width:0}.balao small{display:block;color:#8a5a00}.balao button{margin-top:6px}
.balao ol{margin:6px 0;padding-left:20px}.balao li{text-align:left;font-size:15px;margin:3px 0}
.palco.regras{grid-template-columns:1fr;justify-items:center}.palco.regras .balao{width:100%;box-sizing:border-box}
.cenario{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}
.cenario svg{width:100%;height:150px;background:radial-gradient(circle at 50% 20%,#3b3f8f,#14163a);border-radius:16px;border:3px solid #0b0c24}
.cenario.um{grid-template-columns:1fr}
#efeitos{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60}
@media(prefers-reduced-motion:no-preference){
 .boneco{animation:respira 2.4s ease-in-out infinite;transform-origin:50% 100%}
 .fala .boca{animation:boca .24s steps(2) infinite;transform-origin:50% 50%;transform-box:fill-box}
 .sobe{animation:sobe 1s ease-out both}.gira{animation:gira 6s linear infinite;transform-origin:center;transform-box:fill-box}
 .treme{animation:treme .5s ease-in-out infinite}.flutua{animation:flutua 2.2s ease-in-out infinite}
 .chama{animation:chama .35s ease-in-out infinite alternate;transform-origin:50% 100%;transform-box:fill-box}
 @keyframes respira{50%{transform:translateY(-4px)}}@keyframes boca{50%{transform:scaleY(.25)}}
 @keyframes sobe{from{transform:translateY(var(--de))}}@keyframes gira{to{transform:rotate(360deg)}}
 @keyframes treme{25%{transform:translate(2px,-1px)}75%{transform:translate(-2px,1px)}}
 @keyframes flutua{50%{transform:translateY(-7px)}}@keyframes chama{to{transform:scale(.88,1.14)}}
}</style>`);

  /* ---------- apresentadores (originais) ---------- */
  const APRESENTA = {
    milhao: { nome: 'Rei Midas', fato: '#d9a212', cabelo: '#ffd447', extra: '<path d="M27 27l-2-22 12 11 11-15 11 15 12-11-2 22z" fill="#ffd447" stroke="#a8760a" stroke-width="2"/><circle cx="48" cy="19" r="3" fill="#d8344f"/><path d="M28 39h18q0 11-9 11t-9-11zM51 39h18q0 11-9 11t-9-11z" fill="#111426" stroke="#ffd447" stroke-width="2"/><path d="M46 41h5M28 40l-5-2M69 40l5-2" stroke="#ffd447" stroke-width="2"/><path d="M33 42l5-1M56 42l5-1" stroke="#fff" stroke-width="1.5"/><path d="M34 66q14 26 28 0q-14 8-28 0z" fill="#e8b422"/>' },
    minel: { nome: 'Minel Tostões', fato: '#8a3b2f', cabelo: '#3d2a20', extra: '<path d="M23 31q4-20 28-19t25 17q-14-5-27-4t-26 6z" fill="#2f7d52"/><rect x="66" y="27" width="16" height="5" rx="2" fill="#256040"/><path d="M33 55q8-8 15 0q7-8 15 0q-7 7-15 2q-8 5-15-2z" fill="#3d2a20"/><circle cx="48" cy="100" r="9" fill="#ffd447" stroke="#a8760a" stroke-width="2"/><text x="48" y="104" text-anchor="middle" font-size="11" fill="#6b4a00">T</text>' },
    trunfo: { nome: 'Mestre Guizo', fato: '#0f7a5a', cabelo: '#6b3b1f', extra: '<path d="M26 28Q10 4 38 16Q48-2 58 16Q86 4 70 28z" fill="#d8344f"/><circle cx="15" cy="9" r="5" fill="#ffd447"/><circle cx="48" cy="4" r="5" fill="#ffd447"/><circle cx="81" cy="9" r="5" fill="#ffd447"/>' }
  };
  const boneco = j => { const a = APRESENTA[j]; return `<svg viewBox="0 0 96 124" aria-hidden="true"><g class="boneco">
    <path d="M18 124Q20 70 48 70T78 124z" fill="${a.fato}"/><path d="M40 72l8 22 8-22z" fill="#fff"/><path d="M42 78l-8-5v12zM54 78l8-5v12z" fill="#ffd447"/>
    <circle cx="48" cy="46" r="24" fill="#f2c39b"/><path d="M24 42Q26 20 48 20T72 42Q60 30 48 30T24 42z" fill="${a.cabelo}"/>
    <circle cx="39" cy="44" r="3" fill="#222"/><circle cx="58" cy="44" r="3" fill="#222"/><ellipse class="boca" cx="48" cy="58" rx="8" ry="5" fill="#7a2335"/>${a.extra}</g></svg>` };
  const REGRAS = {
    minel: ['Lança o dado e anda pelo tabuleiro. Passar na partida dá 200 tostões.', 'Numa casa livre, acerta na pergunta para a comprares.', 'Na casa de outro pagas renda. Se acertares, pagas só metade.', 'Na tua casa, acertar faz subir a renda. Ao fim de 8 voltas ganha quem tiver mais.'],
    milhao: ['São 12 perguntas e cada uma vale mais do que a anterior.', 'A cada resposta certa chove dinheiro e a tua estátua de ouro cresce.',
      'Nos 500 e nos 8000 há um patamar seguro. Podes parar quando quiseres.', 'Tens três ajudas: cortar duas, perguntar à família e trocar a pergunta.'],
    trunfo: ['São 12 perguntas e começas com 7 trunfos. Cada trunfo corta uma resposta errada.', 'Cada resposta certa enche o pote. Um erro tira moedas e custa trunfos.',
      'No degrau 3 ganhas o Raio Divino: apaga duas respostas erradas.', 'No degrau 6 ganhas o Escudo: perdoa um erro. No degrau 9 ganhas o Vento: troca a pergunta.']
  };

  /* ---------- voz ---------- */
  const limpo = s => String(s).replace(/<[^>]*>/g, ' ').replace(/×/g, ' vezes ').replace(/÷/g, ' a dividir por ').replace(/−/g, ' menos ').replace(/→/g, ' origina ').replace(/²/g, ' ao quadrado').replace(/³/g, ' ao cubo');
  const calar = () => { try { speechSynthesis.cancel() } catch (e) {} document.querySelectorAll('.palco').forEach(e => e.classList.remove('fala')) };
  function falar(texto) {
    if (!save.som || !window.speechSynthesis) return;
    calar();
    const u = new SpeechSynthesisUtterance(limpo(texto)); u.lang = 'pt-PT'; u.rate = .98;
    const v = speechSynthesis.getVoices().find(v => /pt[-_]PT/i.test(v.lang)); if (v) u.voice = v;
    u.onstart = () => document.querySelector('.palco')?.classList.add('fala');
    u.onend = u.onerror = () => document.querySelector('.palco')?.classList.remove('fala');
    speechSynthesis.speak(u);
  }

  /* ---------- sons ---------- */
  function tom(f, quando, dur, tipo = 'triangle', vol = .14, fim) {
    const t = audio.currentTime + quando, o = audio.createOscillator(), g = audio.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (fim) o.frequency.exponentialRampToValueAtTime(fim, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + dur);
  }
  const SONS = {
    ganhar() { tom(1200, 0, .09, 'square', .06); tom(1800, .07, .25, 'square', .05); /* caixa registadora */
      for (let i = 0; i < 18; i++) tom(2200 + Math.random() * 2200, .18 + i * .055, .12, 'sine', .08); /* moedas */
      [523, 659, 784, 1047].forEach((f, i) => tom(f, .2 + i * .12, .35)) },
    perder() { [392, 370, 349].forEach((f, i) => tom(f, i * .28, .26, 'sawtooth', .09)); tom(330, .84, .8, 'sawtooth', .1, 150);
      for (let i = 0; i < 10; i++) tom(1900 - i * 130, .1 + i * .1, .1, 'sine', .07) },
    raio() { tom(1600, 0, .25, 'sawtooth', .12, 90); tom(90, .15, 1.1, 'sawtooth', .22, 35); tom(60, .3, 1.2, 'square', .1, 30) },
    poder() { [660, 880, 1100, 1320, 1760].forEach((f, i) => tom(f, i * .08, .3, 'sine')) }
  };
  const som = n => { if (save.som && audio) SONS[n]() };

  /* ---------- notas, moedas e raio ---------- */
  let pecas = [], raios = 0, anima = 0;
  function tela() {
    let c = document.getElementById('efeitos');
    if (!c) { c = document.createElement('canvas'); c.id = 'efeitos'; document.body.appendChild(c) }
    if (c.width !== innerWidth || c.height !== innerHeight) { c.width = innerWidth; c.height = innerHeight }
    return c;
  }
  function correr() {
    const c = tela(), g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height);
    pecas = pecas.filter(p => --p.vida > 0 && p.y < c.height + 40);
    for (const p of pecas) {
      p.vy += .22; p.x += p.vx; p.y += p.vy; p.a += p.w;
      g.save(); g.translate(p.x, p.y); g.rotate(p.a);
      if (p.nota) { g.fillStyle = '#5fbf6a'; g.fillRect(-18, -10, 36, 20); g.strokeStyle = '#1f6b32'; g.strokeRect(-15, -7, 30, 14); g.fillStyle = '#1f6b32'; g.font = 'bold 11px sans-serif'; g.textAlign = 'center'; g.fillText('€', 0, 4) }
      else { g.scale(Math.abs(Math.cos(p.a * 2)) * .8 + .2, 1); g.fillStyle = '#ffd447'; g.beginPath(); g.arc(0, 0, 9, 0, 7); g.fill(); g.strokeStyle = '#a8760a'; g.lineWidth = 2; g.stroke() }
      g.restore();
    }
    if (raios > 0) {
      raios--;
      g.fillStyle = `rgba(255,250,200,${raios / 80})`; g.fillRect(0, 0, c.width, c.height);
      if (raios % 6 < 4) { let x = c.width / 2 + (Math.random() - .5) * 120; g.strokeStyle = '#fff6a8'; g.lineWidth = 6; g.shadowColor = '#ffd447'; g.shadowBlur = 24; g.beginPath(); g.moveTo(x, 0);
        for (let y = 0; y < c.height * .75; y += 45) { x += (Math.random() - .5) * 90; g.lineTo(x, y) } g.stroke(); g.shadowBlur = 0 }
    }
    if (pecas.length || raios > 0) anima = requestAnimationFrame(correr); else c.remove();
  }
  function lancar(perde) {
    if (calmo()) return;
    const alvo = document.getElementById('premio'), r = alvo ? alvo.getBoundingClientRect() : { left: innerWidth / 2 - 40, width: 80, top: 200 };
    const meio = r.left + r.width / 2;
    for (let i = 0; i < (perde ? 35 : 90); i++) pecas.push(perde
      ? { x: meio, y: r.top + 90, vx: (Math.random() - .5) * 9, vy: -Math.random() * 8, a: 0, w: .15, vida: 120, nota: false }
      : { x: meio + (Math.random() - .5) * 260, y: -Math.random() * 500, vx: (Math.random() - .5) * 1.4, vy: Math.random() * 3, a: Math.random() * 6, w: (Math.random() - .5) * .2, vida: 160, nota: i % 3 === 0 });
    cancelAnimationFrame(anima); correr();
  }
  const trovao = () => { if (calmo()) return; raios = 40; cancelAnimationFrame(anima); correr() };

  /* ---------- estátua de ouro (milhão) e pote (trunfo) ---------- */
  function estatua(n, antes) {
    const alto = n / 12 * 118, de = (n - antes) / 12 * 118;
    return `<svg id="premio" viewBox="0 0 160 150" role="img" aria-label="Estátua de ouro com ${n} de 12 partes">
      <defs><linearGradient id="ouro" x1="0" x2="1"><stop offset="0" stop-color="#a8760a"/><stop offset=".45" stop-color="#ffe680"/><stop offset="1" stop-color="#c8920f"/></linearGradient>
      <clipPath id="ate"><rect class="sobe" style="--de:${de}px" x="0" y="${134 - alto}" width="160" height="${alto}"/></clipPath>
      <g id="heroi-ouro"><circle cx="80" cy="34" r="13"/><path d="M64 20l6-12 10 8 10-8 6 12z"/><path d="M62 50h36l6 40-9 2-5-24v24l6 42H84l-4-34-4 34H64l6-42V68l-5 24-9-2z"/><path d="M98 54l22-30 6 5-20 33z"/><circle cx="124" cy="22" r="8"/></g></defs>
      <use href="#heroi-ouro" fill="none" stroke="#ffffff55" stroke-dasharray="4 4"/><g clip-path="url(#ate)"><use href="#heroi-ouro" fill="url(#ouro)"/></g>
      <path d="M40 134h80l8 12H32z" fill="#8a8fc0"/><text x="12" y="20" fill="#ffd447" font-size="14" font-weight="700">${n}/12</text></svg>`;
  }
  function pote(n, antes) {
    const alto = n / 12 * 86, de = (n - antes) / 12 * 86;
    let moedas = '';
    for (let l = 0; l < 13; l++) for (let c = 0; c < 9; c++) moedas += `<ellipse cx="${40 + c * 10 + (l % 2) * 4}" cy="${130 - l * 7}" rx="7" ry="4.5" fill="#ffd447" stroke="#a8760a"/>`;
    return `<svg id="premio" viewBox="0 0 160 150" role="img" aria-label="Pote de moedas no degrau ${n} de 12">
      <clipPath id="dentro"><path d="M46 40h68q26 24 22 58t-26 38H50q-22-4-26-38t22-58z"/></clipPath>
      <g clip-path="url(#dentro)"><rect width="160" height="150" fill="#2a1a10"/><svg x="0" y="${136 - alto}" width="160" height="${alto}" overflow="hidden"><g class="sobe" style="--de:${de}px" transform="translate(0 ${alto - 136})">${moedas}</g></svg></g>
      <path d="M46 40h68q26 24 22 58t-26 38H50q-22-4-26-38t22-58z" fill="#ffffff14" stroke="#d98c4a" stroke-width="6"/><rect x="38" y="30" width="84" height="12" rx="6" fill="#d98c4a"/>
      <text x="12" y="20" fill="#ffd447" font-size="14" font-weight="700">${n}/12</text></svg>`;
  }

  /* ---------- cena animada conforme o tema da pergunta ---------- */
  const bola = (x, y, r, f, cls = '', d = 0) => `<circle class="${cls}" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const grelha = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const CENAS = {
    'fq-corpusculos': () => grelha(12, i => bola(20 + (i % 4) * 11, 95 + Math.floor(i / 4) * 11, 5, '#7fd8ff', 'treme', i * .07)) + grelha(12, i => bola(68 + (i % 4) * 12 + (i % 3) * 3, 100 + Math.floor(i / 4) * 10, 5, '#5ef0a0', 'flutua', i * .11)) + grelha(7, i => bola(126 + (i * 17) % 28, 20 + (i * 37) % 100, 5, '#ff9ecb', 'flutua', i * .3)),
    'fq-gases': () => `<rect x="45" y="22" width="70" height="112" rx="6" fill="none" stroke="#bfe9ff" stroke-width="3"/><g class="flutua"><rect x="48" y="34" width="64" height="12" fill="#c9a36a"/><rect x="76" y="6" width="8" height="28" fill="#c9a36a"/></g>` + grelha(10, i => bola(56 + (i * 23) % 48, 62 + (i * 31) % 64, 4, '#ff9ecb', 'treme', i * .05)),
    'fq-atomos': () => bola(80, 75, 10, '#ff7b6b') + bola(87, 70, 7, '#c9c9d8') + [0, 60, 120].map(a => `<g transform="rotate(${a} 80 75)"><ellipse cx="80" cy="75" rx="58" ry="20" fill="none" stroke="#ffffff55"/></g>`).join('') + [28, 46, 60].map((r, i) => `<g class="gira" style="animation-duration:${3 + i * 2}s"><circle cx="80" cy="75" r="${r}" fill="none"/>${bola(80 + r, 75, 4, '#7fd8ff')}</g>`).join(''),
    'fq-moleculas': () => [[35, 45], [110, 40], [70, 105]].map(([x, y], i) => `<g class="flutua" style="animation-delay:${i * .5}s">${bola(x, y, 13, '#ff6b6b')}${bola(x - 13, y + 12, 8, '#f4f4ff')}${bola(x + 13, y + 12, 8, '#f4f4ff')}</g>`).join(''),
    'fq-ioes': () => `<g class="flutua">${bola(45, 75, 22, '#ff8f5e')}<text x="45" y="84" text-anchor="middle" font-size="28" fill="#fff">+</text></g><g class="flutua" style="animation-delay:1.1s">${bola(115, 75, 28, '#5e9bff')}<text x="115" y="84" text-anchor="middle" font-size="28" fill="#fff">−</text></g>` + bola(80, 75, 5, '#ffe680', 'treme'),
    'fq-sais': () => grelha(16, i => bola(47 + (i % 4) * 22, 42 + Math.floor(i / 4) * 22, 10, (i + Math.floor(i / 4)) % 2 ? '#7ee081' : '#c79bff', 'treme', i * .04)),
    'fq-reacoes': () => `<path d="M60 20h40M70 20v40l-34 70q-3 8 6 8h76q9 0 6-8L90 60V20" fill="none" stroke="#bfe9ff" stroke-width="3"/><path d="M47 108h66l11 22q2 5-4 5H40q-6 0-4-5z" fill="#5ef0a0aa"/>` + grelha(6, i => bola(58 + (i * 19) % 46, 100 - (i * 13) % 50, 5, '#5ef0a0', 'flutua', i * .35)),
    'fq-acerto': () => `<path d="M80 40v90M55 132h50" stroke="#ffd447" stroke-width="6"/><g class="flutua"><path d="M25 46h110" stroke="#ffd447" stroke-width="5"/><path d="M25 46L10 82h30zM135 46l-15 36h30z" fill="none" stroke="#bfe9ff" stroke-width="2"/>${bola(18, 76, 6, '#ff6b6b')}${bola(31, 76, 6, '#ff6b6b')}${bola(128, 76, 6, '#ff6b6b')}${bola(141, 76, 6, '#ff6b6b')}</g>`,
    'fq-combustao': () => `<rect x="45" y="118" width="70" height="14" rx="6" fill="#8a5a32"/><path class="chama" d="M80 24q34 40 26 66t-26 28q-20-2-26-28t26-66z" fill="#ff8a1f"/><path class="chama" style="animation-delay:.15s" d="M80 60q18 24 12 40t-12 18q-10-2-13-18t13-40z" fill="#ffe14d"/>`,
    'fq-acidos': () => [['#e5484d', 30, '2'], ['#8e5bd6', 80, '7'], ['#3b7ae8', 130, '12']].map(([c, x, ph], i) => `<g class="flutua" style="animation-delay:${i * .3}s"><path d="M${x - 14} 35h28v70q0 16-14 16t-14-16z" fill="none" stroke="#bfe9ff" stroke-width="3"/><path d="M${x - 12} 70h24v35q0 14-12 14t-12-14z" fill="${c}"/><text x="${x}" y="142" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">pH ${ph}</text></g>`).join(''),
    'fq-neutralizacao': () => `<g class="flutua"><circle cx="38" cy="60" r="24" fill="#e5484d"/><text x="38" y="66" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">H⁺</text></g><g class="flutua" style="animation-delay:.5s"><circle cx="122" cy="60" r="24" fill="#3b7ae8"/><text x="122" y="66" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">OH⁻</text></g><path d="M68 60h24m-8-8l10 8-10 8" stroke="#ffd447" stroke-width="5" fill="none"/><text x="80" y="128" text-anchor="middle" fill="#bfe9ff" font-size="22" font-weight="800">sal + H₂O</text>`,
    'fq-precipitacao': () => `<path d="M45 20h70v105q0 15-15 15H60q-15 0-15-15z" fill="#6fc3ff33" stroke="#bfe9ff" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle class="flutua" style="animation-delay:${i * .2}s" cx="${58 + i * 7}" cy="${50 + i * 29 % 50}" r="4" fill="#ffd447"/>`).join('')}<path d="M47 124q33-14 66 0v2q0 12-13 12H60q-13 0-13-12z" fill="#ffd447"/>`,
    'fq-velocidade': () => `<circle cx="80" cy="75" r="55" fill="#fff" stroke="#ffd447" stroke-width="8"/><path class="gira" d="M80 75V32M80 75h0" stroke="#e5484d" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="75" r="45" fill="none"/><path d="M80 75l24 14" stroke="#1c1f45" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="75" r="6" fill="#1c1f45"/>`,
  };
  const geral = () => ['?', '+', 'A', 'π', '='].map((s, i) => `<text class="flutua" style="animation-delay:${i * .4}s" x="${18 + i * 31}" y="${70 + (i % 2) * 30}" font-size="30" font-weight="700" fill="#ffd447">${s}</text>`).join('');
  const cena = p => {
    const s = MATERIAS.flatMap(M => M.missoes).find(s => s.perguntas.includes(p));
    return `<svg viewBox="0 0 160 150" aria-hidden="true">${(s && CENAS[s.id] || geral)()}</svg>`;
  };

  /* ---------- o que se vê no ecrã ---------- */
  const palco = (jogo, frase, regras) => `<div class="palco ${regras ? 'regras' : ''}">${boneco(jogo)}<div class="balao" aria-live="polite"><small>${APRESENTA[jogo].nome}</small>${frase}${regras ? `<br><button type="button" class="ver" data-a="cx" data-v="regras">🔊 Ouvir as regras</button>` : ''}</div></div>`;
  const explicar = jogo => palco(jogo, `<ol>${REGRAS[jogo].map(r => `<li>${r}</li>`).join('')}</ol>`, true);
  const regras = jogo => falar(`Olá, eu sou o ${APRESENTA[jogo].nome}. ` + REGRAS[jogo].join(' '));
  function mesa(jogo, S) {
    const n = jogo === 'milhao' ? S.i + (S.feito && S.certo ? 1 : 0) : S.nivel;
    const antes = S.antes ?? n; S.antes = n; /* só cresce uma vez */
    const frase = !S.feito ? (S.i === 11 ? 'A última! Respira fundo.' : ['Vamos a isso.', 'Pensa bem antes de responder.', 'Esta vale mais.', 'Tu consegues.'][S.i % 4])
      : S.certo ? 'Certíssimo! Ouve esse dinheiro!' : S.escudado ? 'O Escudo salvou-te!' : 'Ai! Lê a explicação, que a próxima é tua.';
    return palco(jogo, frase) + `<div class="cenario">${(jogo === 'milhao' ? estatua : pote)(n, antes)}${cena(S.q.p)}</div>`;
  }
  const pergunta = q => falar(textoP(q.p) + (q.p.m ? '. ' + q.p.m : '') + '. As respostas são: ' + q.opts.map(o => o.t).join('; '));

  addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.a && b.dataset.a !== 'cx') calar() }, true);
  return { explicar, regras, mesa, pergunta, falar, calar, som, lancar, trovao, palco, cena };
})();
