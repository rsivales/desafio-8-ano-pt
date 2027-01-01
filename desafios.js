/*
  Desafios além das perguntas. Tipos:
  pares  — toca num de cada lado para os ligar
  grupos — toca num cartão e depois na caixa certa
  toca   — toca em todas as palavras certas da frase (marcadas com *)
  ordem  — toca pela ordem correta (a lista está escrita na ordem certa)
  Um engano dá aviso; o segundo conta como erro. Cada peça certa do puzzle vale um cadeado.
*/
{
  const pares = (q, lista, e) => ({ t: 'pares', q, pares: lista, e });
  const grupos = (q, g, e) => ({ t: 'grupos', q, grupos: g, e });
  const ordem = (q, itens, e) => ({ t: 'ordem', q, itens, e });
  const D = {
    'fq-corpusculos': [
      pares('Liga a mudança ao nome.', [['sólido → líquido', 'fusão'], ['líquido → gás', 'vaporização'], ['gás → líquido', 'condensação'], ['líquido → sólido', 'solidificação']], 'Os corpúsculos são os mesmos.'),
      grupos('Em que estado acontece?', { 'Sólido': ['Só vibram', 'Forma própria'], 'Gás': ['Muito afastados', 'Ocupa o recipiente todo'] }, 'A diferença está na liberdade dos corpúsculos.'),
      ordem('Ordena pela liberdade dos corpúsculos, da menor para a maior.', ['Gelo', 'Água líquida', 'Vapor de água'], 'Sólido, líquido, gás.')],
    'fq-gases': [
      pares('Liga a grandeza à unidade.', [['Pressão', 'pascal'], ['Temperatura', '°C'], ['Volume', 'mL'], ['Força', 'newton']], 'Pressão é força a dividir pela área.'),
      grupos('O que faz a pressão?', { 'Aumenta': ['Apertar o êmbolo', 'Aquecer com volume fixo'], 'Diminui': ['Puxar o êmbolo', 'Arrefecer com volume fixo'] }, 'Mais choques, mais pressão.'),
      ordem('O que se passa ao aquecer um balão? Ordena.', ['Sobe a temperatura', 'Os corpúsculos agitam-se mais', 'O balão aumenta de volume'], 'A pressão mantém-se quase igual e o volume cresce.')],
    'fq-acidos': [
      grupos('Ácido ou base?', { 'Ácido': ['HCl', 'HNO_{3}', 'Vinagre'], 'Base': ['NaOH', 'KOH', 'Lixívia'] }, 'Os hidróxidos são bases.'),
      pares('Liga o indicador à cor.', [['Tornesol em ácido', 'vermelho'], ['Tornesol em base', 'azul'], ['Fenolftaleína em base', 'rosa-carmim'], ['Fenolftaleína em ácido', 'incolor']], 'Cada indicador tem as suas cores.'),
      ordem('Ordena do mais ácido para o mais básico.', ['Sumo de limão', 'Água destilada', 'Água com sabão', 'Lixívia'], 'O pH vai subindo.')],
    'fq-neutralizacao': [
      pares('Liga o ácido e a base ao sal.', [['HCl + NaOH', 'NaCl'], ['HNO_{3} + KOH', 'KNO_{3}'], ['H_{2}SO_{4} + 2 NaOH', 'Na_{2}SO_{4}'], ['H_{2}SO_{3} + Mg(OH)_{2}', 'MgSO_{3}']], 'O sal junta o ião da base ao do ácido.'),
      ordem('Monta a neutralização.', ['HCl', '+', 'NaOH', '→', 'NaCl', '+', 'H_{2}O'], 'Ácido + base → sal + água.'),
      grupos('O que faz o pH?', { 'Sobe': ['Juntar base a um ácido', 'Antiácido no estômago'], 'Desce': ['Juntar ácido a uma base', 'Vinagre em água com sabão'] }, 'Base sobe, ácido desce.')],
    'fq-precipitacao': [
      grupos('Muito ou pouco solúvel?', { 'Muito solúvel': ['NaCl', 'KNO_{3}', 'NH_{4}Cl'], 'Pouco solúvel': ['AgCl', 'CaCO_{3}', 'BaSO_{4}'] }, 'Sódio, potássio, amónio e nitratos dissolvem-se bem.'),
      pares('Liga ao que lhe corresponde.', [['AgCl', 'precipitado branco'], ['PbI_{2}', 'precipitado amarelo'], ['Ca^{2+}', 'água dura'], ['Estalagmite', 'sobe do chão']], 'Vale a pena decorar as cores.'),
      ordem('Como nasce uma estalactite? Ordena.', ['A chuva leva CO_{2}', 'A água dissolve o calcário', 'A gota chega ao teto da gruta', 'Fica um pouco de CaCO_{3}'], 'Gota a gota, durante muitos anos.')],
    'fq-velocidade': [
      grupos('Acelera ou atrasa?', { 'Acelera': ['Aquecer', 'Cortar em pedaços', 'Catalisador'], 'Atrasa': ['Frigorífico', 'Inibidor', 'Diluir'] }, 'Tudo o que aumenta os choques eficazes acelera.'),
      pares('Liga o exemplo ao fator.', [['Panela de pressão', 'temperatura'], ['Lenha em cavacos', 'superfície de contacto'], ['Ácido diluído', 'concentração'], ['Amílase', 'catalisador']], 'Quatro fatores para saber bem.'),
      ordem('Ordena da mais lenta para a mais rápida.', ['Formação do carvão', 'Ferro a enferrujar', 'Maçã a escurecer', 'Explosão'], 'De milhões de anos a um instante.')],
    'fq-atomos': [
      pares('Liga cada elemento ao seu símbolo.', [['Cálcio', 'Ca'], ['Sódio', 'Na'], ['Potássio', 'K'], ['Ferro', 'Fe']], 'Ca, Na, K e Fe. Primeira letra maiúscula, segunda minúscula.'),
      grupos('Onde está cada partícula?', { 'No núcleo': ['Protão', 'Neutrão'], 'Na nuvem eletrónica': ['Eletrão'] }, 'Protões e neutrões no núcleo, eletrões à volta.'),
      ordem('Ordena pelo número de protões, do menor para o maior.', ['Hidrogénio (1)', 'Lítio (3)', 'Carbono (6)', 'Oxigénio (8)'], 'O número de protões diz qual é o elemento.')],
    'fq-moleculas': [
      grupos('Elementar ou composta?', { 'Elementar': ['O_{2}', 'O_{3}', 'S_{8}'], 'Composta': ['H_{2}O', 'CO_{2}', 'NH_{3}'] }, 'Elementar: um só elemento. Composta: dois ou mais.'),
      pares('Liga a fórmula ao número de átomos da molécula.', [['O_{3}', '3'], ['CH_{4}', '5'], ['P_{4}', '4'], ['C_{3}H_{8}', '11']], 'Soma os números pequenos. Quando não há número, é 1.'),
      ordem('Ordena pelo número de átomos, do menor para o maior.', ['HCl', 'CO_{2}', 'NH_{3}', 'CH_{4}'], '2, 3, 4 e 5 átomos.')],
    'fq-ioes': [
      grupos('Catião ou anião?', { 'Catião (+)': ['Na^{+}', 'Ca^{2+}', 'NH_{4}^{+}'], 'Anião (−)': ['Cl^{−}', 'O^{2−}', 'SO_{4}^{2−}'] }, 'O sinal da carga diz tudo.'),
      pares('Liga o ião ao nome.', [['CO_{3}^{2−}', 'carbonato'], ['NO_{3}^{−}', 'nitrato'], ['OH^{−}', 'hidróxido'], ['S^{2−}', 'sulfureto']], 'São nomes que convém saber de cor.'),
      ordem('Ordena pela carga, da mais negativa para a mais positiva.', ['PO_{4}^{3−}', 'O^{2−}', 'Cl^{−}', 'Na^{+}', 'Mg^{2+}', 'Al^{3+}'], 'De 3− até 3+.')],
    'fq-sais': [
      pares('Liga o nome à fórmula.', [['Cloreto de sódio', 'NaCl'], ['Cloreto de cálcio', 'CaCl_{2}'], ['Sulfato de sódio', 'Na_{2}SO_{4}'], ['Nitrato de prata', 'AgNO_{3}']], 'As cargas têm de somar zero.'),
      ordem('Constrói o nome de CaCO_{3}.', ['carbonato', 'de', 'cálcio'], 'No nome vem primeiro o ião negativo.'),
      grupos('Quantos iões negativos por cada positivo?', { 'Um': ['NaCl', 'AgCl', 'ZnSO_{4}'], 'Dois': ['CaF_{2}', 'MgCl_{2}', 'Cu(NO_{3})_{2}'] }, 'Lê o número pequeno a seguir ao ião negativo.')],
    'fq-reacoes': [
      grupos('Na reação carbono + dioxigénio → dióxido de carbono, o que é cada um?', { 'Reagente': ['Carbono', 'Dioxigénio'], 'Produto': ['Dióxido de carbono'] }, 'Antes da seta, reagentes. Depois, produtos.'),
      grupos('Há reação química?', { 'Há': ['Fruta a apodrecer', 'Papel a arder', 'Ferro a enferrujar'], 'Não há': ['Gelo a derreter', 'Copo a partir', 'Água a ferver'] }, 'Só há reação quando nascem substâncias novas.'),
      ordem('O que acontece numa reação? Põe por ordem.', ['Os corpúsculos chocam', 'Partem-se ligações', 'Formam-se ligações novas'], 'Os átomos são os mesmos, mudam é de par.')],
    'fq-acerto': [
      ordem('Monta a equação da água, já acertada.', ['2 H_{2}', '+', 'O_{2}', '→', '2 H_{2}O'], '4 H e 2 O de cada lado.'),
      pares('Liga os reagentes ao produto certo.', [['C + O_{2}', 'CO_{2}'], ['N_{2} + 3 H_{2}', '2 NH_{3}'], ['2 Mg + O_{2}', '2 MgO'], ['2 CO + O_{2}', '2 CO_{2}']], 'Conta os átomos dos dois lados.'),
      pares('Quantos átomos de oxigénio há?', [['2 H_{2}O', '2'], ['3 O_{2}', '6'], ['2 SO_{2}', '4'], ['4 H_{2}O_{2}', '8']], 'Número grande vezes número pequeno.')],
    'fq-combustao': [
      grupos('Combustível ou comburente?', { 'Combustível': ['Propano', 'Álcool etílico', 'Carvão'], 'Comburente': ['Dioxigénio', 'Dicloro'] }, 'O combustível arde. O comburente reage com ele.'),
      pares('Liga o gás ao nome.', [['CO_{2}', 'dióxido de carbono'], ['SO_{2}', 'dióxido de enxofre'], ['NO', 'monóxido de nitrogénio'], ['SO_{3}', 'trióxido de enxofre']], 'Mono é um, di são dois, tri são três oxigénios.'),
      ordem('Ordena pela quantidade no ar, do maior para o menor.', ['Dinitrogénio', 'Dioxigénio', 'Árgon e outros gases'], '78%, 21% e 1%.')]
  };
  MATERIAS.forEach(M => M.missoes.forEach(s => { if (D[s.id]) s.desafios = D[s.id] }));
}

/* escolhe as perguntas e junta dois desafios diferentes, na 3.ª e na 6.ª posição */
function sortear(ms) {
  if (ms.ordem) return ms.perguntas;
  if (!ms.desafios) return shuffle(ms.perguntas).slice(0, 8);
  const q = shuffle(ms.perguntas).slice(0, 6), d = shuffle(ms.desafios);
  q.splice(2, 0, d[0]); q.splice(5, 0, d[1]);
  return q;
}
const baralhar = n => { const a = [...Array(n).keys()]; let b = shuffle(a); if (n > 1 && b.every((x, i) => x === i)) b = a.reverse(); return b };
function prepararDesafio(p) {
  const dz = { falhas: 0, sel: null, feitos: [] };
  if (p.t === 'pares') { dz.esq = baralhar(p.pares.length); dz.dir = baralhar(p.pares.length) }
  if (p.t === 'ordem') dz.cartas = baralhar(p.itens.length);
  if (p.t === 'toca') { dz.palavras = p.frase.split(' ').map(x => [x.replace(/^\*/, ''), x.startsWith('*')]) }
  if (p.t === 'grupos') { dz.lista = Object.entries(p.grupos).flatMap(([g, l]) => l.map(x => [x, g])); dz.cartas = baralhar(dz.lista.length) }
  return { p, opts: [], dz };
}

function verDesafio({ p, dz }, done) {
  const c = (acao, n, texto, classe = '', fora = false) => `<button class="carta ${classe}" data-a="${acao}" data-n="${n}" ${done || fora ? 'disabled' : ''}>${fmt(texto)}</button>`;
  const aviso = !done && dz.falhas ? '<p class="aviso" role="alert">Ups! Mais um engano e conta como erro.</p>' : '';
  if (p.t === 'pares') {
    const col = (lado, ordem) => `<div>${ordem.map(i => { const f = done || dz.feitos.includes(i); return c(lado, i, p.pares[i][lado === 'dzE' ? 0 : 1], (f ? 'feita cor' + i : '') + (lado === 'dzE' && dz.sel === i ? ' sel' : ''), f) }).join('')}</div>`;
    return `${aviso}<div class="desafio pares">${col('dzE', dz.esq)}${col('dzD', dz.dir)}</div>`;
  }
  if (p.t === 'ordem') {
    const feitos = done ? p.itens : dz.feitos.map(i => p.itens[i]);
    return `${aviso}<div class="desafio"><div class="linha">${feitos.map(x => `<span class="carta feita">${fmt(x)}</span>`).join('') || '<span class="vazio">Toca na primeira…</span>'}</div>
    ${done ? '' : `<div class="monte">${dz.cartas.filter(i => !dz.feitos.includes(i)).map(i => c('dzO', i, p.itens[i])).join('')}</div>`}</div>`;
  }
  if (p.t === 'toca') return `${aviso}<div class="desafio"><div class="monte">${dz.palavras.map(([x, certa], i) => { const f = dz.feitos.includes(i) || (done && certa); return c('dzT', i, x, f ? 'feita' : '', f) }).join('')}</div></div>`;
  const nomes = Object.keys(p.grupos);
  return `${aviso}<div class="desafio"><div class="monte">${dz.cartas.filter(i => !done && !dz.feitos.includes(i)).map(i => c('dzC', i, dz.lista[i][0], dz.sel === i ? 'sel' : '')).join('')}</div>
  <div class="caixas">${nomes.map((g, n) => `<div class="caixa"><button data-a="dzG" data-n="${n}" ${done ? 'disabled' : ''}>${fmt(g)}</button>${(done ? p.grupos[g] : dz.feitos.filter(i => dz.lista[i][1] === g).map(i => dz.lista[i][0])).map(x => `<span class="carta feita">${fmt(x)}</span>`).join('')}</div>`).join('')}</div></div>`;
}

/* devolve true quando o desafio termina: ok diz se foi ganho */
function tocarDesafio(q, acao, n) {
  const { p, dz } = q;
  const falha = () => { dz.falhas++; dz.sel = null; beep([220, 165]); return dz.falhas > 1 ? { ok: false } : null };
  const certo = (i, total) => { dz.feitos.push(i); dz.sel = null; beep([659]); return dz.feitos.length === total ? { ok: true } : null };
  if (acao === 'dzE' || acao === 'dzC') { dz.sel = n; return null }
  if (acao === 'dzD') return dz.sel === null ? null : p.pares[dz.sel][1] === p.pares[n][1] ? certo(dz.sel, p.pares.length) : falha();
  if (acao === 'dzG') return dz.sel === null ? null : dz.lista[dz.sel][1] === Object.keys(p.grupos)[n] ? certo(dz.sel, dz.lista.length) : falha();
  if (acao === 'dzT') return dz.palavras[n][1] ? certo(n, dz.palavras.filter(x => x[1]).length) : falha();
  if (acao === 'dzO') return p.itens[n] === p.itens[dz.feitos.length] ? certo(n, p.itens.length) : falha();
  return null;
}

/* puzzle: cada cadeado aberto descobre uma peça do prémio (cristal ou taça) */
function puzzle(abertas, total, desenho = cristal) {
  return `<div class="puzzle" role="img" aria-label="Puzzle: ${abertas} de ${total} peças descobertas">${desenho()}<div class="pecas">${Array.from({ length: total }, (_, i) => `<i class="${i < abertas ? 'aberta' : ''}">?</i>`).join('')}</div></div>`;
}
