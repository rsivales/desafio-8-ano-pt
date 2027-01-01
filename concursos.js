/* Outros jogos com as perguntas das salas: Sobe ao Milhão, O Grande Trunfo, Quem Falha, Faz! e o de plataformas (plataforma.js) */
const CONCURSOS = {
  milhao: ['Sobe ao Milhão', '12 perguntas, 3 ajudas e dois patamares seguros'],
  trunfo: ['O Grande Trunfo', '12 perguntas e 7 trunfos para cortar respostas erradas'],
  grupo: ['Quem Falha, Faz!', 'De 2 a 6 no mesmo iPad. Quem erra faz uma tarefa e o Mestre dá pontos'],
  duelo: ['Duelo das Famílias', 'Duas equipas descobrem as respostas escondidas no quadro'],
  imperio: ['Império dos Tostões', 'Tabuleiro: compra ruas, cobra rendas e responde para não falir'],
  hercules: ['Hércules e os Três Mundos', 'Saga: vence monstros na Terra, no Submundo e no Olimpo'],
  salto: ['O Resgate no Castelo', '10 níveis de saltos, poderes, labirintos e chefes']
};
const MILHOES = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 64000, 250000, 1000000];
const SEGUROS = [3, 7]; /* posições na escada */
const ARVORE = [0, 50, 100, 250, 500, 1000, 2000, 3000, 5000, 10000, 20000, 30000, 50000];
/* estas só se respondem com o texto da sala à frente */
const COM_TEXTO = ['pt-natal-p0', 'pt-natal-p2', 'pt-final-p0', 'pt-final-p2', 'pt-final-p3'];
/* tarefas criativas, avaliadas pelo Mestre (uma pessoa da mesa que não é quem as faz) */
const TAREFAS = ['Em 30 segundos, constrói a torre mais alta com coisas que não se partam.', 'Convence o Mestre a comprar um objeto qualquer da mesa.',
  'Inventa um hino para o Mestre e canta-o.', 'Faz o Mestre rir sem falar e sem lhe tocar.', 'Traz em 30 segundos a coisa mais amarela da casa.',
  'Imita um animal até o Mestre adivinhar qual é.', 'Desenha o Mestre de olhos fechados.', 'Apresenta o boletim do tempo como se viesse aí um furacão.',
  'Faz o elogio mais exagerado que conseguires a quem está à tua direita.', 'Equilibra um livro na cabeça e dá uma volta à mesa.',
  'Diz dez nomes de animais em 15 segundos.', 'Transforma um guardanapo numa escultura e explica o que é.'];

const moedas = n => n.toLocaleString('pt-PT');
const nomeM = M => M.id === 'racionais' || !M.curto ? 'Matemática' : M.curto;
const indicesDe = escolha => escolha === 'mix' ? MATERIAS.map((M, i) => i).filter(i => materias().includes(MATERIAS[i])) : [+escolha];
/* Química: só entram as salas já abertas; a etapa seguinte abre quando se ganha a taça da anterior */
const abertas = M => M.missoes.map((s, k) => ({ s, k })).filter(({ s, k }) => M.id !== 'fq' || k === 0 || save.cups[s.id] || save.cups[M.missoes[k - 1].id]);
const etapa = M => `${abertas(M).length} de ${M.missoes.length}`;
const banco = indices => indices.flatMap(m => abertas(MATERIAS[m]).flatMap(({ s, k }) => s.perguntas.filter(p => !COM_TEXTO.includes(p.som))
  .map(p => ({ p, nivel: k / Math.max(1, MATERIAS[m].missoes.length - 1) }))));
/* 12 perguntas da mais fácil (primeiras salas) para a mais difícil (últimas), mais reservas para trocar */
function escada(escolha) {
  const l = banco(indicesDe(escolha)).map(x => ({ ...x, o: x.nivel + Math.random() * .2 })).sort((a, b) => a.o - b.o);
  const qs = [], reservas = [];
  for (let i = 0; i < 12; i++) {
    const [a, b] = shuffle(l.slice(Math.floor(i * l.length / 12), Math.floor((i + 1) * l.length / 12)));
    qs.push(a.p); reservas.push((b || a).p);
  }
  return { qs, reservas };
}

const textoP = p => p.q || (p.p ? 'Que propriedade foi usada?' : 'Quanto dá?');
const pergunta = p => `<div class="card q"><p>${fmt(textoP(p))}</p>${p.m ? `<div class="math">${fmt(p.m)}</div>` : ''}${p.som ? '<button class="ver" data-a="cx" data-v="ouvir">🔊 Ouvir</button>' : ''}</div>`;
const respostas = (q, o) => `<div class="answers">${q.opts.map((x, n) => {
  const fora = (o.cortadas || []).includes(n);
  const classe = o.feito ? (x.ok ? 'ok' : n === o.sel ? 'no' : '') : n === o.sel ? 'sel' : '';
  return `<button class="ans ${classe}" data-a="cx" data-v="sel" data-n="${n}" ${o.feito || fora ? 'disabled' : ''}><span class="s" aria-hidden="true">${o.feito && x.ok ? '✓' : SHAPES[n]}</span><span>${fora ? '' : fmt(x.t)}</span></button>`;
}).join('')}</div>`;
const botao = (v, t, extra = '', classe = 'go') => `<button class="${classe}" data-a="cx" data-v="${v}" ${extra}>${t}</button>`;
const chips = (v, lista, atual, n = '') => `<div class="temas">${lista.map(([id, t]) => `<button type="button" data-a="cx" data-v="${v}" data-i="${id}" data-n="${n}" aria-pressed="${String(id) === String(atual)}">${t}</button>`).join('')}</div>`;

const PODERES_TRUNFO = [['raio', 3, '⚡ Raio Divino'], ['escudo', 6, '🛡 Escudo (automático)'], ['vento', 9, '🌪 Vento: troca']];
function avisoEtapa(escolha) {
  const M = indicesDe(escolha).map(i => MATERIAS[i]).find(M => M.id === 'fq'), n = M ? abertas(M).length : 0;
  return M && n < M.missoes.length ? `<p>🔒 Química: etapa ${etapa(M)}, até “${M.missoes[n - 1].nome}”. Ganha a taça dessa sala para abrir a seguinte.</p>` : '';
}

function cartoesConcursos() {
  const rec = save.rec || {};
  return `<h2>Outros jogos</h2><div class="banners">${Object.entries(CONCURSOS).map(([id, [nome, desc]]) =>
    `<button class="banner conc ${id}" data-a="cx" data-v="abrir" data-i="${id}"><span class="ico" aria-hidden="true">${{ milhao: '💰', trunfo: '🃏', grupo: '🎉', salto: '🏰', duelo: '👨‍👩‍👧', imperio: '🎲', hercules: '🦁' }[id]}</span><span><b>${nome}</b><small>${desc}</small>${rec[id] ? `<small>O teu recorde: ${moedas(rec[id])} moedas</small>` : ''}</span></button>`).join('')}</div>`;
}

function novoGrupo() {
  let t; try { t = localStorage.getItem('desafio-tarefas') } catch (e) {}
  const mat = String(MATERIAS.findIndex(M => materias().includes(M)));
  return { jogo: 'grupo', fase: 'montar', jogadores: [{ nome: conta.alcunha || '', mat }, { nome: '', mat: 'mix' }], rondas: 5, tarefas: t || TAREFAS.join('\n'), erro: '' };
}

function verConcurso() {
  const [nome, desc] = CONCURSOS[S.jogo];
  let h = topbar() + `<h2>${nome}</h2>`;
  if (S.jogo === 'grupo') return h + verGrupo();
  if (NOVOS[S.jogo]) return h + NOVOS[S.jogo].ver();
  const mil = S.jogo === 'milhao', salto = S.jogo === 'salto';
  if (salto && S.fase === 'jogar') return h + '<div id="salto"></div>';
  if (salto) {
    const g = save['aventura' + (conta.ano || 3)], ops = materias().map(M => [MATERIAS.indexOf(M), nomeM(M)]);
    if (ops.length > 1) ops.push(['mix', 'Tudo misturado']);
    const escolhas = (v, lista, atual) => `<div class="escolhas">${Object.entries(lista).map(([id, nome]) => `<button type="button" data-a="cx" data-v="${v}" data-i="${id}" aria-pressed="${id === atual}"><canvas width="72" height="74" data-sprite="${v}:${id}"></canvas>${Array.isArray(nome) ? nome[1] : nome}</button>`).join('')}</div>`;
    return h + (g ? botao('continuar', `Continuar no nível ${g.nivel + 1} com ${HEROIS[g.heroi]} (❤ ${g.vidas})`) : '')
      + `<div class="card form"><b>Quem joga?</b>${escolhas('heroi', Object.fromEntries(Object.entries(HEROIS).filter(([k]) => k !== 'cavaleiro' || lendaDe())), S.heroi)}<b>Quem vais salvar?</b>${escolhas('alvo', ALVOS, S.alvo)}<b>Matéria das perguntas</b>${chips('materia', ops, S.escolha)}${avisoEtapa(S.escolha)}
      ${lendaDe() ? `<b>Patamar</b>${chips('lendario', [['0', 'Normal'], ['1', 'Lendário: só difíceis, pontos a dobrar']], S.lendario ? '1' : '0')}` : ''}
      <p>Salta por baixo dos blocos para responder. <b>?</b> dá chaves (precisas de 3), <b>★</b> dá poderes, <b>♥</b> dá vidas e <b>✦</b> aumenta o limite de vidas. Errar num bloco <b>★</b>, <b>♥</b> ou <b>✦</b> não custa vidas, mas tens de ver a explicação antes de tentar outra vez. As bandeiras guardam o caminho, 25 moedas compram uma vida e no fim de cada nível há um chefe. O Velho Mago ajuda 2 vezes por nível. Salta em cima dos vilões: os fracos desaparecem e os fortes adormecem.</p></div>
      ${botao('comecar', g ? 'Começar de novo no nível 1' : 'Começar', '', g ? 'pill' : 'go')}`;
  }
  if (S.fase === 'montar') {
    const ops = materias().map(M => [MATERIAS.indexOf(M), nomeM(M)]);
    if (ops.length > 1) ops.push(['mix', 'Tudo misturado']);
    return h + Espetaculo.explicar(S.jogo) + `<div class="card form"><p>${desc}. Estas moedas são só de brincar e não contam para o ranking das salas.</p>
      <p>${mil ? 'Podes parar quando quiseres e ficas com o que já ganhaste. Se errares, desces até ao último patamar seguro (500 ou 8000).' : 'Cada trunfo corta uma resposta errada. Um erro custa 3 trunfos; se não os tiveres, cada trunfo em falta faz-te descer um degrau.'}</p>
      <b>Matéria</b>${chips('materia', ops, S.escolha)}${avisoEtapa(S.escolha)}</div>${botao('comecar', 'Começar')}`;
  }
  if (S.fase === 'fim') return h + `<div class="center"><h3>${S.titulo}</h3><div class="big">${moedas(S.premio)}</div><p>moedas${S.premio && S.premio >= S.antigo ? ' · é o teu recorde!' : ' · o teu recorde: ' + moedas(Math.max(S.antigo, S.premio))}</p>
    ${S.falhada ? `<div class="card falhas"><h3>Para rever</h3><div>${fmt(textoP(S.falhada))}<br>${S.falhada.m ? `<b>${fmt(S.falhada.m)}</b><br>` : ''}${fmt(S.falhada.e)}</div></div>` : ''}
    ${botao('abrir', 'Jogar outra vez', `data-i="${S.jogo}"`)}</div>`;
  const q = S.q, feito = S.feito;
  const degraus = (mil ? MILHOES : ARVORE.slice(1)).map((v, i) => {
    const aqui = mil ? i === S.i : i === S.nivel - 1;
    return `<li class="${aqui ? 'aqui' : ''} ${mil && SEGUROS.includes(i) ? 'seguro' : ''} ${(mil ? i < S.i : i < S.nivel - 1) ? 'ganho' : ''}">${moedas(v)}</li>`;
  }).reverse().join('');
  const poderes = mil ? '' : `<div class="ctl">${PODERES_TRUNFO.filter(([id, n]) => S.nivel >= n || S.poderes[id] !== undefined).map(([id, n, nome]) =>
    botao(id, nome, feito || S.poderes[id] || id === 'escudo' ? 'disabled' : '', '')).join('')}</div>`;
  const ajudas = mil ? `<div class="ctl">
      ${botao('metade', '✂️ Corta duas', S.ajudas.metade || feito ? 'disabled' : '', '')}
      ${botao('familia', '📞 Pergunta à família', S.ajudas.familia || feito ? 'disabled' : '', '')}
      ${botao('trocar', '🔁 Troca a pergunta', S.ajudas.trocar || feito ? 'disabled' : '', '')}</div>`
    : `<div class="ctl">${botao('trunfo', `🃏 Usar um trunfo (${S.trunfos})`, feito || !S.trunfos || S.cortadas.length > 2 ? 'disabled' : '', '')}
      ${botao('familia', '⭐ Super Trunfo', S.ajudas.familia || feito ? 'disabled' : '', '')}</div>` + poderes;
  const final = !feito ? (S.sel != null ? botao('final', 'É a minha resposta final') : '') + (mil && S.i ? botao('parar', `Parar e ficar com ${moedas(MILHOES[S.i - 1])}`, '', 'pill') : '')
    : `<div class="card fb" role="status"><h3>${S.certo ? 'Certo!' : mil ? 'Errado!' : S.escudado ? 'Errado, mas o Escudo segurou tudo!' : `Errado! −${S.gastos} ${S.gastos === 1 ? 'trunfo' : 'trunfos'}${S.desceu ? ` e desces ${S.desceu} ${S.desceu > 1 ? 'degraus' : 'degrau'}` : ''}`}</h3><div>${fmt(q.p.e)}</div>${botao('seguir', 'Continuar')}</div>`;
  return h + `<div class="bar"><b>Pergunta ${S.i + 1} de 12</b><b>${mil ? 'Vale ' + moedas(MILHOES[S.i]) : 'Tens ' + moedas(ARVORE[S.nivel])} moedas</b></div>
    ${Espetaculo.mesa(S.jogo, S)}
    <div class="concurso"><ol class="escada" aria-label="Escada de prémios">${degraus}</ol><div class="missoes">
    ${S.relogio != null ? `<div class="aviso" id="relogio">Chama alguém! ⏱ ${S.relogio} s</div>` : ''}
    ${pergunta(q.p)}${ajudas}${respostas(q, S)}${final}</div></div>`;
}

function verGrupo() {
  if (S.fase === 'montar') {
    const ops = [...materias().map(M => [MATERIAS.indexOf(M), nomeM(M)]), ['mix', 'Mistura']];
    return `<form class="card form" onsubmit="return false">${S.jogadores.map((j, i) => `<label for="j${i}">Jogador ${i + 1}</label><input id="j${i}" maxlength="16" value="${esc(j.nome)}">${chips('mat', ops, j.mat, i)}`).join('')}
      <div class="ctl">${botao('mais', '+ Jogador', S.jogadores.length > 5 ? 'disabled' : '', '')}${botao('menos', '− Jogador', S.jogadores.length < 3 ? 'disabled' : '', '')}</div>
      <p>Certa vale 3 pontos. Quem falha faz uma tarefa e o Mestre dá 0, 1 ou 2 pontos conforme a atuação.</p>
      <b>Perguntas a cada um</b>${chips('rondas', [[3, '3'], [5, '5'], [8, '8']], S.rondas)}
      <label for="tarefas">Tarefas para quem falha (uma por linha, muda à vontade)</label><textarea id="tarefas" rows="8">${esc(S.tarefas)}</textarea>
      <p class="erro" role="alert">${S.erro}</p></form>${botao('comecar', 'Começar')}`;
  }
  const j = S.jogadores[S.vez], ronda = Math.floor(S.turno / S.jogadores.length) + 1;
  const placar = `<div class="card"><table class="quadro">${[...S.jogadores].sort((a, b) => b.pontos - a.pontos).map(x => `<tr class="${x === j && S.fase !== 'fim' ? 'eu' : ''}"><td>${esc(x.nome)}</td><td>${x.pontos}</td></tr>`).join('')}</table></div>`;
  if (S.fase === 'fim') {
    const top = Math.max(...S.jogadores.map(x => x.pontos)), v = S.jogadores.filter(x => x.pontos === top).map(x => esc(x.nome));
    return `<div class="center"><div class="big">🏆</div><h3>${top ? v.join(' e ') + (v.length > 1 ? ' empataram!' : ' ganhou!') : 'Zero pontos para todos. O Mestre não perdoa!'}</h3></div>${placar}${botao('abrir', 'Jogar outra vez', 'data-i="grupo"')}`;
  }
  const cab = `<div class="bar"><b>Volta ${ronda} de ${S.rondas}</b><b>Vez de ${esc(j.nome)}</b></div>`;
  if (S.fase === 'passa') return cab + `<div class="center card"><h3>Agora joga ${esc(j.nome)}. Passa-lhe o aparelho.</h3>${botao('ver', 'Ver a minha pergunta')}</div>${placar}`;
  if (S.fase === 'tarefa') return cab + `<div class="center card tarefa"><h3>${esc(j.nome)}, tarefa!</h3><p class="poema">${esc(S.tarefa)}</p><b>Mestre, quanto vale?</b><div class="ctl">${[0, 1, 2].map(n => botao('feita', `${n} ${n === 1 ? 'ponto' : 'pontos'}`, `data-n="${n}"`, '')).join('')}</div>${botao('outra', 'Outra tarefa (só uma vez por jogo)', j.trocou ? 'disabled' : '', 'ver')}</div>${placar}`;
  const q = S.q;
  return cab + pergunta(q.p) + respostas(q, S) + (!S.feito ? (S.sel != null ? botao('final', 'Responder') : '')
    : `<div class="card fb" role="status"><h3>${S.certo ? 'Certo! +3 pontos' : 'Errado!'}</h3><div>${fmt(q.p.e)}</div>${botao('seguir', S.certo ? 'Próximo jogador' : 'Tirar uma tarefa')}</div>`) + placar;
}

let tictac = null;
const limpaPergunta = () => { clearInterval(tictac); Object.assign(S, { sel: null, feito: false, certo: false, cortadas: [], relogio: null }) };
const nova = p => { limpaPergunta(); S.escudado = false; S.q = prep(p) };
function acabar(premio, titulo) {
  clearInterval(tictac); Espetaculo.calar();
  S.fase = 'fim'; save.jogou = Date.now(); S.premio = premio; S.titulo = titulo;
  S.antigo = (save.rec || {})[S.jogo] || 0;
  save.rec = { ...save.rec, [S.jogo]: Math.max(S.antigo, premio) }; persist();
}
function tarefaNova(menos) {
  const l = S.tarefas.split('\n').map(x => x.trim()).filter(Boolean);
  const outras = l.filter(x => x !== menos);
  if (!S.monte || !S.monte.length) S.monte = shuffle(outras.length ? outras : l.length ? l : TAREFAS);
  return S.monte.pop();
}
/* guarda o que está escrito antes de redesenhar o ecrã */
function lerMontagem() {
  S.jogadores.forEach((j, i) => { const e = document.getElementById('j' + i); if (e) j.nome = e.value });
  const t = document.getElementById('tarefas'); if (t) S.tarefas = t.value;
}
function perguntaDoJogador() {
  const j = S.jogadores[S.vez];
  if (!j.monte.length) j.monte = shuffle(banco(indicesDe(j.mat)).map(x => x.p));
  nova(j.monte.pop()); S.fase = 'jogar';
}

function concurso(d) {
  const v = d.v;
  if (v === 'abrir') {
    clearInterval(tictac);
    S = { view: 'conc', ...(d.i === 'grupo' ? novoGrupo() : { jogo: d.i, fase: 'montar', heroi: 'cookie', alvo: 'gelo', escolha: String(MATERIAS.findIndex(M => materias().includes(M))) }) };
    render(); return scrollTo(0, 0);
  }
  if (S.view !== 'conc') return;
  if ((v === 'comecar' || v === 'continuar') && Avaliacao.pendente()) { S = { view: 'home' }; render(); return scrollTo(0, 0) }
  const grupo = S.jogo === 'grupo', mil = S.jogo === 'milhao';
  if (NOVOS[S.jogo]) {
    if (v === 'materia') S.escolha = d.i; else NOVOS[S.jogo].acao(v, d);
    render(); if (['comecar', 'seguir', 'avancar'].includes(v)) scrollTo(0, 0);
    return;
  }
  if (v === 'ouvir') return dizer(`voz/${S.q.p.som}.mp3`, () => {});
  if (grupo && S.fase === 'montar') lerMontagem();
  if (v === 'materia') S.escolha = d.i;
  if (v === 'heroi') S.heroi = d.i;
  if (v === 'alvo') S.alvo = d.i;
  if (v === 'lendario') S.lendario = d.i === '1';
  if (v === 'continuar') { const g = save['aventura' + (conta.ano || 3)]; if (g) Object.assign(S, { lendario: g.lendario, heroi: g.heroi, alvo: g.alvo, escolha: g.escolha, continuar: true, fase: 'jogar' }) }
  if (v === 'mat') S.jogadores[+d.n].mat = d.i;
  if (v === 'rondas') S.rondas = +d.i;
  if (v === 'mais') S.jogadores.push({ nome: '', mat: 'mix' });
  if (v === 'menos') S.jogadores.pop();
  if (v === 'comecar' && grupo) {
    const nomes = S.jogadores.map(j => esc(j.nome.trim()));
    if (nomes.some(n => !n) || new Set(nomes.map(n => n.toLowerCase())).size < nomes.length) S.erro = 'Cada jogador precisa de um nome diferente.';
    else {
      try { localStorage.setItem('desafio-tarefas', S.tarefas) } catch (e) {}
      S.jogadores = S.jogadores.map((j, i) => ({ nome: nomes[i], mat: j.mat, pontos: 0, monte: [], trocou: false }));
      Object.assign(S, { fase: 'passa', turno: 0, vez: 0, erro: '', monte: [] });
    }
  } else if (v === 'comecar' && S.jogo === 'salto') {
    save['aventura' + (conta.ano || 3)] = null; S.continuar = false; S.fase = 'jogar'; persist();
  } else if (v === 'comecar') {
    Object.assign(S, { ...escada(S.escolha), fase: 'jogar', i: 0, nivel: 0, trunfos: 7, ajudas: {}, poderes: {}, antes: 0, falhada: null });
    nova(S.qs[0]);
  }
  if (v === 'ver') perguntaDoJogador();
  if (v === 'sel' && !S.feito) S.sel = +d.n;
  if (v === 'final' && !S.feito && S.sel != null) {
    clearInterval(tictac); S.relogio = null;
    S.feito = true; S.certo = S.q.opts[S.sel].ok;
    if (grupo) { if (S.certo) S.jogadores[S.vez].pontos += 3 }
    else if (!S.certo) {
      S.falhada = S.q.p;
      if (!mil && S.nivel >= 6 && !S.poderes.escudo) { S.poderes.escudo = true; S.escudado = true; S.gastos = S.desceu = 0 }
      else if (!mil) { S.gastos = Math.min(3, S.trunfos); S.trunfos -= S.gastos; S.desceu = Math.min(3 - S.gastos, S.nivel); S.nivel -= S.desceu }
    } else if (!mil) S.nivel++;
    if (grupo) beep(S.certo ? [523, 659, 784] : [220, 165]);
    else { Espetaculo.calar(); Espetaculo.som(S.certo ? 'ganhar' : S.escudado ? 'poder' : 'perder') }
  }
  if (v === 'seguir' && S.feito) {
    if (grupo) {
      if (S.certo) proximo(); else { S.tarefa = tarefaNova(); S.fase = 'tarefa' }
    } else if (mil && !S.certo) {
      const seguro = [...SEGUROS].reverse().find(i => i < S.i);
      acabar(seguro == null ? 0 : MILHOES[seguro], 'Ficaste pelo caminho');
    } else if (S.i === 11) {
      acabar(mil ? MILHOES[11] : ARVORE[S.nivel], mil ? 'MILHÃO! Chegaste ao topo!' : S.nivel === 12 ? 'Topo da árvore!' : 'Fim do jogo');
      beep([523, 659, 784, 1047]);
    } else nova(S.qs[++S.i]);
  }
  if (v === 'regras') return Espetaculo.regras(S.jogo);
  if ((v === 'raio' && S.nivel >= 3 || v === 'metade' && !S.ajudas.metade) && !S.feito) { Espetaculo.trovao(); Espetaculo.som('raio') }
  if (v === 'raio' && !S.feito && S.nivel >= 3 && !S.poderes.raio) {
    S.poderes.raio = true; S.cortadas.push(...shuffle(S.q.opts.map((o, n) => n).filter(n => !S.q.opts[n].ok && !S.cortadas.includes(n))).slice(0, 2));
    if (S.cortadas.includes(S.sel)) S.sel = null;
  }
  if (v === 'vento' && !S.feito && S.nivel >= 9 && !S.poderes.vento) { S.poderes.vento = true; S.qs[S.i] = S.reservas[S.i]; nova(S.qs[S.i]); Espetaculo.som('poder') }
  if (v === 'parar' && mil && S.i && !S.feito) acabar(MILHOES[S.i - 1], 'Paraste a tempo');
  if (v === 'feita') { S.jogadores[S.vez].pontos += +d.n; proximo() }
  if (v === 'outra' && !S.jogadores[S.vez].trocou) { S.jogadores[S.vez].trocou = true; S.tarefa = tarefaNova(S.tarefa) }
  if (v === 'metade' && !S.ajudas.metade) {
    S.ajudas.metade = true;
    const erradas = shuffle(S.q.opts.map((o, n) => n).filter(n => !S.q.opts[n].ok && !S.cortadas.includes(n)));
    S.cortadas.push(...erradas.slice(0, 2)); if (S.cortadas.includes(S.sel)) S.sel = null;
  }
  if (v === 'trunfo' && S.trunfos && !S.feito) {
    const n = shuffle(S.q.opts.map((o, n) => n).filter(n => !S.q.opts[n].ok && !S.cortadas.includes(n)))[0];
    if (n != null) { S.trunfos--; S.cortadas.push(n); if (S.sel === n) S.sel = null }
  }
  if (v === 'trocar' && !S.ajudas.trocar) { S.ajudas.trocar = true; S.qs[S.i] = S.reservas[S.i]; nova(S.qs[S.i]) }
  if (v === 'familia' && !S.ajudas.familia) {
    S.ajudas.familia = true; S.relogio = 30;
    const eu = S;
    tictac = setInterval(() => {
      if (S !== eu || eu.relogio == null) return clearInterval(tictac);
      const el = document.getElementById('relogio');
      if (--eu.relogio <= 0) { clearInterval(tictac); eu.relogio = 0 }
      if (el) el.textContent = eu.relogio ? `Chama alguém! ⏱ ${eu.relogio} s` : 'Tempo! Agora decides tu.';
    }, 1000);
  }
  render();
  if (['comecar', 'continuar', 'seguir', 'feita', 'ver', 'parar'].includes(v)) scrollTo(0, 0);
  if (S.jogo === 'milhao' || S.jogo === 'trunfo') {
    if (v === 'final' && S.feito) { if (S.certo) Espetaculo.lancar(false); else if (!S.escudado) Espetaculo.lancar(true) }
    if (S.fase === 'jogar' && !S.feito && ['comecar', 'seguir', 'trocar', 'vento'].includes(v)) Espetaculo.pergunta(S.q);
  }
}
function proximo() {
  S.turno++; S.vez = S.turno % S.jogadores.length;
  S.fase = S.turno >= S.rondas * S.jogadores.length ? 'fim' : 'passa';
}

/* desenha os bonecos nos botões de escolha */
function desenharEscolhas() {
  document.querySelectorAll('[data-sprite]').forEach(e => {
    const [tipo, id] = e.dataset.sprite.split(':'), c = e.getContext('2d');
    if (tipo === 'heroi') heroi(c, id, 12, 16, 48, 50, 1, 0);
    else if (id === 'banda') { c.save(); c.translate(36, 74); c.scale(.75, .75); alvo(c, id, 0, -6); c.restore() }
    else alvo(c, id, 36, 70);
  });
}
