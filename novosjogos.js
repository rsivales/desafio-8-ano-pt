/* Três jogos: Duelo das Famílias, Império dos Tostões e Hércules e os Três Mundos */
const NOVOS = (() => {
  document.head.insertAdjacentHTML('beforeend', `<style>
.quadro-duelo{display:grid;gap:6px}.tira-duelo{display:flex;justify-content:space-between;gap:8px;background:#22265f;color:#fff;border:3px solid #ffd447;border-radius:12px;padding:10px 14px;font-weight:700}
.tira-duelo.aberta{background:#ffd447;color:#1c1f45}.tira-duelo.perdida{opacity:.65}
.palpite{display:flex;gap:8px}.palpite input{flex:1;min-width:0;font-size:18px;padding:12px;border-radius:12px;border:3px solid #ffd447}
.tabuleiro{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(5,64px);gap:3px;max-width:520px;margin:8px auto}
.casa{background:#fff;color:#1c1f45;border-radius:8px;border:3px solid #c9cbe8;font-size:10px;line-height:1.15;padding:2px;text-align:center;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between}
.casa.agora{border-color:#ffd447;box-shadow:0 0 10px #ffd447}.casa b{font-size:13px}.meio{grid-area:2/2/5/5;display:grid;place-items:center;text-align:center;color:#fff}
.dado{font-size:64px;line-height:1}
.arena{width:100%;max-width:560px;display:block;margin:8px auto;border-radius:18px;border:3px solid #0b0c24}
@media(prefers-reduced-motion:no-preference){
 .ataca{animation:ataca .6s ease-in-out}.fera-ataca{animation:fera .6s ease-in-out}.fera{animation:respira 2s ease-in-out infinite}.golpe{animation:golpe .7s ease-out forwards}
 .dado{animation:rola .5s ease-out}
 @keyframes ataca{45%{transform:translateX(110px)}}@keyframes fera{45%{transform:translateX(-110px)}}@keyframes golpe{from{opacity:1}to{opacity:0}}@keyframes rola{from{transform:rotate(-300deg) scale(.4);display:inline-block}}
}</style>`);
  const matPadrao = () => indicesDe(S.escolha);
  const escolhaMateria = () => { const ops = materias().map(M => [MATERIAS.indexOf(M), nomeM(M)]); if (ops.length > 1) ops.push(['mix', 'Tudo misturado']); return `<b>Matéria</b>${chips('materia', ops, S.escolha)}${avisoEtapa(S.escolha)}` };
  const tirar = () => { if (!S.monte || !S.monte.length) S.monte = shuffle(banco(matPadrao()).map(x => x.p)); return S.monte.pop() };
  const fim = () => `<div class="center"><h3>${S.titulo}</h3><div class="big">${moedas(S.premio)}</div>${botao('abrir', 'Jogar outra vez', `data-i="${S.jogo}"`)}</div>`;

  /* ---------- Duelo das Famílias ---------- */
  /* cada resposta: [o que aparece, pontos, ...palavras aceites] */
  const Q = (sala, q, ...r) => ({ sala, q, r: r.map(x => x.split('|')).map(([t, p, ...a]) => ({ t, p: +p, a: [t, ...a] })) });
  const QUADROS = [
    Q('fq-corpusculos', 'Diz um estado físico da matéria', 'Sólido|40', 'Líquido|35', 'Gasoso|25|gás'),
    Q('fq-corpusculos', 'Diz uma mudança de estado físico', 'Fusão|30|fundir|derreter', 'Vaporização|25|evaporação|ebulição|evaporar|ferver', 'Solidificação|20|solidificar|congelar', 'Condensação|15|condensar|liquefação', 'Sublimação|10|sublimar'),
    Q('fq-corpusculos', 'O que acontece aos corpúsculos quando a temperatura sobe?', 'Agitam-se mais|60|agitação|movem-se mais|mais depressa|mais rápido|vibram mais', 'Afastam-se|40|ficam mais afastados|mais espaço'),
    Q('fq-corpusculos', 'Diz uma coisa que caracteriza um sólido', 'Forma própria|45|forma', 'Volume próprio|30|volume', 'Corpúsculos juntos|25|juntos|muito juntos|arrumados|organizados'),
    Q('fq-gases', 'Diz uma grandeza que descreve um gás', 'Pressão|40', 'Volume|35', 'Temperatura|25'),
    Q('fq-gases', 'Como podes aumentar a pressão de um gás num recipiente?', 'Diminuir o volume|40|apertar|comprimir|menos volume|menos espaço', 'Aquecer|35|aumentar a temperatura|mais temperatura', 'Meter mais gás|25|mais gás|mais corpúsculos|mais moléculas'),
    Q('fq-gases', 'Diz um objeto que tem um gás sob pressão', 'Balão|35', 'Pneu|30|pneus', 'Botija de gás|20|botija', 'Lata de spray|15|spray|aerossol'),
    Q('fq-atomos', 'Diz uma partícula que faz parte do átomo', 'Protão|40|protões', 'Eletrão|35|eletrões|electrão', 'Neutrão|25|neutrões'),
    Q('fq-atomos', 'Diz um elemento químico', 'Oxigénio|30', 'Hidrogénio|25', 'Carbono|20', 'Ferro|15', 'Azoto|10|nitrogénio'),
    Q('fq-atomos', 'Diz uma zona do átomo', 'Núcleo|60', 'Nuvem eletrónica|40|nuvem'),
    Q('fq-moleculas', 'Diz uma substância feita de moléculas', 'Água|40|h2o', 'Oxigénio|25|o2', 'Dióxido de carbono|20|co2', 'Amoníaco|10|nh3', 'Metano|5|ch4'),
    Q('fq-moleculas', 'Diz um elemento que entra na molécula de água', 'Hidrogénio|55', 'Oxigénio|45'),
    Q('fq-moleculas', 'Como se chama uma substância conforme os elementos que tem?', 'Elementar|50|substância elementar|simples', 'Composta|50|substância composta|composto'),
    Q('fq-ioes', 'Diz um tipo de ião', 'Catião|55|positivo|catiões', 'Anião|45|negativo|aniões'),
    Q('fq-ioes', 'Diz um ião positivo', 'Sódio|40|na+', 'Cálcio|25|ca2+', 'Potássio|20|k+', 'Magnésio|15|mg2+'),
    Q('fq-ioes', 'Diz um ião negativo', 'Cloreto|45|cl-', 'Hidróxido|25|oh-', 'Sulfato|20', 'Nitrato|10'),
    Q('fq-sais', 'Diz um sal que conheças', 'Cloreto de sódio|50|sal de cozinha|nacl', 'Carbonato de cálcio|30|calcário', 'Sulfato de cobre|20'),
    Q('fq-sais', 'Numa substância iónica há...', 'Catiões|50|iões positivos', 'Aniões|50|iões negativos'),
    Q('fq-reacoes', 'O que há numa reação química?', 'Reagentes|55|reagente', 'Produtos|45|produto'),
    Q('fq-reacoes', 'Diz um sinal de que houve uma reação química', 'Mudança de cor|35|cor', 'Libertação de gás|30|gás|bolhas', 'Formação de um sólido|20|sólido|precipitado', 'Calor ou luz|15|calor|luz|chama'),
    Q('fq-acerto', 'O que se conserva numa reação química?', 'Massa|55', 'Número de átomos|45|átomos'),
    Q('fq-combustao', 'Do que precisa uma combustão?', 'Combustível|40', 'Comburente|35|oxigénio|ar', 'Energia de ativação|25|calor|faísca|chama|ignição'),
    Q('fq-combustao', 'Diz um produto de uma combustão', 'Dióxido de carbono|45|co2', 'Água|35|vapor de água', 'Monóxido de carbono|20|co'),
    Q('fq-acidos', 'Diz uma coisa ácida que tenhas em casa', 'Limão|35|sumo de limão|laranja', 'Vinagre|35|ácido acético', 'Refrigerante de cola|20|cola|refrigerante', 'Iogurte|10'),
    Q('fq-acidos', 'Diz um indicador ou forma de medir o pH', 'Tornesol|35', 'Fenolftaleína|30', 'Indicador universal|20|universal', 'Medidor de pH|15|medidor|sensor'),
    Q('fq-neutralizacao', 'O que se forma numa neutralização?', 'Sal|55', 'Água|45'),
    Q('fq-neutralizacao', 'Onde se corrige o pH no dia a dia?', 'Piscinas|35|piscina', 'Solos|30|solo|terra|agricultura', 'Estômago|20|antiácido|azia', 'Aquários|15|aquário|lago'),
    Q('fq-precipitacao', 'Diz uma coisa feita de carbonato de cálcio', 'Estalactites|30|estalactite|estalagmite|gruta', 'Conchas|30|concha', 'Calcário|25|rocha|mármore', 'Corais|15|coral'),
    Q('fq-precipitacao', 'Que problema traz a água dura?', 'Calcário nas máquinas|45|calcário|máquinas', 'Pouca espuma|30|espuma|sabão', 'Canos entupidos|25|canos|tubagens'),
    Q('fq-velocidade', 'O que faz uma reação ir mais depressa?', 'Aumentar a temperatura|35|temperatura|calor|aquecer', 'Catalisador|25|enzima', 'Aumentar a concentração|20|concentração', 'Pedaços mais pequenos|20|superfície|pó|triturar'),
    Q('fq-velocidade', 'Como se conservam alimentos?', 'Frio|45|frigorífico|congelar', 'Sal|25|salgar', 'Açúcar|15|compota', 'Vinagre|15|picles|conservantes')
  ];
  const simples = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9+\- ]/g, ' ').replace(/\s+/g, ' ').trim();
  const acerta = (palpite, aceites) => { const g = ' ' + simples(palpite) + ' '; return aceites.some(a => { const x = simples(a); return g === ' ' + x + ' ' || g === ' ' + x + 's ' || x.length > 3 && g.includes(' ' + x + ' ') }) };
  const quadrosAbertos = () => { const M = MATERIAS.find(M => M.id === 'fq'), ids = M && materias().includes(M) ? abertas(M).map(x => x.s.id) : []; return QUADROS.filter(q => ids.includes(q.sala)) };
  function novaRonda() {
    const usados = S.usados, livres = quadrosAbertos().filter(q => !usados.includes(q.q));
    const quadro = shuffle(livres.length ? livres : quadrosAbertos())[0]; usados.push(quadro.q);
    Object.assign(S, { quadro, abertas: [], erros: 0, roubo: false, acabou: false, vez: S.ronda % 2, bolo: 0, msg: '' });
    Espetaculo.falar(quadro.q);
  }
  const duelo = {
    ver() {
      if (!quadrosAbertos().length) return `<div class="card"><p>O Duelo das Famílias ainda só tem quadros de Química do 8.º ano.</p></div>`;
      if (S.fase === 'montar') return `<div class="card form"><p>Duas equipas, quatro rondas. Cada quadro esconde respostas: escreve uma de cada vez. Ao terceiro erro, a outra equipa pode roubar os pontos com um só palpite.</p>
        <label for="eq0">Equipa 1</label><input id="eq0" maxlength="16" value="Os Átomos"><label for="eq1">Equipa 2</label><input id="eq1" maxlength="16" value="Os Iões"></div>${botao('comecar', 'Começar')}`;
      const placar = `<div class="bar" id="premio">${S.equipas.map((e, i) => `<b>${i === S.vez && !S.acabou && S.fase === 'jogar' ? '▶ ' : ''}${esc(e.nome)}: ${e.pontos}</b>`).join('')}</div>`;
      if (S.fase === 'fim') return placar + fim();
      return placar + `<div class="card q"><p>Ronda ${S.ronda + 1} de 4 · ${S.quadro.q}</p></div>
        <div class="quadro-duelo">${S.quadro.r.map((r, i) => { const a = S.abertas.includes(i); return `<div class="tira-duelo ${a ? 'aberta' : S.acabou ? 'perdida' : ''}"><span>${a || S.acabou ? r.t : i + 1 + '. ???'}</span><span>${a || S.acabou ? r.p : ''}</span></div>` }).join('')}</div>
        <p class="center">${'❌'.repeat(S.erros)} ${S.msg}</p>` + (S.acabou ? botao('seguir', S.ronda === 3 ? 'Ver quem ganhou' : 'Próxima ronda')
          : `<p class="center"><b>${S.roubo ? 'Roubo! ' : ''}Joga a equipa ${esc(S.equipas[S.vez].nome)}</b></p><div class="palpite"><input id="palpite" autocomplete="off" placeholder="Escreve a resposta"><button class="go" data-a="cx" data-v="palpite">Dizer</button></div>`);
    },
    acao(v) {
      if (v === 'comecar') { S.equipas = [0, 1].map(i => ({ nome: document.getElementById('eq' + i).value.trim() || 'Equipa ' + (i + 1), pontos: 0 })); Object.assign(S, { fase: 'jogar', ronda: 0, usados: [] }); return novaRonda() }
      if (v === 'seguir' && S.acabou) {
        if (S.ronda === 3) { const [a, b] = S.equipas; return acabar(Math.max(a.pontos, b.pontos), a.pontos === b.pontos ? 'Empate!' : `Ganhou a equipa ${esc((a.pontos > b.pontos ? a : b).nome)}!`) }
        S.ronda++; return novaRonda();
      }
      if (v !== 'palpite' || S.acabou) return;
      const dito = document.getElementById('palpite').value; if (!simples(dito)) return;
      const i = S.quadro.r.findIndex((r, i) => !S.abertas.includes(i) && acerta(dito, r.a));
      const fecha = quem => { S.equipas[quem].pontos += S.bolo; S.acabou = true };
      if (i >= 0) {
        S.abertas.push(i); S.bolo += S.quadro.r[i].p; S.msg = 'Está no quadro!'; Espetaculo.som('ganhar');
        if (S.roubo || S.abertas.length === S.quadro.r.length) { fecha(S.vez); Espetaculo.lancar(false) }
      } else {
        Espetaculo.som('perder');
        if (S.roubo) { S.msg = 'O roubo falhou. Os pontos ficam onde estavam.'; fecha(1 - S.vez) }
        else if (++S.erros >= 3) { S.roubo = true; S.vez = 1 - S.vez; S.msg = 'Três erros!' }
        else S.msg = 'Não está no quadro.';
      }
    }
  };

  /* ---------- Império dos Tostões ---------- */
  const RUAS = ['Rua do Átomo', 'Beco do Eletrão', 'Largo da Molécula', 'Avenida do Gás', 'Travessa do Ião', 'Praça dos Sais', 'Rua da Reação', 'Cais da Balança', 'Alto da Chama', 'Jardim do Cristal', 'Torre do Ouro'];
  const CASAS = ['P', 0, 1, 'S', 2, 3, 4, 'I', 5, 6, 'S', 7, 'D', 8, 9, 10].map(x => typeof x === 'number' ? { t: 'rua', nome: RUAS[x], preco: 100 + x * 20 } : { t: x, nome: { P: 'Partida +200', S: 'Sorte', I: 'Imposto −100', D: 'Descanso' }[x] });
  const LUGAR = [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [5, 4], [5, 3], [5, 2], [5, 1], [4, 1], [3, 1], [2, 1]];
  const PEAO = ['🔴', '🔵', '🟢', '🟣'];
  const renda = (i, nivel) => Math.round(CASAS[i].preco * .4 * (1 + nivel));
  const valor = n => S.j[n].saldo + Object.entries(S.donos).filter(([, d]) => d.n === n).reduce((a, [i]) => a + CASAS[i].preco, 0);
  function passar() {
    S.falta = null; S.q = null; S.dado = 0;
    if (S.j.some(j => j.saldo < 0) || S.turno + 1 >= 8 * S.j.length) {
      const ordem = S.j.map((j, n) => n).sort((a, b) => valor(b) - valor(a));
      Espetaculo.falar('Fim do jogo!'); return acabar(Math.max(0, valor(ordem[0])), S.j[ordem[0]].nome === 'Tu' ? 'Ganhaste!' : `Ganhou ${esc(S.j[ordem[0]].nome)}!`);
    }
    S.turno++; S.vez = S.turno % S.j.length; S.msg = '';
    if (S.j[S.vez].cpu) jogarCpu();
  }
  /* anda e devolve true se a casa pede pergunta */
  function lancarDado() {
    const j = S.j[S.vez]; S.dado = 1 + Math.floor(Math.random() * 6);
    const ate = j.pos + S.dado; if (ate >= 16) j.saldo += 200; j.pos = ate % 16;
    const c = CASAS[j.pos];
    S.msg = `${j.nome} tirou ${S.dado} e chegou a ${c.nome}.`;
    if (c.t === 'I') j.saldo -= 100;
    if (c.t === 'S') { const [t, n] = shuffle([['Achaste um mealheiro', 150], ['Vendeste limonada', 80], ['Partiste um frasco no laboratório', -80], ['Prémio de ciências', 120], ['Multa da biblioteca', -50]])[0]; j.saldo += n; S.msg += ` ${t}: ${n > 0 ? '+' : ''}${n}.`; Espetaculo.som(n > 0 ? 'ganhar' : 'perder') }
    if (c.t !== 'rua') return false;
    const d = S.donos[j.pos];
    return !!d || j.saldo >= c.preco;
  }
  function resolver(certo) {
    const j = S.j[S.vez], c = CASAS[j.pos], d = S.donos[j.pos];
    if (!d) { if (certo) { j.saldo -= c.preco; S.donos[j.pos] = { n: S.vez, nivel: 0 }; return `${j.nome} comprou ${c.nome} por ${c.preco}.` } return `${c.nome} continua à venda.` }
    if (d.n === S.vez) { if (certo && d.nivel < 3) { d.nivel++; return `A renda de ${c.nome} subiu para ${renda(j.pos, d.nivel)}.` } return 'Nada muda.' }
    const r = Math.round(renda(j.pos, d.nivel) * (certo ? .5 : 1)); j.saldo -= r; S.j[d.n].saldo += r; return `${j.nome} pagou ${r} de renda a ${S.j[d.n].nome}.`;
  }
  function jogarCpu() {
    const pede = lancarDado(); const chegada = S.msg;
    S.msg = chegada + (pede ? ' ' + resolver(Math.random() < .6) : ''); S.falta = 'seguir';
  }
  const imperio = {
    ver() {
      if (S.fase === 'montar') return Espetaculo.explicar('minel') + `<div class="card form">${escolhaMateria()}<b>Quantos jogam?</b>${chips('quantos', [[1, '1 (contra o Minel)'], [2, '2'], [3, '3'], [4, '4']], S.quantos || 1)}</div>${botao('comecar', 'Começar')}`;
      const placar = `<div class="card" id="premio"><table class="quadro">${S.j.map((j, n) => `<tr class="${n === S.vez ? 'eu' : ''}"><td>${PEAO[n]} ${esc(j.nome)}</td><td>${j.saldo} tostões${S.fase === 'fim' ? ` · com as ruas: ${valor(n)}` : ''}</td></tr>`).join('')}</table></div>`;
      if (S.fase === 'fim') return placar + fim();
      const j = S.j[S.vez];
      const tab = `<div class="tabuleiro">${CASAS.map((c, i) => { const d = S.donos[i]; return `<div class="casa ${i === j.pos ? 'agora' : ''}" style="grid-area:${LUGAR[i][0]}/${LUGAR[i][1]}"><span>${c.nome}</span><b>${S.j.map((x, n) => x.pos === i ? PEAO[n] : '').join('')}</b><span>${c.t !== 'rua' ? '' : d ? `${PEAO[d.n]} ${'🏠'.repeat(d.nivel)}` : c.preco}</span></div>` }).join('')}
        <div class="meio"><div><div class="dado">${S.dado ? '⚀⚁⚂⚃⚄⚅'[S.dado - 1] || '⚀' : '🎲'}</div><b>Volta ${Math.floor(S.turno / S.j.length) + 1} de 8</b></div></div></div>`;
      const q = S.q;
      return placar + tab + `<p class="center" aria-live="polite">${S.msg}</p>` + (q ? `${pergunta(q.p)}${respostas(q, S)}${S.feito ? `<div class="card fb"><h3>${S.certo ? 'Certo!' : 'Errado!'}</h3><div>${fmt(q.p.e)}</div>${botao('seguir', 'Continuar')}</div>` : ''}`
        : S.falta ? botao('seguir', 'Continuar') : botao('dado', `🎲 Lançar o dado (${esc(j.nome)})`));
    },
    acao(v, d) {
      if (v === 'regras') return Espetaculo.regras('minel');
      if (v === 'quantos') S.quantos = +d.i;
      if (v === 'comecar') {
        const n = S.quantos || 1, j = Array.from({ length: n }, (_, i) => ({ nome: n === 1 ? conta.alcunha || 'Tu' : 'Jogador ' + (i + 1), saldo: 1000, pos: 0 }));
        if (n === 1) j.push({ nome: 'Minel', saldo: 1000, pos: 0, cpu: true });
        return Object.assign(S, { fase: 'jogar', j, donos: {}, turno: 0, vez: 0, dado: 0, msg: '', q: null, falta: null, monte: [] });
      }
      if (v === 'dado' && !S.q && !S.falta) {
        if (lancarDado()) { limpaPergunta(); S.q = prep(tirar()); Espetaculo.pergunta(S.q) } else S.falta = 'seguir';
      }
      if (v === 'sel' && S.q && !S.feito) {
        S.sel = +d.n; S.feito = true; S.certo = S.q.opts[S.sel].ok; Espetaculo.calar(); Espetaculo.som(S.certo ? 'ganhar' : 'perder');
        S.msg = resolver(S.certo); if (S.certo) Espetaculo.lancar(false);
      }
      if (v === 'seguir' && (S.falta || S.feito)) { limpaPergunta(); passar() }
    }
  };

  /* ---------- Hércules e os Três Mundos ---------- */
  const olho = (x, y, c = '#fff') => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x - 1}" cy="${y}" r="2.5" fill="#111"/>`;
  const cabeca = (x, y, c) => `<path d="M${x + 10} 190Q${x + 30} ${y + 40} ${x} ${y}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/><ellipse cx="${x - 6}" cy="${y}" rx="18" ry="12" fill="${c}"/>${olho(x - 10, y - 3, '#ffe14d')}<path d="M${x - 22} ${y + 5}l5 9 4-8z" fill="#fff"/>`;
  const quadrupede = (c, extra = '') => `<ellipse cx="295" cy="165" rx="52" ry="30" fill="${c}"/><path d="M262 180v32M285 188v26M312 188v26M335 180v32" stroke="${c}" stroke-width="13" stroke-linecap="round"/><path d="M344 160q30-6 22-38" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>${extra}`;
  const FERAS = [
    ['Leão de Nemeia', 0, 3, quadrupede('#d99a34', `<circle cx="248" cy="138" r="34" fill="#8a4b12"/><circle cx="248" cy="140" r="22" fill="#e8b055"/>${olho(240, 133)}${olho(256, 133)}<path d="M240 150q8 10 16 0z" fill="#5b1c1c"/>`)],
    ['Hidra de Lerna', 0, 4, `<ellipse cx="300" cy="195" rx="48" ry="24" fill="#3f8f4f"/>${cabeca(240, 120, '#4fa860')}${cabeca(285, 80, '#5cbb6c')}${cabeca(330, 112, '#4fa860')}`],
    ['Javali de Erimanto', 0, 4, quadrupede('#5a4038', `<circle cx="248" cy="160" r="28" fill="#6d4d42"/><ellipse cx="226" cy="170" rx="13" ry="10" fill="#c08a80"/><path d="M234 178q-14 14-26-6M252 182q2 18-14 14" fill="none" stroke="#fff" stroke-width="5"/>${olho(246, 150, '#ff6b6b')}`)],
    ['Cérbero', 1, 4, quadrupede('#2d2a3a', [[232, 130], [268, 108], [304, 130]].map(([x, y]) => `<path d="M${x - 18} ${y - 10}l4-22 10 16zM${x + 18} ${y - 10}l-4-22-10 16z" fill="#2d2a3a"/><circle cx="${x}" cy="${y}" r="21" fill="#3d3950"/>${olho(x - 7, y - 4, '#ff5a3c')}${olho(x + 7, y - 4, '#ff5a3c')}<path d="M${x - 10} ${y + 8}l5 8 5-7 5 7 5-8z" fill="#fff"/>`).join(''))],
    ['Medusa', 1, 5, `<path d="M300 120q-40 40-26 100h58q14-60-32-100z" fill="#4d6b3c"/>${Array.from({ length: 7 }, (_, i) => `<path d="M300 100q${-50 + i * 17}-20 ${-48 + i * 16}-${38 - Math.abs(i - 3) * 6}" fill="none" stroke="#7fc35a" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cx="300" cy="105" r="27" fill="#b7d89a"/>${olho(290, 100, '#ffe14d')}${olho(310, 100, '#ffe14d')}<path d="M290 118q10 7 20 0" fill="none" stroke="#33431f" stroke-width="3"/>`],
    ['Minotauro', 1, 5, `<path d="M270 130h60l14 55-18 4-6-26v56h-16l-4-34-4 34h-16v-56l-8 26-18-4z" fill="#7a4a2c"/><circle cx="300" cy="105" r="28" fill="#8d5a37"/><path d="M276 90q-34-4-26-38q6 22 34 24zM324 90q34-4 26-38q-6 22-34 24z" fill="#efe6cf"/><ellipse cx="300" cy="120" rx="16" ry="11" fill="#c99b7d"/><circle cx="300" cy="129" r="6" fill="none" stroke="#ffd447" stroke-width="3"/>${olho(289, 100, '#ff5a3c')}${olho(311, 100, '#ff5a3c')}`],
    ['Harpia das Nuvens', 2, 5, `<path d="M290 120q-70-70-86 4q34-14 44 10q14-20 42-4zM310 120q70-70 76 4q-26-14-36 10q-14-20-40-4z" fill="#8b6fc4"/><ellipse cx="300" cy="150" rx="22" ry="40" fill="#6d55a5"/><circle cx="300" cy="100" r="22" fill="#f0c9a8"/><path d="M280 94q20-30 40 0q-20-8-40 0z" fill="#3a2250"/>${olho(292, 100)}${olho(308, 100)}<path d="M290 186l-8 20M310 186l8 20" stroke="#ffd447" stroke-width="6"/>`],
    ['Quimera', 2, 6, quadrupede('#b5562e', `<circle cx="248" cy="136" r="30" fill="#7d2f17"/><circle cx="248" cy="138" r="20" fill="#d9822f"/>${olho(240, 132)}${olho(256, 132)}<path d="M366 122q-18-16 4-22q14 6 4 20z" fill="#5cbb6c"/><path class="chama" d="M224 150q-46-4-58 14q34-4 30 12q22-12 30-12z" fill="#ff8a1f"/>`)],
    ['Tifão, o Gigante das Tempestades', 2, 7, `<path d="M250 210q-20-110 50-150q70 40 50 150z" fill="#3b4a7a"/><circle cx="300" cy="75" r="36" fill="#56679e"/><path d="M272 52l-12-32 28 20zM328 52l12-32-28 20z" fill="#c9d4ff"/>${olho(286, 70, '#ffe14d')}${olho(314, 70, '#ffe14d')}<path d="M280 92q20 14 40 0z" fill="#111"/><path d="M255 130q-55 10-58 50M345 130q45 0 44 46" fill="none" stroke="#56679e" stroke-width="18" stroke-linecap="round"/>`]
  ];
  const MUNDOS = [['A Terra dos Trabalhos', '#6bb7e8', '#4e8a3c', '<circle cx="60" cy="45" r="22" fill="#ffe14d"/><path d="M90 210l70-110 70 110z" fill="#7a9a6a"/>'],
    ['O Submundo', '#2a0f2e', '#3d1a1a', '<path d="M0 0h400L370 40 340 10 300 55 260 12 200 45 150 8 100 50 50 15 0 40z" fill="#140716"/><path class="chama" d="M30 215q20-50 30 0zM370 215q-18-60-32 0z" fill="#ff6a1f"/>'],
    ['O Olimpo', '#1c2560', '#dfe6ff', '<path d="M30 100h14v110H30zM80 80h14v130H80zM130 100h14v110h-14zM22 90h130l-65-40z" fill="#f4f0e0"/><circle cx="200" cy="35" r="3" fill="#fff"/><circle cx="360" cy="60" r="3" fill="#fff"/><circle cx="260" cy="20" r="2" fill="#fff"/>']];
  const HEROI = `<path d="M62 145q-26 30-14 66l30-6z" fill="#b8322f"/><path d="M68 140h40l8 44h-56z" fill="#c98a3a"/><path d="M74 184l-6 32M102 184l6 32" stroke="#e8b48a" stroke-width="13" stroke-linecap="round"/><path d="M70 148l-14 30M108 148l28 8" stroke="#e8b48a" stroke-width="12" stroke-linecap="round"/><circle cx="88" cy="120" r="19" fill="#e8b48a"/><path d="M68 118q2-26 24-22q20 2 18 22q-8-12-22-10t-20 10z" fill="#5a3418"/><path d="M76 130q12 16 24 0q-12 5-24 0z" fill="#5a3418"/>${olho(95, 119)}<path d="M134 160l34-42q12-6 16 4q2 8-8 14l-34 30z" fill="#8a5a2b"/>`;
  const arena = () => { const [nome, mundo, , fera] = FERAS[S.n], [, ceu, chao, fundo] = MUNDOS[mundo];
    return `<svg class="arena" id="premio" viewBox="0 0 400 240" role="img" aria-label="Hércules contra ${nome}"><rect width="400" height="240" fill="${ceu}"/>${fundo}<path d="M0 206q200-16 400 0v34H0z" fill="${chao}"/>
      <g class="${S.golpe === 'heroi' ? 'ataca' : ''}">${HEROI}</g><g class="${S.golpe === 'fera' ? 'fera-ataca' : ''}"><g class="fera" style="transform-origin:300px 210px">${fera}</g></g>
      ${S.golpe ? `<path class="golpe" transform="translate(${S.golpe === 'heroi' ? 270 : 90} 130)" d="M0-34L9-9 34 0 9 9 0 34-9 9-34 0-9-9z" fill="#fff6a8"/>` : ''}</svg>` };
  function proximaPergunta() { limpaPergunta(); S.golpe = null; S.q = prep(tirar()); Espetaculo.pergunta(S.q) }
  function combate() { const f = FERAS[S.n]; Object.assign(S, { fase: 'jogar', vida: f[2], coracoes: 4, seguidas: 0, pele: S.n >= 1, raio: S.n >= 3, golpe: null }); proximaPergunta() }
  const hercules = {
    ver() {
      const guardado = Math.min(save.hercules || 0, FERAS.length - 1);
      if (S.fase === 'montar') return `<div class="card form"><p>Nove monstros, três mundos. Cada resposta certa é um golpe; cada erro, o monstro ataca. Três certas seguidas dão um golpe a dobrar. Vencer o Leão dá-te a pele que trava um ataque. Vencer o Javali dá-te o Raio de Zeus.</p>${escolhaMateria()}</div>
        ${guardado ? botao('comecar', `Continuar: ${FERAS[guardado][0]}`, 'data-i="continuar"') : ''}${botao('comecar', guardado ? 'Começar do princípio' : 'Começar', 'data-i="novo"', guardado ? 'pill' : 'go')}`;
      if (S.fase === 'fim') return fim();
      const [nome, mundo, total] = FERAS[S.n], q = S.q;
      const barra = `<div class="bar"><b>${MUNDOS[mundo][0]}</b><b>${'❤'.repeat(S.coracoes)}${S.pele ? ' 🦁' : ''}</b></div><div class="bar"><b>${nome}</b><b>${'🟥'.repeat(S.vida)}${'⬛'.repeat(total - S.vida)}</b></div>`;
      if (S.fase === 'venceu') return barra + arena() + `<div class="center card"><h3>${nome} foi derrotado!</h3>${S.n === 0 ? '<p>Ganhaste a pele do leão.</p>' : S.n === 2 ? '<p>Zeus dá-te o seu raio.</p>' : ''}${botao('avancar', 'Próximo monstro')}</div>`;
      return barra + arena() + pergunta(q.p) + (S.raio && !S.feito ? botao('raio', '⚡ Raio de Zeus: apaga duas', '', 'pill') : '') + respostas(q, S)
        + (S.feito ? `<div class="card fb"><h3>${S.msg}</h3><div>${fmt(q.p.e)}</div>${botao('seguir', 'Continuar')}</div>` : '');
    },
    acao(v, d) {
      if (v === 'comecar') { S.n = d.i === 'continuar' ? Math.min(save.hercules, FERAS.length - 1) : 0; S.monte = []; S.pontos = S.n * 100; return combate() }
      if (v === 'raio' && S.raio && !S.feito) { S.raio = false; S.golpe = null; S.cortadas = shuffle(S.q.opts.map((o, n) => n).filter(n => !S.q.opts[n].ok)).slice(0, 2); Espetaculo.trovao(); Espetaculo.som('raio') }
      if (v === 'sel' && S.fase === 'jogar' && !S.feito) {
        S.sel = +d.n; S.feito = true; S.certo = S.q.opts[S.sel].ok; Espetaculo.calar();
        if (S.certo) {
          const dobro = ++S.seguidas % 3 === 0; S.vida = Math.max(0, S.vida - (dobro ? 2 : 1)); S.pontos += dobro ? 30 : 20; S.golpe = 'heroi'; S.msg = dobro ? 'Fúria! Golpe a dobrar!' : 'Acertaste em cheio!'; Espetaculo.som(dobro ? 'poder' : 'ganhar');
        } else {
          S.seguidas = 0; S.golpe = 'fera';
          if (S.pele) { S.pele = false; S.msg = 'A pele do leão travou o ataque!'; Espetaculo.som('poder') } else { S.coracoes--; S.msg = `${FERAS[S.n][0]} atacou!`; Espetaculo.som('perder') }
        }
      }
      if (v === 'seguir' && S.feito) {
        if (!S.vida) {
          S.fase = 'venceu'; S.golpe = null; save.hercules = S.n + 1; persist(); Espetaculo.lancar(false); Espetaculo.som('ganhar');
          if (S.n === FERAS.length - 1) { save.hercules = 0; acabar(S.pontos, 'Venceste os três mundos! Hércules é uma lenda.') }
        } else if (!S.coracoes) acabar(S.pontos, `${FERAS[S.n][0]} venceu desta vez. Podes continuar neste monstro.`);
        else proximaPergunta();
      }
      if (v === 'avancar' && S.fase === 'venceu') { S.n++; combate() }
    }
  };
  addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'palpite') document.querySelector('[data-v="palpite"]').click() });
  return { duelo, imperio, hercules };
})();
