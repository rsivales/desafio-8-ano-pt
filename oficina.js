/*
  A OFICINA DE QUÍMICA · as bases antes das salas, com o Merlin (alquimista) e a Lia (jovem inventora).
  Uma lição por sala. Cada passo: [quem fala, texto, cena]. A cena é uma lista de peças com nome:
  as que se mantêm de um passo para o outro deslizam para o sítio novo.
*/
(() => {
const COR = { H: ['#f4f6ff', '#1a1c3a'], O: ['#ff5d5d', '#fff'], C: ['#565b6e', '#fff'], N: ['#4d7dff', '#fff'], Na: ['#b07bff', '#fff'], Cl: ['#45cf7a', '#0d2b17'], Ca: ['#ff9f43', '#2b1600'], Mg: ['#7ad7d0', '#06302c'], S: ['#ffd23f', '#332600'], Li: ['#ff8fc4', '#3a0d22'] };
const RAIO = { H: 15, O: 22, C: 23, N: 22, Na: 27, Cl: 27, Ca: 29, Mg: 27, S: 26, Li: 24 };
/* peças: a = átomo, p/n/e = partículas, t = texto, o = desenho */
const a = (id, el, x, y, q = '') => ({ id, k: 'a', el, x, y, q });
const pt = (id, k, x, y) => ({ id, k, x, y });
const t = (id, txt, x, y, s = 22, cor = '#fff') => ({ id, k: 't', txt, x, y, s, cor });
const o = (id, d, x, y, n) => ({ id, k: 'o', d, x, y, n });
const agua = (p, x, y) => [a(p + 'o', 'O', x, y), a(p + 'h', 'H', x - 24, y + 18), a(p + 'i', 'H', x + 24, y + 18)];
const o2 = (p, x, y) => [a(p + 'a', 'O', x - 15, y), a(p + 'b', 'O', x + 15, y)];
const h2 = (p, x, y) => [a(p + 'a', 'H', x - 11, y), a(p + 'b', 'H', x + 11, y)];
const co2 = (p, x, y) => [a(p + 'c', 'C', x, y), a(p + 'o', 'O', x - 38, y), a(p + 'q', 'O', x + 38, y)];
const ponto = (id, x, y, r) => ({ id, k: 'd', x, y, r });
const bolas = (n, x, y, w, h, r, pre = 'b') => Array.from({ length: n }, (_, i) => ponto(pre + i, Math.round(x + (i * .7549 + .2) % 1 * w), Math.round(y + (i * .5698 + .1) % 1 * h), r));
const grelha = (n, x, y, cols, d, r) => Array.from({ length: n }, (_, i) => ponto('b' + i, x + (i % cols) * d, y + Math.floor(i / cols) * d, r));
const nucleo = [pt('p1', 'p', 166, 118), pt('p2', 'p', 194, 134), pt('n1', 'n', 192, 112), pt('n2', 'n', 168, 140)];

const LICOES = [
{ nome: 'Corpúsculos', icone: '🫧', passos: [
  ['m', 'Começamos pelo princípio: toda a matéria é feita de corpúsculos, pequeníssimos, com espaços entre eles e sempre em movimento.', [o('fr', 'frasco', 180, 130), ...bolas(14, 130, 130, 100, 80, 3)]],
  ['l', 'Deito corante na água fria e na água quente. Na quente espalha-se mais depressa: os corpúsculos agitam-se mais.', [...bolas(9, 40, 80, 100, 100, 2), ...bolas(9, 220, 80, 100, 100, 9, 'w'), t('f', 'fria', 90, 225, 22, '#9fe0ff'), t('q', 'quente', 270, 225, 22, '#ff9f8f')]],
  ['m', 'No sólido estão muito juntos e arrumados. Só vibram. Por isso tem forma e volume próprios.', [...grelha(16, 132, 70, 4, 32, 2), t('e', 'sólido', 180, 235, 26, '#ffd23f')]],
  ['l', 'No líquido continuam próximos, mas já deslizam. O volume é próprio, a forma é a do recipiente.', [...grelha(16, 70, 150, 8, 31, 5), t('e', 'líquido', 180, 235, 26, '#9fe0ff')]],
  ['m', 'No gás estão muito afastados e livres. Não tem forma nem volume próprios: ocupa o que houver.', [...bolas(16, 30, 30, 300, 180, 12), t('e', 'gasoso', 180, 240, 26, '#b6ff9f')]],
  ['l', 'Nas mudanças de estado os corpúsculos são os mesmos. Só muda a liberdade e a distância entre eles.', [t('p1', 'sólido ⇄ líquido: fusão / solidificação', 180, 60, 17, '#ffd23f'), t('p2', 'líquido ⇄ gás: vaporização / condensação', 180, 125, 17, '#9fe0ff'), t('p3', 'sólido ⇄ gás: sublimação / deposição', 180, 190, 17, '#b6ff9f')]] ],
  quiz: [['Quando a água ferve, os corpúsculos de água…', ['são os mesmos, mais afastados', 'ficam maiores', 'passam a ser outros'], 'Só muda o movimento e a distância.'], ['O que faz a agitação aumentar?', ['Subir a temperatura', 'Baixar a temperatura', 'Mudar o recipiente'], 'Mais temperatura, mais agitação.']] },

{ nome: 'Gases', icone: '🎈', passos: [
  ['m', 'Dentro de um balão, os corpúsculos do gás batem nas paredes sem parar.', [o('bl', 'balao', 180, 120), ...bolas(12, 125, 60, 110, 110, 14)]],
  ['l', 'Muitos choques fazem uma força. A força a dividir pela área é a pressão: p = F ÷ A. Mede-se em pascal, com um manómetro.', [t('f', 'p = F ÷ A', 180, 100, 44, '#ffd23f'), t('u', 'newton ÷ m² = pascal (Pa)', 180, 180, 22, '#9fe0ff')]],
  ['m', 'Temperatura igual, volume menor: os choques são mais frequentes e a pressão sobe.', [...bolas(12, 35, 60, 150, 130, 7), ...bolas(12, 240, 90, 70, 70, 7, 'w'), t('a', 'V grande · p menor', 180, 222, 19, '#9fe0ff'), t('b', 'V pequeno · p maior', 180, 248, 19, '#ffd23f')]],
  ['l', 'Pressão igual, mais temperatura: o gás ocupa mais volume. É o balão a inchar ao sol.', [o('bl', 'balao', 180, 120), ...bolas(12, 125, 60, 110, 110, 16), t('a', 'T ↑  →  V ↑', 180, 240, 28, '#ff9f8f')]],
  ['m', 'Volume igual, mais temperatura: choques mais fortes e mais pressão. Com menos temperatura, menos pressão.', [t('a', 'T ↑  →  p ↑', 180, 100, 34, '#ff9f8f'), t('b', 'T ↓  →  p ↓', 180, 170, 34, '#9fe0ff')]] ],
  quiz: [['Empurras o êmbolo de uma seringa tapada. A pressão…', ['aumenta', 'diminui', 'não muda'], 'Menos volume, mais choques.'], ['Um balão vai para o frigorífico. O volume…', ['diminui', 'aumenta', 'não muda'], 'Menos temperatura, menos volume.']] },

{ nome: 'Átomos', icone: '⚛️', passos: [
  ['m', 'Tudo o que vês é feito de átomos: a água, o ar, a tua mochila. São tão pequenos que nem num microscópio normal se veem.', [o('fr', 'frasco', 180, 130), a('x', 'O', 165, 150), a('y', 'H', 195, 165), a('z', 'C', 190, 135)]],
  ['l', 'Vamos abrir um. No centro está o núcleo, com protões (carga positiva) e neutrões (sem carga).', [...nucleo, t('l1', 'núcleo', 180, 178, 18, '#ffd23f')]],
  ['m', 'À volta, muito depressa, andam os eletrões, com carga negativa. É a nuvem eletrónica.', [o('orb', 'orbita', 180, 126, 2), ...nucleo, t('l2', 'nuvem eletrónica', 180, 236, 18, '#9fe0ff')]],
  ['l', 'Dois protões e dois eletrões: 2+ com 2− dá zero. Por isso um átomo é neutro.', [o('orb', 'orbita', 180, 126, 2), ...nucleo, t('l3', '2(+) + 2(−) = 0', 180, 236, 24, '#ffd23f')]],
  ['m', 'O número de protões é o bilhete de identidade: diz qual é o elemento. Três protões é sempre lítio.', [o('orb', 'orbita', 180, 126, 3), ...nucleo, pt('p3', 'p', 180, 104), pt('n3', 'n', 208, 124), pt('n4', 'n', 152, 122), t('l4', 'Li · lítio', 180, 236, 26, '#ff8fc4')]],
  ['l', 'Cada elemento tem um símbolo: a primeira letra é maiúscula e a segunda, se existir, é minúscula. Nucleões = protões + neutrões.', [a('c', 'C', 70, 90), a('na', 'Na', 180, 90), a('cl', 'Cl', 290, 90), t('n1t', 'carbono', 70, 145, 18), t('n2t', 'sódio', 180, 145, 18), t('n3t', 'cloro', 290, 145, 18), t('n4t', 'lítio: 3 + 4 = 7 nucleões', 180, 210, 20, '#ffd23f')]] ],
  quiz: [['Um átomo tem 6 protões. Quantos eletrões tem?', ['6', '12', '0'], 'Num átomo, protões e eletrões são em igual número.'], ['O que decide qual é o elemento?', ['O número de protões', 'O número de neutrões', 'O tamanho'], 'Os neutrões podem variar, os protões não.']] },

{ nome: 'Moléculas', icone: '💧', passos: [
  ['m', 'Os átomos gostam de companhia. Aqui estão dois átomos de hidrogénio, cada um no seu canto.', [a('h1a', 'H', 70, 130), a('h1b', 'H', 290, 130)]],
  ['l', 'Ligaram-se! Formaram uma molécula: H₂. O 2 pequeno, em baixo, conta os átomos lá dentro.', [...h2('h1', 180, 130), t('f', 'H₂', 180, 200, 34, '#ffd23f')]],
  ['m', 'Um oxigénio com dois hidrogénios: água, H₂O. O número 1 nunca se escreve.', [...agua('w', 180, 115), t('f', 'H₂O', 180, 200, 34, '#ffd23f')]],
  ['l', 'O número grande, à frente, conta moléculas. 3 H₂O são três moléculas: 6 átomos de H e 3 de O.', [...agua('w', 80, 115), ...agua('v', 180, 115), ...agua('u', 280, 115), t('f', '3 H₂O', 180, 200, 34, '#ffd23f')]],
  ['m', 'Moléculas com um só elemento formam uma substância elementar. Com elementos diferentes, uma substância composta.', [...o2('e', 90, 110), ...agua('w', 270, 105), t('e1', 'elementar: O₂', 90, 185, 18, '#ffd23f'), t('e2', 'composta: H₂O', 270, 185, 18, '#9fe0ff')]],
  ['l', 'Moléculas diferentes juntas são uma mistura, como o ar: cerca de 78% de N₂ e 21% de O₂. Uma mistura não tem fórmula.', [o('fr', 'frasco', 180, 130), a('n1a', 'N', 150, 105), a('n1b', 'N', 178, 105), a('n2a', 'N', 196, 150), a('n2b', 'N', 224, 150), a('n3a', 'N', 135, 170), a('n3b', 'N', 163, 170), ...o2('e', 210, 190), t('ar', 'ar', 180, 245, 22, '#9fe0ff')]] ],
  quiz: [['Quantos átomos há ao todo em CH₄?', ['5', '4', '2'], 'Um de carbono e quatro de hidrogénio.'], ['Qual é uma substância composta?', ['CO₂', 'O₂', 'N₂'], 'CO₂ tem dois elementos diferentes.']] },

{ nome: 'Iões', icone: '⚡', passos: [
  ['m', 'O sódio tem um eletrão cá fora, mal seguro. O cloro, pelo contrário, quer mais um.', [a('na', 'Na', 95, 130), a('cl', 'Cl', 265, 130), pt('ex', 'e', 128, 105)]],
  ['l', 'O eletrão salta do sódio para o cloro. Os protões ficam exatamente onde estavam.', [a('na', 'Na', 95, 130), a('cl', 'Cl', 265, 130), pt('ex', 'e', 235, 105)]],
  ['m', 'O sódio perdeu uma carga negativa: ficou positivo. É um catião, Na⁺.', [a('na', 'Na', 95, 130, '+'), a('cl', 'Cl', 265, 130), pt('ex', 'e', 235, 105), t('c1', 'catião Na⁺', 95, 195, 20, '#ffd23f')]],
  ['l', 'O cloro ganhou uma carga negativa: é um anião, Cl⁻. Os iões negativos de um só átomo acabam em "-eto": cloreto.', [a('na', 'Na', 95, 130, '+'), a('cl', 'Cl', 265, 130, '−'), pt('ex', 'e', 235, 105), t('c1', 'catião Na⁺', 95, 195, 20, '#ffd23f'), t('c2', 'anião cloreto Cl⁻', 265, 195, 18, '#9fe0ff')]],
  ['m', 'O número na carga diz quantos eletrões mudaram. Ca²⁺ perdeu dois. O²⁻ ganhou dois e chama-se óxido, a exceção ao "-eto".', [a('ca', 'Ca', 95, 125, '2+'), a('ox', 'O', 265, 125, '2−'), t('c3', 'perdeu 2', 95, 195, 20, '#ffd23f'), t('c4', 'ganhou 2', 265, 195, 20, '#9fe0ff')]],
  ['l', 'Há iões com vários átomos: amónio NH₄⁺, sulfato SO₄²⁻, nitrato NO₃⁻ e carbonato CO₃²⁻. Na água, os iões mexem-se e ela conduz corrente.', [t('p1', 'NH₄⁺  amónio', 180, 55, 24, '#ffd23f'), t('p2', 'SO₄²⁻  sulfato', 180, 105, 24, '#9fe0ff'), t('p3', 'NO₃⁻  nitrato', 180, 155, 24, '#b6ff9f'), t('p4', 'CO₃²⁻  carbonato', 180, 205, 24, '#ffb3d1')]] ],
  quiz: [['Um átomo que perde eletrões fica…', ['positivo, um catião', 'negativo, um anião', 'neutro'], 'Saiu carga negativa, sobra positiva.'], ['O ião Al³⁺…', ['perdeu 3 eletrões', 'ganhou 3 eletrões', 'perdeu 3 protões'], 'Os protões nunca mudam.']] },

{ nome: 'Sais', icone: '🧂', passos: [
  ['m', 'Num sal juntam-se iões positivos e negativos. Regra de ouro: a soma das cargas tem de dar zero.', [a('na', 'Na', 110, 120, '+'), a('cl', 'Cl', 250, 120, '−'), t('s', '(1+) + (1−) = 0', 180, 205, 24, '#ffd23f')]],
  ['l', 'Um de cada chega. A fórmula é NaCl: primeiro o positivo, depois o negativo.', [a('na', 'Na', 153, 120, '+'), a('cl', 'Cl', 207, 120, '−'), t('s', 'NaCl', 180, 205, 34, '#ffd23f')]],
  ['m', 'E se o cálcio tiver 2+? Um só cloreto não chega: sobra uma carga.', [a('ca', 'Ca', 150, 120, '2+'), a('cl', 'Cl', 208, 120, '−'), t('s', '(2+) + (1−) = 1+  ✗', 180, 205, 24, '#ff8f8f')]],
  ['l', 'Juntamos outro cloreto. Agora dá zero: CaCl₂.', [a('cl2', 'Cl', 95, 120, '−'), a('ca', 'Ca', 150, 120, '2+'), a('cl', 'Cl', 208, 120, '−'), t('s', 'CaCl₂', 180, 205, 34, '#ffd23f')]],
  ['m', 'No nome lê-se ao contrário: primeiro o negativo, depois o positivo. CaCl₂ é cloreto de cálcio.', [t('f', 'CaCl₂', 180, 80, 40, '#ffd23f'), t('n', 'cloreto  de  cálcio', 180, 170, 28, '#9fe0ff')]],
  ['l', 'Quando o ião composto se repete, vai entre parênteses. Al³⁺ e SO₄²⁻: dois alumínios (6+) e três sulfatos (6−).', [t('f', 'Al₂(SO₄)₃', 180, 90, 40, '#ffd23f'), t('n', '2×(3+) + 3×(2−) = 0', 180, 165, 24), t('m2', 'sulfato de alumínio', 180, 215, 24, '#9fe0ff')]] ],
  quiz: [['Mg²⁺ e Cl⁻ formam…', ['MgCl₂', 'MgCl', 'Mg₂Cl'], 'São precisos dois cloretos para anular o 2+.'], ['Como se chama o CaCO₃?', ['Carbonato de cálcio', 'Cálcio de carbono', 'Cloreto de cálcio'], 'Primeiro o ião negativo.']] },

{ nome: 'Reações', icone: '⚗️', passos: [
  ['m', 'Na minha oficina há carbono e oxigénio. São os reagentes: o que temos antes.', [a('c', 'C', 80, 120), ...o2('e', 260, 120), t('r', 'reagentes', 180, 210, 22, '#ffd23f')]],
  ['l', 'Chocam e as ligações partem-se. Os átomos ficam soltos por um instante.', [a('c', 'C', 180, 115), a('ea', 'O', 125, 75), a('eb', 'O', 240, 170), o('bum', 'faisca', 180, 120)]],
  ['m', 'Juntam-se de outra maneira: nasce o dióxido de carbono, o produto. Nenhum átomo se criou nem desapareceu.', [a('c', 'C', 180, 120), a('ea', 'O', 142, 120), a('eb', 'O', 218, 120), t('r', 'produto: CO₂', 180, 210, 22, '#b6ff9f')]],
  ['l', 'Pesámos tudo num recipiente fechado: 12 g de carbono e 32 g de oxigénio.', [o('bal', 'balanca', 180, 180, 0), t('m1', '12 g + 32 g', 180, 70, 28, '#ffd23f')]],
  ['m', 'Depois da reação: 44 g de CO₂. Lei de Lavoisier: num sistema fechado, a massa total mantém-se.', [o('bal', 'balanca', 180, 180, 0), t('m1', '= 44 g', 180, 70, 34, '#b6ff9f'), ...co2('z', 180, 130)]],
  ['l', 'Se o recipiente estiver aberto, o gás foge e a balança engana. Sinais de reação: gás, mudança de cor, calor ou um sólido novo.', [o('fr', 'frasco', 180, 140), o('bo', 'bolhas', 180, 180), t('s', 'formou-se um gás!', 180, 245, 20, '#9fe0ff')]] ],
  quiz: [['60 g de X reagem com 90 g de Y. Formam-se…', ['150 g', '30 g', '90 g'], 'Soma-se: nada se perde.'], ['Na reação, os átomos…', ['ligam-se de outra forma', 'desaparecem', 'viram outros elementos'], 'Só mudam de companhia.']] },

{ nome: 'Acertar equações', icone: '⚖️', passos: [
  ['m', 'Queremos escrever: H₂ + O₂ → H₂O. Conta comigo. À esquerda há 2 oxigénios; à direita só 1.', [...h2('h', 45, 100), ...o2('e', 130, 110), t('s', '→', 200, 115, 40, '#ffd23f'), ...agua('w', 285, 95), t('c', 'O:  2 ≠ 1', 180, 205, 26, '#ff8f8f')]],
  ['l', 'Nunca mexemos no número pequeno: H₂O₂ seria outra substância! Pomos um 2 à frente da água.', [...h2('h', 45, 100), ...o2('e', 130, 110), t('s', '→', 200, 115, 40, '#ffd23f'), ...agua('w', 285, 70), ...agua('v', 285, 150), t('c', 'O: 2 = 2 ✓   H: 2 ≠ 4', 180, 225, 22, '#ffd23f')]],
  ['m', 'Agora falta hidrogénio à esquerda. Juntamos outra molécula de H₂.', [...h2('h', 45, 70), ...h2('i', 45, 150), ...o2('e', 130, 110), t('s', '→', 200, 115, 40, '#ffd23f'), ...agua('w', 285, 70), ...agua('v', 285, 150), t('c', 'H: 4 = 4 ✓   O: 2 = 2 ✓', 180, 225, 22, '#b6ff9f')]],
  ['l', 'Acertada: 2 H₂ + O₂ → 2 H₂O. Os números à frente chamam-se coeficientes.', [t('f', '2 H₂ + O₂ → 2 H₂O', 180, 130, 32, '#b6ff9f')]],
  ['m', 'A minha receita: 1.º escreve fórmulas certas. 2.º conta cada elemento dos dois lados. 3.º muda só coeficientes. 4.º deixa o O₂ para o fim.', [t('p1', '1. fórmulas certas', 180, 55, 22, '#ffd23f'), t('p2', '2. conta os átomos', 180, 105, 22, '#9fe0ff'), t('p3', '3. só coeficientes', 180, 155, 22, '#b6ff9f'), t('p4', '4. o O₂ fica para o fim', 180, 205, 22, '#ffb3d1')]] ],
  quiz: [['Qual está acertada?', ['C + 2 H₂ → CH₄', 'C + H₂ → CH₄', 'C + H₄ → CH₄'], '4 hidrogénios de cada lado.'], ['Para acertar podemos mudar…', ['os coeficientes', 'os índices', 'os símbolos'], 'Mudar um índice muda a substância.']] },

{ nome: 'Combustões', icone: '🔥', passos: [
  ['m', 'Para haver fogo precisas de três coisas. Primeiro, o combustível: o que arde.', [o('lenha', 'lenha', 180, 200), t('a1', 'combustível', 180, 245, 20, '#ffd23f')]],
  ['l', 'Segundo, o comburente: quase sempre o dioxigénio do ar.', [o('lenha', 'lenha', 180, 200), ...o2('e', 80, 110), ...o2('g', 290, 90), t('a1', 'combustível + comburente', 180, 245, 20, '#9fe0ff')]],
  ['m', 'Terceiro, energia para começar, como um fósforo. É o triângulo do fogo. Tira um lado e a chama apaga-se.', [o('lenha', 'lenha', 180, 200), o('fogo', 'chama', 180, 160), t('a1', 'combustível · comburente · energia', 180, 245, 18, '#ffb347')]],
  ['l', 'O propano a arder dá dióxido de carbono e água. Repara: está acertada!', [o('fogo', 'chama', 180, 90), t('q', 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', 180, 190, 20, '#ffd23f')]],
  ['m', 'Há combustões lentas, sem chama, como o ferro a enferrujar; vivas, com chama; e explosivas, muito rápidas.', [t('p1', 'lenta: ferrugem', 180, 70, 24, '#d99a6c'), t('p2', 'viva: fogueira 🔥', 180, 135, 24, '#ffb347'), t('p3', 'explosiva: foguete 💥', 180, 200, 24, '#ff8f8f')]],
  ['l', 'O CO₂ aumenta o efeito de estufa. Os óxidos de enxofre e de nitrogénio tornam a chuva mais ácida. Por isso testo o ar e a água com sensores.', [o('nuv', 'nuvem', 180, 80), t('q', 'SO₂ · NO₂ → chuva ácida', 180, 205, 22, '#b6ff9f'), t('r', 'CO₂ → efeito de estufa', 180, 240, 20, '#ffd23f')]] ],
  quiz: [['A chama de uma vela tapada com um copo apaga-se porque…', ['falta o comburente', 'falta o combustível', 'o copo é frio'], 'O oxigénio gasta-se.'], ['Qual gás aumenta o efeito de estufa?', ['CO₂', 'O₂', 'N₂'], 'Vem da queima de combustíveis.']] },

{ nome: 'Ácidos e bases', icone: '🌸', passos: [
  ['m', 'Na cozinha há ácidos, como o vinagre e o limão. No armário da limpeza há bases, como a lixívia. Nunca se provam para descobrir!', [t('a', 'limão · vinagre', 180, 90, 28, '#ff8f8f'), t('b', 'lixívia · sabão', 180, 180, 28, '#9fc4ff')]],
  ['l', 'Usamos indicadores, que mudam de cor. O tornesol: vermelho nos ácidos, arroxeado nas neutras, azul nas bases.', [t('a', 'ácido → vermelho', 180, 70, 26, '#ff8f8f'), t('n', 'neutra → arroxeado', 180, 135, 26, '#d2a8ff'), t('b', 'base → azul', 180, 200, 26, '#9fc4ff')]],
  ['m', 'A fenolftaleína é incolor nos ácidos e nas neutras. Nas bases fica rosa-carmim.', [t('a', 'ácido e neutra: incolor', 180, 90, 24), t('b', 'base: rosa-carmim', 180, 170, 30, '#ff7bc0')]],
  ['l', 'Para saber quanto é ácido, há a escala de pH, de 0 a 14. O 7 é neutro.', [o('fr', 'frasco', 180, 130), t('a', '0 ácido', 60, 235, 22, '#ff8f8f'), t('n', '7', 180, 235, 30, '#d2a8ff'), t('b', '14 básico', 300, 235, 22, '#9fc4ff')]] ],
  quiz: [['Uma solução com pH 2 é…', ['ácida', 'básica', 'neutra'], 'Abaixo de 7 é ácida.'], ['A fenolftaleína fica rosa. A solução é…', ['básica', 'ácida', 'neutra'], 'Só muda nas bases.']] },

{ nome: 'Neutralização', icone: '🤝', passos: [
  ['m', 'Num frasco há ácido clorídrico. Vou juntar hidróxido de sódio, gota a gota.', [o('fr', 'frasco', 180, 140), t('a', 'HCl + NaOH', 180, 40, 28, '#ffd23f')]],
  ['l', 'O ácido traz H⁺ e a base traz OH⁻. Juntos formam água.', [a('h', 'H', 70, 120, '+'), a('o', 'O', 250, 120, '−'), a('h2', 'H', 285, 120), t('s', 'H⁺ + OH⁻ → H₂O', 180, 210, 28, '#9fe0ff')]],
  ['m', 'Sobram o Na⁺ e o Cl⁻: é o sal. Ácido + base dá sal + água.', [t('f', 'HCl + NaOH → NaCl + H₂O', 180, 90, 22, '#ffd23f'), t('n', 'ácido + base → sal + água', 180, 175, 22, '#b6ff9f')]],
  ['l', 'Serve para aliviar a azia, corrigir solos e acertar o pH da piscina.', [t('a', 'estômago', 180, 70, 28, '#ff8fc4'), t('b', 'solos', 180, 135, 28, '#b6ff9f'), t('c', 'piscinas', 180, 200, 28, '#9fe0ff')]] ],
  quiz: [['Ácido + base dá…', ['sal e água', 'só água', 'dois ácidos'], 'É a neutralização.'], ['Juntar base a um ácido faz o pH…', ['subir', 'descer', 'ficar igual'], 'Fica menos ácido.']] },

{ nome: 'Precipitação', icone: '🪨', passos: [
  ['m', 'Há sais que se dissolvem muito bem e outros que quase não se dissolvem.', [o('fr', 'frasco', 180, 130), t('a', 'NaCl: muito · AgCl: pouco', 180, 245, 20, '#ffd23f')]],
  ['l', 'Junto duas soluções transparentes e aparece um sólido. É o precipitado.', [o('fr', 'frasco', 180, 130), ...bolas(12, 145, 165, 70, 40, 2), t('a', 'NaCl + AgNO₃ → AgCl + NaNO₃', 180, 245, 18, '#9fe0ff')]],
  ['m', 'Nas grutas, o carbonato de cálcio deposita-se devagar: estalactites no teto, estalagmites no chão.', [t('a', 'estalactite ▼', 180, 70, 30, '#ffd23f'), t('b', 'estalagmite ▲', 180, 190, 30, '#b6ff9f')]],
  ['l', 'Água com muito cálcio e magnésio é dura: faz pouca espuma e deixa calcário.', [t('a', 'Ca²⁺  Mg²⁺', 180, 100, 40, '#ffd23f'), t('b', 'água dura', 180, 185, 26, '#9fe0ff')]] ],
  quiz: [['O sólido que aparece chama-se…', ['precipitado', 'solvente', 'indicador'], 'É um sal pouco solúvel.'], ['A água dura tem muito…', ['cálcio e magnésio', 'hélio', 'açúcar'], 'Daí o calcário.']] },

{ nome: 'Velocidade', icone: '⏱️', passos: [
  ['m', 'O ferro enferruja devagar. O gás do fogão arde num instante. Cada reação tem a sua velocidade.', [t('a', 'ferrugem: meses', 180, 90, 28, '#ff9f8f'), t('b', 'chama: instantes', 180, 180, 28, '#ffd23f')]],
  ['l', 'Aquecer acelera: os corpúsculos agitam-se e chocam mais. O frio do frigorífico trava.', [...bolas(9, 40, 80, 100, 100, 2), ...bolas(9, 220, 80, 100, 100, 12, 'w'), t('f', 'frio', 90, 225, 22, '#9fe0ff'), t('q', 'quente', 270, 225, 22, '#ff9f8f')]],
  ['m', 'Mais concentração ou pedaços mais pequenos também aceleram: há mais choques.', [t('a', 'concentração ↑', 180, 90, 28, '#ffd23f'), t('b', 'superfície de contacto ↑', 180, 175, 24, '#b6ff9f')]],
  ['l', 'Um catalisador acelera sem se gastar. Um inibidor, como um conservante, atrasa.', [t('a', 'catalisador: acelera', 180, 90, 26, '#b6ff9f'), t('b', 'inibidor: atrasa', 180, 175, 26, '#ff9f8f')]] ],
  quiz: [['O que reage mais depressa?', ['Calcário em pó', 'Um bloco de calcário', 'É igual'], 'Mais superfície em contacto.'], ['Um inibidor…', ['atrasa a reação', 'acelera a reação', 'gasta o recipiente'], 'É o contrário do catalisador.']] }
];

/* desenhos */
const grad = Object.entries(COR).map(([k, [c]]) => `<radialGradient id="g${k}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".75"/></radialGradient>`).join('');
const bolinha = (r, c, s) => `<circle r="${r}" fill="${c}" stroke="#0b0d24" stroke-width="2"/><text y="5" text-anchor="middle" font-size="16" font-weight="bold" fill="#1a1c3a">${s}</text>`;
const DESENHO = {
  frasco: () => `<path d="M-30 -100 h60 v8 h-8 v50 l62 110 q14 38 -26 38 h-116 q-40 0 -26 -38 l62 -110 v-50 h-8z" fill="#ffffff12" stroke="#bfe9ff" stroke-width="3"/><path d="M-70 40 q35 -12 70 0 t70 0 l12 24 q14 38 -26 38 h-116 q-40 0 -26 -38z" fill="#4fd1c530"/>`,
  bolhas: () => Array.from({ length: 9 }, (_, i) => `<circle cx="${(i * 37) % 90 - 45}" cy="20" r="${4 + i % 4}" fill="#bfe9ff99"><animate attributeName="cy" values="30;-90" dur="${1.4 + (i % 3) * .5}s" begin="${i * .2}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="${1.4 + (i % 3) * .5}s" begin="${i * .2}s" repeatCount="indefinite"/></circle>`).join(''),
  orbita: n => [72, 96, 72].slice(0, Math.max(2, n)).map((r, i) => `<g transform="rotate(${i * 60})"><ellipse rx="${r + 20}" ry="${r / 2.4}" fill="none" stroke="#9fe0ff55" stroke-width="2" stroke-dasharray="4 6"/>${i < n ? `<g><animateMotion dur="${2.2 + i * .5}s" repeatCount="indefinite" path="M${r + 20} 0 a${r + 20} ${r / 2.4} 0 1 1 ${-2 * (r + 20)} 0 a${r + 20} ${r / 2.4} 0 1 1 ${2 * (r + 20)} 0"/>${bolinha(10, '#9fe0ff', '−')}</g>` : ''}</g>`).join('') + '<circle r="44" fill="#ffd23f22"/>',
  faisca: () => `<path d="M0 -55 L12 -18 L52 -30 L24 2 L55 30 L14 22 L6 58 L-10 22 L-50 36 L-22 4 L-54 -24 L-14 -18Z" fill="#fff36b" opacity=".8"><animateTransform attributeName="transform" type="scale" values=".6;1.15;.6" dur=".7s" repeatCount="indefinite"/></path>`,
  balanca: () => `<path d="M-100 0 h200 l-16 14 h-168z" fill="#c9a06a" stroke="#0b0d24" stroke-width="3"/><rect x="-50" y="14" width="100" height="36" rx="8" fill="#8a5a34" stroke="#0b0d24" stroke-width="3"/><circle cy="32" r="11" fill="#b6ff9f"/><path d="M-80 0 v-96 q80 -36 160 0 v96" fill="#ffffff0d" stroke="#bfe9ff" stroke-width="3"/>`,
  lenha: () => `<g stroke="#0b0d24" stroke-width="3" fill="#8a5a34"><rect x="-60" y="-4" width="120" height="20" rx="10" transform="rotate(14)"/><rect x="-60" y="-4" width="120" height="20" rx="10" transform="rotate(-14)"/></g>`,
  chama: () => `<g>${[['#ff5a1f', 1], ['#ff9f1c', .72], ['#ffe066', .42]].map(([c, s], i) => `<path d="M0 40 C-44 34 -40 -8 -14 -28 C-12 -10 -2 -8 0 -18 C6 -40 -4 -50 2 -66 C34 -40 46 -12 36 14 C30 32 16 40 0 40Z" fill="${c}" transform="scale(${s}) translate(0 ${i * 14})"><animate attributeName="opacity" values="1;.75;1" dur="${.35 + i * .13}s" repeatCount="indefinite"/></path>`).join('')}</g>`,
  balao: () => `<path d="M0 -100 C100 -100 100 60 0 82 C-100 60 -100 -100 0 -100Z" fill="#ff7b9c33" stroke="#ff7b9c" stroke-width="4"/><path d="M-8 82 h16 l-8 14z M0 96 q14 14 0 30" fill="none" stroke="#ff7b9c" stroke-width="3"/>`,
  nuvem: () => `<g fill="#8d93a3"><circle cx="-40" r="28"/><circle cy="-14" r="38"/><circle cx="42" r="30"/><rect x="-40" width="82" height="30"/></g>${Array.from({ length: 7 }, (_, i) => `<path d="M${i * 18 - 54} 38 l-4 14" stroke="#b6ff9f" stroke-width="3"><animateTransform attributeName="transform" type="translate" values="0 0;-8 44" dur=".9s" begin="${i * .13}s" repeatCount="indefinite"/></path>`).join('')}`
};
function peca(p) {
  if (p.k === 'a') { const r = RAIO[p.el]; return `<circle r="${r + 5}" fill="${COR[p.el][0]}" opacity=".18"/><circle r="${r}" fill="url(#g${p.el})" stroke="#0b0d24" stroke-width="2"/><text y="6" text-anchor="middle" font-size="${r < 18 ? 14 : 18}" font-weight="bold" fill="${COR[p.el][1]}">${p.el}</text>${p.q ? `<g transform="translate(${r * .8} ${-r * .8})"><circle r="13" fill="#ffd23f" stroke="#0b0d24" stroke-width="2"/><text y="5" text-anchor="middle" font-size="14" font-weight="bold" fill="#1a1c3a">${p.q}</text></g>` : ''}` }
  if (p.k === 'p') return bolinha(15, '#ff7b7b', '+');
  if (p.k === 'd') { const v = p.r > 10 ? 16 : p.r > 6 ? 9 : p.r > 3 ? 5 : 2; return `<circle r="11" fill="url(#gC)" stroke="#9fe0ff" stroke-width="2"><animateTransform attributeName="transform" type="translate" values="0 0;${v} ${-v};${-v} ${v / 2};${v / 2} ${v};0 0" dur="${(2.2 - Math.min(p.r, 16) / 10).toFixed(2)}s" repeatCount="indefinite"/></circle>` }
  if (p.k === 'n') return bolinha(15, '#c9ccd8', '');
  if (p.k === 'e') return bolinha(11, '#9fe0ff', '−');
  if (p.k === 't') return `<text text-anchor="middle" font-size="${p.s}" font-weight="bold" fill="${p.cor}" stroke="#0b0d24" stroke-width="4" paint-order="stroke">${p.txt}</text>`;
  return DESENHO[p.d](p.n);
}

/* as personagens: desenhos originais */
const T = 'stroke="#1a1c3a" stroke-width="3" stroke-linejoin="round"';
const MERLIN = `<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M14 130 Q20 78 60 74 Q100 78 106 130Z" fill="#1f6f5c" ${T}/><path d="M40 92 h40 l6 38 h-52z" fill="#8a5a34" ${T}/><circle cx="60" cy="108" r="7" fill="none" stroke="#ffd23f" stroke-width="2.5"/><path d="M60 101 l6 11 h-12z" fill="none" stroke="#ffd23f" stroke-width="2"/>
<path d="M28 58 Q24 14 60 10 Q96 14 92 58 L84 44 Q60 26 36 44Z" fill="#7a2f45" ${T}/><ellipse cx="60" cy="50" rx="23" ry="24" fill="#e8b896" ${T}/><circle cx="51" cy="46" r="3" fill="#1a1c3a"/><circle cx="69" cy="46" r="3" fill="#1a1c3a"/><path d="M43 39 q8 -6 14 0 M63 39 q8 -6 14 0" stroke="#f1f1f4" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M37 56 Q40 96 60 112 Q80 96 83 56 Q72 66 60 60 Q48 66 37 56Z" fill="#f1f1f4" ${T}/><path d="M52 66 q8 5 16 0" stroke="#1a1c3a" stroke-width="2.5" fill="none"/><g class="frasco"><path d="M96 82 h10 v12 l10 20 q3 8 -6 8 h-18 q-9 0 -6 -8 l10 -20z" fill="#dff7ff" ${T}/><path d="M91 108 h20 l4 8 q1 4 -4 4 h-20 q-5 0 -4 -4z" fill="#58e07a"/></g></svg>`;
const LIA = `<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M16 130 Q22 80 60 76 Q98 80 104 130Z" fill="#f28c28" ${T}/><path d="M48 78 L60 100 L72 78Z" fill="#fff" ${T}/><path d="M26 66 Q18 16 60 14 Q102 16 94 66 Q96 86 82 82 L38 82 Q24 86 26 66Z" fill="#3a2418" ${T}/><ellipse cx="60" cy="52" rx="23" ry="25" fill="#c98d63" ${T}/><path d="M37 44 Q52 24 84 38 Q78 20 60 20 Q40 22 37 44Z" fill="#3a2418"/>
<g fill="#bfe9ff" ${T}><circle cx="48" cy="30" r="9"/><circle cx="72" cy="30" r="9"/></g><path d="M57 30 h6" stroke="#1a1c3a" stroke-width="3"/><circle cx="51" cy="52" r="3.5" fill="#1a1c3a"/><circle cx="69" cy="52" r="3.5" fill="#1a1c3a"/><path d="M50 64 q10 9 20 0" stroke="#1a1c3a" stroke-width="3" fill="none" stroke-linecap="round"/>
<g class="frasco"><rect x="80" y="92" width="34" height="26" rx="5" fill="#2b2f55" ${T}/><path d="M84 108 l7 -7 6 5 8 -10 5 6" stroke="#58e07a" stroke-width="2.5" fill="none"/></g></svg>`;
const QUEM = { m: ['Merlin', MERLIN], l: ['Lia', LIA] };

const CSS = `.ofi{overflow-x:clip;display:grid;gap:10px;max-width:720px;margin:0 auto}.ofi .temas button[data-feito]::after{content:' ✓'}
.ofi .palco-o{background:radial-gradient(circle at 50% 30%,#3b3f8f,#14163a 75%);border-radius:18px;border:3px solid #0b0d24;overflow:hidden}.ofi svg.cena{display:block;width:100%;height:auto;max-height:52vh}
.ofi .pc{transition:transform .9s cubic-bezier(.4,1.3,.5,1),opacity .6s}.ofi .dupla{display:grid;grid-template-columns:78px 1fr 78px;gap:6px;align-items:end}.ofi .dupla .cara-o{opacity:.45;transform:scale(.9);transition:.3s}.ofi .dupla .cara-o svg{width:100%;display:block}.ofi .dupla .fala-agora{opacity:1;transform:scale(1.08)}
.ofi .fala-agora .frasco{animation:abana 1.6s ease-in-out infinite}@keyframes abana{50%{transform:translateY(-5px)}}
.ofi .balao-o{background:#fff;color:#1a1c3a;border:3px solid #1a1c3a;border-radius:16px;padding:10px 12px;min-height:118px}.ofi .balao-o b{display:block;color:#1f6f5c;font-size:13px}.ofi .ctl{justify-content:center}
.ofi .q-o button{display:block;width:100%;margin:6px 0;text-align:left}.ofi .q-o button[data-r=ok]{background:#2fae5a;color:#fff}.ofi .q-o button[data-r=no]{background:#c8243f;color:#fff}
@media (prefers-reduced-motion:reduce){.ofi .pc,.ofi .frasco{transition:none;animation:none}}`;
document.head.appendChild(Object.assign(document.createElement('style'), { textContent: CSS }));

let li = 0;
const falar = txt => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt.replace(/→/g, 'dá').replace(/≠/g, 'é diferente de')); u.lang = 'pt-PT'; const v = speechSynthesis.getVoices().find(v => /pt[-_]PT/i.test(v.lang)); if (v) u.voice = v; u.rate = .95; speechSynthesis.speak(u) };
const calarO = () => window.speechSynthesis && speechSynthesis.cancel();

function montar(el) {
  let j = 0, q = -1, certas = 0, voz = false;
  el.innerHTML = `<div class="ofi"><div class="temas">${LICOES.map((l, i) => `<button type="button" data-of="l" data-i="${i}">${l.icone} ${l.nome}</button>`).join('')}</div>
    <div class="palco-o"><svg class="cena" viewBox="0 0 360 260" role="img"><defs>${grad}</defs><g class="pecas"></g></svg></div>
    <div class="dupla"><div class="cara-o" data-q="m">${MERLIN}</div><div class="balao-o" aria-live="polite"></div><div class="cara-o" data-q="l">${LIA}</div></div>
    <div class="ctl"></div>
    <p class="dica">Cientista de verdade: <b>Gitanjali Rao</b>, jovem inventora dos Estados Unidos, criou o Tethys, um aparelho para detetar chumbo na água, e a revista TIME escolheu-a como primeira "Kid of the Year", em 2020. Pesquisa-a!</p></div>`;
  const pecas = el.querySelector('.pecas'), balao = el.querySelector('.balao-o'), ctl = el.querySelector('.ctl'), vivas = new Map();
  function cena(lista) {
    const ficam = new Set(lista.map(p => p.id));
    for (const [id, g] of vivas) if (!ficam.has(id)) { g.remove(); vivas.delete(id) }
    lista.forEach(p => {
      let g = vivas.get(p.id); const html = peca(p), pos = `translate(${p.x}px,${p.y}px)`;
      if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'pc'); g.style.transform = pos; g.style.opacity = 0; vivas.set(p.id, g); requestAnimationFrame(() => requestAnimationFrame(() => g.style.opacity = 1)) }
      if (g.dataset.h !== html) { g.innerHTML = html; g.dataset.h = html }
      pecas.appendChild(g); g.style.transform = pos;
    });
  }
  const botao = (v, txt, cls = 'pill', extra = '') => `<button type="button" class="${cls}" data-of="${v}" ${extra}>${txt}</button>`;
  function desenha() {
    const L = LICOES[li], feitas = save.oficina || [];
    el.querySelectorAll('[data-of=l]').forEach((b, i) => { b.setAttribute('aria-pressed', i === li); b.toggleAttribute('data-feito', feitas.includes(i)) });
    calarO();
    if (q < 0) {
      const [quem, texto, lista] = L.passos[j];
      cena(lista);
      el.querySelectorAll('.cara-o').forEach(c => c.classList.toggle('fala-agora', c.dataset.q === quem));
      balao.innerHTML = `<b>${QUEM[quem][0]}</b>${texto}`;
      ctl.innerHTML = botao('antes', '◀ Atrás', 'pill', j ? '' : 'disabled') + `<span class="conta">${j + 1} / ${L.passos.length}</span>` + botao('depois', j < L.passos.length - 1 ? 'Seguinte ▶' : 'Testar ✓', 'go') + botao('voz', voz ? '🔊 Voz ligada' : '🔈 Ouvir');
      if (voz) falar(texto);
    } else if (q < L.quiz.length) {
      const [p, ops, porque] = L.quiz[q], ordem = shuffle(ops.map((_, i) => i));
      el.querySelectorAll('.cara-o').forEach(c => c.classList.add('fala-agora'));
      balao.innerHTML = `<div class="q-o"><b>Pergunta ${q + 1} de ${L.quiz.length}</b>${p}${ordem.map(i => botao('r', ops[i], 'pill', `data-i="${i}"`)).join('')}<p class="porque" hidden>${porque}</p></div>`;
      ctl.innerHTML = botao('rever', '↺ Rever a lição');
    } else {
      const tudo = certas === L.quiz.length;
      if (tudo && !feitas.includes(li)) { save.oficina = [...feitas, li]; persist(); el.querySelectorAll('[data-of=l]')[li].setAttribute('data-feito', '') }
      balao.innerHTML = `<b>Merlin e Lia</b>${tudo ? 'Acertaste tudo. Esta base está segura.' : `Acertaste ${certas} de ${L.quiz.length}. Vale a pena rever antes de ires para a sala.`}`;
      ctl.innerHTML = botao('rever', '↺ Rever') + (li < LICOES.length - 1 ? botao('proxima', 'Lição seguinte ▶', 'go') : '');
    }
  }
  el.onclick = e => {
    const b = e.target.closest('[data-of]'); if (!b) return;
    const v = b.dataset.of;
    if (v === 'l') { li = +b.dataset.i; j = 0; q = -1 }
    if (v === 'antes') j--;
    if (v === 'depois') { if (j < LICOES[li].passos.length - 1) j++; else { q = 0; certas = 0 } }
    if (v === 'rever') { j = 0; q = -1 }
    if (v === 'proxima') { li++; j = 0; q = -1 }
    if (v === 'voz') voz = !voz;
    if (v === 'r') {
      const certo = b.dataset.i === '0', bs = [...el.querySelectorAll('[data-of=r]')];
      bs.forEach(x => { x.disabled = true; if (x.dataset.i === '0') x.dataset.r = 'ok' }); if (!certo) b.dataset.r = 'no'; else certas++;
      el.querySelector('.porque').hidden = false; beep(certo ? [523, 659, 784] : [220, 165]);
      ctl.innerHTML = botao('continuar', 'Continuar ▶', 'go'); return;
    }
    if (v === 'continuar') q++;
    desenha();
  };
  desenha();
}
addEventListener('click', () => { if (!document.querySelector('.ofi')) calarO() });
window.Oficina = { montar, licoes: LICOES, botao: () => `<button class="go" data-a="oficina">🧪 A Oficina do Merlin e da Lia: as bases da Química</button>` };
})();
