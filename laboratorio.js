/*
  O LABORATÓRIO DO DR. FRANKENSTEIN · as atividades práticas, em simulação.
  Cada experiência: escolher material e proteção, prever, experimentar e concluir.
  Desenhos originais. Nas opções, a PRIMEIRA é a certa.
*/
(() => {
const T = 'stroke="#16122b" stroke-width="3" stroke-linejoin="round"';
const DOUTOR = `<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M14 130 Q20 80 60 76 Q100 80 106 130Z" fill="#eef2fb" ${T}/><path d="M48 78 L60 104 L72 78Z" fill="#7a2f45" ${T}/><ellipse cx="60" cy="50" rx="24" ry="27" fill="#eec3a0" ${T}/>
<path d="M34 46 Q24 22 42 22 Q40 8 60 14 Q74 4 78 20 Q98 20 86 48 Q78 30 62 34 Q46 28 34 46Z" fill="#c8641f" ${T}/><g fill="#bfe9ff" ${T}><circle cx="50" cy="49" r="9"/><circle cx="71" cy="49" r="9"/></g><path d="M59 49 h3" stroke="#16122b" stroke-width="3"/><circle cx="50" cy="49" r="3" fill="#16122b"/><circle cx="71" cy="49" r="3" fill="#16122b"/><path d="M50 66 q10 8 20 0" stroke="#16122b" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const FAISCA = ui => `<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M18 130 Q20 84 60 80 Q100 84 102 130Z" fill="#5b4b8a" ${T}/><rect x="68" y="96" width="22" height="20" fill="#e0a040" ${T}/><rect x="24" y="30" width="72" height="62" rx="30" fill="#9db8e8" ${T}/>
<path d="M62 31 l-8 -16 12 3 -5 -15" fill="none" stroke="#ffe066" stroke-width="5" stroke-linejoin="round"/><path d="M30 46 q14 -8 30 -2 m-24 -6 l3 10 m8 -12 l3 11 m8 -10 l1 10" stroke="#16122b" stroke-width="2.5" fill="none"/>
<circle cx="47" cy="60" r="${ui ? 12 : 9}" fill="#fff" ${T}/><circle cx="77" cy="60" r="${ui ? 8 : 11}" fill="#fff" ${T}/><circle cx="48" cy="61" r="3.5" fill="#16122b"/><circle cx="76" cy="61" r="3.5" fill="#16122b"/>${ui ? '<circle cx="62" cy="79" r="7" fill="#16122b"/><g fill="#9aa0b4" opacity=".85"><circle cx="20" cy="26" r="13"/><circle cx="36" cy="14" r="10"/><circle cx="96" cy="22" r="14"/></g>' : '<path d="M48 76 q14 11 28 0" stroke="#16122b" stroke-width="3.5" fill="none" stroke-linecap="round"/>'}</svg>`;

const EXPS = [
{ id: 'permanganato', nome: 'A gota roxa', pag: 'manual, p. 9', intro: 'Quero provar que a água é feita de corpúsculos em movimento. Vamos largar um pó roxo em água fria e em água quente.',
  certos: ['2 copos de laboratório', 'Espátula', 'Placa de aquecimento', 'Óculos e luvas'], errados: [['Provar o pó', 'Nunca se prova um reagente.'], ['Colher da cozinha', 'Material de laboratório não é o da cozinha.']],
  prev: ['Onde é que a cor se vai espalhar mais depressa?', ['Na água quente', 'Na água fria', 'Igual nas duas']],
  sim: 'gota', botao: '🟣 Largar o pó nos dois copos',
  concl: ['Porque é que a cor se espalha mais depressa na água quente?', ['Os corpúsculos agitam-se mais', 'Os corpúsculos ficam maiores', 'A água quente não tem espaços'], 'Quanto maior a temperatura, maior a agitação dos corpúsculos.'] },
{ id: 'seringa', nome: 'A seringa teimosa', pag: 'manual, p. 18', intro: 'Tapei uma seringa cheia de ar. A temperatura não muda. Mexe no êmbolo e vigia o manómetro.',
  certos: ['Seringa com êmbolo', 'Tampa', 'Manómetro'], errados: [['Seringa com agulha', 'Não é precisa agulha nenhuma, só a tampa.'], ['Seringa sem tampa', 'Sem tampa o ar foge.']],
  prev: ['Se empurrares o êmbolo, o que faz a pressão?', ['Sobe', 'Desce', 'Fica igual']],
  sim: 'gas', modo: 'V', botao: 'Volume do ar (mL)', min: 4, max: 20,
  concl: ['Com a temperatura constante, quando o volume diminui…', ['a pressão aumenta', 'a pressão diminui', 'os corpúsculos encolhem'], 'Os choques ficam mais frequentes numa área menor.'] },
{ id: 'banhos', nome: 'Gelo e banho quente', pag: 'manual, p. 19', intro: 'Agora o êmbolo está solto, por isso a pressão fica igual. Vamos mudar só a temperatura do banho.',
  certos: ['Seringa tapada', 'Suporte universal', 'Tina com gelo', 'Tina com água quente'], errados: [['Aquecer a seringa na chama', 'O vidro pode partir: usa-se um banho de água.'], ['Segurar o êmbolo com fita', 'Assim a pressão já não ficava constante.']],
  prev: ['Na água quente, o que faz o volume do ar?', ['Aumenta', 'Diminui', 'Fica igual']],
  sim: 'gas', modo: 'Tp', botao: 'Temperatura do banho (°C)', min: 0, max: 80,
  concl: ['Com a pressão constante, quando a temperatura sobe…', ['o volume aumenta', 'o volume diminui', 'o número de corpúsculos aumenta'], 'Mais agitação: o gás precisa de mais espaço.'] },
{ id: 'preso', nome: 'O gás preso', pag: 'manual, p. 20', intro: 'Desta vez vou prender o êmbolo: o volume não muda. Aquece e arrefece o gás.',
  certos: ['Seringa tapada com êmbolo preso', 'Manómetro', 'Tina com gelo', 'Tina com água quente'], errados: [['Lata de aerossol ao lume', 'Perigo de explosão. Nunca.'], ['Frasco de vidro fechado no micro-ondas', 'Pode rebentar. Nunca.']],
  prev: ['Ao aquecer, o que faz a pressão?', ['Sobe', 'Desce', 'Fica igual']],
  sim: 'gas', modo: 'Tv', botao: 'Temperatura do banho (°C)', min: 0, max: 80,
  concl: ['Com o volume constante, quando a temperatura desce…', ['a pressão diminui', 'a pressão aumenta', 'os corpúsculos param de existir'], 'Choques menos fortes nas paredes.'] },
{ id: 'lata', nome: 'A lata esmagada', pag: 'manual, p. 23', intro: 'Aqueço um pouco de água numa lata até fazer vapor. Depois tapo-a e mergulho-a em água gelada.',
  certos: ['Lata vazia com um pouco de água', 'Rolha', 'Tenaz', 'Tina com água e gelo', 'Óculos de proteção'], errados: [['Pegar na lata com os dedos', 'Queima. Usa-se a tenaz.'], ['Lata fechada ao lume', 'Fechada a aquecer pode rebentar. Tapa-se depois.']],
  prev: ['O que vai acontecer à lata no gelo?', ['Amolga para dentro', 'Incha', 'Não acontece nada']],
  sim: 'lata', botao: '🧊 Tapar e mergulhar no gelo',
  concl: ['Porque é que a lata amolgou?', ['A pressão de fora ficou maior que a de dentro', 'O gelo apertou a lata', 'O metal encolheu com o frio'], 'O vapor arrefece e condensa, a pressão interior cai e a pressão atmosférica esmaga a lata.'] },
{ id: 'modelos', nome: 'Constrói moléculas', pag: 'manual, p. 38', intro: 'Os corpúsculos são pequenos demais para ver, por isso fazemos modelos: bolas para os átomos e palitos para as ligações.',
  certos: ['Plasticina de várias cores', 'Palitos'], errados: [['Berlindes soltos', 'Não dá para os ligar uns aos outros.'], ['Plasticina de uma só cor', 'Assim não distingues os elementos.']],
  prev: ['Quantos átomos terá ao todo uma molécula de amoníaco, NH₃?', ['4', '3', '2']],
  sim: 'mol',
  concl: ['O que nos diz a fórmula química de uma molécula?', ['Que elementos tem e quantos átomos de cada', 'Só o tamanho da molécula', 'A temperatura da substância'], 'É a composição qualitativa (quais) e quantitativa (quantos).'] },
{ id: 'luz', nome: 'A lâmpada curiosa', pag: 'manual, p. 39', intro: 'Quero saber que líquidos deixam passar a corrente. Montamos um circuito com uma pilha e uma lâmpada.',
  certos: ['Pilha', 'Lâmpada e fios', 'Dois elétrodos', 'Copos com os líquidos'], errados: [['Ligar à tomada de casa', 'Perigo de morte. Só pilhas.'], ['Mexer no líquido com os dedos', 'Não se toca em líquidos de laboratório.']],
  prev: ['Qual vai acender a lâmpada?', ['Água com sal', 'Água destilada', 'Água com açúcar']],
  sim: 'amostras', visto: 'lampada', amostras: [['Água destilada', '#9fd8ff55', 'Não acende', 0], ['Água com sal', '#9fd8ff55', 'Acende!', 1], ['Água com açúcar', '#9fd8ff55', 'Não acende', 0], ['Álcool', '#ffffff33', 'Não acende', 0], ['Sulfato de cobre', '#2f8fffaa', 'Acende!', 1]],
  concl: ['Porque é que algumas soluções conduzem a corrente?', ['Têm iões que se movem', 'Têm água', 'São mais pesadas'], 'Só as soluções iónicas têm cargas livres.'] },
{ id: 'balao', nome: 'O balão de Lavoisier', pag: 'manual, p. 53', intro: 'Num frasco com tubo lateral há ácido clorídrico. Um balão fecha a saída. Tudo em cima da balança.',
  certos: ['Kitasato', 'Fita de magnésio', 'Ácido clorídrico diluído', 'Balão', 'Balança', 'Óculos e luvas'], errados: [['Copo aberto', 'O gás fugia e a balança enganava.'], ['Cheirar o frasco de perto', 'Nunca se cheira assim um reagente.']],
  prev: ['Depois da reação, a massa na balança…', ['fica igual', 'diminui', 'aumenta']],
  sim: 'balanca', botao: '⚗️ Deixar cair o magnésio',
  concl: ['O que mostra esta experiência?', ['Num sistema fechado a massa mantém-se', 'Os gases não têm massa', 'O magnésio desapareceu sem deixar nada'], 'É a lei de Lavoisier: forma-se gás, mas fica todo lá dentro.'] },
{ id: 'vela', nome: 'A chama tapada', pag: 'manual, p. 65', intro: 'Uma lamparina num prato com água. Vou tapá-la com um copo.',
  certos: ['Lamparina', 'Tina com água', 'Copo de vidro', 'Óculos de proteção'], errados: [['Copo de plástico', 'Derrete com a chama.'], ['Deitar mais álcool com a chama acesa', 'Muito perigoso. Nunca.']],
  prev: ['O que acontece à chama?', ['Apaga-se', 'Fica maior', 'Não muda']],
  sim: 'vela', botao: '🕯️ Tapar com o copo',
  concl: ['Porque é que a chama se apagou?', ['Gastou-se o comburente, o dioxigénio', 'O vidro é frio', 'Acabou o vidro'], 'Sem dioxigénio não há combustão. E a água sobe a ocupar o lugar do gás gasto.'] },
{ id: 'cores', nome: 'As cores do pH', pag: 'manual, p. 81', intro: 'Seis tubos e umas gotas de indicador universal em cada um. Toca em cada amostra.',
  certos: ['Tubos de ensaio', 'Suporte', 'Indicador universal', 'Conta-gotas', 'Óculos e luvas'], errados: [['Provar para ver se é ácido', 'Nunca. É para isso que há indicadores.'], ['Misturar tudo no mesmo tubo', 'Assim não sabias o que é o quê.']],
  prev: ['Qual terá o pH mais baixo?', ['Sumo de limão', 'Água com sabão', 'Detergente com amoníaco']],
  sim: 'amostras', visto: 'tubo', amostras: [['Sumo de limão', '#ff4d3d', 'pH 2', 0], ['Vinagre', '#ff8a1f', 'pH 3', 0], ['Água destilada', '#9ad13a', 'pH 7', 0], ['Água com sabão', '#2f9fd0', 'pH 10', 0], ['Detergente amoniacal', '#5a55d6', 'pH 12', 0]],
  concl: ['Uma amostra com pH 12 é…', ['básica', 'ácida', 'neutra'], 'Acima de 7 é básica.'] },
{ id: 'neutra', nome: 'Gota a gota', pag: 'manual, p. 86', intro: 'No copo há 10 mL de ácido clorídrico com indicador universal. Vai juntando hidróxido de sódio com a mesma concentração.',
  certos: ['Copo com ácido diluído', 'Bureta com a base', 'Indicador universal', 'Óculos e luvas'], errados: [['Deitar a base de uma vez', 'Gota a gota, senão passas o ponto.'], ['Mexer com o dedo', 'São corrosivos.']],
  prev: ['Ao juntar base, o pH…', ['sobe', 'desce', 'fica igual']],
  sim: 'neutra', modo: 'n', botao: 'Base junta (mL)', min: 0, max: 20,
  concl: ['Com 10 mL de base, o que há no copo?', ['Sal e água, pH 7', 'Só ácido', 'Nada'], 'HCl + NaOH → NaCl + H₂O.'] },
{ id: 'chuva', nome: 'O sólido que surge', pag: 'manual, p. 95', intro: 'Duas misturas de soluções transparentes. Os sais de chumbo são tóxicos: na vida real só o professor mexe neles.',
  certos: ['Tubos de ensaio', 'Conta-gotas', 'Luvas e óculos', 'Soluções dos sais'], errados: [['Deitar os restos no lava-loiça', 'Vão para recipiente próprio.'], ['Trabalhar sem luvas', 'Há sais tóxicos.']],
  prev: ['Ao juntar duas soluções transparentes, pode…', ['aparecer um sólido', 'desaparecer a água', 'não haver nunca reação']],
  sim: 'precip', botao: '🧪 Juntar as soluções',
  concl: ['Como se chama o sólido que apareceu?', ['Precipitado', 'Solvente', 'Indicador'], 'AgCl é branco e PbI₂ é amarelo.'] },
{ id: 'corrida', nome: 'A corrida dos balões', pag: 'manual, p. 110', intro: 'Dois frascos iguais com o mesmo ácido. Num vai zinco, no outro magnésio, com a mesma quantidade de cada.',
  certos: ['2 frascos com ácido diluído', '2 balões', 'Zinco e magnésio', 'Óculos e luvas'], errados: [['Quantidades diferentes de ácido', 'Assim a corrida não era justa.'], ['Chama perto dos balões', 'O di-hidrogénio arde e pode explodir.']],
  prev: ['Qual balão enche primeiro?', ['O do magnésio', 'O do zinco', 'Ao mesmo tempo']],
  sim: 'corrida', botao: '🎈 Deitar os metais',
  concl: ['Que fator fez a diferença?', ['A natureza do reagente', 'A cor do balão', 'A temperatura, que era diferente'], 'O magnésio reage mais depressa do que o zinco com o mesmo ácido.'] }
];
const ATOMO = { H: ['#eef0f7', 'hidrogénio'], O: ['#ff4d4d', 'oxigénio'], C: ['#454a5c', 'carbono'], N: ['#4d6bff', 'nitrogénio'], Cl: ['#3fc56f', 'cloro'] };
const PEDIDOS = [['água', { O: 1, H: 2 }, 'H₂O'], ['dióxido de carbono', { C: 1, O: 2 }, 'CO₂'], ['amoníaco', { N: 1, H: 3 }, 'NH₃'], ['metano', { C: 1, H: 4 }, 'CH₄'], ['cloreto de hidrogénio', { H: 1, Cl: 1 }, 'HCl']];

const CSS = `.lab{display:grid;gap:10px;width:100%;max-width:min(620px,calc(70vh + 40px));margin:0 auto}.lab .temas button[data-feito]::after{content:' ✓'}
.lab .sala-l{position:relative;border:3px solid #0b0d24;border-radius:18px;overflow:hidden;background:repeating-linear-gradient(0deg,#0000 0 30px,#0003 30px 33px),repeating-linear-gradient(90deg,#0000 0 58px,#0003 58px 61px),linear-gradient(#3a3552,#1d1a30)}
.lab canvas{display:block;width:100%;height:auto}.lab .quem{display:grid;grid-template-columns:74px 1fr 74px;gap:6px;align-items:end}.lab .quem svg{width:100%;display:block}
.lab .balao-l{background:#fff;color:#1a1c3a;border:3px solid #1a1c3a;border-radius:16px;padding:10px 12px;min-height:90px}.lab .balao-l b{display:block;color:#7a2f45;font-size:13px}
.lab .ops button{display:block;width:100%;margin:6px 0;text-align:left}.lab .ops button[aria-pressed=true]{background:#ffd23f;color:#1a1c3a}.lab .ops button[data-r=no]{background:#c8243f;color:#fff}.lab .ops button[data-r=ok]{background:#2fae5a;color:#fff}
.lab input[type=range]{width:100%;height:36px}.lab .leit{font-weight:bold;text-align:center;font-size:18px}.lab .ctl{justify-content:center}`;
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));

let ei = 0;
function montar(el) {
  let fase, valor, t0, vistos, certoPrev, ligado, pedido = 0, mol = [], escolhida = -1;
  el.innerHTML = `<div class="lab"><div class="temas">${EXPS.map((x, i) => `<button type="button" data-lb="e" data-i="${i}">${i + 1}. ${x.nome}</button>`).join('')}</div>
   <div class="sala-l"><canvas width="1080" height="720"></canvas></div>
   <div class="quem"><div class="dr">${DOUTOR}</div><div class="balao-l" aria-live="polite"></div><div class="fa"></div></div><div class="painel"></div>
   <p class="dica">Isto é uma simulação. Na escola ou em casa, estas experiências só se fazem com um adulto responsável.</p></div>`;
  const cv = el.querySelector('canvas'), g = cv.getContext('2d'); g.scale(3, 3);
  const balao = el.querySelector('.balao-l'), painel = el.querySelector('.painel'), fa = el.querySelector('.fa');
  const N = 26, ps = Array.from({ length: N }, (_, i) => ({ x: (i * .7549 + .2) % 1, y: (i * .5698 + .1) % 1, a: i * 2.4 }));
  const fala = (txt, quem = 'Dr. Frankenstein', ui = false) => { balao.innerHTML = `<b>${quem}</b>${txt}`; fa.innerHTML = FAISCA(ui) };
  const botao = (v, txt, cls = 'pill', extra = '') => `<button type="button" class="${cls}" data-lb="${v}" ${extra}>${txt}</button>`;
  const ops = (tipo, lista) => `<div class="ops">${shuffle(lista.map((_, i) => i)).map(i => botao(tipo, lista[i], 'pill', `data-i="${i}"`)).join('')}</div>`;

  function abrir(i) {
    ei = i; const x = EXPS[i]; fase = 'material'; pedido = 0; mol = []; t0 = 0; ligado = false; vistos = new Set(); valor = x.modo === 'V' ? 12 : x.modo === 'n' ? 0 : 20; if (x.modo === 'n') vistos.add('min');
    el.querySelectorAll('.temas button').forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.toggleAttribute('data-feito', (save.lab || []).includes(EXPS[k].id)) });
    fala(`${x.intro} <small>(${x.pag})</small><br><br><strong>Primeiro escolhe só o material certo e seguro.</strong>`);
    const itens = shuffle([...x.certos.map(n => [n, '']), ...x.errados]);
    painel.innerHTML = `<div class="ops">${itens.map(([n, why]) => botao('m', n, 'pill', `aria-pressed="false" data-why="${why}"`)).join('')}</div><div class="ctl">${botao('confirma', 'Está pronto ✓', 'go')}</div>`;
  }
  function experiencia() {
    const x = EXPS[ei]; fase = 'exp';
    if (x.sim === 'mol') {
      const [nome, , f] = PEDIDOS[pedido]; mol = [];
      fala(`Molécula ${pedido + 1} de ${PEDIDOS.length}: constrói <strong>${nome}, ${f}</strong>.`, 'Faísca, o ajudante');
      painel.innerHTML = `<div class="ctl">${Object.entries(ATOMO).map(([s, [, n]]) => botao('a', `+ ${s}`, 'pill', `data-a-el="${s}" aria-label="juntar ${n}"`)).join('')}</div><div class="ctl">${botao('limpar', '↺ Limpar')}${botao('ligaratomos', 'Ligar ✓', 'go')}</div>`;
      return;
    }
    if (x.sim === 'amostras') {
      escolhida = -1;
      fala('Toca em todas as amostras e observa.', 'Faísca, o ajudante');
      painel.innerHTML = `<div class="ops">${x.amostras.map((a, i) => botao('s', a[0], 'pill', `data-i="${i}"`)).join('')}</div><div class="ctl">${botao('concluir', 'Já percebi ▶', 'go', 'disabled')}</div>`;
      return;
    }
    const desliza = x.sim === 'gas' || x.sim === 'neutra';
    fala(desliza ? 'Arrasta o cursor até aos dois extremos e observa.' : 'Agora faz tu. Carrega no botão e observa.', 'Faísca, o ajudante');
    painel.innerHTML = desliza
      ? `<label class="leit">${x.botao}<input type="range" min="${x.min}" max="${x.max}" value="${valor}" data-lb-range></label><div class="ctl">${botao('concluir', 'Já percebi ▶', 'go', 'disabled')}</div>`
      : `<div class="ctl">${botao('ligar', x.botao, 'go')}${botao('concluir', 'Já percebi ▶', 'go', 'disabled')}</div>`;
  }
  el.oninput = e => {
    if (!e.target.matches('[data-lb-range]')) return;
    const x = EXPS[ei]; valor = +e.target.value;
    if (valor <= x.min + (x.max - x.min) * .15) vistos.add('min'); if (valor >= x.max - (x.max - x.min) * .15) vistos.add('max');
    if (vistos.size === 2) el.querySelector('[data-lb=concluir]').disabled = false;
  };
  el.onclick = e => {
    const b = e.target.closest('[data-lb]'); if (!b) return;
    const v = b.dataset.lb, x = EXPS[ei];
    if (v === 'e') return abrir(+b.dataset.i);
    if (v === 'm') { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); b.removeAttribute('data-r') }
    if (v === 'confirma') {
      const todos = [...el.querySelectorAll('[data-lb=m]')], sel = todos.filter(y => y.getAttribute('aria-pressed') === 'true'), mau = sel.find(y => y.dataset.why);
      if (mau) { mau.dataset.r = 'no'; mau.setAttribute('aria-pressed', 'false'); beep([220, 165]); return fala(`PUF! ${mau.dataset.why}`, 'Faísca, o ajudante', true) }
      if (sel.length < x.certos.length) return fala(`Ainda falta material. Precisas de ${x.certos.length} coisas.`);
      fase = 'prev'; beep([523, 659]); fala(`Antes de mexer, um cientista faz uma previsão. <strong>${x.prev[0]}</strong>`); painel.innerHTML = ops('p', x.prev[1]);
    }
    if (v === 'a' && mol.length < 8) mol.push(b.dataset.aEl);
    if (v === 'limpar') mol = [];
    if (v === 'ligaratomos') {
      const [nome, quer, f] = PEDIDOS[pedido], tem = {}; mol.forEach(s => tem[s] = (tem[s] || 0) + 1);
      if (Object.keys(ATOMO).some(s => (tem[s] || 0) !== (quer[s] || 0))) { beep([220, 165]); return fala(`PUF! Isso não é ${nome}. Lê a fórmula ${f}: o número pequeno conta os átomos do símbolo antes dele.`, 'Faísca, o ajudante', true) }
      beep([523, 659, 784]); pedido++;
      if (pedido < PEDIDOS.length) experiencia();
      else { fala(`Boa! Fizeste as ${PEDIDOS.length} moléculas.`, 'Faísca, o ajudante'); painel.innerHTML = `<div class="ctl">${botao('concluir', 'Já percebi ▶', 'go')}</div>` }
    }
    if (v === 's') { escolhida = +b.dataset.i; vistos.add(escolhida); beep([440 + escolhida * 60]); el.querySelectorAll('[data-lb=s]').forEach(y => y.setAttribute('aria-pressed', y === b)); if (vistos.size === x.amostras.length) el.querySelector('[data-lb=concluir]').disabled = false }
    if (v === 'p') { certoPrev = b.dataset.i === '0'; experiencia() }
    if (v === 'ligar') { ligado = true; t0 = performance.now(); b.disabled = true; setTimeout(() => { const c = el.querySelector('[data-lb=concluir]'); if (c && fase === 'exp' && EXPS[ei] === x) c.disabled = false }, x.sim === 'gota' || x.sim === 'corrida' ? 5000 : 3000) }
    if (v === 'concluir') { fase = 'concl'; fala(`${certoPrev ? 'A tua previsão estava certa.' : 'A tua previsão falhou, e está tudo bem: é para isso que se experimenta.'} <strong>${x.concl[0]}</strong>`); painel.innerHTML = ops('c', x.concl[1]) }
    if (v === 'c') {
      if (b.dataset.i !== '0') { b.dataset.r = 'no'; b.disabled = true; beep([220, 165]); return fala(`Ainda não. Pensa no que observaste. <strong>${x.concl[0]}</strong>`, 'Dr. Frankenstein', true) }
      b.dataset.r = 'ok'; beep([523, 659, 784]); el.querySelectorAll('[data-lb=c]').forEach(y => y.disabled = true);
      save.lab = [...new Set([...(save.lab || []), x.id])]; persist(); el.querySelectorAll('[data-lb=e]')[ei].setAttribute('data-feito', '');
      fala(`Isso mesmo! ${x.concl[2]}`);
      if (ei < EXPS.length - 1) painel.insertAdjacentHTML('beforeend', `<div class="ctl">${botao('e', 'Experiência seguinte ▶', 'go', `data-i="${ei + 1}"`)}</div>`);
    }
  };

  /* desenho da bancada */
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h) };
  const txt = (s, x, y, c = '#fff', f = 16) => { g.font = `bold ${f}px sans-serif`; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = '#0b0d24'; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y) };
  const bola = (x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill() };
  function castelo(ms) {
    g.clearRect(0, 0, 360, 240);
    g.fillStyle = '#0f1440'; g.beginPath(); g.moveTo(292, 88); g.lineTo(292, 40); g.arc(318, 40, 26, Math.PI, 0); g.lineTo(344, 88); g.fill(); bola(326, 40, 9, '#fff4c2');
    if (ms % 5200 < 140) { g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(306, 22); g.lineTo(298, 50); g.lineTo(310, 48); g.lineTo(300, 84); g.stroke() }
    R(14, 48, 64, 7, '#6b4a2f'); [['#58e07a', 20], ['#ff7b9c', 40], ['#6fc3ff', 60]].forEach(([c, x]) => { bola(x, 38, 9, c); R(x - 3, 20, 6, 12, '#bfe9ff') });
    R(0, 206, 360, 34, '#6b4a2f'); R(0, 206, 360, 6, '#8a6440');
  }
  function particulas(x, y, w, h, vel, dt) {
    ps.forEach(p => { p.x += Math.cos(p.a) * vel * dt / w; p.y += Math.sin(p.a) * vel * dt / h;
      if (p.x < 0 || p.x > 1) { p.a = Math.PI - p.a; p.x = Math.min(1, Math.max(0, p.x)) } if (p.y < 0 || p.y > 1) { p.a = -p.a; p.y = Math.min(1, Math.max(0, p.y)) }
      bola(x + 5 + p.x * (w - 10), y + 5 + p.y * (h - 10), 4, '#ffe066') });
  }
  function gas(x, dt) {
    const K = c => c + 273, temp = x.modo === 'V' ? 20 : valor;
    const vol = x.modo === 'V' ? valor : x.modo === 'Tp' ? 10 * K(temp) / K(20) : 10;
    const press = x.modo === 'V' ? 100 * 10 / vol : x.modo === 'Tv' ? 100 * K(temp) / K(20) : 100;
    const w = vol * 10;
    if (x.modo !== 'V') { R(30, 150, 250, 56, temp < 15 ? '#8fd6ff55' : temp > 45 ? '#ff7b5555' : '#6fc3ff33'); if (temp < 15) [[46, 165], [90, 180], [236, 170]].forEach(([a, b]) => R(a, b, 18, 18, '#e8f8ffcc')) }
    R(40, 120, w, 66, '#dff7ff22'); g.strokeStyle = '#bfe9ff'; g.lineWidth = 3; g.strokeRect(40, 120, 205, 66); R(28, 142, 12, 22, '#bfe9ff');
    R(40 + w, 120, 10, 66, '#e0a040'); R(50 + w, 148, 60, 10, '#b0b6c8'); R(106 + w, 130, 8, 46, '#b0b6c8');
    if (x.modo === 'Tv') R(122 + w, 128, 10, 50, '#c8243f');
    particulas(40, 120, w, 66, 70 * Math.sqrt(K(temp) / K(20)), dt);
    const a = Math.PI * (.85 + Math.min(1, press / 260) * 1.3); bola(180, 62, 40, '#f4f6ff'); g.strokeStyle = '#c8243f'; g.lineWidth = 4; g.beginPath(); g.moveTo(180, 62); g.lineTo(180 + 32 * Math.cos(a), 62 + 32 * Math.sin(a)); g.stroke(); bola(180, 62, 4, '#16122b');
    txt(`${Math.round(press)} kPa`, 180, 118, '#ffd23f');
    txt(`V = ${vol.toFixed(1).replace('.', ',')} mL`, 100, 228, '#fff'); txt(`T = ${temp} °C`, 260, 228, '#fff');
  }
  function gota(ms) {
    [[60, '12 °C', .35, '#6fc3ff33'], [210, '80 °C', 1, '#ff8f6f33']].forEach(([x, nome, vel, agua]) => {
      R(x, 90, 96, 116, agua); g.strokeStyle = '#bfe9ff'; g.lineWidth = 3; g.strokeRect(x, 76, 96, 130);
      const p = ligado ? Math.min(1, (ms - t0) / 6000 * vel) : 0;
      if (ligado) for (let i = 0; i < 90; i++) { const a = i * 2.39, r = Math.sqrt(i / 90) * p; bola(x + 48 + Math.cos(a) * r * 90 % 44 + Math.sin(ms / 200 * vel + i) * 2, 98 + (i * 37 % 100) * p + Math.cos(ms / 230 * vel + i) * 2, 3.5, '#b14cff') }
      txt(nome, x + 48, 228);
    });
  }
  function moleculas(ms) {
    const centro = mol.findIndex(s => s === 'C' || s === 'N' || s === 'O'), outros = mol.filter((_, i) => i !== centro);
    const um = (s, x, y) => { const r = s === 'H' ? 20 : 30; bola(x, y, r + 2, '#16122b'); bola(x, y, r, ATOMO[s][0]); txt(s, x, y + 6, '#fff', 18) };
    const pos = outros.map((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, outros.length) + Math.sin(ms / 900) * .15; return centro < 0 ? [180 + (i - (outros.length - 1) / 2) * 46, 120] : [180 + 66 * Math.cos(a), 118 + 66 * Math.sin(a)] });
    if (centro >= 0) pos.forEach(([x, y]) => { g.strokeStyle = '#e0a040'; g.lineWidth = 6; g.beginPath(); g.moveTo(180, 118); g.lineTo(x, y); g.stroke() });
    outros.forEach((s, i) => um(s, ...pos[i])); if (centro >= 0) um(mol[centro], 180, 118);
    txt(mol.length ? `${mol.length} átomo${mol.length > 1 ? 's' : ''}` : 'toca nos átomos para os juntar', 180, 228);
  }
  function lata(ms) {
    const p = ligado ? Math.min(1, (ms - t0) / 2000) : 0, m = p * p;
    if (ligado) { R(100, 140, 160, 66, '#8fd6ff55'); [[110, 150], [230, 165], [214, 146]].forEach(([a, b]) => R(a, b, 18, 18, '#e8f8ffcc')) } else R(130, 190, 100, 16, '#ff7b39');
    g.fillStyle = '#58e07a'; g.strokeStyle = '#16122b'; g.lineWidth = 3; g.beginPath(); g.moveTo(148, 80); g.lineTo(212, 80); g.quadraticCurveTo(212 - 34 * m, 135, 212 - 6 * m, 190); g.lineTo(148 + 6 * m, 190); g.quadraticCurveTo(148 + 30 * m, 130, 148, 80); g.fill(); g.stroke();
    if (ligado) { R(168, 72, 24, 9, '#8a5a34'); [[128, 135, 1], [232, 135, -1], [128, 105, 1], [232, 105, -1]].forEach(([x, y, d]) => txt(d > 0 ? '➜' : '⬅', x + d * 10 * m, y, '#ffd23f', 22)) }
    else for (let i = 0; i < 8; i++) bola(165 + i * 4, 70 - (ms / 30 + i * 13) % 50, 4, '#ffffff77');
    txt(ligado ? 'pressão de fora > pressão de dentro' : 'a água ferve: a lata enche-se de vapor', 180, 228, '#fff', 14);
  }
  /* bancadas das experiências das páginas 39 a 125 */
  const vidro = (x, y, w, h, liq, nivel = .6) => { if (liq) R(x, y + h * (1 - nivel), w, h * nivel, liq); g.strokeStyle = '#bfe9ff'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h); g.lineTo(x + w, y + h); g.lineTo(x + w, y); g.stroke() };
  const balaoAr = (x, y, r) => { g.beginPath(); g.ellipse(x, y - r, r * .85, r, 0, 0, 7); g.fillStyle = '#ff7b9ccc'; g.fill(); g.strokeStyle = '#16122b'; g.lineWidth = 2; g.stroke() };
  const tempo = (ms, dur) => ligado ? Math.min(1, (ms - t0) / dur) : 0;
  const borbulha = (x, y, w, h, ms, n) => { for (let i = 0; i < n; i++) bola(x + (i * 37 % w), y - ((ms / 12 + i * 29) % h), 2.5, '#ffffffaa') };
  function inclinado(ph) { return ph < 3 ? '#ff4d3d' : ph < 5.5 ? '#ff8a1f' : ph < 6.5 ? '#f4d13a' : ph < 8 ? '#9ad13a' : ph < 10.5 ? '#2f9fd0' : '#5a55d6' }
  const DESENHA = {
    amostras(ms, x) {
      const a = x.amostras[escolhida];
      vidro(135, 100, 90, 105, a && a[1]);
      if (x.visto === 'lampada') {
        const on = a && a[3];
        g.strokeStyle = '#e0a040'; g.lineWidth = 3; g.beginPath(); g.moveTo(155, 150); g.lineTo(155, 62); g.lineTo(100, 62); g.moveTo(205, 150); g.lineTo(205, 62); g.lineTo(262, 62); g.stroke();
        R(86, 50, 28, 24, '#8a93b0'); txt('pilha', 100, 44, '#fff', 12);
        if (on) bola(275, 55, 30 + Math.sin(ms / 120) * 3, '#ffe06655');
        bola(275, 55, 16, on ? '#ffe066' : '#6d7390'); R(268, 68, 14, 10, '#b0b6c8');
      }
      txt(a ? `${a[0]}: ${a[2]}` : 'escolhe uma amostra', 180, 228, '#ffd23f', 16);
    },
    balanca(ms) {
      const p = tempo(ms, 3000);
      R(110, 190, 140, 16, '#c9a06a'); R(140, 206, 80, 24, '#0b0d24'); txt('152,40 g', 180, 224, '#b6ff9f', 16);
      g.strokeStyle = '#bfe9ff'; g.lineWidth = 3; g.beginPath(); g.moveTo(166, 100); g.lineTo(166, 125); g.lineTo(130, 190); g.lineTo(230, 190); g.lineTo(194, 125); g.lineTo(194, 100); g.stroke();
      R(142, 165, 76, 23, '#9fd8ff66'); balaoAr(180, 102, 12 + p * 34);
      if (ligado && p < 1) borbulha(155, 186, 50, 30, ms, 14); if (!ligado) R(168, 106, 24, 5, '#dfe4f2');
    },
    vela(ms) {
      const p = tempo(ms, 3500), f = 1 - p;
      R(70, 196, 220, 12, '#8fd6ff88'); R(164, 170, 32, 26, '#b5722f'); R(177, 160, 6, 12, '#222');
      if (f > .03) { const h = (26 + Math.sin(ms / 90) * 4) * f; g.fillStyle = '#ff9f1c'; g.beginPath(); g.ellipse(180, 160 - h / 2, 9 * f + 2, h / 2, 0, 0, 7); g.fill() }
      else for (let i = 0; i < 5; i++) bola(176 + i * 3, 150 - (ms / 40 + i * 14) % 45, 4, '#cccccc66');
      const y = ligado ? Math.min(100, 30 + (ms - t0) / 8) : 30;
      if (ligado) R(122, 196 - 30 * p, 116, 30 * p, '#8fd6ffaa');
      g.strokeStyle = '#bfe9ff'; g.lineWidth = 4; g.beginPath(); g.moveTo(122, y + 96); g.lineTo(122, y); g.quadraticCurveTo(180, y - 34, 238, y); g.lineTo(238, y + 96); g.stroke();
      txt(!ligado ? 'chama acesa' : f > .03 ? 'o dioxigénio está a gastar-se' : 'a chama apagou-se', 180, 228, '#ffd23f', 15);
    },
    neutra() {
      const v = valor, h = v < 10 ? (10 - v) * .1 / (10 + v) : 0, oh = v > 10 ? (v - 10) * .1 / (10 + v) : 0;
      const ph = h ? -Math.log10(h) : oh ? 14 + Math.log10(oh) : 7;
      R(174, 14, 12, 62, '#bfe9ff44'); R(174, 14 + v * 3, 12, 62 - v * 3, '#c9b8ff88'); R(177, 76, 6, 12, '#bfe9ff');
      vidro(125, 100, 110, 100, inclinado(ph), .4 + v * .02);
      txt(`pH ≈ ${ph.toFixed(1).replace('.', ',')}`, 90, 228, '#ffd23f'); txt(ph < 6.9 ? 'ácida' : ph > 7.1 ? 'básica' : 'neutra', 268, 228, '#fff');
    },
    precip(ms) {
      [[70, '#fff', 'NaCl + AgNO₃', 'AgCl branco'], [210, '#ffd23f', 'KI + Pb(NO₃)₂', 'PbI₂ amarelo']].forEach(([x, c, antesT, depois]) => {
        const p = tempo(ms, 3000); vidro(x + 15, 70, 55, 135, '#9fd8ff44', ligado ? .7 : .35);
        if (ligado) { for (let i = 0; i < 26; i++) bola(x + 22 + i * 17 % 42, Math.min(198, 115 + (i * 23 % 60) + p * 80), 3, c); R(x + 17, 204 - 22 * p, 51, 22 * p, c) }
        txt(ligado ? depois : antesT, x + 42, 228, '#fff', 14);
      });
    },
    corrida(ms) {
      [[80, 'zinco', .45], [220, 'magnésio', 1]].forEach(([x, nome, vel]) => {
        const p = ligado ? Math.min(1, (ms - t0) / 4500 * vel) : 0;
        vidro(x, 130, 60, 72, '#9fd8ff55'); balaoAr(x + 30, 130, 8 + p * 42); if (ligado) borbulha(x + 6, 198, 48, 55, ms * vel, Math.round(22 * vel));
        txt(nome, x + 30, 228);
      });
    }
  };
  let antes = performance.now();
  (function quadro(ms) {
    if (!cv.isConnected) return;
    const dt = Math.min(.05, Math.max(0, (ms - antes) / 1000)); antes = ms;
    const x = EXPS[ei]; castelo(ms);
    if (fase === 'material') { txt('Prepara a bancada', 180, 140, '#ffd23f', 22) }
    else if (x.sim === 'gas') gas(x, dt); else if (DESENHA[x.sim]) DESENHA[x.sim](ms, x); else if (x.sim === 'gota') gota(ms); else if (x.sim === 'mol') moleculas(ms); else lata(ms);
    requestAnimationFrame(quadro);
  })(antes);
  abrir(Math.max(0, EXPS.findIndex(x => !(save.lab || []).includes(x.id))));
}
window.Laboratorio = { montar, exps: EXPS, botao: () => `<button class="go" data-a="lab">⚡ O Laboratório do Dr. Frankenstein: experiências</button>` };
})();
